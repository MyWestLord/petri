// picture frames
const FR={gold:['#8C5A10','#FFE08A','#C98A1D','#FFF3C0','#A9701A'],black:['#0D0B12','#4A4357','#1C1826','#6A6178','#0D0B12'],white:['#D9D3C8','#FFFFFF','#EFEBE3','#FFFFFF','#CFC8BC'],pink:['#B01E63','#FF9ACB','#EA3E90','#FFD0E6','#9C1756']};
function paintFrame(c,x,y,w,h,t,k){const p=FR[k];const side=(pts,x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);[0,.22,.5,.72,1].forEach((s,i)=>g.addColorStop(s,p[i]));c.fillStyle=g;c.beginPath();pts.forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));c.closePath();c.fill()};
 c.save();c.shadowColor='#0008';c.shadowBlur=t*1.2;c.shadowOffsetY=t*.7;c.fillStyle=p[2];c.fillRect(x,y,w,h);c.restore();
 side([[x,y],[x+w,y],[x+w-t,y+t],[x+t,y+t]],0,y,0,y+t);side([[x,y+h],[x+w,y+h],[x+w-t,y+h-t],[x+t,y+h-t]],0,y+h,0,y+h-t);side([[x,y],[x+t,y+t],[x+t,y+h-t],[x,y+h]],x,0,x+t,0);side([[x+w,y],[x+w-t,y+t],[x+w-t,y+h-t],[x+w,y+h]],x+w,0,x+w-t,0);
 c.strokeStyle='#0005';c.lineWidth=t*.08;c.strokeRect(x+t,y+t,w-2*t,h-2*t)}
