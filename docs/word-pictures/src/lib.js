// 100x100 の絵を短く書くための道具。c/e/r/p/l/t = 粘土の質感つき、_c など = 平らな色（顔・模様用）
const W='#f8f2ea',C='#f2dfc6',R='#d96c62',P='#eda3b0',O='#eaa24a',Y='#f5cc62',G='#7fb67a',D='#5a8a63',T='#6fb8a8',B='#78a8d6',L='#bfd9f0',N='#5f76a8',V='#9c88cc',U='#cabdea',M='#b08763',H='#75594d',K='#4d434c',S='#f4d0b0',A='#a4afbe',Z='#dbe1e9',X='#8a6148';
const PI=Math.PI;
const rot=(a,x,y)=>a?` transform="rotate(${a} ${x} ${y})"`:'';
const _c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const _e=(x,y,a,b,f,q)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${rot(q,x,y)}/>`;
const _r=(x,y,w,h,q,f,a)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${rot(a,x+w/2,y+h/2)}/>`;
const _p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const _l=(d,f,w)=>w<.2?'':`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const _t=(s,x,y,z,f,a)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f||K}" text-anchor="middle" font-family="'Zen Maru Gothic','Noto Sans CJK JP',sans-serif" font-weight="900"${rot(a,x,y)}>${s}</text>`;
const k=s=>`<g filter="url(#clay)">${s}</g>`, ks=s=>`<g filter="url(#clayS)">${s}</g>`;
const u=(...a)=>k(a.join(''));                    // いくつかの形を1つの粘土に
const c=(...a)=>k(_c(...a)),e=(...a)=>k(_e(...a)),r=(...a)=>k(_r(...a)),p=(...a)=>k(_p(...a)),l=(...a)=>k(_l(...a)),t=(...a)=>ks(_t(...a));
const g=(x,y,s,a,...q)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${a})">${q.join('')}</g>`;
const op=(o,...q)=>`<g opacity="${o}">${q.join('')}</g>`;
const star=(x,y,R1,f=Y,n=5,q=.48,a=-90)=>{let d='';for(let i=0;i<n*2;i++){const rr=i%2?R1*q:R1,z=(a+i*180/n)*PI/180;d+=(i?'L':'M')+(x+rr*Math.cos(z)).toFixed(1)+' '+(y+rr*Math.sin(z)).toFixed(1);}return k(`<path d="${d}Z" fill="${f}" stroke="${f}" stroke-width="${R1*.18}" stroke-linejoin="round"/>`);};
const heart=(x,y,s,f)=>p(`M${x} ${y+s*.9}C${x-s*1.5} ${y-s*.1} ${x-s*.9} ${y-s*1.1} ${x} ${y-s*.35}C${x+s*.9} ${y-s*1.1} ${x+s*1.5} ${y-s*.1} ${x} ${y+s*.9}Z`,f);
const drop=(x,y,s,f)=>p(`M${x} ${y-s}C${x+s*.5} ${y-s*.3} ${x+s*.75} ${y} ${x+s*.75} ${y+s*.35}A${s*.75} ${s*.7} 0 0 1 ${x-s*.75} ${y+s*.35}C${x-s*.75} ${y} ${x-s*.5} ${y-s*.3} ${x} ${y-s}Z`,f);
const sakura=(x,y,s,f=P,m=Y)=>{let q='';for(let i=0;i<5;i++){const T=(a,b)=>{const z=(i*72)*PI/180,X=a*s,Y0=b*s;return (x+X*Math.cos(z)-Y0*Math.sin(z)).toFixed(1)+' '+(y+X*Math.sin(z)+Y0*Math.cos(z)).toFixed(1);};q+=p(`M${T(0,0)}C${T(-.62,-.32)} ${T(-.56,-.98)} ${T(-.17,-1)}L${T(0,-.8)}L${T(.17,-1)}C${T(.56,-.98)} ${T(.62,-.32)} ${T(0,0)}Z`,f);}return q+c(x,y,s*.19,m);};
const flower=(x,y,s,f,m=Y,n=6)=>{let q='';for(let i=0;i<n;i++){const z=i*2*PI/n;q+=_c(x+Math.cos(z)*s*.6,y+Math.sin(z)*s*.6,s*.42,f);}return k(q)+c(x,y,s*.34,m);};
const cloud=(x,y,s,f=W)=>u(_c(x-s*.55,y+s*.1,s*.38,f),_c(x-s*.05,y-s*.2,s*.52,f),_c(x+s*.55,y+s*.08,s*.4,f),_r(x-s*.9,y,s*1.82,s*.48,s*.24,f));
const sun=(x,y,s,f=O,f2=Y)=>{let q='';for(let i=0;i<8;i++){const z=i*PI/4;q+=_l(`M${x+Math.cos(z)*s*1.4} ${y+Math.sin(z)*s*1.4}L${x+Math.cos(z)*s*1.75} ${y+Math.sin(z)*s*1.75}`,f2,s*.32);}return k(q)+c(x,y,s,f);};
const moon=(x,y,s,f=Y)=>p(`M${x+s*.25} ${y-s}A${s} ${s} 0 1 0 ${x+s} ${y+s*.35}A${s*.82} ${s*.82} 0 0 1 ${x+s*.25} ${y-s}Z`,f);
const leaf=(x,y,s,f,a=0)=>k(`<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y-s}C${x+s*.8} ${y-s*.4} ${x+s*.7} ${y+s*.6} ${x} ${y+s}C${x-s*.7} ${y+s*.6} ${x-s*.8} ${y-s*.4} ${x} ${y-s}Z" fill="${f}"/>`)+`<g${rot(a,x,y)}>${_l(`M${x} ${y-s*.5}V${y+s*.8}`,'#0002',s*.1)}</g>`;
const momiji=(x,y,s,f=R)=>{let q='';[-112,-74,-37,0,37,74,112].forEach((a,i)=>{const h=[.62,.86,.98,1.05,.98,.86,.62][i]*s;q+=`<path transform="rotate(${a} ${x} ${y})" d="M${x-s*.23} ${y-s*.24}L${x} ${y-h}L${x+s*.23} ${y-s*.24}L${x} ${y+s*.1}L${x-s*.23} ${y-s*.24}Z" fill="${f}" stroke="${f}" stroke-width="${s*.07}" stroke-linejoin="round"/>`;});return l(`M${x} ${y}V${y+s*.75}`,M,s*.12)+k(q);};
const arrow=(x1,y1,x2,y2,f=O,w=7)=>{if(w<.2)return'';const a=Math.atan2(y2-y1,x2-x1),h=w*1.5,q=(z)=>`${x2+Math.cos(a+z)*h} ${y2+Math.sin(a+z)*h}`;return k(_l(`M${x1} ${y1}L${x2} ${y2}`,f,w)+_l(`M${q(2.4)}L${x2} ${y2}L${q(-2.4)}`,f,w));};
const arc=(d,ex,ey,a,f=O,w=6)=>{const h=w*1.7,z=a*PI/180,q=b=>`${ex+Math.cos(z+b)*h} ${ey+Math.sin(z+b)*h}`;return k(_l(d,f,w)+_l(`M${q(2.4)}L${ex} ${ey}L${q(-2.4)}`,f,w));};
const loop=(x,y,s,f=T,w=6)=>arc(`M${x-s} ${y}A${s} ${s} 0 0 1 ${x+s*.75} ${y-s*.66}`,x+s*.8,y-s*.6,60,f,w)+arc(`M${x+s} ${y}A${s} ${s} 0 0 1 ${x-s*.75} ${y+s*.66}`,x-s*.8,y+s*.6,240,f,w);
const spark=(x,y,s,f=Y)=>star(x,y,s,f,4,.36);
const bubble=(x,y,w,h,f=W,tail=-1)=>u(_r(x,y,w,h,Math.min(w,h)*.38,f),_p(tail<0?`M${x+w*.2} ${y+h*.8}L${x+w*.1} ${y+h*1.28}L${x+w*.5} ${y+h*.9}Z`:`M${x+w*.8} ${y+h*.8}L${x+w*.9} ${y+h*1.28}L${x+w*.5} ${y+h*.9}Z`,f));
const steam=(x,y,s=1,f=Z)=>op(.85,l(`M${x} ${y}q${-5*s} ${-6*s} 0 ${-11*s}t0 ${-10*s}`,f,3.4*s));
const zzz=(x,y,f=U)=>t('z',x,y,17,f)+t('z',x+11,y-11,13,f)+t('z',x+19,y-20,9,f);
const shade=(...q)=>op(.35,...q);
// ---- 顔 ----
const face=(x,y,s,ex='smile')=>{const E=9*s,ey=y+1*s,my=y+9.5*s,w=2.6*s;const dot=(f=K)=>_e(x-E,ey,2.7*s,3.3*s,f)+_e(x+E,ey,2.7*s,3.3*s,f);
 const cl=(d=1)=>_l(`M${x-E-4*s} ${ey+1*s*d}q${4*s} ${-5*s*d} ${8*s} 0M${x+E-4*s} ${ey+1*s*d}q${4*s} ${-5*s*d} ${8*s} 0`,K,w);
 const flat=()=>_l(`M${x-E-4*s} ${ey}h${8*s}M${x+E-4*s} ${ey}h${8*s}`,K,w);
 const sm=(d=1,q=5)=>_l(`M${x-q*s} ${my}q${q*s} ${5*s*d} ${2*q*s} 0`,K,w);
 const open=(f='#c95560')=>_p(`M${x-7*s} ${my-2*s}h${14*s}q${-1*s} ${10*s} ${-7*s} ${10*s}t${-7*s} ${-10*s}Z`,f);
 const brow=(a)=>_l(`M${x-E-4*s} ${ey-(8-a)*s}L${x-E+4*s} ${ey-(8+a)*s}M${x+E+4*s} ${ey-(8-a)*s}L${x+E-4*s} ${ey-(8+a)*s}`,K,w*.9);
 const bl=_e(x-E-5*s,my-3*s,3.6*s,2.3*s,'#ef9a94a0')+_e(x+E+5*s,my-3*s,3.6*s,2.3*s,'#ef9a94a0');
 const wave=_l(`M${x-7*s} ${my+2*s}q${3.5*s} ${-5*s} ${7*s} 0t${7*s} 0`,K,w);
 const F={smile:()=>bl+dot()+sm(),happy:()=>bl+cl()+open(),grin:()=>bl+dot()+open(),calm:()=>bl+cl(-1)+sm(),sad:()=>dot()+brow(2)+sm(-1),cry:()=>brow(2)+cl(-1)+_p(`M${x-5*s} ${my+3*s}q${5*s} ${-7*s} ${10*s} 0Z`,'#c95560')+drop(x-E-2*s,ey+9*s,4*s,B)+drop(x+E+2*s,ey+12*s,4*s,B),
 angry:()=>brow(-3)+dot()+sm(-1,6),rage:()=>brow(-3)+dot()+_r(x-7*s,my-2*s,14*s,6*s,2*s,W)+_l(`M${x-2.4*s} ${my-2*s}v${6*s}M${x+2.4*s} ${my-2*s}v${6*s}`,A,1.1*s),wow:()=>_c(x-E,ey,4.6*s,W)+_c(x+E,ey,4.6*s,W)+_c(x-E,ey,2.4*s,K)+_c(x+E,ey,2.4*s,K)+_e(x,my+2*s,4*s,5.4*s,'#c95560'),
 sleep:()=>bl+cl(-1)+_e(x,my+1*s,2.6*s,2*s,'#c95560'),sleepy:()=>flat()+_e(x,my+2*s,4*s,4.6*s,'#c95560')+drop(x+E+5*s,ey+4*s,2.6*s,B),flat:()=>dot()+_l(`M${x-5*s} ${my+1*s}h${10*s}`,K,w),bored:()=>flat()+_l(`M${x-5*s} ${my+1*s}h${10*s}`,K,w),
 love:()=>bl+heart(x-E,ey,4.6*s,R)+heart(x+E,ey,4.6*s,R)+open(),star:()=>bl+star(x-E,ey,5*s,O)+star(x+E,ey,5*s,O)+open(),shy:()=>_e(x-E-3*s,my-3*s,6*s,3.6*s,'#ea7f7fb0')+_e(x+E+3*s,my-3*s,6*s,3.6*s,'#ea7f7fb0')+dot()+wave,
 nerv:()=>brow(2)+dot()+wave+drop(x+E+7*s,ey-5*s,3.6*s,B),pain:()=>_l(`M${x-E-3.5*s} ${ey-3*s}l${6*s} ${3*s}l${-6*s} ${3*s}M${x+E+3.5*s} ${ey-3*s}l${-6*s} ${3*s}l${6*s} ${3*s}`,K,w)+wave,sick:()=>brow(2)+flat()+wave,
 dizzy:()=>_l(`M${x-E-3*s} ${ey-3*s}l${6*s} ${6*s}m0 ${-6*s}l${-6*s} ${6*s}M${x+E-3*s} ${ey-3*s}l${6*s} ${6*s}m0 ${-6*s}l${-6*s} ${6*s}`,K,w)+wave,yuck:()=>_l(`M${x-E-3.5*s} ${ey-3*s}l${6*s} ${3*s}l${-6*s} ${3*s}M${x+E+3.5*s} ${ey-3*s}l${-6*s} ${3*s}l${6*s} ${3*s}`,K,w)+_l(`M${x-5*s} ${my}h${10*s}`,K,w)+_e(x+1*s,my+3*s,3*s,4*s,'#e07a82'),
 wink:()=>bl+_e(x-E,ey,2.7*s,3.3*s,K)+_l(`M${x+E-4*s} ${ey+1*s}q${4*s} ${-5*s} ${8*s} 0`,K,w)+sm(),side:()=>_c(x-E+1.6*s,ey,2.7*s,K)+_c(x+E+1.6*s,ey,2.7*s,K)+_l(`M${x-3*s} ${my+1*s}l${8*s} ${-1.5*s}`,K,w)+brow(-1),think:()=>_c(x-E+1*s,ey-1.6*s,2.7*s,K)+_c(x+E+1*s,ey-1.6*s,2.7*s,K)+_l(`M${x-3*s} ${my+1*s}h${7*s}`,K,w),
 cool:()=>_r(x-E-6*s,ey-4*s,12*s,8*s,3*s,K)+_r(x+E-6*s,ey-4*s,12*s,8*s,3*s,K)+_l(`M${x-4*s} ${ey-2*s}h${8*s}`,K,w)+sm(),mask:()=>dot()+_r(x-11*s,my-6*s,22*s,14*s,5*s,W)+_l(`M${x-8*s} ${my-1*s}h${16*s}M${x-8*s} ${my+3*s}h${16*s}`,Z,1.4*s),tear:()=>bl+dot()+brow(2)+sm()+drop(x-E,ey+8*s,3.4*s,B),yum:()=>bl+cl()+sm(1,6)+_e(x+4*s,my+4*s,2.8*s,3.4*s,'#e07a82'),none:()=>''};return (F[ex]||F.smile)();};
// ---- あたま（かみがた）： s=1 で 半径20 ----
const head=(x,y,s,o={})=>{const {h='short',hc=H,ex='smile',sk=S}=o,q=20*s;let back='',front='';
 const lk=(h==='long'||h==='bob')?(H1=>u(_r(x-q*1.34,y-q*.8,q*.8,H1,q*.36,hc),_r(x+q*.54,y-q*.8,q*.8,H1,q*.36,hc),_e(x,y-q*.45,q*1.3,q*.85,hc)))(h==='long'?q*2.35:q*1.62):'';back=lk;if(h==='bun')back=c(x,y-q*1.22,q*.45,hc);if(h==='pig')back=c(x-q*1.2,y+q*.15,q*.42,hc)+c(x+q*1.2,y+q*.15,q*.42,hc);if(h==='pony')back=e(x+q*1.1,y+q*.1,q*.34,q*.8,hc,-18);
 const cap=p(`M${x-q*1.08} ${y+q*.05}C${x-q*1.25} ${y-q*1.35} ${x+q*1.25} ${y-q*1.35} ${x+q*1.08} ${y+q*.05}C${x+q*.8} ${y-q*.35} ${x+q*.35} ${y-q*.55} ${x-q*.1} ${y-q*.6}C${x-q*.5} ${y-q*.5} ${x-q*.9} ${y-q*.3} ${x-q*1.08} ${y+q*.05}Z`,hc);
 const bw=lk?1.2:1.1,bang=p(`M${x-q*bw} ${y+q*.3}C${x-q*1.38} ${y-q*1.42} ${x+q*1.38} ${y-q*1.42} ${x+q*bw} ${y+q*.3}C${x+q*.95} ${y-q*.2} ${x+q*.8} ${y-q*.38} ${x+q*.6} ${y-q*.4}H${x-q*.6}C${x-q*.8} ${y-q*.38} ${x-q*.95} ${y-q*.2} ${x-q*bw} ${y+q*.3}Z`,hc);
 if(['long','bob','pig'].includes(h))front=bang;else if(h==='none')front='';else if(h==='bald')front=c(x-q*.98,y-q*.05,q*.26,hc)+c(x+q*.98,y-q*.05,q*.26,hc);else if(h==='baby')front=l(`M${x} ${y-q*.95}q${q*.35} ${-q*.4} ${q*.05} ${-q*.5}`,hc,q*.16);else front=cap;
 return back+(lk?'':c(x-q*.98,y+q*.15,q*.2,sk)+c(x+q*.98,y+q*.15,q*.2,sk))+c(x,y,q,sk)+face(x,y+q*.12,s*.92,ex)+front;};
// 上半身： 頭の中心 (x,y)
const bust=(x,y,s,o={})=>{const q=20*s,f=o.sh||B;return p(`M${x-q*1.45} ${y+q*2.55}C${x-q*1.5} ${y+q*1.35} ${x-q*.8} ${y+q*1.02} ${x} ${y+q*1.02}S${x+q*1.5} ${y+q*1.35} ${x+q*1.45} ${y+q*2.55}Q${x+q*1.4} ${y+q*2.75} ${x+q*1.2} ${y+q*2.75}H${x-q*1.2}Q${x-q*1.4} ${y+q*2.75} ${x-q*1.45} ${y+q*2.55}Z`,f)+(o.in||'')+head(x,y,s,o);};
// からだ全体： 頭[x,y] 腰[x,y] 腕A/B 足A/B は "x,y x,y"
const fig=(o)=>{const [hx,hy]=o.h,[bx,by]=o.b,s=o.s||.55,q=20*s,d=Math.hypot(bx-hx,by-hy)||1,sx=hx+(bx-hx)/d*(q+3.5),sy=hy+(by-hy)/d*(q+3.5),sh=o.sh||B,pt=o.pt||N,w=o.w||7;
 const limb=(a,f,end,ew)=>{if(!a)return'';const P0=a.trim().split(/\s+/).map(z=>z.split(',').map(Number)),z=P0[P0.length-1];return l(`M${f===pt?bx+' '+by:sx+' '+(sy+2)}`+P0.map(v=>`L${v[0]} ${v[1]}`).join(''),f,w)+c(z[0],z[1],ew,end);};
 return (o.back||'')+limb(o.a2,sh,S,w*.56)+limb(o.l2,pt,H,w*.62)+limb(o.l1,pt,H,w*.62)+l(`M${sx} ${sy+3}L${bx} ${by-1}`,sh,o.tw||15)+(o.mid||'')+head(hx,hy,s,{h:o.hs,hc:o.hc,ex:o.ex})+limb(o.a1,sh,S,w*.56)+(o.front||'');};
// ---- よく使う小物 ----
const cal=(top=R,body='',o={})=>r(14,18,72,70,12,W)+u(_r(14,18,72,20,10,top),_r(14,28,72,10,0,top))+r(28,10,8,16,4,A)+r(64,10,8,16,4,A)+body;
const clock=(hh,mm,f=T,x=50,y=50,s=1,sec='')=>{const a=(hh%12+mm/60)*30-90,b=mm*6-90,z=q=>q*PI/180;let q='';for(let i=0;i<12;i++){const w=z(i*30);q+=_c(x+Math.cos(w)*28*s,y+Math.sin(w)*28*s,(i%3?1.5:2.6)*s,A);}return c(x,y,40*s,f)+c(x,y,33*s,W)+sec+q+l(`M${x} ${y}L${x+Math.cos(z(b))*25*s} ${y+Math.sin(z(b))*25*s}`,N,4*s)+l(`M${x} ${y}L${x+Math.cos(z(a))*16*s} ${y+Math.sin(z(a))*16*s}`,R,5.5*s)+c(x,y,3.6*s,K);};
const sector=(x,y,q,a,b,f)=>{const z=v=>(v-90)*PI/180;return _p(`M${x} ${y}L${x+q*Math.cos(z(a))} ${y+q*Math.sin(z(a))}A${q} ${q} 0 ${b-a>180?1:0} 1 ${x+q*Math.cos(z(b))} ${y+q*Math.sin(z(b))}Z`,f);};
const phone=(x,y,w,h,scr=L,a=0,f=N)=>`<g${rot(a,x+w/2,y+h/2)}>`+r(x,y,w,h,w*.18,f)+_r(x+w*.09,y+h*.07,w*.82,h*.86,w*.1,scr)+'</g>';
const pinM=(x,y,s,f=R)=>p(`M${x} ${y+s*1.5}C${x-s*.4} ${y+s*.8} ${x-s} ${y+s*.5} ${x-s} ${y-s*.1}A${s} ${s} 0 0 1 ${x+s} ${y-s*.1}C${x+s} ${y+s*.5} ${x+s*.4} ${y+s*.8} ${x} ${y+s*1.5}Z`,f)+c(x,y-s*.1,s*.4,W);
const coin=(x,y,s,f=Y,tx='¥')=>c(x,y,s,f)+_c(x,y,s*.76,'#0000000f')+(tx?t(tx,x,y+s*.42,s*1.15,M):'');
const bill=(x,y,w,h,f=G,a=0)=>`<g${rot(a,x+w/2,y+h/2)}>`+r(x,y,w,h,4,f)+_c(x+w/2,y+h/2,h*.3,'#ffffff80')+_t('¥',x+w/2,y+h/2+h*.17,h*.46,D)+'</g>';
const qm=(x,y,z,f=V)=>t('?',x,y,z,f), xmark=(x,y,s,f=R,w=8)=>l(`M${x-s} ${y-s}L${x+s} ${y+s}M${x+s} ${y-s}L${x-s} ${y+s}`,f,w), check=(x,y,s,f=G,w=9)=>l(`M${x-s} ${y}L${x-s*.25} ${y+s*.75}L${x+s} ${y-s*.75}`,f,w);
const speed=(x,y,f=L)=>l(`M${x} ${y}h14M${x-5} ${y+11}h14M${x} ${y+22}h14`,f,4);
const bowl=(x,y,w,f,in_)=>e(x,y,w,w*.26,W)+(in_||'')+p(`M${x-w} ${y}A${w} ${w*.26} 0 0 0 ${x+w} ${y}C${x+w} ${y+w*.62} ${x+w*.5} ${y+w*.88} ${x} ${y+w*.88}S${x-w} ${y+w*.62} ${x-w} ${y}Z`,f)+r(x-w*.42,y+w*.8,w*.84,w*.17,3,f);
const house=(x,y,s,wall=C,roof=R,door=M)=>r(x-s*.72,y-s*.1,s*1.44,s*1.05,s*.1,wall)+k(`<path d="M${x-s} ${y}L${x} ${y-s*.85}L${x+s} ${y}Z" fill="${roof}" stroke="${roof}" stroke-width="${s*.18}" stroke-linejoin="round"/>`)+r(x-s*.2,y+s*.35,s*.4,s*.6,s*.08,door);
const build=(sign,sg,body='',wall=C)=>r(14,30,72,58,6,wall)+r(9,18,82,20,7,sg)+(sign?t(sign,50,34,15,W):'')+body;
const awn=(y,a,b)=>{let q='';for(let i=0;i<6;i++)q+=_p(`M${12+i*12.7} ${y}h12.7v12a6.35 6.35 0 0 1 -12.7 0Z`,i%2?b:a);return k(q);};
const wave=(y,f)=>p(`M6 ${y}q11 -9 22 0t22 0t22 0t22 0V88Q94 94 88 94H12Q6 94 6 88Z`,f);
const tree=(x,y,s,f=G)=>r(x-s*.13,y,s*.26,s*.9,s*.1,M)+u(_c(x-s*.4,y-s*.1,s*.42,f),_c(x+s*.4,y-s*.1,s*.42,f),_c(x,y-s*.5,s*.55,f),_c(x,y,s*.4,f));
const pine=(x,y,s,f=D)=>r(x-s*.1,y+s*.5,s*.2,s*.4,2,M)+['.95,.6','.75,.15','.55,-.3'].map(v=>{const [w,h]=v.split(',').map(Number);return k(`<path d="M${x-s*w*.62} ${y+s*h}L${x} ${y+s*(h-.62)}L${x+s*w*.62} ${y+s*h}Z" fill="${f}" stroke="${f}" stroke-width="${s*.12}" stroke-linejoin="round"/>`);}).join('');
const ART=[];
// id, かな, 英語（コースのキー）, 絵, ほかに使えるキー
let CAT='';const cat=x=>{CAT=x;};
const a=(id,ja,en,svg,al=[])=>ART.push({id,ja,en,al,cat:CAT,svg});
const DEFS=`<filter id="clay" filterUnits="userSpaceOnUse" x="-62" y="-62" width="224" height="224" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="2.1" result="b"/>
<feDiffuseLighting in="b" surfaceScale="4.6" diffuseConstant="1.19" lighting-color="#fff" result="d"><feDistantLight azimuth="238" elevation="57"/></feDiffuseLighting>
<feComponentTransfer in="d" result="d2"><feFuncR type="linear" slope=".6" intercept=".41"/><feFuncG type="linear" slope=".66" intercept=".35"/><feFuncB type="linear" slope=".6" intercept=".41"/></feComponentTransfer>
<feBlend in="SourceGraphic" in2="d2" mode="multiply" result="m"/>
<feSpecularLighting in="b" surfaceScale="3.6" specularConstant=".5" specularExponent="20" lighting-color="#fff" result="s"><feDistantLight azimuth="236" elevation="42"/></feSpecularLighting>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".55" result="x"/><feComposite in="x" in2="SourceAlpha" operator="in" result="y"/>
<feDropShadow in="SourceAlpha" dx=".7" dy="1.3" stdDeviation="1.1" flood-color="#2b2030" flood-opacity=".3" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="y"/></feMerge></filter>
<filter id="clayS" filterUnits="userSpaceOnUse" x="-62" y="-62" width="224" height="224" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation=".7" result="b"/><feDiffuseLighting in="b" surfaceScale="1.5" diffuseConstant="1.19" lighting-color="#fff" result="d"><feDistantLight azimuth="238" elevation="57"/></feDiffuseLighting>
<feBlend in="SourceGraphic" in2="d" mode="multiply" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>`;
