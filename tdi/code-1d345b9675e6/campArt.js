// Stage painting in logical coordinates, with separate animations for each set.
const campArt=(()=>{
 let c
 const {sin,cos,PI}=Math, clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const box=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)}
 const oval=(x,y,w,h,fill)=>{c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()}
 function path(color,width,...a){
   c.beginPath();c.moveTo(a[0],a[1])
   for(let j=2;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
   if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
   else{c.closePath();c.fillStyle=color;c.fill()}
 }
 const poly=(...a)=>path(a.shift(),0,...a)
 function gradient(x,y,X,Y,...colors){
   const g=c.createLinearGradient(x,y,X,Y)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   return g
 }
 const fade=(a,b,...s)=>gradient(0,a,0,b,...s)
 function light(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffb30000');oval(x,y,r,r,g)
 }
 const at=(x,y,s,fn)=>{c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
 function fir(x,y,h,fill){
   at(x,y,h/100,()=>{
     box(-1.6,-95,3.2,96,fill)
     for(let i=0;i<5;i++){
       let v=i*14-102,w=7+2.7*i
       poly(fill,0,v,-w,v+32,-w*.46,v+29,-w*.7,v+34,0,v+30,w,v+33,w*.62,v+26,w*.76,v+27)
     }
   })
 }
 function board(x,y,w,h,n){
   box(x,y,w,h,gradient(x,y,x+w,y,['#69372a','#7f402c','#713426','#8f5134'][n%4],'#552930'))
   box(x,y,4,h,'#301927');box(x+5,y,3,h,'#d08850')
   for(let i=0;i<6;i++)box(x+w*(.08+i*.16),y+(i*79+n*51)%250,1+i%3,h*.69,'#33162a4d')
   const u=x+w*.39,v=y+87+n*41%350
   oval(u,v,10,26,'#341d2980');oval(u-2,v,6,19,'#9b5233');oval(u,v,3,14,'#48232b')
 }
 function plank(x,y,w,h){
   box(x,y,w,h,fade(y,y+h,'#b36333','#63372b','#49232c'))
   box(x,y,w,4,'#ffc075');box(x,y+h-5,w,5,'#301a24')
   for(let i of [x+12,x+w-12])oval(i,y+h/2,4,4,'#291622')
 }
 function bunks(x){
   at(x,0,1,()=>{
     for(let y of [320,630]){
       box(-8,y-51,520,55,'#eed0a0')
       box(45,y-78,128,45,'#ffebc5')
       box(178,y-56,316,102,fade(y-53,y+29,'#4e9486','#194954'))
       for(let j=0;j<7;j++)box(185+j*45,y-56,13,91,'#b2d8ab46')
       plank(-5,y,520,45)
       plank(-5,y-132,520,35)
     }
     for(const a of [-20,493,348,450])board(a,a<300||a>490?123:300,34,720,3)
     for(let j=0;j<6;j++)plank(342,344+75*j,147,19)
   })
 }
 function lamp(x,y,w){
   path('#331e25',6,x,0,x,y)
   oval(x,y+21,26,31,'#ffefa9')
   poly('#123e41',x-24,y-37,x+24,y-37,x+w,y+15,x-w,y+15)
   box(x-w,y+13,2*w,6,'#efae52')
   light(x,y+42,202,'#ffb94194')
 }
 function lightAt(label){
   const hour=Number(label?.match(/(\d\d):\d\d/)?.[1]??18)
   return hour<6||hour>=20?'night':hour<16?'day':'sunset'
 }
 function room(kind,sky){
   const bg=Object.assign(document.createElement('canvas'),{width:1600,height:900})
   c=bg.getContext('2d')
   for(let i=0;i<17;i++)board(i*100,0,100,900,i)
   plank(0,40,1600,68);plank(0,693,1600,58)
   box(0,750,1600,150,fade(750,900,'#321f27','#8c5037'))
   for(let i=0;i<15;i++)path('#3e2124',5,i*113,750,i*143-220,900)
   if(kind==='vote'){
     for(let i=0;i<24;i++){
       const x=69*i-11
       box(x,0,70,900,gradient(x,0,x+72,0,'#2d1226','#8c2336','#aa3439','#521528','#300f21'))
       poly('#2b0f232e',x,25,x+52,30,x+14,891)
     }
     plank(0,51,1600,41);plank(0,596,1600,74)
     for(let j=0;j<20;j++)oval(80*j+31,72,8,8,'#ffc079')
     lamp(1160,87,121);lamp(345,79,90)
     light(1160,238,445,'#ffa036a6')
     box(0,0,1600,900,gradient(0,0,1600,0,'#230d25b8','#2b0d2388','#24102900','#29102480'))
   }else if(kind==='booth'){
     for(const x of [126,1410])board(x,0,57,900,2)
     plank(136,588,1304,34)
     box(186,612,1222,23,'#2b1721')
     at(402,284,1,()=>{
       const g=fade(-134,106,'#7bd8e6','#fff398')
       oval(0,0,101,107,'#2a1923')
       oval(0,0,94,100,g)
       oval(37,-16,84,95,'#723426')
       light(-63,-14,155,'#ffda7550')
     })
     for(let j=0;j<3;j++){
       at(1120+70*j,274+j*67,1,()=>{
         c.rotate([-.15,.19,-.07][j])
         box(-90,-105,193,242,'#2c101d75');box(-93,-111,184,228,'#f9dfa5')
         box(-78,-96,154,165,fade(-96,69,'#d66054','#ffd070','#106076'))
         oval(-15,-45,25,25,'#fff2b0')
         for(let a=0;a<8;a++)fir(a*17-61,65,58+36*sin(a*37),'#16333f')
         box(-41,-125,82,30,'#f5d490b0')
       })
     }
     for(let x of [275,1330])for(let i=0;i<4;i++)path('#ecba7799',3,x+i*11,450,x+i*11-6,500)
     path('#ecba7799',3,259,469,315,486)
     lamp(724,86,67)
     box(0,0,1600,900,gradient(0,0,1600,0,'#1b1124bd','#ffd37125','#291125ae'))
   }else{
     const wide=kind==='mess'||kind==='dining',x=wide?360:548,w=wide?880:504
     box(x-30,104,w+60,434,'#351e26')
     const night=sky==='night',day=sky==='day'
     const colors=night?['#1b2141','#403567','#b47a85','#25465b']:day?['#3485ae','#86d1d6','#ffe9b5','#53a7a5']:['#724570','#ff8560','#ffd87a','#458086']
     box(x,128,w,376,fade(128,500,...colors))
     if(night)for(let j=0;j<68;j++)oval(x+(j*137)%w,143+(j*67)%195,2,2,'#fffaca')
     oval(782,266,night?43:77,night?43:77,night?'#dceafb':'#fff2af')
     for(let i=0;i<w-19;i+=17)fir(x+i+15,470,131+69*cos(i/47)+43*sin(i*31),'#13373d')
     for(let i=0;i<=w;i+=w/3)board(x+i-9,127,20,382,3)
     plank(x,302,w,19);plank(x-45,505,w+90,36)
     light(779,255,381,night?'#80a3f77a':day?'#fff5b672':'#ffb6468a')
     if(kind==='cabin'){
       bunks(34);bunks(1054)
       for(let j=0;j<3;j++){
         const a=604+j*112,b=637+j*27
         box(a+35,b-24,72,38,'#331e22');box(a,b,151,108,['#e28726','#275356','#a7322a'][j])
         box(a+22,b,11,108,'#432329');box(a+109,b,11,108,'#432329')
         box(a,b+28,151,6,'#2a1920')
       }
       lamp(805,163,86)
     }else if(kind==='dining'){
       box(0,585,1600,315,fade(585,900,'#25151c','#ad6749'))
       for(let j=0;j<=18;j++)path('#492530',4,j*90,585,j*140-450,900)
       for(let j=0;j<4;j++)path('#46202a',5,0,585+73*j,1600,585+73*j)
       lamp(285,177,93);lamp(1315,177,93)
     }else if(kind==='mess'){
       for(let i=0;i<3;i++){
         const y=550+122*i,x=60+93*i
         poly('#e19a54',x,y,1600-x,y,1730-x,y+75,x-130,y+75)
         plank(x-130,y+75,1860-2*x,31)
         for(let j=0;j<5;j++){
           const a=331+j*234
           oval(a,y+31,50,14,'#663128')
           box(a-43,y+4,86,28,'#b2d6c5');oval(a,y+6,44,12,'#fffbc8');oval(a,y+6,36,9,'#b05426')
           box(a+70,y-4,38,33,'#96523e');box(a+69,y-7,40,6,'#ffe9b8')
         }
       }
       lamp(405,184,95);lamp(1195,184,95)
     }
     for(let i=0;i<17;i++){
       const a=100*i,y=87+49*sin(i*PI/8)
       path('#261625',5,a,y,a+100,87+49*sin((i+1)*PI/8))
       poly(['#d35239','#f5b946','#3c998b'][i%3],a+7,y,a+83,87+49*sin((i+.86)*PI/8),a+51,y+77)
     }
   }
   return bg
 }
 const rooms={}
 function interior(canvas,location,t,sky='sunset'){
   const bg=rooms[location+sky]??=room(location,sky)
   c=canvas.getContext('2d')
   const k=Math.max(canvas.width/1600,canvas.height/900)*(1+.014*sin(t*.6)+.016)
   c.setTransform(k,0,0,k,(canvas.width-1600*k)/2,(canvas.height-900*k)/2)
   c.drawImage(bg,0,0)
   for(let i=0;i<61;i++)oval((i*97+4*t)%1600,410+347*cos(i*24+t*.16),1.8,1.8,'#ffdea86b')
   if(location==='booth'){
     light(408,244,215,'#ffd56d33')
     for(let i=0;i<900;i+=5)box(0,i,1600,1,'#120d241a')
   }
   c.resetTransform()
 }
 function embers(canvas,t,high=false){
   c=canvas.getContext('2d')
   const s=Math.min(canvas.width/1000,canvas.height/780)
   c.setTransform(s,0,0,s,canvas.width/2,canvas.height*(high?.657:.8))
   if(high){
     oval(0,480,1270,528,fade(-48,285,'#593439','#2e1b30','#120e23'))
     for(let j=0;j<90;j++){
       const x=630*sin(j*91),y=18+149*cos(j*57)**2+.0002*x*x
       oval(x,y,14+9*sin(j*71),4,j%3?'#1a112343':'#f997482e')
     }
     for(const side of [-1,1])for(let i=0;i<11;i++){
       const x=side*(279+i*15),y=.00023*x*x-44
       poly('#2a1828',x,y+15,x+side*25,y-38+21*sin(i*7),x+side*12,y+15)
     }
   }
   oval(0,0,255,58,'#160e23')
   for(let j=0;j<13;j++)oval(216*cos(j*.49),45*sin(j*.49),38,22,'#604045')
   light(0,-90,364+20*sin(t*4),'#ff7014c2')
   for(let i=0;i<12;i++){
     const x=sin(i*17)*114,h=68+(1+sin(t*5+i*19))*65
     poly(i%2?'#ff8b23':'#ec4429',x-59,6,x-27,-h*.7,x+28*sin(t*8+i),-h-48,x+35,-h*.47,x+52,6)
     poly('#ffda4b',x-29,3,x-16,-h*.4,x+25,-h*.68,x+18,5)
   }
   for(let i=0;i<70;i++){
     const u=(t*.42+i/70)%1
     oval(100*sin(i*7)+12*sin(t*4+i)+40*u, -112-u*390,3*(1-u),5*(1-u),'#ffe37a')
   }
   c.resetTransform()
 }
 // Both the camera and the cast use a 1600 × 900 stage. All anchors
 // (stairs, edge, finish line) are in this same coordinate space.
 const stairY=x=>705-14*Math.floor(Math.max(0,Math.min(32,(x-110)/32)))
 function pineRidge(x,y,n,h,t){
   for(let j=0;j<n;j++){
     const a=x+j*43,b=h*(.63+.32*sin(j*74)+.13*cos(j*25))
     fir(a+3*sin(t+j),y,b,j%2?'#12373b':'#1c5050')
     fir(a-14,y,b*.74,j%2?'#112534':'#122f35')
   }
 }
 function pennant(x,y,t,color,dir=1){
   c.save();c.translate(x,y);c.scale(dir,1)
   box(-4,-152,8,157,'#482433');box(-2,-150,3,155,'#e1a559')
   oval(0,-153,7,7,'#ffc763')
   const flutter=7*sin(t*4)
   poly('#492434',2,-145,106,-140+flutter,83,-117+flutter,106,-88+flutter,2,-95)
   poly(color,2,-147,105,-143+flutter,79,-120+flutter,103,-94+flutter,2,-100)
   poly('#fff4c4',20,-139,53,-122+flutter*.45,20,-109,29,-123)
   c.restore()
 }
 function mountain(x,y,bottom,width,seed){
   const high=bottom-y
   poly('#352936',x,y,x+width,y,x+width-27,bottom,x-54,bottom)
   for(let i=0;i<5;i++){
     const k=sin(seed*41+i*17),a=x+width*i*.2,b=width*.22
     const z=y+high*(.27+k*.21)
     poly(i%2?'#914838':'#ae5c40',a,y,a+b,y,a+b-17,z,a-25,bottom-41,a-35,z+88)
     poly(i%2?'#cc7348':'#e98e50',a,y,a+b*.52,y,a-19,z,a-24,z+49)
     poly('#672f31',a+b-16,z,a+b*.33-25,bottom,a-39,bottom,a-21,z+72)
     poly('#3f2834',a-25,bottom-23,a+b*.12,bottom-high*.31,a+b*.26,bottom-45)
   }
   for(let j=0;j<7;j++){
     const a=x+width*j/7,z=y+high*(.28+.58*cos(j*5+seed)**2)
     path('#542a30',3,a,z,a+16,z+5,a+29,z-4,a+35,z+16)
   }
 }
 function rope(x,y,X,Y){
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2+34,X,Y)
   c.strokeStyle='#321e29';c.lineWidth=7;c.stroke()
   c.strokeStyle='#e7ae65';c.lineWidth=3;c.stroke()
 }
 function railing(x,y){
   box(x-8,y-69,16,92,'#462630');box(x-6,y-68,7,82,'#a85e3a')
   oval(x,y-69,9,5,'#ffc979')
   for(let j=0;j<3;j++)box(x-10,y-57+j*5,20,3,'#ecbe7a')
 }
 function trek(t){
   pineRidge(-62,705,7,517,t)
   pineRidge(1156,258,14,314,t)
   for(let j=0;j<9;j++){
     const x=110+j*128,y=stairY(x)
     mountain(x-11,y,984,170,j)
     if(j%2===0)fir(x+38,y,135+sin(j*3)*55,'#163736')
     if(j<8)rope(x,y-54,x+128,y-110)
     railing(x,y)
   }
   mountain(-210,705,940,343,9)
   mountain(1134,257,965,700,7)
   poly('#496737',1120,264,1170,226,1600,193,1660,267)
   // Stair stringer and clusters of grass between the timber and the rock.
   path('#422133',24,108,726,1140,276)
   path('#e39453',4,108,735,1140,286)
   for(let j=0;j<15;j++){
     const x=174+j*64,y=stairY(x)+46
     for(let i=0;i<4;i++){
       const dx=9*i
       poly(i%2?'#536831':'#a9b749',x+8,y,x+dx-12,y+9,x+dx-3,y+22+13*sin(i*j+1))
     }
   }
   for(let i=0;i<32;i++){
     const x=110+i*32,y=stairY(x)
     plank(x-3,y,42,19)
     if(i%4===0)path('#fcbd6b',5,x+4,y+29,x+16,y+24,x+9,y+42)
   }
   plank(-110,705,223,27);plank(1131,257,550,34)
   for(let i=0;i<5;i++)fir(1580-i*65,1002,480-i*36,'#102d34')
   for(let i=0;i<8;i++)fir(i*54,1062,313+100*sin(i*7),'#102e38')
   for(let j=0;j<2;j++)pennant(1295+j*194,214,t,live.teams[j].color)
   for(let k=0;k<22;k++){
     const x=(t*81+k*173)%1750,y=245+470*cos(k*31)**2+15*sin(k+t*3)
     poly(k%2?'#ffcd57':'#9cc753',x,y,x+16,y-6*cos(t*4+k),x+11,y+4)
   }
 }
 function ledge(t,row){
   const color=live.teams[row.team].color
   // Reflections, rock shelf and wooden launch platform.
   box(-50,561,1700,430,fade(561,956,'#75e4d7','#1cb1bc','#096587','#082c48'))
   poly('#0c667c',-64,590,464,615,490,748,362,905,-64,952)
   for(let j=0;j<224;j++){
     const x=(j*233.7)%1610,y=563+(j*331.1)%345
     box(x+13*sin(t*1.6+j),y,6+38*(1+sin(t*1.9+j)),1+3*sin(j)**2,j%2?'#c5fff68f':'#0055784a')
   }
   pineRidge(1330,573,12,206,t)
   poly('#284247',1258,594,1364,532,1525,522,1640,513,1670,613)
   poly('#699455',1286,578,1387,521,1512,504,1609,470,1666,513)
   pineRidge(-80,280,9,332,t)
   mountain(-112,286,716,543,5)
   poly('#2a2031',386,320,504,306,416,451,407,658,364,701)
   poly('#924033',389,317,490,309,401,435,428,397)
   poly('#e88950',400,318,433,319,400,386)
   poly('#522735',-40,243,450,275,516,297,490,336,342,350,-40,323)
   poly('#6c963e',-40,231,173,225,373,243,502,298,-20,313)
   poly('#c4ca54',-40,267,92,270,136,256,216,281,474,288,487,299,-10,302)
   for(let i=0;i<4;i++){
     const x=5+i*104,y=246+i*6
     if(i<3)rope(x,y-54,x+104,y-48)
     railing(x,y)
   }
   pennant(342,289,t,color,-1)
   path('#42272b',23,397,431,518,309)
   path('#945139',9,394,433,516,308)
   plank(305,298,264,29)
   for(let j=0;j<5;j++)poly(j%2?'#ee502e':'#ffe995',480+15*j,298,495+15*j,298,505+15*j,314,490+15*j,314)
   for(let i=0;i<16;i++){
     const x=11+i*31,y=701+19*sin(i*8)
     poly('#263641',x-56,y,x-26,y-52,x+12,y-62,x+53,y-26,x+44,y+8)
     poly('#775049',x-56,y,x-26,y-52,x+12,y-62,x,y-33)
     oval(x,y+3,63,3,'#b7fff1ad')
   }
   // The returning team stands on two levels of the pier, beyond the target.
   for(let j=0;j<5;j++){
     const x=1327+j*67
     box(x,569,14,96,'#452837');box(x,638,14,42,'#0e6471')
     for(let k=0;k<4;k++)box(x-4,630+k*4,22,2,'#c8fff9')
   }
   plank(1312,559,336,25);plank(1298,612,360,29)
   for(let j=0;j<7;j++)box(1316+43*j,580,40,32,'#bf7345')
   // The two buoy centres mark the same tolerance as the simulation.
   for(let j=0;j<29;j++){
     const a=j*PI*2/29
     oval(980+110*cos(a),686+19*sin(a)+sin(t*4+j),7,1.9,'#ffec9f')
   }
   for(const side of [-1,1]){
     const x=980+side*110,y=686+2*sin(4*t+side)
     oval(x,y+1,36,6,'#055c76a8');oval(x,y+12,16,5,'#ffde9599')
     oval(x,y-12,16,19,'#ea4924');box(x-16,y-18,32,8,'#fff4c6')
     box(x-2,y-64,4,36,'#623326');poly('#ffd451',x,y-64,x+38,y-53+3*sin(t*6),x,y-42)
     oval(x-6,y-24,4,2,'#fff2bb')
   }
 }
 function summit(canvas,t,cam,row,impact){
   const w=canvas.width,h=canvas.height
   lake.shore(canvas,t,1,h*(row? .60-.18*cam.follow:.655),cam.left*215)
   c=canvas.getContext('2d')
   const {z,left,top}=cam
   c.setTransform(w*z/1600,0,0,h*z/900,-left*w,-top*h)
   if(row){
     ledge(t,row)
     if(row.jump&&impact>=0)waterImpact(cam.end,686,impact,1.12)
   }else trek(t)
   c.resetTransform()
 }
 function waterImpact(x,y,u,size){
   if(u<0)return
   at(x,y,size,()=>{
     for(let i=0;i<4;i++){
       const f=clamp((u-.12*i)/1.8)
       if(!f)continue
       c.beginPath();c.ellipse(0,0,46+f*225,8+f*31,0,0,2*PI)
       c.lineWidth=7*(1-f);c.strokeStyle='rgba(236,255,255,'+(1-f)+')';c.stroke()
     }
     for(let j=0;j<85;j++){
       const speed=145+255*(.5+.5*cos(j*37.13))
       const h=speed*u-242*u*u
       if(h<0)continue
       const a=sin(j*19.72)*u*184
       oval(a,-h,2+4*cos(j)**2,3+6*cos(j)**2,j%2?'#dbffff':'#8deee9')
     }
     if(u<.94)for(let i=0;i<16;i++){
       const a=sin(i*37)*108, h=sin(u*3.34)*(64+55*sin(i*392))
       poly(i%3?'#d7ffff':'#70d6e1',a*.7-26,1,a*1.16,-h,a*.7+26,2)
     }
   })
 }
 function cliff(canvas,t){
   // Distant view behind the presenters on the pier.
   lake.shore(canvas,t,1,canvas.height*.595,0)
   c=canvas.getContext('2d')
   const scale=Math.min(canvas.width/1600,canvas.height/1050)
   c.setTransform(scale,0,0,scale,0,canvas.height*.61-686*scale)
   ledge(t,{team:0})
   c.resetTransform()
 }
 function draw(canvas,scene,t){
   lake.fit(canvas)
   const location=scene.location
   if(location==='cliff')cliff(canvas,t)
   else if(location==='mess'&&scene.kind==='dialogue')interior(canvas,'dining',t,lightAt(scene.label))
   else if(scene.kind==='confession'||location==='vote'||location==='mess'||location==='cabin')interior(canvas,scene.kind==='confession'?'booth':location,t)
   else{
     lake.draw(canvas,t,{style:location==='embers'||scene.kind==='fire'||scene.label==='Adászárás'?2:0,jetty:location==='pier'||scene.kind==='dock',ship:scene.kind==='dock'?.51+t*.052:0,zoom:1.06,focus:965})
     if(location==='embers'||scene.kind==='fire')embers(canvas,t)
   }
 }
 // Two log cabins at the head of the path. Actor coordinates use the same door anchors.
 function clearing(canvas,t){
   const w=canvas.width,h=canvas.height,small=w<1.2*h
   lake.shore(canvas,t,0,h*.53,12*sin(t*.4))
   c=canvas.getContext('2d')
   c.save();c.scale(w/1600,h/900)
   box(0,464,1600,436,fade(464,900,'#738348','#385233','#132f2c'))
   for(let j=0;j<90;j++){
     const x=j*18
     if(Math.abs(x-800)>185)fir(x,489,280+124*cos(x*16)+Math.abs(x-800)*.34,j%2?'#133c38':'#102c35')
   }
   poly(fade(445,900,'#f3b369','#c47745','#6f3b39'),746,460,858,460,990,606,1162,540,1358,536,1260,692,1550,900,20,900,389,674,240,534,421,510,626,592)
   for(let j=0;j<135;j++){
     const x=(j*617)%1600,y=490+(j*57)%410
     oval(x,y,5+j%21,1+j%4,j%3?'#3e252439':'#ffce845a')
   }
   for(const side of [-1,1]){
     const team=live.teams[side>0?1:0],ink=team.color
     c.save();c.translate(800+side*460,513)
     c.scale(1,small? .78:1)
     oval(0,36,329,46,'#16232289')
     box(-256,-213,512,232,'#33252b')
     for(let j=0;j<12;j++){
       const y=-206+18*j
       box(-254,y,508,16,fade(y,y+17,'#bf6839','#753528'))
       for(const x of [-249,249])oval(x,y+8,11,8,'#e39757')
     }
     box(-200,-350,51,128,'#502f34');box(-207,-351,65,19,'#cf824f')
     for(let j=0;j<8;j++){
       const p=(j/8+t*.095)%1
       oval(-172+52*p+13*sin(t+p*7),-350-202*p,12+p*42,13+p*39,'rgba(255,230,187,'+(.22*(1-p))+')')
     }
     poly('#442733',-305,-199,-184,-320,188,-320,305,-199)
     for(let i=0;i<6;i++)path(i%2?'#913a32':'#ad5034',13,-278+17*i,-213-i*18,278-17*i,-213-i*18)
     poly('#a45433',-160,-205,0,-353,160,-205)
     path('#321c29',34,-173,-205,0,-367,173,-205)
     path('#ffd58d',9,-177,-214,0,-375,177,-214)
     path('#ffac58',7,-295,-201,295,-201)
     box(-63,-151,126,165,'#231727')
     box(-53,-146,106,144,fade(-146,0,'#2c1e28','#79402d','#f69f48'))
     poly('#582d29',-48,-143,-10,-134,-10,-22,-48,-1)
     oval(-20,-72,5,5,'#ffb13e')
     for(const a of [-1,1]){
       const x=159*a
       box(x-56,-162,112,97,'#40212b')
       box(x-46,-154,92,77,fade(-140,-77,'#fff6b8','#ffa12a'))
       box(x-3,-157,7,90,'#733731');box(x-50,-119,100,6,'#733731')
       plank(x-62,-76,124,13)
       light(x,-104,96,'#ffb72777')
       for(let j=0;j<6;j++)box(a*(86+j*31),-48,11,58,'#49272a')
       plank(a<0?-262:75,-54,187,14)
       box(a*265-9,-195,18,207,'#45212a')
     }
     plank(-288,5,576,24)
     for(let i=0;i<4;i++)plank(-72-i*11,14+i*12,144+i*22,14)
     for(let i=-9;i<=9;i++){
       const x=i*31,y=-203+17*cos(i*.323)
       path('#291922',3,x,y,x+31,-203+17*cos((i+1)*.323))
       oval(x,y+6,4,7,'#fff594')
       light(x,y+8,30+5*sin(t*4+i),'#ffa927ad')
     }
     // Porch chair and the two painted team pennants.
     c.save();c.translate(-178,2);c.rotate(-.05*sin(t*3))
     path('#efae63',8,-37,-94,-27,-34,29,-34,18,0);path('#d48149',8,-28,-31,-13,0)
     path('#ffca7e',7,-41,-5,-19,0,20,0,37,-7)
     box(-31,-41,57,9,ink);c.restore()
     box(231,-371,6,164,'#43232b')
     poly(ink,236,-367,345,-357+6*sin(3*t),322,-332,347,-304+6*sin(t*3),236,-311)
     c.restore()
   }
   for(let j=0;j<=18;j++){
     const x=557+j*27,y=245+82*sin(PI*j/18)
     path('#362328',3,x,y,x+27,245+82*sin(PI*(j+1)/18))
     oval(x,y+6,4,7,'#fff4a8');light(x,y+8,31,'#ffbd438a')
   }
   for(const x of [22,1578])for(let i=0;i<7;i++)fir(x+i*18*(x<800?1:-1),983,450-i*46,'#102e2a')
   for(let i=0;i<47;i++){
     const x=800+794*sin(i*3.1+t*.033),y=490+306*cos(i*19+t*.44)
     light(x,y,11,'#ffea654d');oval(x,y,2,2,'#fff6be')
   }
   c.restore()
 }
 // Bed centers, measured at the mattress. On narrow stages two banks of three
 // bunks are shown, keeping the upper/lower pairing and the solitary last bed.
 function bed(i,small){
   const col=Math.floor(i/2),lower=i%2||i===10
   const x=small?(col%3+.5)/3:(col+.5)/6
   const y=small? .438+Math.floor(col/3)*.286+lower*.143:.508+lower*.248
   return {x,y,width:small? .293:.147,rise:small? .143:.248,lower}
 }
 function suitcase(x,y,angle,color){
   c.save();c.translate(x,y);c.rotate(angle)
   path('#371e28',6,-12,-30,-12,-41,12,-41,12,-30)
   box(-37,-34,74,40,'#381e26')
   box(-34,-31,68,33,color)
   box(-34,-31,68,5,'#ffdea490')
   for(const a of [-23,16]){
     box(a,-31,6,33,'#632d23')
     box(a-1,-21,8,8,'#ffc056')
   }
   c.rotate(-.25);box(-5,-19,16,10,'#ffeeb9');c.restore()
 }
 function dorm(canvas,t,team,broken,prank,label){
   const w=canvas.width,h=canvas.height,small=w<1.2*h
   const sky=lightAt(label)
   const bg=rooms['dorm'+sky]??=room('dorm',sky)
   c=canvas.getContext('2d')
   c.drawImage(bg,0,0,w,h)
   c.save();c.scale(w/1600,h/900)
   // Painted floor, woven rug and sun through the transom.
   box(0,600,1600,300,fade(600,900,'#43242d','#9c5034'))
   for(let j=0;j<=20;j++)path('#311d29',4,80*j,600,125*j-450,900)
   for(let j=0;j<4;j++)path('#492330',4,0,600+j*73,1600,600+j*73)
   poly(sky==='night'?'#adccf744':'#fbae5052',576,397,908,397,1390,900,944,900)
   for(let j=0;j<7;j++){
     const x=348+13*j,y=762+j*7
     poly([team.color,'#532c31','#f6c574','#522b32'][j%4],x,y,1600-x,y,1734-x,940-j*10,x-134,940-j*10)
   }
   for(let j=0;j<3;j++)lamp(196+j*605,128+21*sin(j*7),63)
   if(!small){
     c.save();c.translate(1466,318);c.rotate(-.08)
     box(-72,-77,144,167,'#ffe4b2')
     box(-63,-67,126,126,fade(-67,59,'#912f46','#ffae4f'))
     oval(2,-13,36,36,'#ffec99')
     for(let k=0;k<8;k++)fir(k*14-46,57,51+24*sin(k*7),'#163834')
     box(-21,-85,42,18,'#d7c58cb5');c.restore()
   }
   c.restore()
   for(let j=0;j<11;j++){
     const {x,y,width,rise,lower}=bed(j,small)
     c.save();c.translate(x*w,y*h);c.scale(width*w/240,rise*h/200)
     oval(0,40,120,14,'#170f1d77')
     for(const a of [-120,108]){
       box(a,-166,13,213,'#44262a')
       box(a+2,-166,5,205,'#ba6735')
       oval(a+6,-168,8,7,'#ffc075')
     }
     box(-108,-110,216,111,fade(-160,0,'#0000','#2514269c'))
     box(-113,-22,224,31,'#ffdfae')
     const lift=j===10&&prank? smooth((t-16.5)/.6)*(31+7*sin(t*9)):0
     c.save();c.translate(-74,-36-lift);c.rotate(-lift*.006)
     poly('#fff4d8',-34,15,-32,-13,-2,-19,32,-13,36,12)
     c.restore()
     if(lift>17){
       oval(-75,-41,25,lift*.75,'#271d2d')
       for(const a of [-84,-66]){
         oval(a,-31-lift*.73,7,8,'#fff1c1')
         oval(a+3*sin(t*3),-31-lift*.73,3,5,'#26172a')
       }
     }
     if(j===0&&prank){
       const fly=clamp((t-.35)/1.44),left=1-fly
       const bounce=t>1.79?12*Math.max(0,1-(t-1.79)*2)*Math.abs(sin((t-1.79)*9)):0
       suitcase(-62+left*240*(.46-x)/width,-48+left*200*(.84-y)/rise-226*sin(fly*PI)-bounce,-5*left-.08,'#dd5134')
     }
     box(-32,-26,139,25,team.color)
     for(let a=0;a<8;a++)box(-29+a*18,-26,4,25,'#ffffff6b')
     plank(-118,2,236,24)
     if(lower&&j!==10){
       c.translate(81,0);c.rotate(broken&&j===1? .049*sin(t*12):-.032)
       for(const a of [-24,19]){box(a,-224,8,264,'#5b3324');box(a,-224,3,259,'#f9b561')}
       for(let i=0;i<7;i++)plank(-24,-198+36*i,52,10)
     }
     c.restore()
   }
   c.save();c.scale(w/1600,h/900)
   suitcase(141,small?866:790,-.13,'#d98935')
   suitcase(1460,small?866:782,.1,team.color)
   c.restore()
   for(let i=0;i<44;i++)oval(w*((i*.79+t*.009)%1),h*(.43+.4*sin(i*1.04+t*.21)),1.6,1.6,'#ffe9a254')
 }
 return {draw,embers,clearing,dorm,bed,lightAt,summit,stairY}
})()
