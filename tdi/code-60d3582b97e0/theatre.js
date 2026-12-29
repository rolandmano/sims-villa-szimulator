// Lakeside theatre. All camera cues, instruments and score reveals use the player's clock.
const theatre=(()=>{
 const {sin,cos,PI}=Math,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 const palettes={drums:['#ff6c48','#ffc342'],glass:['#51f2f6','#8c8dff'],trick:['#ec73fd','#ffcb50'],
   mic:['#ff755c','#ffbe76'],lights:['#76efeb','#ce84ff'],deck:['#ff429b','#43ebfd']}
 let c,W,H,X,Y,narrow,cache
 const local=(x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);f();c.restore()}
 function rect(x,y,w,h,color,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()}
 function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=color;c.fill()}
 function gradient(x,y,x1,y1,...colors){
   const g=c.createLinearGradient(x,y,x1,y1)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 const grad=(a,b,...s)=>gradient(0,a,0,b,...s)
 function glow(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
   oval(x,y,r,r,g)
 }
 function path(color,w,...coords){
   c.beginPath();c.moveTo(coords[0],coords[1])
   for(let j=2;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1])
   if(w){c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=color;c.stroke()}
   else{c.closePath();c.fillStyle=color;c.fill()}
 }
 function star(x,y,r,color,spin=0,sides=5){
   const pts=[]
   for(let k=0;k<2*sides;k++){
     const a=k*PI/sides+spin,length=k%2?r*.46:r
     pts.push(x+length*sin(a),y-length*cos(a))
   }
   path(color,0,...pts)
 }
 function type(text,x,y,size,color,max=1000){
   c.textAlign='center';c.font=size+'px Sim';c.fillStyle=color;c.fillText(text,x,y,max)
 }
 const gold='#ffe698'
 function backdrop(dawn){
   const random=createRng(619).next
   const old=c,b=document.createElement('canvas')
   b.width=W*1.25;b.height=H*1.25
   c=b.getContext('2d');c.scale(1.25,1.25)
   const horizon=Y*.72
   rect(0,0,W,H,grad(0,horizon,...(dawn?['#29588c','#ff926e','#ffde87']:['#100e36','#37327c','#ac5e92'])))
   for(let i=0;i<190;i++)oval(W*random(),horizon*random(),.6+random()*2,1.6,'#ffe9b680')
   const moon=W*.72
   glow(moon,horizon*.51,212,'#ffe8ba99')
   oval(moon,horizon*.51,63,63,'#fff3c9')
   for(let layer=0;layer<3;layer++){
     for(let i=-1;i<20;i++){
       const x=i*118,y=horizon-68-random()*138+layer*42
       path(['#594784','#322c68','#221e52'][layer],0,x-163,horizon,x,y,x+41,y+24,x+61,y+23,x+225,horizon)
     }
   }
   for(let i=0;i<113;i++){
     const x=random()*W,h=(40+random()*83)*(.55+Math.abs(x-X)/X)
     for(let j=0;j<3;j++){
       const y=horizon-h+j*h*.23
       path('#111938',0,x,y,x-h*.16,y+h*.54,x+h*.16,y+h*.54)
     }
   }
   rect(0,horizon,W,Y-horizon,grad(horizon,Y,dawn?'#fbbb8f':'#8c66bd','#205285','#111838'))
   for(let i=0;i<249;i++){
     const x=random()*W
     rect(x,horizon+random()*(Y-horizon),7+random()*74,2+random()*3,Math.abs(x-moon)<109?'#ffc894ac':'#8cddf74d',2)
   }
   rect(0,Y,W,H-Y,grad(Y,H,'#49203a','#b65742','#401737','#100f28'))
   for(let i=0;i<26;i++)path('#21102b69',3,i*W/25,Y,X+(i-12.5)*W/10,H)
   for(let i=0;i<9;i++)rect(0,Y+8+i*i*8,W,2,'#ffb36463')
   for(let side of [-1,1])local(X,0,1,()=>{
     c.scale(side,1)
     const w=narrow?112:212
     rect(X-w+29,0,w,Y+18,'#220e2c')
     for(let j=0;j<8;j++){
       const x=X-w+j*w/8,y=Y+23-44*j/8
       const g=gradient(x,0,x+w*.22,0,'#651337','#de3651','#7a143b','#390f30')
       c.beginPath();c.moveTo(x-72,0);c.bezierCurveTo(x-84,224,x+91,328,x,y)
       c.quadraticCurveTo(x+w*.16,y+25,x+w*.28,y);c.lineTo(x+w*.33,0);c.closePath()
       c.fillStyle=g;c.fill()
     }
     path('#e8a34e',16,X-w+45,Y*.51,X-1,Y*.6)
     path(gold,4,X-w+45,Y*.51,X-1,Y*.6)
     star(X-w+46,Y*.51,23,gold)
     for(let i=0;i<8;i++){
       const x=i*X/7
       rect(x-5,0,10,89,'#140c25')
     }
   })
   for(let j=0;j<4;j++){
     const x=j*W/4
     c.beginPath();c.moveTo(x-24,0);c.lineTo(x-20,34);c.quadraticCurveTo(x+W/8,154,x+W/4+20,34);c.lineTo(x+W/4+23,0)
     c.fillStyle=grad(0,100,'#310e2a','#bc2146','#561133');c.fill()
     c.strokeStyle='#e49b4d';c.lineWidth=7;c.stroke()
   }
   for(let i=0;i<37;i++){
     const x=i*W/36,y=47+68*Math.abs(sin(i/9*PI))
     glow(x,y,33,'#ffc5548c');oval(x,y,7,8,'#fffac2')
   }
   c=old;return {b,W,H,dawn}
 }
 function image(id,size,x,y,t,tilt=0,depth=1.36,performer=false){
   const photo=el('stage').players.get(id)
   if(!photo?.naturalWidth)return
   const m=typeof id==='string'?byId.get(id):catalog.cast[id],a=m.avatarCrop
   const w=size*a.zoom
   local(x,y,1,()=>{
     c.beginPath()
     if(performer){
       // Leave the original cutout visible beside the waist, down to its own edge.
       const hip=size*depth
       c.moveTo(-w,-w);c.lineTo(w,-w);c.lineTo(w,hip+71)
       c.lineTo(71,hip+71);c.lineTo(57,hip);c.lineTo(-57,hip)
       c.lineTo(-71,hip+71);c.lineTo(-w,hip+71);c.closePath()
     }else c.rect(-w,-w,2*w,w+size*depth)
     c.clip()
     c.translate(0,size);c.rotate(tilt);c.translate(0,-size+size*.014*sin(t*4))
     c.drawImage(photo,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   })
 }
 function lights(t,colors,level){
   for(const side of [-1,1]){
     const x=X+side*X*.67,y=109,a=X+side*(172+sin(t*.83)*214)
     const color=colors[Number(side>0)]
     local(x,y,1,()=>{
       c.rotate(Math.atan2(x-a,Y-y))
       rect(-49,-48,98,68,'#13122d',11)
       rect(-43,-32,86,33,'#38345a',8)
       rect(-34,4,68,16,color,6)
       glow(0,19,90,color+'99')
     })
     c.save();c.globalCompositeOperation='screen';c.globalAlpha=level
     path(grad(y,Y,color+'77',color+'09'),0,x-31,y+17,x+31,y+17,a+217,Y+94,a-217,Y+94)
     oval(a,Y+94,218,47,color+'51')
     c.restore()
   }
   for(let j=0;j<64;j++){
     const x=(j*173+sin(j*3+t*.68)*38+41)%W,y=Y-((j*79+t*(17+j%18))%(Y-81))
     const r=2+1.55*sin(t*3+j)
     oval(x,y,r,r,'#fff5bca3')
   }
 }
 function footlights(t){
   const y=Y+104
   rect(0,y,W,H-y,grad(y,y+102,'#c57538','#512444','#140f27'))
   rect(0,y,W,6,gold)
   for(let j=0;j<26;j++){
     const x=(j+.5)*W/26
     glow(x,y+21,41,'#ffa827b9')
     oval(x,y+21,9,10,sin(j-t*6)>.4?'#fffbd9':'#ffd875')
   }
 }
 function audience(ids,t){
   const split=Math.ceil(ids.length/2)
   for(let i=0;i<ids.length;i++){
     const front=i>=split,j=front?i-split:i,gap=W/(front?ids.length-split:split)
     const size=Math.min(gap*.68,narrow?105:140)
     const x=gap*(j+.5),y=Y+137+(front?size*.72:0)+10*sin(j*41+t*3.1)
     image(ids[i],size,x,y,t,.062*sin(t*2+i))
   }
   rect(0,Y+32,W,H-Y,grad(Y+32,H,'#0b092300','#170e2bcf','#0d0a1c'))
 }
 function stand(width,color,decor=true){
   rect(-width/2,-24,width,176,grad(-24,135,'#462849','#131128','#0c1128'),18)
   rect(-width/2,-24,width,12,color,5)
   rect(-width/2+12,-6,width-24,4,gold,2)
   if(decor)for(let side of [-1,1])for(let i=0;i<4;i++)star(side*(width*.18+i*width*.079),32,9,gold)
 }
 function microphone(t){
   path('#111023',21,-92,71,-92,-135,-21,-184)
   path('#b3b0be',5,-95,71,-95,-135,-21,-184)
   local(-15,-187,1,()=>{
     c.rotate(-.53)
     rect(-53,-12,56,24,'#171425',7);oval(2,0,25,24,'#ded4b2')
     for(let j=-2;j<3;j++)path('#534861',3,-15,j*7,19,j*7)
     rect(-7,-24,8,48,gold)
   })
 }
 function percussion(t,color){
   for(let side of [-1,1]){
     for(let j=0;j<2;j++){
       const x=side*(88+j*141),y=-74-j*47
       rect(x-76,y,152,134,gradient(x-76,0,x+76,0,'#451730',color,'#861d32','#290e28'),12)
       for(let i=-1;i<=1;i++)rect(x-5+i*58,y+10,9,96,'#ffca78',4)
       for(let row=0;row<2;row++){
         const rim=y+46+row*58
         rect(x-76,rim,152,8,gradient(x-76,rim,x+76,rim,'#8b4e44',gold,'#fff3b5','#9d4c32'),3)
         for(let l=-2;l<=2;l++)oval(x+l*31,rim+4,3,3,'#79393d')
       }
       oval(x,y,80,27,gold)
       oval(x,y,72,21,'#ffe7c0')
     }
     const clock=t*2+(side===1?.5:0),phase=clock%1
     const change=ease(phase),outer=Math.floor(clock)%2
     const v=outer?1-change:change,lift=sin(PI*phase)
     const x=side*(88+141*v),y=-74-v*47-lift*125
     const rootX=side*(62+10*v),rootY=-105-12*lift
     path('#66303e',16,rootX,rootY,x,y)
     path('#ffe09c',9,rootX,rootY,x,y)
     oval(x,y,12,12,'#fff1c8')
     if(phase<.56){
       const ax=side*(88+outer*141),ay=-74-outer*47
       glow(ax,ay,112*(1-phase),'#ffe44fe6')
       c.beginPath();c.ellipse(ax,ay,67+31*phase,17+41*phase,0,0,2*PI)
       c.lineWidth=5*(1-phase);c.strokeStyle='#fff9cd';c.stroke()
       for(let j=-1;j<2;j++)star(ax+89*j*phase,ay-46-93*phase,13*(1-phase),gold,t,4)
     }
   }
   oval(0,10,118,114,'#d7984f');oval(0,10,108,104,'#211731');star(0,10,57+6*cos(t*4*PI),gold)
 }
 function glasses(t){
   const notes=[0,2,4,7,5,4,2,1,0,3,5,7,6,5,4,2]
   const n=Math.floor(t*2),phase=t*2-n
   const hit=notes[n%16],next=notes[(n+1)%16]
   const x=i=>(i-3.5)*83
   stand(744,'#5ff1ff')
   for(let i=0;i<8;i++){
     const a=x(i),y=-163+i*7
     const color=['#f56196','#fd7b4e','#ffbd5b','#ffe794','#6fedbe','#53d2ec','#8c98ff','#df92fd'][i]
     if(i===hit){
       glow(a,y,122,color+'e1')
       for(let j=1;j<=3;j++){
         c.beginPath();c.ellipse(a,y-20*j*phase,36+j*10*phase,7+j*3*phase,0,0,2*PI)
         c.lineWidth=3*(1-phase);c.strokeStyle='#efffff';c.stroke()
       }
     }
     path('#9ccdff6b',0,a-36,y,a+36,y,a+26,-27,a-26,-27)
     path(color+'c8',0,a-30,y+29,a+30,y+29,a+23,-32,a-23,-32)
     path('#f5ffff',4,a-36,y,a-26,-27,a+26,-27,a+36,y)
     oval(a,y,37,8,'#d5fff9');oval(a,y,31,5,'#527c93')
     path('#ffffffc9',5,a-22,y+17,a-17,-52)
   }
   const a=x(hit)+(x(next)-x(hit))*ease(phase),b=-170+(a/83+3.5)*7-85*sin(phase*PI)
   glow(a,b,51,'#ffde84');oval(a,b,14,14,'#fff6bb')
   for(let j=0;j<3;j++)star(x(hit)+sin(j*9)*38,-209-j*23-phase*74,14*(1-phase),gold,t,4)
 }
 function magic(t,col){
   stand(607,col)
   const flare=ease((t-3.5)/1.2)
   for(let j=0;j<18;j++){
     const a=j*PI/9+t*.52,q=flare*ease((t-3-j*.17)/1.3)
     if(!q)continue
     const x=sin(a)*354*q,y=-175+q*(-118+174*cos(a))
     if(Math.abs(x)<119&&y<-264)continue
     local(x,y,.9*q,()=>{
       c.rotate(a)
       rect(-34,-52,68,104,'#ffd583',6);rect(-30,-48,60,96,'#fff6dc',5)
       star(0,0,24,j%2?'#be2459':'#2d225a')
       star(-21,-37,6,'#dd3359')
     })
   }
   rect(-111,-136,222,107,grad(-136,-29,'#44254d','#080b26'),12)
   rect(-111,-111,222,31,col)
   oval(0,-143,157,31,'#af669b');oval(0,-148,142,24,'#1c112b')
   const u=clamp((t-11.56)/1.4)
   if(u){
     const x=-193*ease(u),y=-133-157*u
     glow(x,y,157,gold+'bb');star(x,y,76*u,gold,2*PI*u)
     star(x,y,46*u,'#fff8d2',2*PI*u)
     for(let j=0;j<12;j++){
       const angle=t*1.6+j*PI/6
       star(x+104*u*cos(angle),y+105*u*sin(angle),u*(5+3*sin(t*5+j)),gold,t,4)
     }
   }
   local(132,-119,1,()=>{c.rotate(-.63+.55*sin(PI*t*.5));rect(0,-8,193,16,'#0c0b21');rect(158,-8,44,16,'#fff1c8');star(202,0,22,gold,t,4)})
 }
 function fox(t,color){
   const pts=[[-177,-199],[-63,-148],[0,-174],[63,-148],[177,-199],[155,-38],[194,28],[93,59],[0,154],[-93,59],[-194,28],[-155,-38],[-177,-199],[-100,-21],[0,127],[100,-21],[177,-199]]
   const end=ease(t/12)*(pts.length-1)
   for(let j=0;j<end;j++){
     const [a,b]=pts[j],[u,v]=pts[j+1],f=clamp(end-j)
     c.shadowColor=color;c.shadowBlur=23
     path(color,13,a,b,a+(u-a)*f,b+(v-b)*f)
     path('#ffffff',4,a,b,a+(u-a)*f,b+(v-b)*f)
     c.shadowBlur=0;star(a,b,13,gold,t,4)
     if(f<1)glow(a+(u-a)*f,b+(v-b)*f,82,'#fffaba')
   }
   if(t>11.8){
     for(const side of [-1,1])star(82*side,2,23,gold,t,4)
     oval(0,119,21,13,gold)
     for(let j=0;j<32;j++)star(252*cos(j),241*sin(j),6+4*sin(j+t*4),color,t)
   }
 }
 function mixer(t,col){
   stand(750,col)
   for(const side of [-1,1]){
     local(side*206,-42,1,()=>{
       c.scale(1,.51)
       oval(0,0,135,135,'#120d29')
       for(let j=0;j<7;j++){
         oval(0,0,127-j*12,j?127-j*12:127,j%2?'#201c3b':'#3e2d54')
       }
       c.rotate(side*t*4+.9*sin(t*8));oval(0,0,54,54,col);star(0,0,26,gold)
       for(let i=0;i<32;i++)oval(119*cos(i*PI/16),119*sin(i*PI/16),3,3,i%4?col:gold)
       path('#feeeca',4,84,0,125,0)
     })
   }
   for(const side of [-1,1]){
     const px=side*339
     oval(px,-126,19,19,'#100d26')
     path('#c2c8e8',7,px,-126,px-side*18,-82,px-side*68,-68)
     rect(px-side*68-12,-74,24,17,'#918eb5',4)
     for(let j=0;j<6;j++)rect(side*99+(side>0?0:-25),-127+j*14,25,9,sin(j*2+t*9)>0?col:'#352647',3)
   }
   rect(-85,-126,170,134,'#221636',6)
   for(let i=0;i<8;i++){
     const steps=2+Math.floor(4*(1+sin(t*12+i*8)))
     for(let j=0;j<steps;j++)rect(-71+i*18,-19-j*10,13,7,j<6?'#65fcd8':'#ffc059',2)
   }
 }
 function effect(s,t,colors){
   const {key,slip}=s.act
   const beat=slip&&t>=7.4&&t<8.5?7.4:t
   const size=narrow?304:280
   const shift=key==='lights'?(narrow?-128:-250):0
   if(key==='deck'){
     for(let side of [-1,1])for(let i=0;i<7;i++){
       const a=X+side*(narrow?281:359)
       path(colors[Number(side>0)]+'89',3,a,Y,a+side*(40+i*32),128+sin(t*3+i*.2)*135)
     }
   }
   local(X+shift,Y+9,narrow?1.13:1,()=>{
     const tilt=(key==='drums'||key==='deck'?.088:.043)*sin(beat*PI*2)
     const bounce=key==='deck'||key==='drums'?13:5
     const bob=sin(beat*4*PI)*bounce+23*sin(PI*clamp((t-14)/1.9))
     glow(0,-225,364,colors[0]+'92')
     image(s.act.id,size,0,-size*1.17+bob,beat,tilt,1.5)
     if(key==='drums')percussion(beat,colors[0])
     if(key==='glass')glasses(beat)
     if(key==='trick')magic(beat,colors[0])
     if(key==='deck')mixer(beat,colors[1])
     if(key==='mic'){stand(492,colors[0]);microphone(beat)}
     if(key==='lights')stand(485,colors[0])
     if(key==='lights')local(narrow?290:516,-239,narrow?.69:1,()=>fox(beat,colors[0]))
   })
 }
 function lineup(s,t){
   const n=narrow?286:312
   for(let j=0;j<3;j++){
     const x=X+(j-1)*W*(narrow?.31:.23)
     const v=ease((t-j*.57)/.76)
     if(!v)continue
     const col=live.teams[s.team].color,id=s.people[j]
     local(x,Y+12+32*(1-v),1,()=>{
       c.globalAlpha=v
       glow(0,-215,n*1.18,col+'90')
       image(id,n,0,-n*1.21+9*sin(t*4+j),t,.033*sin(t*3+j))
       stand(n*.99,col,false)
       type(catalog.cast[id].name,0,24,narrow?43:40,'#fff7e2',n*.94)
       type(s.slots?s.slots[j].title:'★',0,69,32,col,n*.94)
       if(s.slots)type(s.slots[j].pick.votes+' szavazat',0,111,28,gold,n*.94)
     })
   }
 }
 function jury(s,t,time){
   for(const j of [0,1]){
     const id=[live.host,live.guide][j],a=s.act,n=narrow?332:296
     const v=ease((time-[1.5,3][j])/.42)
     const x=X+(j-.5)*(narrow?480:692)
     local(x,Y,narrow?1.1:1,()=>{
       image(id,n,0,-1.27*n,t,.034*sin(t*3+j))
       stand(narrow?427:634,'#ffb451',false)
       type(byId.get(id).name,0,27,40,'#fff4c9',330)
       type(j?'Technika':'Előadás',0,72,32,'#f1aac5')
       local((j?1:-1)*(narrow?126:211),-55-(reduced.matches?1:v)*115,narrow?.79:1,()=>{
         rect(-11,-9,22,118,'#ac654c',6)
         oval(0,0,91,91,'#5b1d41');oval(0,-5,84,84,gold);oval(0,-5,76,76,'#32183d')
         type(v>0?String(j?a.tech:a.impact):'?',0,28,95,v>0?gold:'#a08db5')
       })
     })
   }
 }
 function invitation(t){
   // Foil print, perforated stub and moving reflections on the morning ticket.
   const slide=ease(t/1.3),p=ease(t/6)
   local(X+W*(1-slide),H*.48,(narrow?.78:1.05)+p*.11,()=>{
     c.rotate(-.16+.095*p)
     rect(-483,-222,1000,482,'#2c103899',30)
     rect(-500,-243,1000,474,grad(-243,231,'#fee6ab','#e4934b','#ffdd8f','#cf753e'),26)
     rect(-482,-225,964,438,'#9b3240',18)
     rect(-474,-217,948,422,'#ffe9b0',16)
     rect(-451,-194,902,376,grad(-194,180,'#471535','#9b2652','#431337'),14)
     for(const side of [-1,1]){
       for(let j=0;j<20;j++)star((j-9.5)*43,side*152-6,9,gold)
       for(let j=0;j<7;j++)oval(side*485,j*35-105,12,12,'#8e3f3c')
       star(392*side,0,42,gold)
     }
     type('WAWANAKWA    •    PARTI SZÍNHÁZ',0,-83,34,gold)
     type('Rivaldafény',0,35,135,'#471435',689)
     type('Rivaldafény',0,27,135,'#fff4cd',689)
     type('ESTI BELÉPŐ     /     20:30',0,106,38,gold)
     c.save();c.beginPath();c.rect(-484,-226,968,440);c.clip()
     const x=-790+ease((t-1.3)/2.9)*1660
     path('#ffefb536',0,x-159,221,x-20,221,x+208,-232,x+69,-232)
     path('#ffefb538',0,x+6,221,x+32,221,x+260,-232,x+234,-232)
     c.restore()
   })
 }
 function confetti(t){
   for(let j=0;j<118;j++){
     const x=(j*439+30*sin(t*2+j))%W,y=(t*176+j*71)%H
     local(x,y,1,()=>{c.rotate(j+t*3);rect(-7,-3,14,7,['#ff6384','#ffd473','#5bf9e7'][j%3])})
   }
 }
 function showPoll(s,time,t){
   const n=Math.min(13,Math.floor(time*2)),g=narrow?123:152
   s.ballots.forEach(([id,side],j)=>{
     const x=X+(j<7?j-3:j-9.5)*g,y=Y*.51+Math.floor(j/7)*g*1.29
     const col=j<n?live.teams[side].color:'#605977'
     oval(x,y,g*.49,g*.49,col)
     c.save();c.beginPath();c.arc(x,y,g*.445,0,PI*2);c.clip()
     oval(x,y,g*.445,g*.445,'#221934');image(id,g*.78,x,y-6,t);c.restore()
     if(j<n)star(x,y+.43*g,20,col)
   })
 }
 const cue=(a,b,t)=>ease((t-a)/(b-a))
 const lerp=(a,b,p)=>a+p*(b-a)
 function soloist(id,x,y,z,t,gait,tilt,bow,col){
   local(x,y,z,()=>{
     oval(0,0,131,17,'#0e092567')
     const bob=9*Math.abs(gait)
     for(const side of [-1,1]){
       const step=side*gait,knee=side*(33+8*step)+10*step
       const foot=side*34+14*step,lift=34*Math.max(0,step)
       path('#110c25',53,side*27,-171-bob,knee,-94-lift,foot,-16-lift)
       path('#29283f',42,side*27,-171-bob,knee,-94-lift,foot,-16-lift)
       path('#44425d',10,side*27-12,-165-bob,knee-12,-96-lift,foot-12,-20-lift)
       rect(foot-24,-28-lift,51,28,'#110e23',12)
       rect(foot-24,-9-lift,51,7,col,3)
     }
     rect(-58,-197-bob,116,43,'#221d37',15)
     local(0,-171-bob,1,()=>{
       c.rotate(tilt+.24*bow)
       c.scale(1,1-.28*bow)
       image(id,172,0,-184,t,0,1.12,true)
     })
   })
 }
 function marquee(a,t,col){
   for(const side of [-1,1]){
     const x=X+side*W*.344,y=Y-8
     const power=.53+.47*sin(t*PI*4)
     const size=Math.min(1,W/1490)
     local(x,y,size,()=>{
       rect(-68,-209,136,236,'#100d24',13)
       rect(-60,-200,120,217,'#26223f',9)
       for(let j=0;j<2;j++){
         const yy=-45-103*j
         oval(0,yy,53,53,'#0e0e22')
         oval(0,yy,47,47,grad(yy-47,yy+47,'#413457','#100e22'))
         oval(0,yy,31+3*power,31+3*power,'#0b0c1e')
         oval(0,yy,15+4*power,15+4*power,col)
         glow(0,yy,70,col+'50')
       }
       if(a.key==='deck')for(let j=0;j<6;j++){
         const n=2+Math.floor((1+sin(t*12+j))*6)
         for(let l=0;l<n;l++)rect(side*(81+13*j),5-l*16,10,12,l>10?gold:col,2)
       }
     })
   }
 }
 function stageAction(s,t,colors){
   const {act:a}=s,{key,id,slip}=a,dir=a.i%2?1:-1
   const music=Math.min(16,Math.max(0,t-4))
   const hold=slip&&music>=7.4&&music<8.5
   const beat=hold?7.4:music
   const entrance=cue(.25,3.54,t),exit=cue(21.86,24,t)
   const motion=sin(PI*entrance)+sin(PI*exit)
   const bow=key==='mic'?0:sin(PI*cue(20,21.94,t))
   const playing=cue(3.54,4.2,t)*(1-cue(19.6,20.2,t))
   const work=cue(3.22,4,t)*(1-cue(19.87,20.52,t))
   const z=narrow?Math.min(1.15,H/1160):1
   const anchor=key==='lights'?X-.158*W:key==='mic'?X-.13*W:X
   const x=lerp(anchor,X+dir*W*.58,1-entrance)-dir*W*.62*exit
   const floor=Y+62
   const strong=key==='deck'||key==='drums'
   const sway=strong?.067*sin(beat*2*PI):key==='mic'?.081*sin(beat*3):.036*sin(beat*3)
   const tilt=playing*(sway+(hold?-.16:0))+.047*motion*sin(t*10)
   const gait=sin(t*10)*Math.min(1,2.1*motion)
   const jump=playing*(strong?19:5)*Math.abs(sin(beat*2*PI))
   const activeX=x+z*playing*(key==='glass'?88*sin(beat*1.6):key==='deck'?39*sin(beat*PI):0)
   const spotX=lerp(x,X,.11)
   path(grad(0,floor,'#fff6bb1c','#fff0ad4a'),0,X-46,0,X+46,0,spotX+164*z,floor,spotX-164*z,floor)
   oval(spotX,floor,166*z,29*z,'#ffec9e6d')
   glow(x,floor-218*z,346*z,colors[0]+'69')
   if(key==='deck'&&playing)for(let side of [-1,1])for(let i=0;i<8;i++){
     const px=X+side*W*.265
     path(colors[Number(side>0)]+'88',3,px,Y,px+side*(42+i*41),132+sin(beat*3+i*.24)*167)
   }
   if(key==='lights'&&work){
     const foxScale=Math.min(1.1,W/1230)
     local(X+W*.151,Y-237*z,foxScale,()=>{
       c.globalAlpha=work;fox(beat,colors[0])
     })
   }
   soloist(id,activeX,floor-jump,z,t,gait,tilt,bow,colors[0])
   if(!work)return
   local(anchor,Y+work*7,z,()=>{
     c.globalAlpha=work
     c.translate(0,126*(1-work))
     if(key==='drums')percussion(beat,colors[0])
     if(key==='trick')magic(beat,colors[0])
     if(key==='glass')glasses(beat)
     if(key==='deck')mixer(beat,colors[1])
     if(key==='mic')local(66,-37,1.08,()=>microphone(beat))
     if(key==='lights'){
       const tip=59+sin(beat*3)*24
       glow(tip,-175,54,colors[0]+'bc')
       for(let i=0;i<28;i++){
         const f=(i/28+beat*.66)%1
         star(tip+f*W*.166/z,-175-128*f+20*sin(f*6+beat),6-4*f,colors[i%2],beat,4)
       }
     }
   })
   if(hold){
     glow(x+124*z,floor-403*z,62*z,'#ff705a9a')
     type('!',x+124*z,floor-386*z,63*z,gold)
   }
 }
 function galaCamera(s,t,still){
   if(still)return
   const {key}=s.act
   let zoom=1+.09*cue(0,3.4,t),x=X,y=H*.49
   const detail=cue(7.37,7.99,t)*(1-cue(9.93,10.64,t))
   const close=cue(13.69,14.58,t)*(1-cue(16.36,17.41,t))
   if(key!=='mic'){
     const foxShot=key==='lights'
     zoom+=(foxShot?.38:.62)*detail+(narrow?.17:foxShot?.22:.42)*close
     x+=foxShot?W*(.114*detail-.035*close):0
     y+=H*(foxShot?-.033*detail:.113*detail-.049*close)
   }else zoom+=.075*cue(4,8,t)
   zoom-=.09*cue(19.6,21,t)
   const pan=(n,center)=>Math.max(n*(1-zoom),Math.min(0,n*.5-center*zoom))
   c.translate(pan(W,x),pan(H,y));c.scale(zoom,zoom)
 }
 // Keep seating consistent across all six acts. Only the current speaker rises.
 function gallery(s,t,voice,still){
   const cheers=s.act.key!=='mic'&&t>=19.62
   const hurt=s.act.key==='mic'&&t>17.64
   const seats=s.people.slice(1)
   const area=narrow?.46:.364
   const scale=Math.min(narrow?154:132,W*area/4.7)
   rect(0,H*.764,W,H*.236,grad(H*.764,H,'#0e0a2300','#1b0e2d','#120d22'))
   let active=null
   for(const front of [false,true]){
     for(const side of [0,1]){
       const bank=seats.filter(id=>Number(id>=11)===side)
       const n=Math.ceil(bank.length/2)
       const row=front?bank.slice(n):bank.slice(0,n)
       const gap=area*W/row.length
       const y=H*(front?.958:.845)
       for(let j=0;j<row.length;j++){
         const id=row[j]
         const x=side?W-gap*(j+.5):gap*(j+.5)
         const react=voice?.id===id
         const ink=live.teams[side].color
         const bounce=cheers?Math.abs(sin(t*8+id))*scale*.18:0
         rect(x-gap*.43,y-scale*.42,gap*.86,scale*.96,grad(y-scale*.42,y+scale*.51,'#832842','#2f1537'),scale*.16)
         if(react){active={id,x,ink};continue}
         c.save();c.globalAlpha=hurt?.47:front?.93:.83
         image(id,scale,x,y-bounce+scale*.042*sin(j+t*3),t,.043*sin(t*2+id),.72)
         c.restore()
         if(cheers&&!still&&j%2)star(x-gap*.33,y-scale*.61,6+3*sin(t*5+id),gold,t,4)
       }
     }
     rect(0,yRail(front),W,10,grad(yRail(front),yRail(front)+10,'#b77752','#451934'))
   }
   function yRail(front){return (front?.958:.845)*H+scale*.59}
   if(!active)return
   const pop=still?1:cue(voice.from,voice.from+.26,t)*(1-cue(voice.to-.23,voice.to,t))
   const size=Math.min(scale*1.67,H*.204)
   const dx=Math.min(W-size*.6,Math.max(size*.6,active.x))
   const y=H*.93-pop*size*.14
   glow(dx,y,size*1.18,active.ink+'a0')
   image(active.id,size,dx,y,t,hurt?-.12:.05*sin(t*5))
   return {id:active.id,x:dx/W,top:(y-size*.57)/H,ink:active.ink}
 }
 function performance(s,time,w,h,colors,still){
   const a=s.act
   const voice=s.reactions.find(v=>time>=v.from&&time<v.to)
   // Static poses in reduced motion still follow the dialogue and the reveal.
   const t=still?(time<4?3.15:time<11.4?8:time<12.5?11.8:time<16?14:time<20?17.9:21):time
   c.save();c.setTransform(w/W,0,0,h/H,0,0)
   c.save()
   galaCamera(s,t,still)
   c.drawImage(cache.b,0,0,W,H)
   lights(t,colors,1)
   marquee(a,t,colors[0])
   stageAction(s,t,colors)
   footlights(t)
   c.restore()
   if(!still&&a.key!=='mic'&&time>=19.8)confetti(time-19.8)
   const active=gallery(s,t,voice,still)
   c.restore()
   if(s.broll)return
   const stage=el('stage'),bubble=stage.querySelector('.galaSpeech')
   const joke=a.key==='mic'?(time>=4&&time<9.1?1:time>=11.38&&time<17.71?2:0):0
   const speaker=joke?a.id:active?.id
   const key=speaker==null?'':speaker+'/'+joke+'/'+(voice?.from||0)
   if(bubble.dataset.voice!==key){
     bubble.dataset.voice=key
     bubble.hidden=speaker==null
     bubble.classList.toggle('comic',!!joke)
     if(!bubble.hidden){
       bubble.dataset.speaker=speaker
       bubble.querySelector('b').textContent=catalog.cast[speaker].name
       bubble.querySelector('p').textContent=joke?s.audienceLine[joke-1]:voice.line
       bubble.style.setProperty('--inkTeam',joke?live.teams[a.side].color:active.ink)
     }
   }
   if(active){
     const width=narrow?.73:.332
     const center=Math.min(1-width/2-.022,Math.max(width/2+.022,active.x))
     bubble.style.setProperty('--seat',center*100+'%')
     bubble.style.setProperty('--size',width*100+'%')
     bubble.style.setProperty('--above',100*(1-active.top+.011)+'%')
     bubble.style.setProperty('--tip',Math.min(89,Math.max(11,50+(active.x-center)*100/width))+'%')
   }
   caption(s,time)
 }
 function draw(s,time){
   const canvas=el('set')
   lake.fit(canvas)
   const w=canvas.width,h=canvas.height,kind=s.show
   narrow=w/h<1.17;W=narrow?1000:1600;H=narrow?1280:900;X=W/2;Y=narrow?758:595
   c=canvas.getContext('2d')
   const still=reduced.matches,t=still?4:time
   if(kind==='act'){
     H=narrow?Math.min(2160,Math.max(930,1000*h/w)):900
     W=H*w/h;X=W/2;Y=H*(narrow?.618:.651)
   }
   const colors=palettes[s.act?.key]||['#ffb450','#92ceff']
   const dawn=kind==='dawn'||kind==='cast'||kind==='tryout',close=kind==='quiet'||kind==='fan'
   if(!cache||cache.W!==W||cache.H!==H||cache.dawn!==dawn)cache=backdrop(dawn)
   if(kind==='act')return performance(s,time,w,h,colors,still)
   const k=Math.min(w/W,h/H)
   c.save();rect(0,0,w,h,'#110e23')
   c.setTransform(k,0,0,k,(w-W*k)/2,(h-H*k)/2)
   c.beginPath();c.rect(0,0,W,H);c.clip()
   const zoom=still?1:close?1.13+.1*ease(t/4):1+.04*ease(t/7)
   c.translate(X*(1-zoom),H*.46*(1-zoom));c.scale(zoom,zoom)
   c.drawImage(cache.b,0,0,W,H)
   lights(t,colors,dawn?.32:1)
   if(kind==='tryout'){
     const idx=Math.min(s.people.length-1,Math.floor(time/2))
     const candidate=s.candidates[idx]
     const a={key:s.slot.key,id:candidate.id}
     const clock=still?10:4+idx*2+time%2
     effect({act:a},clock,palettes[a.key])
     footlights(t)
     const g=narrow?142:172
     s.people.forEach((id,j)=>{
       const x=X+g*(j-(s.people.length-1)*.5),y=Y+92
       oval(x,y,g*.43,g*.43,j===idx?gold:'#614864')
       c.save();c.beginPath();c.arc(x,y,g*.39,0,PI*2);c.clip()
       oval(x,y,g*.4,g*.4,'#291733');image(id,g*.66,x,y-4,t);c.restore()
     })
   }else if(kind==='dawn'){
     footlights(t)
     invitation(t)
   }else if(kind==='open'){
     local(X,Y,1,()=>microphone(t))
     footlights(t)
     audience(s.people,t)
     if(!still){
       const width=(1-ease(t/3))*X
       for(const side of [-1,1])local(X,0,1,()=>{
         c.scale(side,1)
         for(let j=0;j<12;j++){
           const a=X-width+j*width/12
           rect(a,0,width/12+1,H,gradient(a,0,a+width/12+.01,0,'#410d30','#c32e4c','#501232'))
         }
         rect(X-width-4,0,7,H,gold)
       })
     }
   }else if(close){
     rect(0,0,W,H,kind==='quiet'?'#100b26ce':'#2513358c')
     const size=narrow?590:505
     glow(X,Y-146,481,kind==='quiet'?'#6da1eb88':'#ffb15296')
     image(s.people[0],size,X,narrow?493:350,t,kind==='quiet'?.04:.066*sin(t*3))
     rect(0,0,W,H,grad(0,H,'#21152f00','#1d0f2000','#0c081de8'))
   }else if(kind==='cast'||kind==='win'){
     lineup(s,t)
     if(kind==='win')confetti(t)
   }else if(kind==='jury')jury(s,t,time)
   else if(kind==='poll')showPoll(s,time,t)
   c.restore()
   if(!s.broll)caption(s,time)
 }
 function mount(s,stage){
   el('mark').hidden=true
   stage.className='cinematic theatre t-'+s.show
   stage.style.setProperty('--tone',live.teams[s.team]?.color||gold)
   const ids=s.show==='jury'?[live.host,live.guide]:s.people
   const photos=ids.map(i=>typeof i==='string'?byId.get(i):catalog.cast[i])
   const html=photos.map(m=>'<img alt="'+esc(m.name)+'" src="'+esc(m.src)+'">').join('')
   const hud=s.show==='jury'||s.show==='act'||s.show==='poll'
   const tally=hud?'<div class="tally">'+live.teams.map(team=>'<div style="--team:'+team.color+'">'+emblem(team)+'<b>'+esc(team.name)+'</b><strong></strong></div>').join('')+'</div>':''
   stage.innerHTML='<canvas id="set"></canvas><div hidden>'+html+'</div><div class="shade"></div>'+tally+
     '<div class="playbill"><small>'+esc(s.label)+'</small><h1>'+esc(s.headline)+'</h1><p>'+esc(s.text)+'</p></div>'+
     (s.show==='act'?'<div class="galaSpeech" hidden><b></b><p class="speech"></p></div>':'')
   stage.dataset.cue='';stage.dataset.logged=''
   const imgs=[...stage.querySelectorAll('img')]
   stage.players=new Map(ids.map((id,j)=>[id,imgs[j]]))
   if(imgs.length)Promise.all(imgs.map(img=>img.decode())).then(()=>{if(imgs[0].isConnected)progress(s)}).catch(()=>{})
   return true
 }
 function caption(s,time){
   const stage=el('stage'),a=s.act,kind=s.show
   const chalk=kind==='jury'&&time>=4.5
   const count=kind==='poll'?Math.min(13,Math.floor(time*2)):0
   const phase=kind==='act'?(time<4?0:time<11.4?1:time<12.5?2:time<19.7?3:4):0
   const candidate=kind==='tryout'?Math.min(s.people.length-1,Math.floor(time/2)):0
   const token=[chalk,count,phase,candidate].join()
   if(stage.dataset.cue===token)return
   stage.dataset.cue=token
   const pts=kind==='poll'?[0,1].map(side=>s.ballots.slice(0,count).filter(([,v])=>side===v).length):chalk?a.after:a?.before
   stage.querySelectorAll('.tally strong').forEach((tag,j)=>tag.textContent=pts[j])
   const cap=stage.querySelector('.playbill')
   const text=cap.querySelector('p'),title=cap.querySelector('h1'),label=cap.querySelector('small')
   text.classList.toggle('speech',kind==='fan')
   if(kind==='tryout'){
     title.textContent=catalog.cast[s.people[candidate]].name
     text.textContent=s.headline+' · '+(candidate+1)+' / '+s.people.length
   }
   if(kind==='act'){
     label.textContent=(a.i+1)+' / 6  ·  '+a.title
     text.textContent=a.slip&&phase===2?'Egy ütem kimarad…':s.text
     stage.classList.toggle('walkout',phase===0)
   }
   if(kind==='jury'){
     label.textContent=a.title+' · '+s.headline
     title.textContent=chalk?a.points+' / 10 pont':'A zsűri döntése'
     text.textContent=chalk?live.teams[a.side].name+'   +'+a.points:'Előadás és technika'
   }
   if(kind==='poll')text.textContent=count+' / 13 szavazat'
   if((kind==='act'&&stage.dataset.logged!=='yes')||kind==='jury')journal(season.shows[episode].shots,cut,time)
   stage.dataset.logged='yes'
 }
 function journal(shots,index,time){
   const done=shots.slice(0,index+1)
   const cast=done.filter(s=>s.show==='cast')
   const judged=done.filter(s=>s.show==='jury'&&(s!==shots[index]||time>=4.5))
   const acts=done.filter(s=>s.show==='act').reverse()
   const area=el('journal')
   const summary=area.querySelectorAll('details')
   const opened=[...summary].map(d=>d.open)
   area.innerHTML='<h3>Műsorfüzet · '+judged.length+' / 6</h3>'+acts.map(s=>{
     const a=s.act,ready=judged.some(j=>j.act===a)
     return '<button data-cut="'+shots.indexOf(s)+'">'+avatar(catalog.cast[a.id])+'<span><b>'+person(a.id)+'</b><br>'+esc(a.work)+'</span><strong>'+(ready?a.points+' / 10':'♫')+'</strong></button>'
   }).join('')+cast.map((s,i)=>'<details'+(opened[i]?' open':'')+'><summary>Válogatás · '+esc(live.teams[s.team].name)+'</summary>'+s.slots.map(slot=>'<p><b>'+slot.title+'</b><br>'+slot.entries.map(e=>person(e.id)+' ('+e.votes+')').join(' · ')+'</p>').join('')+'</details>').join('')
 }
 function report(game){
   const lines=game.acts.map(a=>'<tr><th scope="row" style="color:'+live.teams[a.side].color+'">'+person(a.id)+
     '<br><small>'+esc(a.title)+'</small></th><td>'+a.impact+'</td><td>'+a.tech+'</td><td>'+a.points+'</td></tr>').join('')
   const tally=live.teams.map((g,i)=>esc(g.name)+' '+game.totals[i]).join(' · ')
   const tie=game.tie?'<p>Közönségszavazás · '+game.poll.join('–')+'</p>':''
   return '<details class="matchReport talentReport"><summary>Rivaldafény · Zsűripontok</summary><div><table><caption>'+tally+'</caption>'+
     '<thead><tr><th>Fellépő</th><th>Előadás</th><th>Technika</th><th>Összesen</th></tr></thead><tbody>'+lines+'</tbody></table>'+tie+'</div></details>'
 }
 return {draw,mount,journal,report}
})()
