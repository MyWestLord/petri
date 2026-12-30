// Every sheet of paper is one real job. Drawn with WebGL2, one instance per job.
// kinds: 0 storm around the page, 1 part of the big number, 2 burnt and falling, 3 storm far in the back
class Swarm{
 constructor(cv,jobs,atlas){this.cv=cv;this.N=jobs.length;this.t0=-1e9;this.dur=2.4;this.time=0;this.m=[1e5,1e5];this.k=0;this.calm=false;
  const g=this.g=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!g)throw Error('no webgl2');
  const N=this.N;this.seed=new Float32Array(N*4);this.from=new Float32Array(N*4);this.to=new Float32Array(N*4);this.size=new Float32Array(N*2);this.col=new Float32Array(N*4);
  let s=20270101;const R=()=>{s=(s*48271)%2147483647;return s/2147483647};this.R=R;
  for(let i=0;i<N;i++){for(let k=0;k<4;k++)this.seed[i*4+k]=R();const z=this.base(i);this.size[i*2]=this.size[i*2+1]=z;const c=jobs[i].col||[.55,.55,.55];this.col.set([c[0],c[1],c[2],jobs[i].lg??-1],i*4)}
  const V=`#version 300 es
precision highp float;layout(location=0)in vec2 q;layout(location=1)in vec4 sd;layout(location=2)in vec4 A;layout(location=3)in vec4 B;layout(location=4)in vec2 sz;layout(location=5)in vec4 co;
uniform vec2 V;uniform float T,P,K;uniform vec3 M;out vec2 uv;out vec4 C;out float sh,fog,burn,px;flat out float sdx;
const float D=1400.;
vec3 storm(vec4 s,float back){float dir=1.,a=6.2832*s.x+T*(.10+.09*s.y)*dir;float R=mix(.60,1.30,s.z)*max(V.x*.5,430.);float y=(s.w-.5)*V.y*1.35+sin(T*.6+s.x*40.)*16.;R*=.86+.30*(y/V.y+.5);
 float c=cos(a),z=sin(a);float fr=smoothstep(-.1,.7,z);y=mix(y,sign(y+.01)*(.40*V.y+.28*abs(y)),fr);vec3 p=vec3(c*R,y,z*min(R,900.)*.80-220.);if(back>.5){p*=vec3(1.25,1.15,1.);p.z-=620.;}return p;}
vec3 place(vec4 X,vec4 s){if(X.w<.5)return storm(s,0.);if(X.w>2.5)return storm(s,1.);if(X.w>1.5)return vec3(X.xy,X.z)+vec3(sin(T*1.7+s.x*30.)*26.,0.,0.);return X.xyz+vec3(0.,sin(T*1.1+X.x*.008)*2.5,sin(T*1.3+X.x*.011+s.y*2.)*6.);}
mat3 rot(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);}
void main(){float sp=.55,pr=clamp((P*(1.+sp)-sd.y*sp),0.,1.),e=pr*pr*(3.-2.*pr);e=mix(e,1.-pow(1.-pr,3.),.5);
 vec3 a=place(A,sd),b=place(B,sd),p=mix(a,b,e);float arc=sin(3.14159*e);p+=arc*vec3((sd.z-.5)*420.,(sd.x-.35)*260.,180.*sd.w+40.);
 float fa=A.w==1.?0.:1.,fb=B.w==1.?0.:1.,loose=max(mix(fa,fb,e),arc*.9);
 float s=mix(sz.x,sz.y,e);s*=1.+.0*K;vec3 an=vec3(sd.x*6.28+T*(.5+sd.z),sd.y*6.28+T*(.35+sd.w*.7),(sd.z-.5)*6.28+T*.2)*loose+(1.-loose)*vec3(sin(T*1.3+p.x*.012)*.16,cos(T*1.1+p.x*.01+sd.x*3.)*.30,(sd.z-.5)*.62);
 if(B.w==1.){vec2 d=p.xy-M.xy;float f=exp(-dot(d,d)/(70.*70.))*M.z*e;p.xy+=normalize(d+.001)*f*34.;p.z+=f*150.;an+=f*vec3(sd.x-.5,sd.y-.5,sd.z-.5)*3.;}
 vec3 l=vec3(q.x*.77,q.y,0.)*s;l.z=sin((q.y+.5)*2.6+sd.x*6.)*s*.13*loose;mat3 r=rot(an);vec3 w=p+r*l;vec3 n=r*normalize(vec3(0.,-cos((q.y+.5)*2.6+sd.x*6.)*.34*loose,1.));
 sh=.80+.20*abs(dot(n,normalize(vec3(.35,.55,.75))));float W=D-w.z;fog=smoothstep(200.,1500.,-p.z)*.72;if(W<60.)W=60.;px=s*D/W;
 burn=B.w==2.?smoothstep(.05,.75,pr):(A.w==2.?smoothstep(.75,.05,pr):0.);uv=q+.5;C=co;sdx=sd.x*91.7;gl_Position=vec4(w.x*D/(V.x*.5),w.y*D/(V.y*.5),(-(w.z)/3200.)*W,W);}`;
  const Fg=`#version 300 es
precision highp float;in vec2 uv;in vec4 C;in float sh,fog,burn,px;flat in float sdx;uniform sampler2D L;uniform vec3 BG;uniform float hasL;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+sdx)*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=vec3(1.,.992,.975);float d=smoothstep(9.,20.,px);
 vec2 u=vec2(uv.x,uv.y);vec2 b=(u-vec2(.10,.68))/vec2(.32,.246);bool in_=b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.;
 if(in_){vec3 k=C.rgb;if(C.a>=0.&&hasL>.5){vec2 g=vec2(mod(C.a,16.),floor(C.a/16.));vec4 t=texture(L,(g+vec2(b.x,1.-b.y)*.94+.03)/16.);k=mix(vec3(1.),t.rgb,t.a);}c=mix(c,k,mix(.42,1.,d));}
 float ln=0.;if(u.y<.58&&u.y>.12&&u.x>.10){float r=fract((u.y-.12)/.115);float row=floor((u.y-.12)/.115);ln=step(.35,r)*step(r,.72)*step(u.x,row<.5?.52:.90);}
 if(u.y>.74&&u.y<.84&&u.x>.5&&u.x<.88)ln=1.6;c=mix(c,vec3(.16,.13,.12),ln*mix(.10,.50,d)*.62);
 c*=sh;if(burn>0.){float n=ns(uv*4.5)*.62+ns(uv*11.)*.38;n=mix(n,uv.y,.35);float th=burn*1.15;if(n<th-.10)discard;c=mix(c,vec3(.09,.05,.04),smoothstep(th+.22,th,n));c=mix(c,vec3(1.,.86,.30),smoothstep(th-.02,th-.08,n)*.9);}
 c=mix(c,BG,fog);o=vec4(c,1.);}`;
  const sh=(t,x)=>{const o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
  const p=this.p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,Fg));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
  this.u={};for(const n of['V','T','P','K','M','L','BG','hasL'])this.u[n]=g.getUniformLocation(p,n);
  const q=[];for(let i=0;i<=4;i++)q.push(-.5,i/4-.5,.5,i/4-.5);this.nv=q.length/2;const buf=(l,d,n,dv,use)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,use||g.STATIC_DRAW);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,0,0);g.vertexAttribDivisor(l,dv);return b};
  buf(0,new Float32Array(q),2,0);buf(1,this.seed,4,1);this.bA=buf(2,this.from,4,1,g.DYNAMIC_DRAW);this.bB=buf(3,this.to,4,1,g.DYNAMIC_DRAW);this.bS=buf(4,this.size,2,1,g.DYNAMIC_DRAW);buf(5,this.col,4,1);
  g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);g.uniform1i(this.u.L,0);g.uniform1f(this.u.hasL,0);
  if(atlas){const im=new Image;im.onload=()=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.uniform1f(this.u.hasL,1)};im.src=atlas}
  this.bg=[1,.353,.122];this.resize()}
 base(i){const a=this.seed[i*4+2],b=(this.seed[i*4]*7919)%1;return (innerWidth<700?8:10)+(innerWidth<700?16:26)*Math.pow(b,5)+a*3}
 resize(){const d=Math.min(devicePixelRatio||1,innerWidth<700?2:1.75),r=this.cv.getBoundingClientRect();this.W=r.width;this.H=r.height;this.cv.width=r.width*d;this.cv.height=r.height*d;this.g.viewport(0,0,this.cv.width,this.cv.height)}
 prog(){return Math.min(1,Math.max(0,(this.time-this.t0)/this.dur))}
 // where a sheet is now, used for hover and for starting the next move
 storm(i,back){const s=this.seed,o=i*4,V=[this.W,this.H],T=this.time,a=6.2832*s[o]+T*(.10+.09*s[o+1]);let R=(.6+.7*s[o+2])*Math.max(V[0]*.5,430),y=(s[o+3]-.5)*V[1]*1.35+Math.sin(T*.6+s[o]*40)*16;R*=.86+.3*(y/V[1]+.5);const c=Math.cos(a),z=Math.sin(a);let f=Math.min(1,Math.max(0,(z+.1)/.8));f=f*f*(3-2*f);const yy=Math.sign(y+.01)*(.4*V[1]+.28*Math.abs(y));y=y+(yy-y)*f;let p=[c*R,y,z*Math.min(R,900)*.8-220];if(back)p=[p[0]*1.25,p[1]*1.15,p[2]-620];return p}
 at(i){const k=this.to[i*4+3];if(k===0||k===3)return this.storm(i,k===3);return[this.to[i*4],this.to[i*4+1],this.to[i*4+2]]}
 go(set){ // set(i) -> [x,y,z,kind,size]
  const pr=this.prog(),N=this.N;for(let i=0;i<N;i++){const o=i*4;if(pr>=.98){this.from.set(this.to.subarray(o,o+4),o);this.size[i*2]=this.size[i*2+1]}
    else if(pr>.02){const e=pr*pr*(3-2*pr),b=this.at(i),k=this.from[o+3],a=k===0||k===3?this.storm(i,k===3):[this.from[o],this.from[o+1],this.from[o+2]];this.from.set([a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e,1],o);this.size[i*2]+=(this.size[i*2+1]-this.size[i*2])*e}
    const n=set(i);this.to.set(n.slice(0,4),o);this.size[i*2+1]=n[4]||this.base(i)}
  const g=this.g;for(const[b,d]of[[this.bA,this.from],[this.bB,this.to],[this.bS,this.size]]){g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferSubData(g.ARRAY_BUFFER,0,d)}this.t0=this.time}
 storms(){this.go(()=>[0,0,0,0,0])}
 // text made of sheets: win = indexes that form it, lose = burnt, others go back
 spell(text,win,lose,box){const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),F='900 300px BS,sans-serif';x.font=F;const mt=x.measureText(text),up=mt.actualBoundingBoxAscent,dn=mt.actualBoundingBoxDescent,s=Math.min(box.w/mt.width,box.h/(up+dn)),w=Math.ceil(mt.width*s),h=Math.ceil((up+dn)*s);c.width=w;c.height=h;x.font=`900 ${300*s}px BS,sans-serif`;x.textBaseline='alphabetic';x.fillText(text,0,up*s);const px=x.getImageData(0,0,w,h).data;let ar=0;for(let i=3;i<px.length;i+=4)if(px[i]>127)ar++;
  const pts=st=>{const L=[];let r=0;for(let y=st*.5;y<h;y+=st,r++)for(let q=(r%2?.75:.35)*st*.8;q<w;q+=st*.8)if(px[((y|0)*w+(q|0))*4+3]>110)L.push([q,y]);return L};
  let st=Math.sqrt(ar/(.8*Math.max(1,win.length)));st=Math.max(st,5.5);let P=pts(st);for(let k=0;k<14&&P.length>win.length;k++){st*=1.03;P=pts(st)}
  P.sort((a,b)=>a[0]-b[0]+(this.R()-.5)*90);const slot=new Int32Array(this.N).fill(-1);const W2=win.slice();for(let i=W2.length-1;i>0;i--){const j=this.R()*(i+1)|0;[W2[i],W2[j]]=[W2[j],W2[i]]}P.forEach((p,k)=>{if(k<W2.length)slot[W2[k]]=k});const L=new Uint8Array(this.N);lose.forEach(i=>L[i]=1);
  this.go(i=>{const k=slot[i];if(k>=0)return[box.x-w/2+P[k][0]+(this.seed[i*4]-.5)*st*.35,box.y+h/2-P[k][1]+(this.seed[i*4+1]-.5)*st*.35,(this.seed[i*4+2]-.5)*26,1,st*1.5];if(L[i])return[(this.seed[i*4]-.5)*this.W*1.1,-this.H/2-160-this.seed[i*4+1]*200,(this.seed[i*4+2]-.7)*500,2,this.base(i)*1.25];return[0,0,0,3,0]});return{w,h}}
 pick(mx,my){let best=-1,bd=1e9;const X=mx-this.W/2,Y=this.H/2-my,D=1400;for(let i=0;i<this.N;i++){const k=this.to[i*4+3];if(k===2)continue;const p=this.at(i),W=D-p[2];if(W<80)continue;const f=D/W,r=Math.max(9,this.size[i*2+1]*f*.62),dx=p[0]*f-X,dy=p[1]*f-Y,d=dx*dx+dy*dy;if(d<r*r){const v=d-p[2]*4;if(v<bd){bd=v;best=i}}}return best}
 draw(dt){this.time+=dt;const g=this.g,u=this.u;g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform2f(u.V,this.W,this.H);g.uniform1f(u.T,this.time);g.uniform1f(u.P,this.prog());g.uniform3f(u.M,this.m[0],this.m[1],1);g.uniform3f(u.BG,...this.bg);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,this.nv,this.N)}
}
