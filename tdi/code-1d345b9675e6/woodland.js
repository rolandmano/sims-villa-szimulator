// The camera and the route markers are functions of the playback clock.
const woodland=(()=>{
 const {sin,cos,PI}=Math,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 let c,W,H,X,small,back
 const local=(x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);f();c.restore()}
 function rect(x,y,w,h,color,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()}
 function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=color;c.fill()}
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
 function type(text,x,y,size,color,max=1000){
   c.textAlign='center';c.font=size+'px Sim';c.fillStyle=color;c.fillText(text,x,y,max)
 }
 const gold='#ffe293',ink='#192e36'
 const times=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
 const clock=n=>String(Math.floor(n/3600)).padStart(2,'0')+':'+String(Math.floor(n%3600/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
 const data=()=>season.shows[5].forest
 function photo(id,x,y,size,t,sway=0,depth=1.4,walking=false){
   const img=el('stage').players.get(id)
   if(!img?.naturalWidth)return
   const m=typeof id==='string'?byId.get(id):catalog.cast[id],a=m.avatarCrop,w=size*a.zoom
   local(x,y,1,()=>{
     c.beginPath()
     if(walking){
       const hip=size*depth
       c.moveTo(-w,-w);c.lineTo(w,-w);c.lineTo(w,hip+71)
       c.lineTo(71,hip+71);c.lineTo(57,hip);c.lineTo(-57,hip)
       c.lineTo(-71,hip+71);c.lineTo(-w,hip+71);c.closePath()
     }else c.rect(-w,-w,2*w,w+size*depth)
     c.clip()
     c.translate(0,size);c.rotate(sway);c.translate(0,-size+size*.016*sin(t*4))
     c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   })
 }
 function pine(x,y,k,dark,light){
   local(x,y,k,()=>{
     rect(-6,-198,12,202,dark)
     for(let j=0;j<5;j++){
       const w=21+j*11,b=-253+j*36
       path(dark,0,0,b,-w,b+84,-w*.46,b+76,-w*.64,b+94,0,b+81,w*.76,b+95,w*.45,b+78,w,b+85)
       if(light)path(light,0,0,b,-w,b+84,-w*.46,b+76,-w*.64,b+94,-w*.28,b+57,-w*.43,b+58)
     }
   })
 }
 const moods={
   sun:['#354881','#e57762','#ffeaa6','#7c5369','#524464','#233d49','#142c39','#ad6746'],
   night:['#090e31','#254776','#58a8ad','#324675','#1b3658','#102741','#07172a','#334259'],
   storm:['#101630','#424d73','#7a9ba8','#454461','#273856','#152a47','#0a1a31','#384959'],
   morning:['#5398b2','#ffe1a0','#fff2bc','#81a6a4','#568c86','#2c625e','#123a42','#dc9055']
 }
 function build(style){
   const old=c,b=document.createElement('canvas'),rng=createRng(7742).next
   b.width=W*1.25;b.height=H*1.25;c=b.getContext('2d');c.scale(1.25,1.25)
   const m=moods[style],base=H*.65,night=style==='night'||style==='storm'
   rect(0,0,W,H,grad(0,base,m[0],m[1],m[2]))
   if(night)for(let i=0;i<176;i++)oval(W*rng(),rng()*base,.9+rng()*1.7,1.6,'#edffffaa')
   const sunX=W*.635,sy=H*(night?.21:.255)
   glow(sunX,sy,331,night?'#a7f9ff87':'#ffb148be')
   oval(sunX,sy,81,81,night?'#dafff4':'#fffad4')
   if(night)for(let i=0;i<26;i++)oval(sunX-53+rng()*100,sy-54+rng()*100,rng()*14,rng()*9,'#83bdcc28')
   for(let j=0;j<13;j++){
     let x=W*rng(),y=base*.12+rng()*base*.5
     path('#e8fafa2e',0,x-252,y,x-13,y-12,x+56,y-37,x+94,y-34,x+132,y-12,x+318,y+5)
   }
   for(let j=0;j<2;j++)for(let i=0;i<10;i++){
     let x=i*W/9,y=base-90-j*21-rng()*H*.19
     path(m[3],0,x-245,base,x,y,x+71,y+78,x+108,y+75,x+328,base)
     path('#ffedbf2b',0,x-245,base,x,y,x-56,y+110,x-47,y+102,x-124,base)
   }
   for(let j=0;j<3;j++){
     for(let i=0;i<70;i++){
       let x=rng()*W,d=Math.abs(x-X)/X,y=base-72+j*58
       pine(x,y,(rng()*.7+.45+d**3*.93)*(.9+j*.16),m[4+j],'#b3f2d717')
     }
     rect(0,base-175+j*58,W,146,grad(base-175+j*58,base-29+j*58,'#87d9e000','#9adee740'))
   }
   rect(0,base+32,W,H,grad(base,H,m[5],m[6],'#081621'))
   path(m[7],0,X-24,base+32,X+38,base+32,X+95,base+103,X+48,base+145,X+331,H,X-340,H,X-93,base+165,X+32,base+92)
   for(let i=0;i<143;i++){
     let x=rng()*W,y=base+40+rng()*(H-base)
     oval(x,y,rng()*26+5,rng()*6+1,i%2?'#100e2991':'#ffedb127')
   }
   for(const side of [-1,1])local(X,0,1,()=>{
     c.scale(side,1)
     pine(X*.77,base+76,2.4,m[6],'#25717e44')
     const x=X*.9
     path(m[6],0,x-17,-2,x+51,-2,x+31,base*.69,X+66,base+172,X-193,base+128,x-17,base*.8)
     for(let j=0;j<6;j++){
       const y=70+j*92
       path(m[6],14,x+11,y,x-127,y-85,x-216,y-87)
       for(let i=0;i<12;i++)oval(x-72-rng()*163,y-90+rng()*31,8+rng()*32,9+rng()*11,m[6])
     }
     for(let i=0;i<51;i++){
       const a=rng()*1.8-1.2,y=base+100+rng()*158,q=X*.5+rng()*X*.6
       path(i%2?m[5]:m[6],0,q,y,q+68*sin(a),y-92*cos(a),q+24,y-12)
     }
   })
   if(!night)for(let j=0;j<6;j++)path('#fff0ad14',0,sunX+47*j,sy,sunX+56*j+48,sy,X-217+j*81,H,X-320+j*81,H)
   c=old;return {b,W,H,style}
 }
 function weather(style,t){
   if(style==='storm'){
     for(let j=0;j<363;j++){
       const y=(j*337+t*(530+j%13*16))%(H+120)-61,x=(j*487+(H-y)*.34)%W
       path('#c2ebff60',1+j%2,x,y,x-10,y+33)
     }
   }else if(style==='night'||style==='sun'){
     for(let j=0;j<38;j++){
       const x=(j*189+sin(t*.72+j)*43)%W,y=(H*.42+j*369+23*cos(t+j))%(H*.87)
       const f=1+sin(t*1.7+j*14)
       glow(x,y,11+7*f,'#d7f87071');oval(x,y,1+f,1+f,'#fffaae')
     }
   }
 }
 function lantern(x,y,z,t){
   local(x,y,z,()=>{
     glow(0,-37,202,'#ffb646a1')
     path('#191b2b',8,-30,-66,-18,-114,18,-114,30,-66)
     rect(-36,-89,72,97,'#441d20',11)
     rect(-29,-78,58,79,grad(-78,1,'#ffbd42','#ffffb2','#f58224'),7)
     rect(-44,-95,88,16,'#192534',6);rect(-42,2,84,17,'#162030',6)
     for(const i of [-1,1])path('#733124',4,i*26,-76,-i*26,2)
     glow(0,-40,79+sin(t*7)*4,'#ffdb68b9')
   })
 }
 // All positions, including the state of the equipment, are derived from shot time.
 const cue=(a,b,t)=>ease((t-a)/(b-a))
 const mix=(a,b,u)=>a+(b-a)*u
 function hiker(actor,t,voice){
   const {id,x,y,z,team,walk=0,bend=0,pack=0,lean=0}=actor
   const color=live.teams[team].color
   const step=sin(7*t+id*3)*walk,bob=9*Math.abs(step)-53*bend
   local(x,y,z,()=>{
     oval(0,0,118,17,'#070d2188')
     if(voice){
       glow(0,-230,219,color+'83')
       oval(0,0,110,15,color);oval(0,0,101,12,ink)
     }
     for(const side of [-1,1]){
       const f=step*side,lift=33*Math.max(0,f),foot=side*(34+12*bend)+14*f
       const knee=side*(30+24*bend)+12*f
       for(const [w,col] of [[52,'#12162c'],[41,'#313550']])
         path(col,w,side*27,-171-bob,knee,-94-lift+bend*13,foot,-16-lift)
       path('#50516b',8,side*27-11,-164-bob,knee-12,-95-lift+bend*13,foot-11,-23-lift)
       rect(foot-24,-29-lift,51,29,'#151326',10)
       rect(foot-24,-9-lift,51,7,color,3)
     }
     rect(-59,-198-bob,118,55,'#252539',19)
     rect(-53,-173-bob,106,13,'#161424',5)
     rect(-11,-173-bob,22,12,'#8e7963',3)
     local(0,-171-bob,1,()=>{
       c.rotate(lean+.04*step+.016*sin(t*3+id))
       c.scale(1,1-.23*bend)
       if(pack)rucksack(0,-7,.89,color)
       photo(id,0,-184,172,t+id,0,1.12,true)
     })
   })
 }
 function rucksack(x,y,k,color){
   local(x,y,k,()=>{
     rect(-93,-166,186,164,'#152033',26)
     rect(-86,-162,172,146,'#5c4b38',21)
     rect(-101,-194,202,48,'#15202b',21)
     rect(-96,-189,192,37,color,17)
     for(const dir of [-1,1]){
       rect(dir*62-8,-194,16,175,'#252434',6)
       rect(dir*94-18,-101,36,82,'#28283d',10)
       rect(dir*94-14,-98,28,69,color,8)
       rect(dir*94-12,-80,24,7,'#fff6b8',1)
     }
   })
 }
 function shelter(x,y,z,dir,col,p,t){
   local(x,y,z,()=>{
     c.scale(dir,1)
     const spread=cue(0,.29,p),rise=cue(.25,.68,p),tight=cue(.63,.97,p)
     const peak=-24-rise*228+sin(t*3)*4*(1-tight),tip=82+22*sin(p*10)*(1-tight)
     oval(0,7,256,33,'#0c102892')
     c.scale(.27+.73*spread,1)
     // Two folding poles, lifting fabric, then the guy ropes pulled out to their pegs.
     path('#c5e6de',8,-211,5,tip,peak-7,213,3)
     path(col,0,-245,-16,-101,peak+29,tip,peak,234,2,-44,17)
     path(grad(peak,20,'#25305722','#1514349a'),0,-245,-16,-101,peak+29,tip,peak,-44,17)
     for(let j=1;j<=4;j++){
       const q=j/5
       path('#fff8c441',3,mix(-245,-44,q),mix(-16,17,q),mix(-101,tip,q),peak+29*(1-q))
     }
     path('#ffefbb',5,-245,-16,-101,peak+29,tip,peak,234,2,-44,17,tip,peak)
     if(rise>.22){
       path('#28213a',0,17,13,tip,peak*.81,168,6)
       path(grad(peak*.62,10,'#191a32','#d37235'),0,29,13,tip,peak*.69,157,6)
       path('#fff1aa80',0,tip,peak*.81,166,6,205,5)
     }
     if(tight){
       for(const side of [-1,1]){
         const peg=side*(196+65*tight),top=side>0?tip:-101
         path('#ffd58b',3,top,peak+(side>0?0:29),(top+peg)*.5,peak*.48+61*(1-tight),peg,14)
         path('#493541',10,peg+5,28,peg-5,-10)
         path('#ffcf89',4,peg-10,-9,peg+2,-10)
       }
       lantern(56,7,.54*tight,t)
       path('#453040',6,tip,peak,tip,peak-91*tight)
       path(col,0,tip,peak-90*tight,tip-87,peak-61*tight+sin(t*4)*6,tip,peak-40*tight)
     }
   })
 }
 function hearth(x,y,z,wood,heat,t){
   local(x,y,z,()=>{
     oval(0,0,189,49,'#120f21a3')
     for(let j=0;j<20;j++){
       const a=j*PI/10
       oval(147*cos(a),33*sin(a),29,18,grad(-16,40,'#8e7970','#3d3442','#19192c'))
     }
     for(let j=0;j<8;j++){
       const u=cue(j/10,j/10+.24,wood),dir=j%2?1:-1
       if(u) local(dir*(1-u)*158,6-4*j-33*sin(PI*u),u,()=>{
         c.rotate(dir*(.15+.09*sin(j*4)))
         rect(-99,-15,198,30,grad(-15,15,'#cb7439','#7c3930','#442234'),9)
         oval(dir*94,0,13,15,'#ffc177');oval(dir*94,0,8,9,'#a95a30')
       })
     }
     if(!heat)return
     if(heat<.32){
       glow(0,-46,124,'#ffb44ad4')
       for(let j=0;j<20;j++){
         const r=(j*.337+t*2)%1
         path('#ffec97',3,104*r*sin(j*77),-34-r*79,117*r*sin(j*77),-38-r*92)
       }
     }
     c.scale(1,heat)
     glow(0,-80,314+10*sin(t*13),'#ff89229e')
     for(let j=0;j<11;j++){
       const a=sin(j*3+t*8),x=86*cos(j*2.7),v=(201-Math.abs(x)*1.3)*(1+.12*a)
       path(j<5?'#ff5119':'#ff9220',0,x-33,-10,x-22,-v*.5,x+a*26,-v,x+38,-v*.32,x+31,-10)
       path('#ffe671',0,x-18,-9,x-8,-v*.32,x+19*a,-v*.65,x+24,-8)
     }
     glow(0,-51,104,'#fff9a6cb')
     for(let j=0;j<43;j++){
       const p=(j*.377+t*.51)%1
       oval(sin(j*77)*74+36*sin(t*3+j)*p,-62-p*284,3*(1-p)+1,5*(1-p)+1,gold)
     }
   })
 }
 function trekFrame(s,t,time){
   const game=data(),mode=s.expedition,walking=mode==='hike'||mode==='fork'
   const dawn=s.style==='morning',watch=mode==='watch'
   const [speaker,words]=s.lines?s.lines[Math.min(s.lines.length-1,Math.floor(time/4))]:[s.people[0],s.text]
   const actors=[],u=clamp(t/s.seconds),unit=Math.min(W/1260,H/900)
   const closeUp=mode==='pitch'&&!reduced.matches?1-cue(14,17,t):0
   const aim=game.groups[0].includes(speaker)?1:-1
   const zCam=1+(walking?.065:.04)*ease(u)+closeUp*.81
   const pan=W*(aim*closeUp*.392+.011*sin(PI*u))
   const ground=H*.555
   c.save()
   c.translate(X*(1-zCam)+pan,H*.631*(1-zCam));c.scale(zCam,zCam)
   c.drawImage(back.b,0,0,W,H)
   if(walking){
     const fork=mode==='fork'
     const drift=fork?1:ease(u)
     path(grad(ground,H,'#946549','#d09056','#613f3a'),0,X-.12*W,ground,X+.12*W,ground,W*1.14,H,-.14*W,H)
     for(let j=0;j<105;j++){
       const p=(j*.233+t*.073)%1,x=X+W*(.18+p*.64)*sin(j*43)
       oval(x,ground+p*(H-ground),4+19*p,2+p*4,j%3?'#1e21312b':'#ffdf8966')
     }
     for(const dir of [-1,1])for(let j=0;j<4;j++){
       const p=(j/4+.08+drift*.18)
       pine(X+dir*W*(.18+p*.41),ground+H*p*.35,unit*(.85+1.88*p),'#112933','#366052')
     }
     local(W*(.22-.08*drift),H*(.67+.1*drift),unit*(1+drift*.3),()=>{
       path('#3e292b',0,-66,12,-36,-670,34,-670,57,9)
       for(let j=0;j<6;j++)path('#824838',6,j*15-44,-11,j*13-40,-116,j*12-36,-530)
       rect(-40,-254,82,63,'#fff3c9',5);rect(-40,-236,82,26,'#ca3329')
     })
     for(const team of game.teamsData){
       const dir=team.side?1:-1,first=team.side===game.side?team.pair:[team.guide,team.pair[0]]
       const front=fork&&team.side===game.side?first:[team.guide,team.pair[0]]
       const line=front.concat(game.groups[team.side].filter(i=>!front.includes(i)))
       line.forEach((id,j)=>{
         const near=fork&&team.side===game.side&&j<2
         const q=j/(line.length-1),p=near?1:((1-q)*.82+.13)*(fork?.43:.76+.24*drift)
         const x=near?X+(j-.5)*W*.33:X+dir*W*(.045+.104*p+(j%2)*p*.183+.027*sin(q*9+drift*2))
         actors.push({id,team:team.side,x,y:H*(.57+p*.34),z:unit*(.28+.94*p),pack:1,walk:near?.08:1,lean:near?(j?-.09:.09):0})
       })
     }
   }else{
     const arriving=mode==='camp',pitch=mode==='pitch',fire=mode==='kindle',pack=mode==='pack'
     const wood=fire?.5*(cue(3,4.7,t)+cue(6,7.7,t)):Number(!arriving&&!pitch)
     const heat=fire?Math.max(.13*Math.max(0,cos((t-8.3)*6))*cue(8,8.3,t),cue(10.3,12.6,t)):
       watch?.34:dawn?0:wood
     for(let j=0;j<=32;j++){
       const x=W*j/32
       pine(x,ground+7,(.43+Math.abs(cos(j*23))*.39)*unit,dawn?'#244a45':'#102136',dawn?'#498373':'#203d56')
     }
     rect(0,ground,W,H,grad(ground,H,dawn?'#977757':'#303753',dawn?'#c29860':'#53404b','#141528'))
     for(let j=0;j<115;j++){
       const x=W*((j*.713)%1),y=ground+(H-ground)*((j*.531)%1)
       oval(x,y,unit*(10+j%31),unit*(2+j%5),j%3?'#180e282f':'#fcddad1c')
     }
     for(const side of [-1,1]){
       for(let j=0;j<11;j++){
         const x=X+W*side*(.29+j*.023),y=ground+(j%4)*7
         path(dawn?'#596042':'#1c2438',0,x-45,y+22,x-32,y-17,x+5,y-37,x+30,y-15,x+60,y+22)
         path(dawn?'#9aa068':'#415672',0,x-45,y+22,x-32,y-17,x+5,y-37,x+30,y-15,x+3,y-22)
       }
     }
     if(heat)glow(X,H*.83,W*.4,'#ff912b55')
     if(dawn)for(let j=0;j<5;j++)local(X+.7*X*sin(j*4+t*.5),H*(.43+.06*j),1,()=>{
       c.scale(1,.12);glow(0,0,W*.5,'#fffad76c')
     })
     const pair=s.lines?[...new Set(s.lines.map(l=>l[0]))]:s.people
     const focus=mode==='promise'? [game.teamsData[game.side].pair[0],game.ally]:pair
     for(const team of game.teamsData){
       const k=team.side,dir=k?1:-1,tx=X+dir*W*.249
       const progress=arriving?0:pitch?cue(.5+k*1.35,19,t):pack?1-cue(0,4.7,t):mode==='ready'?0:1
       const pitchCrew=[]
       lantern(W*(k?.949:.051),H*.675,.59*unit,t)
       const crew=game.groups[k].filter(id=>!focus.includes(id))
       crew.forEach((id,j)=>{
         // During the night watch the rest of the camp is asleep inside the tents.
         if(watch)return
         const f=j/Math.max(1,crew.length-1)
         const enter=arriving?cue(j*.21,6+j*.19,t):1
         const lane=dir*(.058+.369*f)
         const x=X+W*(mix(dir*(.06+j*.017),lane,enter)+.009*sin(t*1.6+j)*Number(pitch||fire))
         const y=H*(pitch?.57+.033*(j%2):.553+enter*(.175+.06*f+.076*(j%2)))
         const bend=pitch?cue(0,2,t)*(1-cue(13,17,t))*(.45+.32*cos(t*2+j)):0
         const extra={id,x,y,z:unit*(pitch?.43:.33+.27*enter+.07*(j%2)),team:k,bend,
           walk:enter<1?1:pitch?.31:0,pack:enter<.94||mode==='ready'||pack&&t>4}
         if(pitch)pitchCrew.push(extra)
         else actors.push(extra)
       })
       c.save()
       c.globalAlpha=.88
       for(const actor of pitchCrew)hiker(actor,t,false)
       c.restore()
       if(!arriving&&progress>0)shelter(tx,H*(pitch?.735:.64),unit*(small?.77:.86),-dir,live.teams[k].color,progress,t)
     }
     focus.forEach((id,j)=>{
       const team=Number(game.groups[1].includes(id)),dir=pitch?(team?1:-1):(j?1:-1)
       const inner=pitch&&game.teamsData[team].pair.includes(id)
       const progress=arriving?cue(0,6,t):fire?cue(j*3,j*3+3.9,t):1
       const bend=pitch?(.9*cue(0,2,t)*(1-cue(6,11,t))+.79*cue(12,14,t)*(1-cue(16,19,t))):
           fire?cue(2+j*3,4+j*3,t)*(1-cue(11,14,t)):0
       const dist=pitch?.25+(inner?-1:1)*(.078+.069*cue(1,13,t)):fire?mix(.38,small?.186:.132,progress):.17
       const x=X+dir*W*(dist+(watch?.023*sin(t*2+j):0))
       const y=H*(arriving?mix(.747,.916,progress):pitch?.826:fire?mix(.875,.921,progress):.921)
       const z=unit*(pitch?.79:fire?1+.23*progress:.65+.58*progress)
       actors.push({id,x,y,z,team,bend,lean:(pitch?(inner?1:-1): -1)*dir*(.055+.29*bend),
         walk:progress<1?1:pitch&&t<12?.45:watch&&t<6?.32:0,
         pack:arriving&&t<5||mode==='ready'||pack&&t>4,deposit:fire?cue(j*3+2.7,j*3+3.8,t):1})
     })
     if(watch){
       const v=cue(5.5,8.2,t)
       oval(X,H*.731,unit*153,unit*24,'#0e122661')
       path('#261e32',unit*48,X,H*.72,X-14*unit,H*.62,X,H*.57)
       path('#614138',unit*11,X-11*unit,H*.72,X-25*unit,H*.62,X-11*unit,H*.57)
       local(X,H*.57,unit*.68,()=>{
         const tx=sin(t*22)*10*(1-v)
         path('#261e32',46,tx,150,0,-73,57,-113)
         for(let j=0;j<11;j++)oval(tx+127*cos(j*11),30+27*sin(j*7),63,39,j%2?'#143443':'#285054')
         if(v) local(0,-82-55*v,.68*v,()=>perchedOwl(t))
         else if(t>3.9)for(const d of [-1,1])oval(tx+24*d,-12,13,9,gold)
       })
     }
     actors.sort((a,b)=>a.y-b.y)
     for(const actor of actors){
       hiker(actor,t,actor.id===speaker)
       if(actor.deposit<1){
         const q=actor.deposit
         local(mix(actor.x,X,q),mix(actor.y-155*actor.z,H*.89,q),actor.z*(1-.5*q),()=>{
           for(let m=0;m<4;m++)path(m%2?'#a95e30':'#693b2c',14,-91,-26+m*11,91,-35+m*14)
         })
       }
     }
     if(wood||fire)hearth(X,H*.904,unit*(small?.76:.91),wood,heat,t)
     if(arriving&&t>5||pack&&t<4)for(const dir of [-1,1])
       rucksack(X+dir*W*.28,H*.945,unit*.58,live.teams[Number(dir>0)].color)
   }
   if(walking)for(const a of actors.sort((a,b)=>a.y-b.y))hiker(a,t,a.id===speaker)
   weather(s.style,t)
   for(let j=0;j<2;j++)for(let i=0;i<39;i++){
     const x=(j?W:0)+(j?-1:1)*i*W*.007
     const h=unit*(94+48*cos(i*24))*(1-i/40)+10
     path('#091c28',0,x-17*unit,H,x+unit*(28*cos(i*17)+8*sin(t+i)),H-h,x+15*unit,H)
   }
   c.restore()
   const face=actors.find(a=>a.id===speaker),stage=el('stage'),bubble=stage.querySelector('.lifeTalk')
   const head=face.y-face.z*(417-106*(face.bend||0))
   const top=(head*zCam+H*.631*(1-zCam))/H
   const source=(X+(face.x-X+face.z*210*sin(face.lean||0))*zCam+pan)/W
   bubble.style.top=Math.max(.038,Math.min(.37,top-(small?.228:.259)))*100+'%'
   bubble.style.setProperty('--source',source*100+'cqw')
   bubble.style.setProperty('--speaker',live.teams[face.team].color)
   const beat=Math.floor(time/4)
   if(bubble.dataset.beat!==String(beat)){
     bubble.dataset.beat=beat
     bubble.querySelector('h1').textContent=catalog.cast[speaker].name
     bubble.querySelector('p').textContent=words
   }
 }
 function bridge(s,t){
   const water=H*.56
   rect(0,water,W,H-water,grad(water,H,'#447994','#194464','#131a3a'))
   for(let i=0;i<149;i++){
     const x=(i*313+t*211)%W,y=water+(i*61)%(H-water)
     path('#c8f7ff66',4,x,y,x+34+i%47,y+3,x+62+i%47,y-3)
   }
   for(let i=0;i<3;i++)photo(s.people[i],W*(.14+i*.119),water-W*.114,W*.105,t,.041*sin(t*2+i))
   for(const dir of [-1,1])local(X,water,1,()=>{
     c.scale(dir,1)
     const a=W*.112
     for(let j=0;j<7;j++){
       const x=a+W*.06*j
       local(x,0,1,()=>{
         if(j===0)c.rotate(.73)
         rect(0,-7,W*.056,87,'#a25b3c');rect(0,61,W*.056,20,'#542c31')
         rect(0,-6,W*.056,5,'#ffb962')
       })
     }
     rect(a+72,-144,26,231,'#462638')
     path('#deb777',8,X,-134,a+83,-119,a+40,-91,a-14,31,a+13*sin(t*2),146)
   })
 }
 function perchedOwl(t){
     path('#19152b',47,-402,160,-61,124,266,141,478,54)
     for(const s of [-1,1])rect(s*48-18,99,36,39,'#f3a347',12)
     oval(0,8,121,123,'#402640')
     oval(0,32,89,87,'#e19758')
     for(let i=0;i<3;i++)for(let j=0;j<3;j++)path('#9a534f',8,i*41-58,30+j*21,i*41-42,37+j*21,i*41-26,30+j*21)
     c.rotate(.31*sin(t*1.71))
     for(const s of [-1,1]){
       path('#4c2b43',0,s*105,-88,s*131,-178,0,-98)
       oval(s*54,-54,74,78,'#ac6154')
       oval(s*54,-54,58,59,'#48233a')
       const h=1-.97*clamp((cos(t*3)-.95)/.05)
       glow(s*53,-54,84,'#ffbc47ac')
       oval(s*53,-54,45,46*h,'#ffe45e')
       oval(s*53+7*sin(t*2),-54,23,30*h,'#180f27')
       oval(s*53+8,-65,8,9*h,'white')
     }
     path('#f59035',0,-18,-18,0,13,18,-18)
 }
 function owl(t){
   local(X,H*.42,small?1.38:1.07,()=>perchedOwl(t))
   rect(0,0,W,H,'rgba(3,8,27,'+(.87*(1-ease((t-1.1)/2)))+')')
   if(t<3.1)for(const s of [-1,1])oval(X+s*59,H*.42-51,25,11,'rgba(255,230,90,'+(1-ease(t/2.5))+')')
 }
 function compass(t){
   local(X,H*.408,small?1.13:.94,()=>{
     const r=226
     glow(0,0,410,'#ffb35066')
     oval(0,13,r+13,r+13,'#442736')
     oval(0,0,r+12,r+12,grad(-221,221,'#fff4aa','#d8853c','#ffe28c'))
     oval(0,0,r,r,'#172436')
     oval(0,0,r-17,r-17,'#20505a')
     for(let i=0;i<60;i++){
       const a=i/30*PI
       path(gold,i%5?2:6,200*sin(a),200*cos(a),(i%5?190:177)*sin(a),(i%5?190:177)*cos(a))
     }
     for(const [j,l] of ['É','K','D','Ny'].entries())type(l,141*sin(j*PI/2),-141*cos(j*PI/2)+14,42,gold)
     for(let j=0;j<8;j++)local(0,0,1,()=>{
       c.rotate(PI*j/4)
       path('#ffffff48',0,0,-12,-12,0,0,-117,12,0)
     })
     c.rotate(.51+sin(t*5)*Math.exp(-t*.71)*1.61)
     path('#e53e31',0,-24,0,0,-164,24,0)
     path('#fff7d1',0,-24,0,0,164,24,0)
     oval(0,0,28,28,'#332331');oval(0,0,19,19,gold)
   })
 }
 function walk(points,u){
   const f=clamp(u)*(points.length-1),j=Math.min(points.length-2,Math.floor(f))
   return points[j].map((v,i)=>v+(points[j+1][i]-v)*(f-j))
 }
 function map(s,t){
   const game=data(),col=live.teams.map(x=>x.color)
   const start=[.11,.47],fork=[.38,.35],split=[.56,.31],ridge=[.74,.35],camp=[.87,.49]
   const a=[start,[.24,.29],fork],b=[start,[.25,.57],[.41,.56]]
   const route=[fork,split,ridge],lost=[fork,[.51,.45],[.59,.48]]
   const stream=[b.at(-1),[.55,.62],[.68,.56]]
   const south=game.detour?[stream.at(-1),[.76,.66],[.90,.64],camp]:[stream.at(-1),[.74,.51],camp]
   const aid=[.63,.405]
   const search=game.rescue?[ridge,aid,ridge,camp]:[ridge,[.84,.37],camp]
   const pair=game.rescue?[lost.at(-1),aid,ridge,camp]:[lost.at(-1),[.51,.34],split,ridge,camp]
   const home=[camp,[.73,.63],[.57,.69],[.35,.67],[.17,.59],start]
   const roads=[[a,b],[route,stream,lost],[search,south,pair],[home,home.map(([x,y],j)=>[x,y+(j>0&&j<5?.032:0)])]]
   const x=p=>p[0]*W,y=p=>H*(small?(p[1]-.46)*1.12+.43:p[1])
   const r=createRng(810).next
   rect(0,0,W,H,'#162939')
   rect(23,25,W-46,H-40,grad(25,H,'#efc27e','#fae0a1','#c78e4c'),32)
   for(let j=0;j<149;j++)oval(r()*W,r()*H,4+r()*48,4+r()*21,'#b8782812')
   for(let i=0;i<14;i++){
     rect(i*W/13,27,2,H-42,'#88502a1c')
     rect(23,i*H/13,W-46,2,'#88502a1c')
   }
   for(let j=0;j<3;j++){
     const sx=W*(.31+j*.21),sy=H*(small?.215:.247)
     for(let l=0;l<4;l++){
       c.beginPath();c.ellipse(sx,sy,97+l*24,47+l*22,.24,0,PI*2)
       c.lineWidth=2;c.strokeStyle='#97612e3d';c.stroke()
     }
   }
   for(let j=0;j<90;j++){
     const px=r()*.84+.08,py=r()*.55+.19
     pine(px*W,py*H,.12+r()*.134,'#3d6149','#879951')
   }
   const river=[W*.62,27,W*.66,H*.25,W*.625,H*.41,W*.68,H*.57,W*.61,H*.76,W*.68,H]
   path('#f7e6ac',41,...river);path('#4ca3ba',31,...river)
   for(let j=0;j<3;j++)rect(W*(j+1)/4,26,4,H,'#8e60282f')
   const u=ease((t-.3)/(s.seconds-1.6))
   for(let l=0;l<=s.leg;l++)roads[l].forEach((points,j)=>{
     if(j===2&&l===2&&game.rescue){
       const point=walk(points,Math.min(1/3,l===s.leg?u:1))
       path(gold,8,x(points[0]),y(points[0]),x(point),y(point));return
     }
     const color=col[j===1?1-game.side:game.side]
     const p=points.flatMap(p=>[x(p),y(p)])
     c.setLineDash([12,12]);path('#4733209e',6,...p);c.setLineDash([])
     const v=l===s.leg?u:1
     const trace=points.slice(0,1+Math.floor(v*(points.length-1))).concat([walk(points,v)]).flatMap(p=>[x(p),y(p)])
     path(ink,14,...trace);path(color,8,...trace)
   })
   for(const [p,l] of [[start,'Tábor'],[fork,'Fenyő'],[ridge,'Kilátó'],[camp,'Völgy']]){
     oval(x(p),y(p),13,13,ink)
     const w=small?151:169
     rect(x(p)-w/2,y(p)-78,w,49,ink,12)
     type(l,x(p),y(p)-41,small?33:34,gold)
   }
   // Stamp each route as the group reaches its three waypoints.
   const seen=s.leg===3?3:s.leg+Number(u>=.94)
   for(let j=0;j<2;j++)for(let m=0;m<3;m++){
     const [a,b]=roads[m][j].at(-1)
     const px=a*W+(m===2?(j?22:-22):0),py=y([a,b])
     if(m>s.leg)continue
     oval(px,py,21,21,ink)
     oval(px,py,17,17,m<seen?col[j===1?1-game.side:game.side]:'#f4d296')
     if(m<seen)path(ink,5,px-9,py,px-2,py+7,px+10,py-7)
     else type(String(m+1),px,py+9,25,ink)
   }
   const points=roads[s.leg]
   points.forEach((g,j)=>{
     if(s.leg===2&&j===2&&game.rescue&&u>=1/3)return
     const p=walk(g,u),color=col[j===1?1-game.side:game.side]
     const left=x(p)+(j===2?11:0),top=y(p)+(j===1?13:j===2?-12:-7)
     const radius=small?28:23
     glow(left,top,radius*2.7,color+'c4')
     oval(left,top,radius+4,radius+4,'#193043');oval(left,top,radius,radius,j===2?gold:color)
     if(j===2)type('2',left,top+11,34,ink)
     else path(ink,0,left,top-16,left-12,top+13,left+12,top+13)
   })
 }
 function table(t){
   const y=H*.49
   photo(live.guide,X,y-204,small?286:210,t,.023*cos(t))
   for(let i=0;i<9;i++){
     const x=X+(i-4)*W*.101
     rect(x-48,y-43,96,121,'#603329',12)
     rect(x-44,y-40,88,24,'#ed9150',6)
   }
   path('#663125',0,W*.08,y,W*.92,y,W,H*.84,0,H*.84)
   for(let i=0;i<9;i++)rect(W*.08-i*W*.009,y+i*H*.035,W*(.84+i*.018),H*.033,grad(y,y+H*.31,'#eca257','#a95633'))
   for(let j=0;j<2;j++)for(let i=0;i<9;i++){
     const x=X+(i-4)*W*(.086+j*.014),a=y+H*(.07+j*.136)
     local(x,a,small?.67:.91,()=>{
       oval(0,6,53,24,'#591e288c');oval(0,0,53,24,'#fff2cd')
       const col=live.teams[Number(i+j*9>=data().groups[0].length)].color
       oval(28,-18,14,13,col);oval(28,-18,8,7,'#854733')
       rect(-26,-55,52,60,col,8);oval(0,-54,26,9,'#ffebb0');oval(0,-54,21,6,'#582625')
       for(let k=0;k<4;k++)oval(sin(t*3+i+k)*6,-70-(t*32+k*7)%41,6,10,'#fff7e33a')
     })
   }
 }
 function replay(s,t){
   // Cut from the seventeen waiting Sims to the missing runner's cup and their arrival.
   const showLast=t>=4.2
   const missing=s.people.at(-1),tableY=H*.622
   if(!showLast){
     const n=small?6:9,rows=18/n,sz=Math.min(W*.88/n,161)
     for(let j=0;j<18;j++){
       const i=j===13?17:j===17?13:j
       const x=W*(.06+(j%n+.5)*.88/n),y=tableY-(rows-Math.floor(j/n))*sz*.95
       if(i!==17)photo(s.people[i],x,y,sz,t+i,.027*sin(i+t*2))
       else{
         rect(x-sz*.4,y,sz*.8,sz*1.25,'#50212d',14)
         rect(x-sz*.37,y,sz*.74,sz*.58,'#b46036',11)
         glow(x,y+21,sz*.9,'#ffb13e85')
         type('?',x,y+sz*.47,sz*.54,gold)
       }
     }
   }else{
     const u=ease((t-4.2)/2.9)
     const size=small?342:267
     photo(missing,X+(1-u)*X*.5,tableY-size*1.14-64*(1-u),size,t,.061*sin(t*5))
   }
   rect(0,tableY,W,H*.43,grad(tableY,H,'#d08145','#703536','#341d31'))
   for(let j=0;j<9;j++)rect(0,tableY+j*36,W,3,'#451e26')
   const cup=live.teams[s.team].color
   local(showLast?X:W*(.06+(13%(small?6:9)+.5)*.88/(small?6:9)),tableY+51,small?.82:1.08,()=>{
     oval(0,6,117,29,'#602a2a')
     oval(0,0,114,26,'#ffebc5')
     oval(51,-35,31,29,cup);oval(51,-35,19,17,'#7f4433')
     rect(-54,-94,108,99,cup,14)
     oval(0,-95,54,15,'#fff5cd');oval(0,-95,46,10,'#55302c')
     for(let j=0;j<3;j++)oval(11*sin(t*3+j),-122-(t*32+j*15)%39,6,13,'#fff9e355')
   })
   el('stage').querySelector('.trailText p').textContent=catalog.cast[missing].name+(showLast?' is befutott.':' még úton van.')
 }
 function close(s,t){
   const night=s.style==='storm'||s.style==='night',size=small?408:458
   for(let j=1;j>=0;j--){
     const x=W*(j?.747:.266),y=H*(small?.336:.381),id=s.people[j]
     const swing=.033*sin(t*2.6+j)
     c.save()
     if(j)c.globalAlpha=.79
     if(night)glow(x,y+88,322,j?'#71bcdc64':'#ffd98799')
     photo(id,x,y,size*(j?.91:1),t+j,swing,1.67)
     c.restore()
   }
   if(night){
     rect(0,0,W,H,grad(0,H,'#11254732','#161e391f','#091326bc'))
     const x=X-53,y=H*(small?.56:.62),angle=-.31+.25*sin(t*1.9)
     local(x,y,1,()=>{
       c.rotate(angle)
       path(gradient(0,0,X,0,'#fffbc696','#fffca32a'),0,0,-24,X,-191,X,193,0,24)
       rect(-114,-20,110,40,'#1b213a',6);rect(-47,-32,41,64,'#df763b',7)
       oval(0,0,11,32,'#fff7b2');glow(0,0,98,'#ffdd8eea')
     })
   }
 }
 const revealed=t=>Math.max(0,Math.min(18,Math.floor((t+.9)/2)))
 function race(s,t,time,still){
   const n=Math.min(17,Math.floor(time/2)),r=s.rows[n],u=still?.55:clamp((time-n*2)/2)
   const colors=live.teams.map(v=>v.color)
   const before=s.rows[n-1]?.seconds??900
   const secs=Math.floor(time-n*2<1.1?before+(r.seconds-before)*clamp((time-n*2)/1.1):r.seconds)
   const p=ease(u),z=(small?199:159)+p*(small?201:164)
   const a=X+(p-.58)*(small?211:399),y=H*(.363+.047*p)+12*sin(t*16)
   for(let j=0;j<2;j++){
     const x=W*(j?.83:.17)
     rect(x-12,H*.17,24,H*.64,'#532c36',6);rect(x-9,H*.17,5,H*.64,'#d7844e')
     oval(x,H*.17,18,18,gold)
     const dx=j?-1:1
     path(colors[j],0,x,H*.21,x+dx*105,H*.21+18*sin(t*4),x+dx*72,H*.21+54,x+dx*105,H*.21+92,x,H*.21+92)
   }
   glow(a,y+27,z*1.14,colors[r.team]+'99')
   photo(r.id,a,y,z,t,.058*sin(t*12),1.7)
   const lineY=H*(small?.65:.638)
   rect(0,lineY,W,H-lineY,grad(lineY,H,'#202439','#130f23'))
   const size=W/38
   for(let i=0;i<38;i++)for(let j=0;j<2;j++)rect(i*size,lineY+size*j,size+1,size+1,(i+j)%2?'#151429':'#fff2d6')
   const count=revealed(time)
   const stage=el('stage')
   const token=n+'-'+count
   el('runClock').textContent=clock(20700+secs)
   if(stage.dataset.running===token)return
   stage.dataset.running=token
   const done=s.rows.slice(0,count)
   const onTime=count>n
   const cap=stage.querySelector('.trailText')
   cap.querySelector('small').textContent=pad(n+1)+' / 18 · '+live.teams[r.team].name
   cap.querySelector('h1').textContent=catalog.cast[r.id].name
   cap.querySelector('p').textContent=onTime?'Célidő   '+times(r.seconds):'A célegyenesben'
   data().groups.forEach((g,j)=>{
     const group=done.filter(p=>p.team===j)
     el('trailCount'+j).textContent=group.length===g.length?'✓ '+times(group.at(-1).seconds):group.length+' / '+g.length
   })
   journal(season.shows[5].shots,cut,time)
 }
 function mount(s,stage){
   el('mark').hidden=true
   stage.className='cinematic woods woods-'+s.trail
   stage.dataset.running=''
   stage.style.setProperty('--tone',live.teams[s.team??0].color)
   const ids=s.expedition?data().groups.flat():s.trail==='table'?[live.guide]:s.people
   const imgs=ids.map(id=>{
     const m=typeof id==='string'?byId.get(id):catalog.cast[id]
     return '<img src="'+esc(m.src)+'" alt="'+esc(m.name)+'">'
   }).join('')
   const hud=['finish','map'].includes(s.trail)?'<div class="trailHud">'+live.teams.map((g,j)=>
     '<div style="--team:'+g.color+'">'+emblem(g)+'<span>'+esc(g.name)+'</span>'+(s.rows?'<b id="trailCount'+j+'"></b>':'')+'</div>').join('')+
     (s.rows?'<time id="runClock"></time>':'')+'</div>':''
   const change=s.event?'<div id="change" hidden class="'+(s.event.value<0?'negative':'')+'">Bizalom '+(s.event.value>0?'+':'')+s.event.value+'</div>':''
   stage.innerHTML='<canvas id="set"></canvas><div hidden>'+imgs+'</div><div class="shade"></div>'+hud+
     '<div class="trailText"><small>'+esc(s.label)+'</small><h1>'+esc(s.headline)+'</h1><p class="'+(s.trail==='talk'?'speech':'')+'">'+esc(s.text)+'</p></div>'+change
   if(s.expedition){
     stage.classList.add('expedition')
     const bubble=stage.querySelector('.trailText')
     bubble.className='lifeTalk'
     bubble.querySelector('p').className='speech'
     stage.append(bubble.querySelector('small'))
   }
   const actors=[...stage.querySelectorAll('img')]
   stage.players=new Map(ids.map((id,j)=>[id,actors[j]]))
   if(actors.length)Promise.all(actors.map(img=>img.decode())).then(()=>{if(actors[0].isConnected)progress(s)}).catch(()=>{})
   return true
 }
 function draw(s,time){
   const canvas=el('set')
   lake.fit(canvas)
   const w=canvas.width,h=canvas.height,kind=s.trail,style=s.style||'night'
   small=w/h<1.17;W=small?1000:1600;H=small?1280:900;X=W/2
   if(s.expedition){
     W=Math.max(1100,900*w/h);H=W*h/w;X=W/2
   }
   c=canvas.getContext('2d')
   const still=reduced.matches,t=still?(kind==='map'?s.seconds:4):Math.max(0,time)
   const k=Math.min(w/W,h/H)
   c.save();rect(0,0,w,h,'#071424')
   c.setTransform(k,0,0,k,(w-W*k)/2,(h-H*k)/2)
   c.beginPath();c.rect(0,0,W,H);c.clip()
   if(kind==='map'){map(s,t);c.restore();return}
   if(!back||back.W!==W||back.H!==H||back.style!==style)back=build(style)
   if(s.expedition){
     trekFrame(s,still?s.seconds-.1:t,time)
   }else{
     const zoom=still||s.rows?1:1+(kind==='owl'?.33:.058)*ease(t/s.seconds)
     c.translate(X*(1-zoom),H*.42*(1-zoom));c.scale(zoom,zoom)
     c.drawImage(back.b,0,0,W,H)
     if(style!=='storm')weather(style,t)
     if(style==='morning'){
       for(let j=0;j<4;j++){
         const q=H*(.51+.048*j)+sin(t*.72+j)*16
         local(X+X*.57*cos(t*.51+j),q,1,()=>{
           c.scale(1,.119)
           glow(0,0,X*.93,'#fffada56')
         })
       }
     }
     if(kind==='title')compass(t)
     if(kind==='talk')close(s,t)
     if(kind==='bridge')bridge(s,t)
     if(kind==='owl')owl(t)
     if(kind==='table')table(t)
     if(kind==='replay')replay(s,still?(time>=4.2?7.5:2):t)
     if(kind==='finish')race(s,t,time,still)
     if(kind==='result'){
       s.people.forEach((id,j)=>photo(id,X+(j-(s.people.length-1)/2)*W*.38,H*.371,small?365:429,t,.047*sin(t*3+j)))
       for(let j=0;j<55;j++){
         const x=(j*179+t*52)%W,y=(j*59+t*190)%H
         local(x,y,1,()=>{c.rotate(t*3+j);rect(-9,-5,18,10,j%2?gold:live.teams[s.team].color)})
       }
     }
     if(style==='storm')weather(style,t)
   }
   c.restore()
   if(s.event){
     el('change').hidden=time<3.3
     if(el('journal').dataset.live!==String(time>=3.3))campPlayer.chapters(season.shows[episode].shots,cut,time>=3.3)
   }
 }
 function journal(shots,index,time){
   const list=shots.slice(0,index+1)
   const finish=list.find(s=>s.rows)
   const area=el('journal')
   if(finish){
     const rows=finish.rows.slice(0,finish===shots[index]?revealed(time):18)
     area.innerHTML='<h3>Befutók · '+rows.length+' / 18</h3><div class="jumpHistory">'+rows.map((r,j)=>
       '<button data-cut="'+shots.indexOf(finish)+'" data-at="'+j*2+'">'+avatar(catalog.cast[r.id])+'<span><b>'+(j+1)+'. '+person(r.id)+'</b><br>'+esc(live.teams[r.team].name)+'</span><strong>'+times(r.seconds)+'</strong></button>').reverse().join('')+'</div>'
     return
   }
   area.innerHTML='<h3>Erdei napló</h3>'+list.filter(s=>s.trail==='map'||s.lines||s.event&&(s!==shots[index]||time>=3.3)).reverse().map(s=>{
     const e=s.event
     return '<button data-cut="'+shots.indexOf(s)+'">'+(e?avatar(catalog.cast[e.a])+avatar(catalog.cast[e.b]):'⌖')+
       '<span><b>'+esc(e?e.title:s.headline)+'</b><br>'+esc(s.label)+'</span>'+(e?'<strong class="'+(e.value<0?'negative':'')+'">'+(e.value>0?'+':'')+e.value+'</strong>':'')+'</button>'
   }).join('')
 }
 function report(game){
   return '<details class="matchReport trailReport"><summary>Erdei próba · Mind a 18 célidő</summary><div><table><caption>Előny '+times(game.gap)+'</caption><thead><tr><th>Befutó</th><th>Csapat</th><th>Idő</th></tr></thead><tbody>'+
    game.rows.map((r,i)=>'<tr style="color:'+live.teams[r.team].color+'"><th scope="row">'+(i+1)+'. '+person(r.id)+'</th><td>'+esc(live.teams[r.team].name)+'</td><td>'+(game.finish.includes(r)?'✓ ':'')+times(r.seconds)+'</td></tr>').join('')+'</tbody></table></div></details>'
 }
 return {mount,draw,journal,report}
})()
