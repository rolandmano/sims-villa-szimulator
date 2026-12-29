// The light changes, scene props and journal use the same timeline on play and seek.
const fearStage=(()=>{
 const {sin,cos,PI}=Math,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 const gold='#ffe392',mint='#84ffcf',navy='#141631',red='#ff725e'
 let c,W,H,X,small
 const local=(x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);f();c.restore()}
 function rect(x,y,w,h,color,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()}
 function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=color;c.fill()}
 function gradient(x,y,x1,y1,...colors){
   const g=c.createLinearGradient(x,y,x1,y1)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 const grad=(a,b,...s)=>gradient(0,a,0,b,...s)
 function glow(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
   oval(x,y,r,r,g)
 }
 function path(color,w,...coords){
   c.beginPath();c.moveTo(coords[0],coords[1])
   for(let j=2;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1])
   if(w){c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=color;c.stroke()}
   else{c.closePath();c.fillStyle=color;c.fill()}
 }
 function type(text,x,y,size,color,max=1000){
   c.textAlign='center';c.font=size+'px Sim';c.fillStyle=color;c.fillText(text,x,y,max)
 }
 function photo(id,x,y,size,t,sway=0){
   const img=el('stage').players.get(id)
   if(!img?.naturalWidth)return
   const a=catalog.cast[id].avatarCrop,w=size*a.zoom
   local(x,y,1,()=>{
     c.translate(0,size);c.rotate(sway);c.translate(0,-size+size*.018*sin(t*4.5))
     c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   })
 }
 const data=()=>season.shows[6].courage
 const metal=(y,h)=>grad(y,y+h,'#ffd77c','#c0753a','#733336')
 function bolt(x,y){
   oval(x,y,10,10,'#4e2833');oval(x,y-2,8,8,'#ffcb78');path('#885244',3,x-3,y,x+3,y-5)
 }
 function bulb(x,y,k,on){
   local(x,y,k,()=>{
     oval(0,4,43,43,navy);oval(0,0,39,39,metal(-37,72));oval(0,0,32,32,navy)
     if(on)glow(0,0,93,'#ffbe39d9')
     oval(0,0,26,26,on?'#ffec82':'#354160')
     oval(-9,-12,9,6,on?'#fffef2':'#697594')
   })
 }
 function pine(x,y,k,color){
   local(x,y,k,()=>{
     rect(-6,-123,12,123,color)
     for(let i=0;i<4;i++){
       const w=29+i*13,h=-222+i*40
       path(color,0,0,h,-w,h+84,-w*.5,h+73,-w*.58,h+83,0,h+72,w,h+85)
     }
   })
 }
 function sky(key,t){
   const day=key==='rocks'||key==='high'||key==='snow'
   const autumn=['spider','snake','wasp','story'].includes(key)
   const colors=day?['#11659b','#73deda','#fff1ac']:autumn?['#36224e','#be4e62','#ffb254']:['#0b133b','#324980','#4eb3b9']
   const horizon=H*.65,m=W*.54+22*cos(t*.22)
   rect(0,0,W,H,grad(0,horizon,...colors))
   if(!day)for(let j=0;j<93;j++)oval((j*373)%W,(j*173)%(horizon*.7),2,1.9,'#fffee796')
   glow(m,H*.277,264,day?'#ffdc7fbd':'#ffe4b970');oval(m,H*.277,74,74,day?'#fff9cf':'#fff4d6')
   for(let j=0;j<9;j++){
     const x=(j*337+t*13)%(W+480)-210,y=H*(.15+.19*sin(61*j))
     path('#ffffff30',0,x-214,y,x-9,y-22,x+43,y-49,x+79,y-46,x+134,y-23,x+263,y)
   }
   for(let j=0;j<10;j++){
     const x=j*W/8+sin(t*.19)*23,y=horizon-127-155*Math.abs(cos(51*j))
     path(day?'#498c9b':'#303563',0,x-240,horizon,x,y,x+127,y+107,x+164,y+102,x+412,horizon)
     path(day?'#e1fff6':'#666292',0,x-96,y+(horizon-y)*.4,x,y,x+108,y+91,x+54,y+74,x+40,y+91,x+7,y+49)
   }
   for(let j=0;j<2;j++){
     for(let i=0;i<49;i++){
       const x=i*(W+170)/46-92+sin(t*.42)*j*37
       const z=.5+Math.abs(cos(i*67+j*11))*.7+.37*j
       pine(x,horizon+117*j,z,j?'#10263d':day?'#2e797c':'#24325a')
     }
     rect(0,horizon-134+j*117,W,137,grad(horizon-134+j*117,horizon+j*117,'#91d5f000','#91d5f04b'))
   }
   rect(0,horizon+61,W,H,grad(horizon+61,H,'#20324e','#080d23'))
   for(const side of [-1,1])local(X,0,1,()=>{
     c.scale(side,1)
     for(let j=0;j<4;j++)pine(X-38*j,horizon+167,1.3+.86*cos(j*2.9)+.42*sin(t*.4+j),'#0a1a31')
   })
   if(key==='dark'||key==='story'){
     for(let j=0;j<36;j++){
       const x=(j*337+24*sin(t+j))%W,y=horizon-286+119*sin(j*42+t*.37)
       glow(x,y,13,'#c7ff9782');oval(x,y,3,3,'#ecffad')
     }
   }
 }
 function room(t,key){
   rect(0,0,W,H,grad(0,H,'#130e28','#623148','#211326'))
   for(let j=0;j<14;j++){
     const y=j*99
     rect(0,y,W,95,grad(y,y+95,'#82413a','#603047','#311d35'),4)
     for(let k=0;k<8;k++)rect((j*617+k*83)%W,y+12+(k*43)%78,23+k*15,4,'#140c2430',2)
   }
   for(let j=0;j<4;j++)rect(j*W/3-20,0,40,H,'#2d1731')
   rect(0,0,W,H,grad(0,H,'#100d2599','#180a2530','#0b0c2ae3'))
   if(key==='stage'){
     for(const side of [-1,1])local(X,0,1,()=>{
       c.scale(side,1)
       for(let j=0;j<7;j++){
         const a=X-j*41
         path(gradient(a-79,0,a,0,'#44132e','#da2555','#541432'),0,a-122,0,a,0,a-22,H*.52,a+39,H,a-44,H,a-98,H*.51)
       }
       const f=235*sin(t*.97)
       path('#ffce7344',0,X*.73,0,X*.73+52,0,f+415,H,f-87,H)
       for(let j=0;j<11;j++)bulb(j*X/11,91+sin(j*.32)*94,.45,true)
     })
   }
 }
 function title(t){
   room(t,'title')
   glow(X,H*.42,636,'#ff8b38af')
   local(X,H*.41,(small?.92:1.04)+ease(t/5)*.12,()=>{
     c.rotate(-.07+ease(t/5)*.08)
     for(let j=2;j>=0;j--)local(-j*49,j*18,1,()=>{
       c.rotate(j*.148)
       rect(-336,-166,680,376,'#130c2677',16)
       rect(-345,-184,690,375,grad(-184,191,'#ffdf95','#efa463'),15)
       path('#be6745',0,-342,-176,0,92,342,-176)
       path('#ffe09a',0,-342,181,0,-12,342,181)
       const f=j?0:ease((t-1.6)/1.16)
       path('#fbd895',0,-343,-181,0,56-414*f,343,-181)
       if(!j){
         const dy=-111*ease((t-2.6)/1.1)
         rect(-296,-142+dy,592,221,navy,14)
         type('WAWANAKWA',0,-79+dy,42,gold)
         for(let b=0;b<3;b++)bulb((b-1)*117,-14+dy,.94,t>2.7+b*.56)
         path('#ffdf9a',0,-344,-163,0,69,344,-163,344,180,-344,180)
         path('#e6a360',0,-340,180,0,46,340,180)
         oval(0,75,74,74,'#9b2743');oval(0,69,62,62,'#ce3e43')
         type('?',0,99,94,gold)
       }
     })
   })
 }
 function water(t){
   rect(0,0,W,H,grad(0,H,'#219eaa','#144676','#090d31'))
   for(let j=0;j<9;j++){
     const x=W*j/8
     path('#a3ffff15',0,x,0,x+85,0,x-137,H,x-385,H)
   }
   for(let j=0;j<64;j++){
     const x=(j*431+21*sin(t+j))%W,y=H-(j*235+t*(43+j%64))%H
     oval(x,y,5+j%9,5+j%9,'#9bf6ef42');oval(x-3,y-2,3,2,'#defff8ad')
   }
 }
 function port(x,y,r,t,n){
   local(x,y,r/300,()=>{
     oval(0,0,300,300,navy);oval(0,0,285,285,metal(-279,567));oval(0,0,237,237,'#122637')
     for(let j=0;j<18;j++)bolt(263*cos(j*PI/9),263*sin(j*PI/9))
     c.beginPath();c.arc(0,0,225,0,2*PI);c.clip()
     rect(-245,-245,490,490,grad(-244,244,'#85fff4','#177bad','#112755'))
     for(let j=0;j<3;j++){
       const a=(j-1)*123,b=25+49*sin(j*29+t*.7)
       path('#e6bd77',5,a,b,a+14,246)
       oval(a,b,40,52,j<n?'#fff88e':'#f46b51');rect(a-37,b-12,74,20,'#fff6d2')
       if(j<n)glow(a,b,85,'#ffdd6477')
     }
     for(let j=0;j<6;j++){
       const a=(t*85+99*j)%600-300,b=-137+sin(j*3+t)*24+j*49
       oval(a,b,34,14,'#102e50');path('#102e50',0,a-23,b,a-47,b-15,a-47,b+15)
       oval(a+22,b-4,3,3,gold)
     }
     path('#ffffff2a',0,-190,-223,-80,-223,72,223,13,223)
   })
 }
 function cabin(t,n,snow){
   for(let j=0;j<8;j++){
     const y=-86+j*39
     rect(-274,y,548,38,grad(y,y+38,'#bd6846','#592d3c'),5)
   }
   rect(121,-247,72,131,'#6b3440')
   path('#502837',0,-338,-89,0,-296,338,-89,310,-39,-310,-39)
   path(snow?'#e3fbff':'#dd8540',23,-338,-89,0,-296,338,-89)
   for(let j=0;j<3;j++){
     const x=(j-1)*163
     rect(x-65,-34,130,201,navy,10)
     rect(x-52,-22,104,161,j<n?gold:'#234158',6)
     if(j<n)glow(x,45,138,'#ffbb3c99')
     path('#49263a',9,x,-22,x,143);path('#49263a',9,x-52,57,x+52,57)
     if(j===n&&n<3)for(const d of [-1,1])oval(x+d*21,88,7,5+3*sin(t*4),'#d8fbce')
     if(snow&&j>=n)for(let i=0;i<7;i++)path('#d2ffff',0,x-63+19*i,-37,x-44+19*i,-37,x-54+19*i,24+23*sin(i*3))
   }
   rect(-306,197,612,38,'#48273a',8)
 }
 function book(t,n,move){
   const a=.23*sin(t*2)
   // Paper cut-out shadow projected over the book.
   local(0,-102,1,()=>{
     c.rotate(a)
     path('#160f2c',0,-161,-167,-44,-103,40,-114,164,-179,125,-14,68,95,0,137,-106,50)
     for(const s of [-1,1])path('#ffcd64',0,s*21,-5,s*89,-38,s*61,-4)
     oval(0,69,25,17,'#91526c')
   })
   for(const s of [-1,1])local(0,92,1,()=>{
     c.scale(s,1)
     path('#75253f',0,0,0,294,-45,321,124,0,166)
     path('#ffe8ae',0,0,-13,258,-52,293,104,0,151)
     for(let i=0;i<6;i++)path('#94583c',6,32,10+19*i,224-(i%3)*37,-15+19*i)
   })
   const phase=move%1
   path('#fff2c6',0,0,80,254*cos(phase*PI),35-sin(phase*PI)*102,238*cos(phase*PI),162,0,234)
   type(String(n)+'/3',0,277,36,gold)
 }
 function terrarium(key,t,n){
   rect(-302,-249,604,478,grad(-260,259,'#1131399c','#12332bec'),38)
   for(let j=0;j<17;j++){
     const x=-276+j*34
     path('#306149',0,x,228,x+61*sin(j),100+74*cos(j),x+30,228)
   }
   if(key==='spider'){
     for(let j=0;j<12;j++)path('#def8e883',3,0,0,289*sin(j*PI/6),230*cos(j*PI/6))
     for(let r=1;r<6;r++){
       const pts=[]
       for(let j=0;j<=12;j++)pts.push(r*57*sin(j*PI/6),r*46*cos(j*PI/6))
       path('#def8e888',3,...pts)
     }
     local(117*sin(t*1.14),-58+65*cos(t*1.9),1,()=>{
       path('#ecffff',3,0,-12,0,-176-65*cos(t*1.9))
       for(let i=0;i<4;i++)for(const d of [-1,1])path('#170e23',11,d*31,0,d*(89+8*sin(i)),i*36-69,d*125,i*44-40+12*sin(t*7+i))
       oval(0,-26,61,72,'#381c3c');oval(0,39,45,38,'#20162e')
       for(const d of [-1,1])oval(d*14,42,7,9,'#ff9944')
     })
   }else if(key==='wasp'){
     for(let j=0;j<5;j++)rect(-139+12*Math.abs(j-2),-183+j*49,278-24*Math.abs(j-2),55,metal(-181+j*49,56),22)
     oval(0,2,47,38,'#422137')
     for(let i=0;i<9;i++){
       local(226*sin(t*2+i*11),-41+136*cos(t*3+i*8),.64,()=>{
         for(const d of [-1,1])oval(d*19,-24,24,16+10*cos(t*36),'#eaffffda')
         oval(0,0,41,23,'#ffc549');oval(35,0,21,21,navy)
         for(const d of [-1,1])rect(d*14-6,-21,12,42,navy)
       })
     }
   }else{
     for(let i=0;i<4;i++)oval(0,93-i*28,182-14*i,48,i%2?'#579054':'#316347')
     const x=77*sin(t*2),y=-112+16*cos(t*3)
     c.beginPath();c.moveTo(-92,38);c.bezierCurveTo(143,5,-121,-100,x,y)
     c.strokeStyle='#679738';c.lineWidth=57;c.stroke()
     oval(x,y,74,56,'#91ba49')
     for(const d of [-1,1]){
       oval(x+d*30,y,16,19,'#ffeb82')
       oval(x+d*30,y,4,14,navy)
     }
     const tip=x+9*sin(t*19)
     path(red,6,x,y+41,tip,y+89,tip+12,y+98);path(red,5,tip,y+89,tip-12,y+98)
   }
   for(let d of [-1,1]){
     rect(-320,d*235-17,640,34,metal(d*235-17,34),7)
     rect(d*306-9,-248,18,488,'#ffdb93',6)
     bolt(d*306,234);bolt(d*306,-234)
   }
   for(let j=0;j<3;j++){
     const x=181*(j-1),y=158,on=j<n
     const color=on?gold:'#a9c5c6'
     if(on)glow(x,y,87,'#ffbb5da9')
     if(key==='spider'){
       oval(x,y-19,25,25,color);oval(x,y-19,13,13,navy)
       path(color,14,x,y,x,y+43,x+23,y+43)
     }else if(key==='wasp'){
       rect(x-50,y-18,100,36,navy,14);oval(x+(on?31:-31),y,22,22,color)
     }else bell(x,y,.6,on,t)
   }
 }
 function bell(x,y,z,on,t){
   local(x,y,z,()=>{
     c.rotate(on?.24*sin(t*9):0)
     if(on)glow(0,0,148,'#ffe77aaf')
     oval(0,65,21,24,'#da824e')
     oval(0,-65,16,24,gold)
     rect(-63,-65,126,126,on?gold:'#a5b4ab',50)
     path(on?'#ffbf3d':'#788399',0,-62,-15,-85,56,85,56,62,-15)
     rect(-92,49,184,22,on?gold:'#a5b4ab',11)
   })
 }
 function device(key,t,n,label,id,move){
   if(['spider','snake','wasp'].includes(key))terrarium(key,t,n)
   if(key==='water')port(0,0,294,t,n)
   if(key==='story')book(t,n,move)
   if(key==='stage'){
     path('#251935',36,0,127,0,40)
     path('#ddd4a2',19,-121,-64,-121,3,-80,63,80,63,121,3,121,-64)
     rect(-91,-216,182,242,metal(-216,242),86)
     for(let j=0;j<8;j++)rect(-63,-163+j*19,126,11,'#492638',5)
     rect(-11,-215,22,233,'#ffe7a7',9)
   }
   if(key==='storm'){
     const x=(t*80)%121-60
     for(const d of [-1,1]){
       path('#1d273e',21,0,-221,d*118,228)
       for(let j=0;j<5;j++)path('#264259',10,d*j*22,j*82-202,-d*(j+1)*22,j*82-120)
     }
     for(let i=0;i<3;i++){
       rect(-86-i*42,-182+i*135,172+i*84,26,navy,7)
       bulb(0,-183+i*135,.91,i<n)
     }
     path('#beecff',8,x,-533,x+55,-408,x-37,-370,x+48,-349,0,-216)
     glow(0,-216,80+18*cos(t*5),'#d0fbffb9')
   }
   if(key==='mirror'){
     oval(0,0,251,286,metal(-280,565));oval(0,0,233,269,navy)
     oval(0,0,215,253,grad(-231,232,'#254063','#b6ecdc','#8d65ae'))
     for(let i=0;i<3;i++)bulb((i-1)*119,97,.96,i<n)
     c.save()
     c.beginPath();c.ellipse(0,0,211,247,0,0,2*PI);c.clip()
     c.scale(-1,1);c.globalAlpha=.35+.16*n
     photo(id,0,-141,133,t,.05*cos(3*t))
     c.restore()
     rect(-188,-57,376,98,'#dcfff4cf',17)
     const mid=label.length>18?Math.ceil(label.length/2):0
     const cut=mid?label.lastIndexOf(' ',mid+3):0
     const split=cut>mid-6?cut:mid
     if(mid)type(label.slice(0,split),0,-36,38,navy,382)
     type(label.slice(split).trim(),0,11,38,navy,382)
     glow(87*sin(t),-94,102,'#ffffffa1')
   }
 }
 const cue=(a,b,t)=>ease((t-a)/(b-a))
 const mix=(a,b,u)=>a+(b-a)*u
 // The three cues in the existing music occur at 4, 7 and 10 seconds.
 // A failed attempt can approach the next station but never cross it.
 function progressAt(a,time,still){
   let distance=0
   for(let j=0;j<3;j++){
     const start=1+j*3
     if(j<a.lights)distance+=still?Number(time>=start+3):cue(start,start+3,time)
     else if(j===a.lights&&!still)distance+=.38*cue(start,start+1.6,time)*(1-cue(start+1.6,start+3,time))
   }
   return distance
 }
 function jetty(x,y,width,t,col){
   local(x,y,1,()=>{
     const w=width/2
     for(const side of [-1,1]){
       rect(side*w-16,-100,32,390,'#382037',7)
       rect(side*w-23,-101,46,16,gold,6)
     }
     path('#3b2338',0,-w,-87,w,-87,w+64,15,-w-64,15)
     for(let j=0;j<6;j++){
       const q=w+10*j,b=-84+j*17
       path(grad(b,b+17,'#c97e47','#693641'),0,-q,b,q,b,q+9,b+15,-q-9,b+15)
     }
     rect(-w-60,15,width+120,85,'#2d1c30',9)
     rect(-w-60,18,width+120,8,col)
     for(let j=0;j<9;j++)bulb((j-4)*w*.24,54,.36,true)
   })
 }
 function gondola(x,y,z,id,t,n,tilt){
   local(x,y,z,()=>{
     c.rotate(tilt)
     oval(0,0,40,40,navy);oval(0,0,22,22,gold)
     path(navy,19,0,0,0,100)
     rect(-210,72,420,427,'#271a39',47)
     rect(-190,96,380,360,grad(96,456,'#a1f5ef','#46749c'),32)
     c.save();c.beginPath();c.rect(-188,96,376,365);c.clip()
     photo(id,0,222,213,t,.03*sin(3*t))
     path('#ffffff24',0,-212,96,-122,96,72,438,-21,438)
     c.restore()
     rect(-210,383,420,115,'#b73137',28)
     rect(-210,388,420,14,gold)
     for(let j=0;j<3;j++)bulb(108*(j-1),442,.72,j<n)
   })
 }
 function crossing(key,t,id,n,move,area,base,z,still){
   const start=area*.154,step=area*.23,x=start+step*move
   if(key==='high'){
     const cable=u=>base-499*z+u/area*96*z
     for(let j=1;j<=3;j++){
       const px=start+step*j,y=cable(px)
       path('#182438',21*z,px-85*z,H,px,y,px+85*z,H)
       for(let p=0;p<7;p++)path('#293552',9*z,px-10*p*z,y+p*104*z,px+10*(p+1)*z,y+(p+1)*104*z)
       path(navy,25*z,px-69*z,y,px+69*z,y)
       bulb(px,y-39*z,.76*z,j<=n)
     }
     path(navy,11*z,0,cable(0),area+105*z,cable(area+105*z))
     const y=cable(x)
     gondola(x,y,.76*z,id,t,n,still?0:.049*sin(t*3))
     return {x,y:y+89*z,cabin:true}
   }
   if(key==='rocks'){
     rect(0,base-22,W,H,grad(base-22,H,'#55d8db','#103361'))
     const top=base-413*z
     for(const side of [-1,1]){
       const rim=area*(.49+.247*side)
       path('#304457',0,rim,top,rim+side*167*z,top-62*z,rim+side*238*z,base,rim-side*73*z,base)
       path('#548679',0,rim,top,rim+side*167*z,top-62*z,rim+side*225*z,top,rim,top+50*z)
     }
     for(let i=0;i<17;i++){
       const a=area*(.24+i*.029)
       rect(a,top,area*.033,411*z,'#71e6e5bb')
       const f=(t*422+i*77)%329
       rect(a+3,top+z*f,area*.012,z*73,'#dcffff92',5)
       oval(a,base+7*z*sin(5*t+i),.041*area,25*z,'#dcffff')
     }
     for(let j=0;j<4;j++){
       const px=start+j*step,lit=j<=n
       oval(px,base+47*z,step*.428,z*65,'#193352')
       oval(px,base+12*z,step*.433,z*33,lit?'#93b951':'#7e919d')
       if(j)bulb(px,base+57*z,.58*z,lit)
       if(!still)for(let k=0;k<8;k++){
         const f=(t*1.7+k*.213)%1
         oval(px+step*(.39+f*.102)*(k%2?1:-1),base+z*(35-48*sin(PI*f)),4*z,7*z,'#e1ffffb3')
       }
     }
     return {x,y:base-94*z*Math.abs(sin(PI*move)),size:320*z,tilt:8*sin(2*PI*move)}
   }
   // Perspective frames and sliding doors at the three airlocks.
   const mid=area*.5
   for(let j=0;j<=3;j++){
     const f=(3-j+move)*.055,w=area*(.13+f),h=(297+f*566)*z
     const top=base-h
     rect(mid-w,top,w*2,h+8,grad(top,base,'#14223e','#47647c','#17273b'),15)
     for(const d of [-1,1]){
       const edge=mid+d*w
       path('#e19d63',13*z,edge,base,edge,top,mid,top)
       for(let k=0;k<4;k++)bolt(edge,top+h*k/4)
     }
   }
   for(const side of [-1,1]){
     const w=area*(.111+.07*move)
     local(mid,base,1,()=>{
       c.scale(side,1)
       for(let j=0;j<7;j++)rect(w,-505*z+j*74*z,area*.19,71*z,grad(-505*z+j*74*z,-434*z+j*74*z,'#6b8596','#1c324f'),6)
       rect(w,-505*z,19*z,522*z,gold)
       for(let i=0;i<3;i++)bulb(w+43*z,(-361+i*97)*z,.61*z,i<n)
     })
   }
   jetty(mid,base,area*.62,t,gold)
   return {x:mid,y:base,size:(282+move*27)*z}
 }
 function station(a,t,n,move,area,base,z,still){
   const {key,id}=a
   const color=live.teams[a.side].color
   if(['high','rocks','tight'].includes(key))return crossing(key,t,id,n,move,area,base,z,still)
   jetty(area*.49,base,area*.86,t,color)
   const road=['dark','cabin','snow'].includes(key)
   const p={x:area*(road?.14+.209*move:.2+.048*move),y:base,size:383*z}
   const tx=area*.692,ty=base-239*z
   if(road){
     if(key==='dark'){
       for(let j=0;j<3;j++){
         const x=area*(.349+j*.209),y=base-z*(434+25*sin(2*t+j))
         rect(x-12*z,y,24*z,base-y,'#36283b',7)
         path('#ae7541',12*z,x-39*z,y-24*z,x+44*z,y-24*z)
         local(x,y,.64*z,()=>{
           c.rotate(.08*sin(t*3+j))
           rect(-63,-15,126,150,'#141324',17)
           rect(-50,-4,100,122,j<n?gold:'#425363',9)
           if(j<n)glow(0,55,216,'#ffc131e4')
           path(navy,6,-45,0,45,113);path(navy,6,45,0,-45,113)
         })
       }
       if(n<3)for(const d of [-1,1])oval(area*.87+d*21*z,base-274*z,9*z,(7+4*sin(5*t))*z,gold)
     }else{
       local(area*.554,base-253*z,1,()=>{
         c.scale(.209*area/163,z*1.12)
         cabin(t,n,key==='snow')
         if(key==='snow')for(let j=0;j<n;j++){
           for(let k=0;k<3;k++)rect((j-1)*163-50,18+k*37,100,11,'#ff632f',4)
         }
       })
     }
     for(let j=0;j<=3;j++){
       const x=area*(.14+j*.209)
       oval(x,base,69*z,10*z,j<=n?gold:'#46475a')
       if(j<=n)glow(x,base-17*z,102*z,'#ffce658a')
     }
   }else if(key==='stage'){
     p.x=area*(.23+.18*Math.min(1,move));p.size=394*z
     const light=area*.426
     path('#fff5b854',0,light-28*z,0,light+28*z,0,p.x+181*z,base,p.x-181*z,base)
     oval(p.x,base,186*z,23*z,'#fffaae83')
     path(navy,12*z,p.x+91*z,base,p.x+91*z,base-263*z)
     local(p.x+91*z,base-268*z,.241*z,()=>device(key,t,n,a.label,id,move))
     for(let j=0;j<22;j++){
       const h=z*(18+Math.abs(sin(j*2.7+t*6))*84)
       rect(area*.57+j*area*.016,base-76*z-h,area*.011,h,j<7*n?mint:'#ff789b',4)
     }
   }else{
     const scale=Math.min(area/1050,z*.858)
     if(key==='water'){
       const lamp=area*.395
       path('#97fdf861',0,lamp-23*z,base-23*z,lamp+23*z,base-23*z,tx+scale*(move-2)*123+72*z,ty-87*z,tx+scale*(move-2)*123-72*z,ty-87*z)
       bulb(lamp,base-25*z,.6*z,true)
       for(let j=0;j<9;j++)bolt(tx-234*z+j*59*z,base-21*z)
     }
     local(tx,ty,scale,()=>{
       device(key,t,n,a.label,id,move)
       if(['spider','snake','wasp'].includes(key)&&n<3){
         const x=(n-1)*181
         glow(x,158,66+13*cos(t*5),'#ffbd4a8f')
         path('#ffde81',6,x-13,97,x,112,x+13,97)
       }
       if(key==='storm'){
         for(let j=0;j<n;j++){
           c.beginPath();c.arc(0,-183+j*135,64+22*sin(t*5),0,PI*2)
           c.strokeStyle='#ffec9899';c.lineWidth=5;c.stroke()
         }
       }
     })
     if(key!=='story'){
       for(let j=0;j<3;j++){
         const x=area*(.248+j*.048),on=j<n
         const dip=cue(j+.83,j+1,move)
         oval(x,base+6*z,area*.023,11*z,'#181029')
         oval(x,base-z*(5-9*dip),area*.022,10*z,on?mint:'#606087')
         if(on){
           glow(x,base,56*z,'#60fff6aa')
           if(!still&&['wasp','snake','spider'].includes(key)){
             const flash=(t-4-j*3)/.71
             if(flash>0&&flash<1){
               const endX=tx+(j-1)*scale*181
               const endY=ty+scale*158
               const xx=mix(x,endX,flash),yy=mix(base,endY,flash)-sin(PI*flash)*58*z
               glow(xx,yy,74*z,'#fff694e8');oval(xx,yy,9*z,9*z,gold)
             }
           }
         }
       }
     }
   }
   return p
 }
 // A separate viewing deck keeps the other Sims visible even on the underwater set.
 function gallery(a,t,phase,still){
   const deck=W*(small?.5:.821),base=H*(small?.966:.931)
   const span=W*(small?.9:.328),z=Math.min(span/550,H*(small?.235:.46)/384)
   const pos=[-.13,.15,-.34,.01,.34]
   const talking=phase===1?0:phase===2?1:-1
   const points=[]
   local(deck,base,z,()=>{
     if(a.key==='water'){
       rect(-282,-380,564,472,'#101d35',78)
       rect(-269,-367,538,449,metal(-367,449),69)
       rect(-249,-347,498,417,grad(-347,70,'#213044','#b56f42','#383350'),59)
       for(let j=0;j<7;j++)bolt(-195+65*j,-358)
       for(const d of [-1,1]){
         path('#101f3c',13,d*254,-280,d*311,-302,d*311,-547)
         bulb(d*255,-275,.41,true)
       }
     }
     rect(-273,-55,546,149,grad(-55,94,'#be773b','#5b3041','#241f32'),15)
     for(const d of [-1,1]){
       rect(d*257-15,-211,30,219,'#482338',9)
       bulb(d*257,-220,.56,true)
     }
     for(const j of [2,3,4,0,1]){
       const id=a.crowd[j],speak=j===talking
       const happy=phase===3&&a.passed&&data().groups[a.side].includes(id)
       const x=550*pos[j],y=(j<2?-132:-245)+(speak?-23:0)-(happy&&!still?31*Math.abs(sin(t*6+j)):0)
       const size=speak?145:j<2?123:110
       if(speak)glow(x,y,175,phase===1&&!a.supportive?'#ff665cc7':'#6dffddb8')
       c.save();c.beginPath();c.rect(-280,-525,560,j<2?513:441);c.clip()
       photo(id,x,y,size,t,.045*sin(t*3+j)+(speak?-.067:0))
       c.restore()
       points[j]={x:deck+x*z,y:base+(y-size*.57)*z}
       if(j===4){
         rect(-263,-96,526,22,metal(-96,22),6)
         rect(-263,-76,526,48,'#342234')
       }
     }
     rect(-282,-18,564,85,grad(-18,67,'#a96038','#3c2636'),12)
     rect(-279,-25,558,12,gold,6)
     for(let j=-4;j<=4;j++)bulb(j*59,19,.32,true)
   })
   return points[talking]
 }
 function action(a,t,time,still,broll){
   const {key,id,speaker}=a
   const phase=time<4?0:time<7?1:time<10?2:3
   const response=phase===3,count=Math.min(phase,a.lights)
   const distance=progressAt(a,time,still)
   const area=W*(small?1:.66),base=H*(small?.635:.866)
   const z=Math.min(area/1030,H/(small?1540:900))
   const stage=el('stage'),actor=stage.querySelector('.is-actor')
   if(key==='water')water(t)
   else if(['tight','stage','mirror'].includes(key))room(t,key)
   else sky(key,t)
   // Follow the active lane, keeping the spectator camera and scoreboard steady.
   const zoom=still?1:1+.105*cue(0,3.8,t)-.105*cue(4,5.6,t)+.076*cue(7,9.95,t)-.076*cue(10,12,t)
   const dx=(1-zoom)*area*(.24+.14*distance),dy=(1-zoom)*(base-z*220)
   c.save();c.translate(dx,dy);c.scale(zoom,zoom)
   const p=station(a,t,count,distance,area,base,z,still)
   const relief=still?0:cue(10,10.6,t)
   const leap=a.passed?relief*38*z*Math.abs(sin((t-10)*5))*(1-cue(11,12,t)):0
   if(!p.cabin){
     const velocity=still?0:Math.min(1,Math.abs(progressAt(a,time+.05,false)-distance)*42)
     const tremor=still?0:sin(t*19)*.92*(1-relief)
     const approach=Math.abs(sin(PI*distance))
     const recoil=still||!['wasp','spider','snake','story','storm','cabin'].includes(key)?0:
       -6*cue(2.2,2.52,t)*(1-cue(2.52,3.54,t))-4*cue(7,7.3,t)*(1-cue(7.3,8.4,t))
     const tilt=(p.tilt||0)+tremor+recoil+3*approach+(!a.passed?relief*7:0)
     const scale=stage.clientWidth/W
     p.y-=leap
     if(!a.passed&&actor){
       const rig=actor.querySelector('.is-torso')
       rig.style.transform='rotate('+relief*6+'deg) scaleY('+(1-.07*relief)+')'
     }
     if(actor){
       pierArrival.place(actor,(dx+p.x*zoom)*scale,(dy+p.y*zoom)*scale,p.size*zoom*scale,tilt,9*sin(distance*PI))
       pierArrival.stride(actor,t*7,velocity,0,still?0:.45*sin(t*4))
     }
     glow(p.x,p.y-.55*p.size,p.size*.69,response&&a.passed?'#80ffb99b':'#ffd2905c')
   }
   c.restore()
   const commentator=gallery(a,t,phase,still)
   if(['storm','snow','rocks'].includes(key)){
     for(let j=0;j<130;j++){
       const b=(j*237+t*(key==='snow'?92:521))%H
       const x=(j*447+(H-b)*.28)%W
       if(key==='snow')oval(x,b,j%6+1,j%6+1,'#ffffffaa')
       else path('#aff5ff88',3,x,b,x-8,b+28)
     }
   }
   if(response&&a.passed&&!still){
     for(let i=0;i<60;i++){
       const x=(i*293+t*47)%W,y=(i*293+t*182)%H
       local(x,y,1,()=>{c.rotate(t*4+i);rect(-9,-4,18,8,i%2?mint:gold)})
     }
   }
   if(!still){
     for(const beat of [4,7,10]){
       const f=(t-beat)/.64
       if(f>0&&f<1&&count>=(beat-1)/3){
         c.save();c.globalAlpha=.73*(1-f)
         glow(X+(beat-7)*W*.016,H*.06,136+132*f,'#ffb83d')
         c.restore()
       }
     }
   }
   if(broll)return
   const bubble=stage.querySelector('.lifeTalk')
   const source=commentator||{x:dx+zoom*p.x,y:dy+zoom*(p.y-(p.size||0))}
   const who=[id,speaker,a.crowd[1],id][phase]
   const team=live.teams[Number(data().groups[1].includes(who))]
   bubble.style.setProperty('--speaker',team.color)
   bubble.style.setProperty('--source',100*source.x/W+'cqw')
   bubble.style.top=Math.max(small?.212:.168,source.y/H-(small?.173:.237))*100+'%'
   if(stage.dataset.phase===String(phase))return
   stage.dataset.phase=phase
   stage.classList.toggle('awarded',response&&a.passed)
   stage.classList.toggle('pausedAttempt',response&&!a.passed)
   bubble.querySelector('h1').textContent=catalog.cast[who].name
   bubble.querySelector('p').textContent=[a.opening,a.line,a.reaction,a.response][phase]
   const stamp=stage.querySelector('.fearStamp')
   stamp.textContent=phase===1?(a.supportive?'Biztatás · Bizalom +2':'Beszólás · Bizalom −3'):
     response?(a.passed?'Teljesítette · +1 pont':'Megállt · '+a.lights+' / 3 lámpa'):(a.index+1)+' / 17   ·   '+a.label
   const scores=response?a.after:a.before
   scores.forEach((v,i)=>{el('fearPoints'+i).textContent=v+' / '+data().groups[i].length})
   stage.querySelectorAll('.fearLights i').forEach((lamp,j)=>lamp.classList.toggle('on',j<count))
   el('fearLights').setAttribute('aria-label',count+' / 3 lámpa világít')
   journal(season.shows[episode].shots,cut,time)
 }
 function mount(s,stage){
   el('mark').hidden=true
   stage.className='cinematic phobia ph-'+s.fearCut
   stage.dataset.phase=''
   const a=s.attempt,ids=a?[a.id,...a.crowd]:s.people
   const photos=(a?ids.slice(1):ids).map(i=>'<img alt="'+esc(catalog.cast[i].name)+'" src="'+esc(catalog.cast[i].src)+'">').join('')
   const hud=a?'<div class="fearBoard">'+live.teams.map((tm,j)=>'<div style="--team:'+tm.color+'">'+emblem(tm)+'<b>'+esc(tm.name)+'</b><strong id="fearPoints'+j+'"></strong></div>').join('')+
     '<div class="fearLights" id="fearLights" role="img"><i></i><i></i><i></i></div></div>':''
   stage.innerHTML='<canvas id="set"></canvas><div hidden>'+photos+'</div><div class="shade"></div>'+hud+
     '<div class="fearCard"><small>'+esc(s.label)+'</small><h1>'+esc(s.headline)+'</h1><p class="'+(s.fearCut==='recall'?'speech':'')+'">'+esc(s.text)+'</p></div>'
   if(a){
     const lens=document.createElement('div')
     lens.className='fearLens'
     lens.innerHTML='<div class="jettyCast">'+pierArrival.actor(catalog.cast[a.id])+'</div>'
     stage.prepend(lens)
     pierArrival.mount(lens,s)
     lens.hidden=a.key==='high'
     const caption=stage.querySelector('.fearCard')
     caption.className='fearWords lifeTalk'
     caption.querySelector('p').className='speech'
     const stamp=caption.querySelector('small')
     stamp.className='fearStamp'
     stage.append(stamp)
     const task=document.createElement('b')
     task.className='fearTask'
     task.textContent=a.task
     stage.append(task)
   }
   const actors=[...stage.querySelectorAll('img')]
   stage.players=new Map(ids.map((id,j)=>[id,actors[j]]))
   if(actors.length)Promise.all(actors.map(img=>img.decode())).then(()=>{if(actors[0].isConnected)progress(s)}).catch(()=>{})
   return true
 }
 function draw(s,time){
   const canvas=el('set')
   lake.fit(canvas)
   const w=canvas.width,h=canvas.height,kind=s.fearCut,still=reduced.matches,t=still?5:time
   small=w/h<1.17;W=small?1000:1600;H=small?1280:900;X=W/2
   if(kind==='trial'){small=w/h<1.2;W=Math.max(1000,900*w/h);H=W*h/w;X=W/2}
   c=canvas.getContext('2d')
   const k=Math.min(w/W,h/H)
   c.save();rect(0,0,w,h,'#101328')
   if(kind==='recall')lake.draw(canvas,t,{jetty:true,style:0,zoom:1.04+t*.011,focus:986})
   c.setTransform(k,0,0,k,(w-W*k)/2,(h-H*k)/2)
   c.beginPath();c.rect(0,0,W,H);c.clip()
   if(kind==='recall'){
     rect(0,0,W,H,'#ffb04a44')
     photo(s.people[0],W*(small?.5:.31),H*.321,small?460:451,t,.038*sin(t*1.6))
     for(let j=0;j<42;j++)oval((j*91+9*t)%W,(j*347+t*24)%H,3,3,'#fffada89')
   }else if(kind==='title')title(t)
   else if(kind==='trial')action(s.attempt,t,time,still,s.broll)
   else{
     sky('high',t)
     for(const [j,id] of s.people.entries()){
       const duel=kind==='duel',x=X+(j-(s.people.length-1)/2)*W*(duel?.418:.29)
       const hit=duel&&time>=s.duel.times[j]/10
       photo(id,x,H*.38,duel?350:small?278:339,t,.034*sin(j+t*3))
       if(duel){
         bell(x,H*.58,1.14,hit,t)
         if(hit)type((s.duel.times[j]/10).toFixed(1).replace('.',',')+' mp',x,H*.72,41,gold)
       }
     }
   }
   c.restore()
 }
 function journal(shots,index,time){
   const past=shots.slice(0,index+1).filter(s=>s.attempt&&(s!==shots[index]||time>=10))
   const html=past.reverse().map(s=>{
     const a=s.attempt
     return '<button data-cut="'+shots.indexOf(s)+'">'+avatar(catalog.cast[a.id])+'<span><b>'+person(a.id)+'</b><br>'+esc(a.label)+'</span><strong class="'+(a.passed?'':'negative')+'">'+a.lights+' / 3</strong></button>'
   }).join('')
   el('journal').innerHTML='<h3>Félelemnapló · '+past.length+' / 17</h3>'+(html?'<div class="jumpHistory">'+html+'</div>':'<p>A harmadik jelzés után innen játszhatod újra az egyes próbákat.</p>')
 }
 function report(game){
   return '<details class="matchReport fearReport"><summary>Félelempróba · Eredmények</summary><div>'+
     live.teams.map((tm,k)=>'<table style="--team:'+tm.color+'"><caption>'+esc(tm.name)+' · '+game.totals[k]+' / '+game.groups[k].length+' pont · '+Math.round(100*game.totals[k]/game.groups[k].length)+'%</caption>'+
       '<thead><tr><th>Játékos</th><th>Félelem</th><th>Csapattárs</th><th>Lámpák</th></tr></thead><tbody>'+
       game.rounds.filter(a=>a.side===k).map(a=>'<tr><th scope="row">'+person(a.id)+'</th><td>'+esc(a.label)+'</td><td>'+person(a.speaker)+'<br>'+(a.supportive?'Biztatás':'Beszólás')+'</td><td>'+a.lights+' / 3</td></tr>').join('')+
       '</tbody></table>').join('')+'</div></details>'
 }
 return {draw,mount,journal,report}
})()
