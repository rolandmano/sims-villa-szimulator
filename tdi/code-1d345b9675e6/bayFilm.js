// A 900-unit stage shared by the Sim rigs, scenery and foreground effects.
// Everything is a function of the seek clock, including drift and water height.
const bayFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const ink='#211a2d',paper='#fff0c1',red='#ff5138',gold='#ffb543',mint='#71ffdc'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let W,k,c,t,z,shot,small,still,speaker,source,stage
 const phase=(a,b)=>ease(a,b,t)
 function stand(id,x,y,h,walk=0,tilt=0,shadow=true){
   const el=stage.cast.get(id)
   el.hidden=false
   if(speaker===id)source=x
   el.classList.toggle('speaks',speaker===id)
   el.style.zIndex=Math.round(y)
   place(el,k*x,k*y,k*h,tilt+1.4*sin(2*t+x*.005),walk*12)
   stride(el,t*9+(typeof id==='number'?id:0),walk,0,(speaker===id?.95:.38)*sin(t*3+x))
   if(shadow)oval(x,y,h*.213,h*.035,'#24122766')
 }
 function wood(x,y,len,rot=0,size=18){
   at(x,y,1,()=>{
     box(-len*.5,-size*.5,len,size,ink,6)
     box(-len*.5+3,3-size*.5,len-6,size-6,'#a35838',5)
     box(-len*.5+9,3-size*.5,len-18,3,gold,2)
   },rot)
 }
 function eyes(x,y,r,blink=false){
   at(x,y,r,()=>{
     for(const side of [-1,1]){
       oval(side*22,-13,15,blink?1:21,paper)
       oval(side*21,-10,8,blink?2:13,ink)
       line(side*8,-37,side*34,-46,ink,7)
     }
     path('M-16 29Q0 15 16 29',null,7)
   })
 }
 function nut(x,y,r,angle=0){
   at(x,y,r,()=>{
     oval(0,0,85,91,ink);oval(0,0,79,85,'#873f2a')
     oval(-8,-11,68,71,'#ba6e3a')
     for(let j=0;j<57;j++){
       const a=j*PI*2/57,l=78+sin(78*j)*6
       line(68*cos(a),73*sin(a),l*cos(a+.13),1.08*l*sin(a+.13),j%3?'#713924':'#ffb05b',4)
     }
     eyes(0,2,1.12)
   },angle)
 }
 function cloth(x,y,r,broken=false){
   at(x,y,r,()=>{
     wood(0,0,342,PI*.5,14)
     const end=-115+sin(6*t)*18
     path('M5 -158Q68 -134 174 '+end+'L5 -42Z',red,5)
     path('M17 -141L86 -113L17 -68Z',paper)
     if(broken)path('M59 -144L97 -104L159 '+(end+9)+'L107 '+(end-6)+'Z',gold)
   })
 }
 function kite(x,y,r,torn){
   at(x,y,r,()=>{
     path('M0 -95L84 -14L0 122L-84 -14Z',red,7)
     path('M0 -95L84 -14L0 -14ZM0 122L-84 -14L0 -14Z',torn?gold:paper)
     line(0,-95,0,122,ink,4);line(-84,-14,84,-14,ink,4)
     for(let j=0;j<6;j++){
       const dx=sin(t*4-j*.6)*j*4
       line(dx,122+j*16,sin(t*4-(j+1)*.6)*(j+1)*4,138+j*16,paper,3)
       if(j%2)box(dx-11,120+j*16,22,10,gold)
     }
   },.21*sin(t*3))
 }
 function photo(x,y,r){
   at(x,y,r,()=>{
     box(-181,-127,362,288,ink,8)
     box(-174,-120,348,274,paper,6)
     box(-156,-103,312,202,grad(-103,100,'#3f246e','#ff9958','#1f4655'))
     c.save();c.beginPath();c.rect(-156,-103,312,202);c.clip()
     stage.querySelectorAll('.snapshot').forEach((img,j)=>{
       if(!img.naturalWidth)return
       const {zoom,offsetX,offsetY}=sim(shot.photo[j]).avatarCrop
       const w=70*zoom
       c.drawImage(img,[-50,50,-96,0,96][j]-w*.5+.7*offsetX,(j<2?-46:23)-w*.5+.7*offsetY,w,w)
     })
     c.restore()
     label('Wawanakwa  ★  05',0,136,28,ink)
     oval(0,-112,11,11,red)
   },-.055)
 }
 function house(front){
   const meal=shot.bayCut==='meal'
   if(!front){
     if(!meal)photo(W/2,mix(570,410,phase(0,3)),min(.87,W/940))
     box(0,741,W,160,grad(741,900,'#734034','#361f2c'))
     for(let j=0;j<9;j++)line(0,744+j*21,W,744+j*21,'#261424',3)
     shot.people.forEach((id,j)=>{
       const x=meal?[.14,.36,.64,.86]:[.1,.28,.72,.90]
       stand(id,W*x[j],763+20*(j%2),min(418,W*.41))
     })
   }else if(meal){
     at(W/2,780,min(1.25,W/970),()=>{
       wood(0,-30,986,0,90)
       for(let j=-2;j<=2;j++){
         const x=j*175
         box(x-32,-136,64,61,j%2?mint:paper,11)
         oval(x,-136,32,8,ink)
         for(let m=0;m<3;m++)oval(x+11*sin(t*4+m),-146-12*((m+t)%3),6,9,'#fffae541')
       }
       if(t>=4)nut(0,-146+3*cos(t*4),.84,-.16)
     })
   }
 }
 function sky(night=false,dusk=false){
   box(0,0,W,620,night?grad(0,590,'#0e1337','#403868','#be6d62'):dusk?grad(0,590,'#703454','#ef7944','#ffe094'):grad(0,600,'#227c99','#98e4cf','#ffeeb1'))
   if(night)for(let i=0;i<96;i++)oval(W*(i*.617%1),i*87%385,1.7,1.7,i%3?paper:'#f2faff69')
   const x=W*.75,y=night?196:340
   glow(x,y,204,night?'#ffe9b7':'#ffc655');oval(x,y,night?65:94,night?65:94,paper)
   for(let j=0;j<8;j++){
     const x=((j*317+t*13)%(W+540))-270
     at(x,64+j*36,.56+j%3*.29,()=>path('M-196 0L-74 -13L-33 -40L12 -47L55 -20L91 -20L221 2Z','#ffffea38'))
   }
   for(let j=0;j<12;j++){
     const x=W*j/11
     at(x,466,.54+.4*abs(cos(j*5)),()=>path('M-272 0L-151 -81L-82 -104L0 -214L64 -162L124 -67L227 0Z',night?'#343050':dusk?'#b35848':'#457e78'))
   }
   for(let j=0;j<65;j++)pine(W*j/64,465,.14+.24*abs(sin(j*11)),night?'#101e35':'#20505a')
   box(0,461,W,440,grad(461,900,night?'#53456a':'#63c2b6',night?'#111932':'#1c656d'))
   for(let j=0;j<92;j++){
     const x=W*(j*.618%1)
     box(x+15*sin(j+2*t),470+j*41%425,12+j%6*13,2+sin(t+j),abs(x-W*.75)<99?'#ffe4a38c':'#d7e8f257')
   }
 }
 function arch(x,y,r,night){
   at(x,y,r,()=>{
     path('M-432 12L-328 -180L-295 -342L-205 -412L22 -456L228 -415L294 -278L330 -83L413 12H168L151 -211L71 -269L-27 -282L-127 -224L-169 -130L-157 11Z',night?'#34243c':'#784549',6)
     path('M-432 12L-328 -180L-295 -342L-205 -412L-264 -215L-233 -181L-284 -9Z',night?'#58405b':'#bd6c44')
     path('M-312 -320L-205 -412L22 -456L228 -415L152 -370L-50 -389Z',night?'#735267':'#edaa66')
     path('M71 -269L166 -336L221 -260L168 12L151 -211Z','#2e192c9c')
     for(let j=0;j<7;j++)pine(-208+j*67,-399-22*sin(j*.44),.17+.24*abs(cos(j)),night?'#0c1b2c':'#133f3e')
   })
 }
 function sand(night){
   path('M0 593Q'+W*.44+' 535 '+W+' 592V916H0Z',grad(552,904,...(night?['#65425a','#382838','#18182d']:['#f5c379','#cf8454','#743d42'])))
   for(let j=0;j<54;j++)oval(W*(.731*j%1),604+j*61%282,5+j%21,3+j%3,j%3?'#35202d40':'#ffeebc4c')
 }
 function splash(x,y,r){
   for(let i=0;i<28;i++){
     const u=(i*.382+t*1.1)%1
     c.globalAlpha=1-u
     oval(x+(i-14)*14*u*r,y-sin(u*PI)*r*(80+70*cos(i*7)),6*r,12*r,'#cbfff9')
   }
   c.globalAlpha=1
 }
 function wave(y,h,seed,color){
   const crest=x=>y+h*(.6*sin(.01*x+t*2+seed)+.4*sin(.024*x+t*3.4+seed))
   c.beginPath();c.moveTo(-2,955)
   for(let j=-2;j<=W+16;j+=14)c.lineTo(j,crest(j))
   c.lineTo(W+16,955);c.fillStyle=color;c.fill()
   for(let j=0;j<52;j++){
     const x=(W+140-(t*104+j*199)%(W+140))
     box(x,crest(x)+8,13+j%31,4,'#c7ffff87',3)
   }
 }
 // The aerial tears away with the last crest. The next shot only has the lead.
 function radio(x,y,r,off){
   at(x,y,r,()=>{
     if(!off){
       box(-47,-172,14,123,ink,6)
       box(-60,-84,120,168,ink,14)
       box(-52,-75,104,144,'#496061',9)
       box(-39,-59,78,38,'#ceff88',4)
       for(let j=0;j<7;j++){
         const h=7+13*abs(sin(t*11+j))
         box(j*10-34,-31-h,6,h,ink)
       }
       for(let j=0;j<4;j++)box(-37,5+j*13,74,7,ink,3)
       oval(36,-86,10,10,red)
       glow(36,-86,35+18*sin(t*4),red)
     }
     path('M7 68Q30 145 85 105T154 116',null,7)
   },.13*sin(3*t))
 }
 function rescue(){
   const approach=phase(0,4)
   const x=mix(W*.17,W*.5,approach)
   at(x,485+45*approach+5*sin(2*t),min(W/670,1)*(.35+.55*approach),()=>{
     const beam=sin(t*1.72)*.79
     at(12,-113,1,()=>path('M0 0L-188 -508H186Z','#ffeeb53d'),beam)
     oval(0,17,232,18,'#d3ffe992')
     path('M-174 -28H176L138 18H-127Z','#b2302f',7)
     path('M-171 -24H172L163 -12H-162Z',paper)
     path('M-88 -31L-78 -108H70L101 -31Z',gold,7)
     box(-61,-93,57,51,'#23616a',4);box(6,-93,52,51,'#23616a',4)
     box(-98,-119,187,16,ink,5)
     glow(12,-116,148,gold);oval(12,-116,23,23,paper)
     for(const side of [-1,1]){
       oval(side*120,-29,26,26,red);oval(side*120,-29,14,14,ink)
       splash(side*165,15,.28)
     }
   },.035*sin(t*3))
 }
 function squall(front){
   const type=shot.bayCut,calm=type==='hush',storm=type==='front',split=type==='rip'
   const intensity=calm?.1:storm?.13+.42*phase(0,11):split?1-.56*phase(11,16):.56+.44*phase(0,10)
   const gap=split?phase(2,12):calm?1:0
   if(!front){
     sky(false,calm)
     if(!calm){
       box(0,0,W,902,grad(0,900,'#101530e8','#193559bb','#112848d4'))
       for(let j=0;j<16;j++){
         const x=(W+610)-(t*97+j*325)%(W+920)
         at(x,70+j%4*51,.71+j%5*.19,()=>path('M-300 40L-172 -45L-111 -53L-30 -116L101 -99L138 -42L200 -39L335 31L98 59L-95 118Z',j%3?'#1e2b47':'#324059'))
       }
       for(const strike of [2.25,8.48,12.37]){
         if(still||abs(t-strike)>.47)continue
         c.globalAlpha=1-abs(t-strike)/.47
         at(W*(strike<4?.27:.72),0,1.13,()=>{
           glow(0,191,299,'#bbefff')
           path('M27 0L-36 138L-6 146L-80 250L-46 235L-139 406L-13 226L-53 231L32 130L-10 132Z','#d4fcff')
         })
         c.globalAlpha=1
       }
     }
     arch(W/2,503,.23+.55*gap,false)
     wave(516,26*intensity,1,'#30617b')
     wave(590,75*intensity,2,'#204b64')
   }
   for(let j=0;j<2;j++){
     const side=j?1:-1,r=min(1,W/1360)*(1-gap*.21),angle=.13*sin(t*2.7+j*.57)*intensity
     const x=W/2+side*(r*289+gap*W*.145),y=693+intensity*54*sin(2*t+j*.82)-gap*(j?73:4)
     if(!front){
       at(x,y,r,()=>{
         for(let i=0;i<8;i++){
           const p=-248+i*71
           box(p-35,-23,70,89,ink,6);box(p-30,-20,60,74,i%2?'#a5633a':'#c2864d',3)
           box(p-26,-15,51,7,paper);oval(p,29,6,6,ink)
         }
         box(-283,51,566,19,ink)
         if(j===1&&gap<.65)cloth(249,-165,.86)
       },angle)
       for(let i=0;i<2;i++){
         const dx=(i-.5)*247*r
         stand(shot.people[j*2+i],x+dx,y-19*r+angle*dx,min(366*r,small?W*.32:366),.31*intensity,angle*42+side*intensity*6)
       }
     }else{
       splash(x+side*183*r,y+36,max(.12,intensity)*r)
       if(!calm)at(x,y,r,()=>{
         const taut=split?1-phase(2,2.9):1
         const end=side*(201-102*taut)
         for(const v of [-1,1]){
           const p=v*259
           oval(p,5,11,11,ink)
           const length=v===side?72:62-47*taut
           const tail=v===side?p+side*47:p+end+side*66*taut
           const wire='M'+p+' 5 Q'+(p+tail)/2+' '+(length+7*sin(t*6))+' '+tail+' '+(length+4)
           path(wire,null,10)
           c.strokeStyle=gold;c.lineWidth=4;c.stroke(new Path2D(wire))
         }
       },angle)
     }
   }
   if(front){
     wave(772,55*intensity,.9,calm?'#287e80':'#147080')
     wave(845,53*intensity,2.4,'#133b53')
     if(storm||split&&t<4)radio(W*.5,storm?685:716,.73*z,split)
     if(!calm)for(let i=0;i<340*intensity;i++){
       const x=((i*173.5+t*356)%(W+94))-61,y=(i*111+t*928)%950-50
       line(x,y,x+12,y+32,i%3?'#addef348':'#fffedd80',i%3?2:3)
     }
   }
 }
 function route(){
   at(W/2,562,min(W/1060,1.42),()=>{
     box(-479,-209,958,423,ink,23)
     box(-470,-202,940,407,'#efa964',18)
     box(-453,-187,906,374,'#278585',15)
     for(let j=0;j<20;j++)box(-436+j*44,-186,2,372,'#b3ffea46')
     for(let j=0;j<10;j++)box(-451,-170+j*37,902,2,'#b3ffea46')
     path('M-453 -187H453V-12L362 55L271 29L155 -42L46 -25L0 -66L-139 -18L-220 102L-303 28L-453 80Z','#ffe584',6)
     path('M-451 -187H451V-42L340 28L256 -8L136 -76L3 -102L-139 -55L-218 54L-282 -14L-451 44Z','#77a451')
     for(let j=0;j<18;j++)pine(-421+49*j,-105+27*sin(j),.13,'#245239')
     arch(0,-62,.19,false)
     label('SZIKLAKAPU',0,-11,28,ink)
     for(const side of [-1,1]){
       const u=phase(1,11)
       for(let j=0;j<19;j++){
         const p=j/18
         oval(side*(360-320*p),95-65*p+25*sin(p*6),6,6,p<u?gold:ink)
       }
       const x=side*(360-320*u),y=95-65*u+25*sin(u*6)
       glow(x,y,62,side<0?gold:mint)
       oval(x,y,26,26,ink);oval(x,y,20,20,side<0?gold:mint)
       label(side<0?'Nádas-öböl':'Fenyőfok',side*275,164,29,paper)
     }
   },-.025)
 }
 function beaches(front){
   const type=shot.bayCut,reed=type==='reed'||type==='message'
   const x=W*.5
   if(!front){
     sky(false,type==='kite')
     arch(W*(reed?.9:.12),541,.54,false)
     if(type==='point')at(x,566,z,()=>{
       path('M-54 18L-21 -121L-77 -227L-34 -200L0 -156L13 -350L44 -170L113 -255L127 -248L50 -120L83 16Z','#63342e',7)
       path('M-47 8L-11 -105L-26 -168L12 -134L-17 11Z','#b56740')
       path('M-125 -286L-62 -314L-93 -321L-12 -398L52 -359L37 -347L118 -306L46 -307L85 -278Z','#1d5244',5)
     })
     for(let i=0;i<8;i++)pine(W*(reed?0:1)+(reed?1:-1)*36*i,563,1.2-.108*i,'#123b3b')
     sand(false)
     shot.people.forEach((id,j)=>{
       const step=phase(.1,3)
       stand(id,W*((j?.71:.29)+(j?1:-1)*.067*(1-step)),mix(662,753,step),min(W*.49,405),sin(step*PI),sin(PI*phase(6+j,10+j))*(j?-10:11))
     })
     return
   }
   if(reed){
     wave(793,14,0,'#2c8689')
     for(let j=0;j<28;j++){
       const a=j<14?0:1,dx=a?1:-1
       const x=W*a-dx*(16+j%14*14)*z,len=(92+abs(cos(7*j))*185)*z,y=894
       const tip=x+dx*len*.18+sin(t*3+j)*12
       line(x,y,tip,y-len,j%3?'#8f9928':'#456727',7*z)
       if(j%3===0)oval(tip,y-len,9*z,32*z,'#884127')
     }
     if(type==='reed'){
       const p=phase(6,12)
       nut(W*(.62+.08*sin(.24*t)),807+7*sin(t*3),.42*z,.38*cos(t*3))
       const x=W*(.52-.26*p),y=832+8*sin(t*4)+(shot.bottle?-217:50)*p
       at(x,y,z,()=>{
         path('M-63 -20Q-63 -37 -46 -37H18L43 -17H77V17H43L18 37H-46Q-63 37 -63 20Z','#73dacd',6)
         box(-42,-23,54,46,paper,6);box(-29,-21,6,42,'#ba773f')
         box(69,-21,21,42,red,4)
         line(-45,-28,12,-28,'#ffffff8f',5)
       },-.32-p*.7)
       if(!shot.bottle&&t>10)splash(x,826,.45)
     }else{
       for(let j=-4;j<=4;j++){
         if(t<6+(j+4)*.52)continue
         oval(x+j*24*z,719,11*z,10*z,ink)
         if(j>0)for(const d of [-1,1])oval(x+j*24*z,719+(4-j)*16*z*d,11*z,10*z,'#68453b')
       }
       nut(W*mix(.69,.5,phase(4,13)),803+7*sin(t*3),.55*z,.5*sin(2*t))
     }
   }else if(type==='point'){
     const p=phase(8,12),fall=phase(10,12)
     at(W*.5,382+262*p,z,()=>{
       cloth(0,0,.8,!shot.flag)
       if(!shot.flag&&fall)path('M56 -105L143 -80L78 -58Z','#e7c887')
     },-.2+sin(t*4)*.3+fall)
   }else if(type==='echo'){
     for(const side of [-1,1]){
       const beat=(t+2)%6,hit=max(0,1-abs(beat-.52)*4,1-abs(beat)*4)
       oval(x+side*(42-18*hit)*z,704,28*z,25*z,ink)
       oval(x+side*(42-18*hit)*z,698,25*z,20*z,'#af8372')
     }
     for(const beat of [4,4.52,10,10.52]){
       const d=(t-beat)*.6
       if(d<0||d>1)continue
       c.beginPath();c.arc(x,694,55+d*186,0,PI*2);c.strokeStyle='#fff7c0';c.lineWidth=7*(1-d);c.stroke()
     }
   }else{
     const p=phase(3,10),y=mix(730,305,p),dx=x+34*sin(2*t)
     line(x,759,dx,y,paper,3)
     if(t<2){wood(x,675,154,.5);wood(x,673,173,-.7)}
     else kite(dx,y,z*.81,!shot.flag)
   }
 }
 function shelter(){
   const build=shot.bayCut==='roof',u=build?phase(.1,13):1
   at(W*.5,653,min(1,W/983),()=>{
     for(let j=0;j<4;j++)wood(-240+j*152,16,180,.05*sin(j),33)
     for(let j=0;j<3;j++){
       const p=ease(.03+j*.19,.39+j*.19,u)
       wood((j-1)*176,-151*p,383,p*[.64,1.57,-.64][j],32)
     }
     const drape=ease(.61,1,u)
     if(drape>0){
       at(0,-302,1,()=>{
         c.scale(1,drape)
         path('M-391 318L-45 -16L96 -12L404 307L158 311L-24 47L-230 316Z','#175762',8)
         path('M-391 318L-45 -16L-230 316Z','#329284')
         path('M-24 47L-45 -16L96 -12L404 307L158 311Z','#288785')
         for(let j=0;j<9;j++)box(-37+j*39,j*32,16,6,paper)
       })
     }
   })
 }
 function fire(){
   at(W*.5,814,z*.88,()=>{
     glow(0,-50,346+18*cos(t*4),'#ff9233')
     wood(0,0,246,.16,39);wood(0,0,262,-.14,41)
     for(let j=0;j<12;j++){
       const x=45*sin(j*6.79),h=72+(j<6?84:20)+32*sin(t*6+j)
       path('M'+(x-37)+' -20q-11 -42 37 '+(-h)+'q48 '+(h*.73)+' 37 '+h+'Z',j<6?'#eb492b':j<10?'#ff9b32':'#ffe77d')
     }
     for(let j=0;j<30;j++){
       const p=(j*.763+t*.38)%1
       oval((28+64*p)*cos(3*j+4*t),-80-268*p,4-3*p,7-6*p,j%2?gold:paper)
     }
   })
 }
 function camp(front){
   const type=shot.bayCut,night=!['trail','pass','meet','roof','dawn'].includes(type),day=type==='dawn'
   const trail=type==='trail',pass=type==='pass',meet=type==='meet',close=type==='nut',sail=type==='drift'
   const hosts=['visit','dirge','nut','drift','dawn'].includes(type)
   if(!front){
     sky(night,!night&&!day&&!trail)
     arch(W*(.5+.03*sin(t*.4)),556,pass?1.09:meet?.92:.56,night)
     sand(night)
     for(let j=0;j<10;j++){
       const x=j<5?0:W
       const scroll=trail?((j*319-t*125)%(W+384)+W+384)%(W+384)-192:x+(j<5?1:-1)*(j%5)*W*.038
       pine(scroll,596,trail?.61+.83*(j%3)*.51:1.75-j%5*.26,night?'#0c172d':j%2?'#153b3e':'#236050')
     }
     if(!trail&&!pass&&!meet&&!day&&!hosts)shelter()
     if(type==='visit')rescue()
     const walk=pass||meet||trail
     const move=walk?phase(0,14):0
     if(hosts){
       const enter=type==='visit'?phase(3.2,6):1
       for(const [j,id] of ['host','guide'].entries()){
         if(!enter)continue
         const offset=close?phase(0,1.18)*(1-phase(10,12)):0
         const dx=small?.19:.14+.18*offset
         stand(id,W*(.5+(j-.5)*dx),mix(541,small&&close?621:657,enter),min(W*.32,sail?269:316)*(.12+.88*enter),sin(enter*PI),j?-3:3)
       }
     }
     shot.people.forEach((id,j)=>{
       const side=j<2?-1:1
       const dest=hosts?[.078,.244,.756,.922]:[.12,.31,.69,.88]
       let x=W*(shot.people.length===2?(j?.72:.28):dest[j])
       if(trail)x=W*(.105+j*.218+.14*move)
       if(pass||meet){
         const inside=j===1||j===2
         const gateway=inside?.19:.36
         const distance=meet?mix(gateway,inside?.092:.265,move):mix(inside?.26:.42,gateway,move)
         x=W*(.5+side*distance)
       }
       if(type==='roof')x-=side*W*.05*sin(t*1.14+(j<2?0:2))
       const y=(sail?681:hosts?789:pass?mix(757,664,move):meet?mix(664,781,move):765)+17*sin(j*9)
       const h=min(W*(hosts?.325:.41),sail?270:hosts?336:408)*(pass?1-.3*move:meet?.7+.3*move:1)
       stand(id,x,y,h,walk?.83*(1-phase(12,14)):type==='roof'?.53:0,walk?side*4:side*-2)
     })
     return
   }
   if(!day&&!sail&&night&&!close)fire()
   if(meet)nut(W*.5,743,.4*z)
   if(type==='dirge'&&t>6)glow(W*.5,727,66,gold)
   if(close){
     const u=phase(0,1.18)*(1-phase(10,12))
     at(W*.5,small?748:735-151*u,z*(.51+(small?1.23:1.83)*u),()=>{
       glow(0,0,169,'#ffb33a');nut(0,0,1,sin(2.4*t)*.08)
     })
   }
   if(sail){
     wave(697,9,0,'#255769')
     at(mix(W*.28,W*.79,phase(.2,12)),780+9*sin(2*t),min(1.05,W/805),()=>{
       wood(24,-89,202,PI*.5)
       path('M29 -197L152 -76H29Z',paper,5)
       path('M-161 -26H169L104 41H-111Z','#cd5938',6)
       nut(-57,-56,.56,.27*sin(2*t))
       label('★',15,12,39,paper)
     },.05*sin(t*2))
     wave(833,18,0,'#112e48')
   }
 }

 function blink(){
   dock()
   shot.people.forEach((id,j)=>stand(id,W*(.23+j*.18),773+37*sin(j*3),min(396,W*.39)))
   for(const at of [1,2.4,9,10.4]){
     const x=at<4?W*.78:W*.59,y=at<4?414:591
     const power=still?.49:max(0,1-abs(t-at)*1.48)
     if(!power)continue
     glow(x,y,162*power,paper);oval(x,y,23*power,23*power,paper)
     for(let i=0;i<8;i++)box(x-42*power+9*sin(i+t),y+38+i*13,84*power,4,'#ffe38990')
   }
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   if(s.archive){
     campPlayer.mount(s.archive,root)
     root.classList.add('inReel')
     root.insertAdjacentHTML('afterbegin','<section class="reelOverlay bayRecall"><div class="reelSlug">'+menuArt('memory')+esc(s.chapter)+'</div><div class="bayVoice">'+avatar(sim(s.people[0]))+'<h1></h1></div></section>')
     return true
   }
   const ids=new Set(s.people)
   if(['photo','cup','name','rules','gun'].includes(s.finalCut)){ids.add('host');ids.add('guide')}
   if(s.caseCut||s.finalCut||s.wayCut||s.dareCut)for(const [id] of s.lines)ids.add(id)
   if(['visit','dirge','nut','drift','dawn'].includes(s.bayCut)){ids.add('host');ids.add('guide')}
   stage.className='cinematic enduranceScene bayScene '+(s.caseCut?'caseScene case-'+s.caseCut:s.finalCut?'finalScene final-'+s.finalCut:s.dareCut?'dareScene dare-'+s.dareCut:s.wayCut?'wayScene way-'+s.wayCut:'bay-'+s.bayCut)
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('episodes')+'<b>'+esc(s.headline)+'</b></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'+
     (s.photo||[]).map(id=>'<img hidden class="snapshot" src="'+sim(id).src+'" alt="">').join('')
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function draw(s,time){
   stage=el('stage');shot=s
   const part=min(s.lines.length-1,floor(time/4))
   const [id,speech]=s.lines[part]||[]
   still=reduced.matches;t=s.finalCut==='frame'?11:still?max(0,part)*4+2:time
   if(s.archive){
     campPlayer.draw(s.archive,t*(s.archive.seconds-.05)/s.seconds)
     const heading=stage.querySelector('.bayVoice h1')
     if(heading.textContent!==speech)heading.textContent=speech
     return
   }
   const cv=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(cv)
   const unit=cv.height/900,type=s.bayCut
   W=cv.width/unit;k=stage.clientWidth/W;small=W<1100;z=min(1,W/960)
   speaker=id;source=W/2
   if(s.caseCut)specialFilm.backdrop(s,cv,t)
   if(s.finalCut)finaleFilm.backdrop(s,cv,t)
   if(s.dareCut)dareFilm.backdrop(s,cv,t)
   if(s.wayCut&&['hill','finish','winners','clock','result','part','farewell','night'].includes(s.wayCut))lake.shore(cv,t,['part','farewell','night'].includes(s.wayCut)?2:1,cv.height*.48,44*sin(t*.4))
   if(type==='blink')lake.shore(cv,t,2,cv.height*.48,44*sin(t*.4))
   const inside=type==='photo'||type==='meal'
   if(inside)campArt.draw(cv,{location:type==='photo'?'cabin':'mess',kind:'camp'},t)
   if(fx.width!==cv.width||fx.height!==cv.height){fx.width=cv.width;fx.height=cv.height}
   for(const el of stage.cast.values())el.hidden=true
   for(const layer of [cv,fx]){
     c=layer.getContext('2d');bind(c,W)
     c.save();c.setTransform(unit,0,0,unit,0,0);c.lineCap='round';c.lineJoin='round'
     const front=layer===fx
     if(front)c.clearRect(0,0,W+1,901)
     if(s.caseCut)specialFilm.paint(s,front,{c,W,z,t,small,still,sky,sand,stand,dock,wood,fire,phase})
     else if(s.finalCut)finaleFilm.paint(s,front,{c,W,z,t,small,still,sky,sand,stand,dock,wood,fire,phase})
     else if(s.dareCut)dareFilm.paint(s,front,{c,W,z,t,small,still,sky,sand,stand,dock,wood,fire,phase})
     else if(s.wayCut)wayFilm.paint(s,front,{c,W,z,t,small,still,sky,sand,arch,shelter,stand,dock,wood,fire,phase})
     else if(inside)house(front)
     else if(type==='blink'){if(!front)blink()}
     else if(type==='map'){if(!front){sky(false,true);route()}}
     else if(['front','surge','rip','hush'].includes(type))squall(front)
     else if(['reed','point','message','echo','kite'].includes(type))beaches(front)
     else camp(front)
     c.restore()
   }
   const storm=type==='rip'||type==='surge'
   const shake=storm&&!still?sin(24*t)*max(0,1-abs(t-2.25))*.42:0
   const closeup=s.finalCut==='silver'||s.dareCut==='quiet'||s.wayCut==='pact'||s.wayCut==='part'||type==='truce'||type==='echo'||type==='reed'
   const zoom=still?1:closeup?1+(small?.12:.29)*phase(0,5):storm?1.06-.05*phase(2,10):1+.04*phase(0,10)
   const center=closeup?.5+.18*sin(PI*(phase(1,10)-.5)): .5
   for(const layer of [cv,lens,fx]){
     layer.style.transformOrigin=(center*100)+'% 62%'
     layer.style.transform=s.broll?'translateY(-13%) scale(1.04)':'translateY('+shake+'%) scale('+zoom+')'
   }
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof id==='string'?gold:mint)
   bubble.style.setProperty('--source',(center*100+zoom*(100*source/W-center*100))+'cqw')
   if(bubble.dataset.line!==String(part)){
     bubble.dataset.line=part
     bubble.querySelector('h1').textContent=id===undefined?s.chapter:sim(id).name+(id==='guide'&&type==='front'?' · rádión':'')
     bubble.querySelector('p').textContent=speech||''
     if(s.caseCut||s.finalCut||s.wayCut||s.dareCut){
       const remote=((s.caseCut||s.finalCut)&&stage.cast.get(id)?.hidden)||(s.dareCut==='video'&&part===0||s.dareCut==='warm'&&id==='guide'||s.dareCut==='attempt'&&id==='guide'||s.dareCut==='title'&&id==='host')||(s.wayCut==='rail'&&part===1)||s.wayCut==='map'||s.wayCut==='trace'||s.wayCut==='finish'&&id==='host'
       bubble.classList.toggle('remote',remote)
       bubble.querySelector('.portrait')?.remove()
       if(remote)bubble.insertAdjacentHTML('beforeend',avatar(sim(id)))
     }
   }
   const score=stage.querySelector('.soloScore')
   if(s.caseCut)return specialFilm.hud(s,time,score)
   if(s.finalCut)return finaleFilm.hud(s,time,score)
   if(s.dareCut)return dareFilm.hud(s,time,score)
   if(s.wayCut)return wayFilm.hud(s,time,score)
   const text=type==='truce'&&time>=8?(s.ok?sim(s.people[1]).name+' · +5 a következő próbán':'Nem született egyezség'):
     type==='reed'||type==='message'?'Nyugati part':type==='point'||type==='echo'||type==='kite'?'Keleti part':''
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index||!s.bayCut)continue
     const face=s.archive||s.bayCut==='truce'
     log.unshift('<button data-cut="'+i+'">'+(face?avatar(sim(s.people[0])):'')+'<span>'+esc(s.chapter)+'</span><strong>▶</strong></button>')
   }
   el('journal').innerHTML='<h3>Az öböl naplója</h3>'+log.join('')
 }
 return {mount,draw,journal}
})()
