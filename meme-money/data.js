// What a million views pays, in dollars. Reported ranges, checked in December 2026. Only YouTube's 45/55 split and the entry rules are official.
const CUT=Date.UTC(2027,1,1,8),LATE=()=>Date.now()>=CUT;
const F=[
{id:'youtube',n:'YouTube',t:'youtube',c:'#E00F0F',lo:2000,hi:10000,rot:-2,u:'https://support.google.com/youtube/answer/72857',q:()=>LATE()?['r_1k','r_yt2','r_18g']:['r_1k','r_yt1','r_18g'],w:'w_yt'},
{id:'tiktok',n:'TikTok',t:'tiktok',c:'#101018',lo:400,hi:1000,rot:1.4,u:'https://www.tiktok.com/support/faq_detail?id=7581821550694013452',q:()=>['r_10k','r_tt','r_1m','r_18'],w:'w_tt'},
{id:'snapchat',n:'Snapchat',t:'snapchat',c:'#8A7600',lo:100,hi:300,rot:-1.2,u:'https://help.snapchat.com/hc/en-us/articles/5909152630420-Creator-Rewards-FAQ',q:()=>['r_50k','r_sn','r_30s'],w:'w_sn'},
{id:'facebook',n:'Facebook',t:'facebook',c:'#0866FF',lo:20,hi:200,rot:1.8,u:'https://www.facebook.com/business/help/1049081556813520',q:()=>['r_inv','r_orig'],w:'w_fb'},
{id:'x',n:'X',t:'xw',c:'#2B2F36',lo:8,hi:12,rot:-1.6,u:'https://help.x.com/',q:()=>['r_prem','r_500','r_xv'],w:'w_x'},
{id:'instagram',n:'Instagram',t:'instagram',c:'#D3166F',lo:0,hi:0,rot:2,u:'https://creators.instagram.com/bonuses',q:()=>['r_inv','r_5m','r_uskr'],w:'w_ig'}];
// views are rounded down, so they are true for a while
const LEG=[['Baby Shark','XqZsoesa55w',16e9],['Gangnam Style','9bZkp7q19f0',5e9],['Crazy Frog','k85mRPqvMbE',4e9],['Rickroll','dQw4w9WgXcQ',1.5e9],['The Fox','jofNR_WkoCE',1e9],['Me at the zoo','jNQXAC9IVRw',3e8],['Nyan Cat','2yJgwwDcgV8',2e8],['Charlie the Unicorn','CsGYh8AacgY',5e7]];
const KIT=[['k_cut','CapCut Pro','capcutw',19.99,'DaVinci Resolve','davinci','https://www.blackmagicdesign.com/products/davinciresolve'],['k_pic','Photoshop','photoshop',22.99,'GIMP','gimp','https://www.gimp.org/'],['k_txt','Canva Pro','canva',15,'Canva Free','canva','https://www.canva.com/free/'],['k_snd','Adobe Audition','adobe',22.99,'Audacity','audacity','https://www.audacityteam.org/'],['k_stk','Adobe Stock','adobe',29.99,'Pexels','pexels','https://www.pexels.com/videos/']];
const ALSO=[['Unsplash','unsplash','https://unsplash.com/'],['Pixabay','pixabay','https://pixabay.com/sound-effects/'],['GIPHY','giphy','https://giphy.com/'],['OBS','obs','https://obsproject.com/'],['Blender','blender','https://www.blender.org/']];
