// Episode 8. World coordinates follow the race clock, never frame count.
const canoeFilm=(()=>{
 const {PI,sin,cos}=Math,{ease,mix,place,stride,actor}=pierArrival
 const game=()=>season.shows[7].canoe
 const clock=n=>Math.floor(n/60)+':'+pad(n%60)
 const ink='#182039',gold='#ffd979',foam='#cefff7'
 let c,W,H,X,z,small,stage,focus,speaker
 function local(x,y,k,f){c.save();c.translate(x,y);c.scale(k,k);f();c.restore()}
 function oval(x,y,r,h,col){c.beginPath();c.ellipse(x,y,r,h,0,0,PI*2);c.fillStyle=col;c.fill()}
 function rect(x,y,w,h,col,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
 function path(col,w,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
   if(w){c.lineJoin=c.lineCap='round';c.lineWidth=w;c.strokeStyle=col;c.stroke()}
   else{c.closePath();c.fillStyle=col;c.fill()}
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g
 }
 function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
   oval(x,y,r,r,g)
 }
 function pine(x,y,k,col){
   local(x,y,k,()=>{
     rect(-6,-210,12,212,col)
     for(let j=0;j<4;j++){
       const w=30+j*12,b=-252+j*44
       path(col,0,0,b,-w,b+102,-w*.49,b+90,-w*.61,b+107,0,b+86,w,b+103,w*.55,b+76)
     }
   })
 }
 function stone(x,y,k){
   local(x,y,k,()=>{
     path('#3e3646',0,-326,10,-247,-103,-122,-114,-77,-218,89,-242,223,-139,285,15)
     path('#80635b',0,-273,-23,-131,-102,-66,-210,87,-232,137,-153,50,-126,42,-55)
     path('#edb06d',0,-89,-184,-63,-225,42,-269,116,-212,70,-223,8,-218)
     // Skull-shaped basalt bluff.
     path('#c68f68',0,-126,-109,-115,-201,-63,-250,52,-254,115,-208,132,-139,77,-94,56,-31,-54,-35,-63,-88)
     path('#ffc479',0,-123,-161,-118,-215,-53,-255,73,-248,-36,-221,-74,-186)
     for(const d of [-1,1]){
       path('#2f2536',0,d*16,-165,d*91,-191,d*95,-154,d*73,-116,d*23,-135)
       path('#593e41',0,d*22,-144,d*80,-168,d*74,-136,d*44,-129)
     }
     path('#3e2d38',0,0,-134,-22,-97,17,-99)
     for(let j=-2;j<=2;j++)rect(j*19-5,-70,10,39,'#543242',4)
     for(let i=0;i<17;i++)pine((i%2?-1:1)*(126+i*13),11,.24+Math.abs(sin(i*7))*.53,'#153f3d')
     oval(0,7,376,25,'#ffc980')
     oval(0,18,313,10,'#683b48')
   })
 }
 function lakeView(t,late,drift,shore){
   const horizon=H*(small?.44:.472),sun=W*(late?.23:.69),sy=horizon-139*z
   rect(0,0,W,horizon+2,late?grad(0,horizon,'#412455','#ef7160','#ffcf70'):grad(0,horizon,'#146496','#59d6df','#fff6b4'))
   glow(sun,sy,253*z,'#ffec868e');oval(sun,sy,91*z,91*z,'#fff6bb')
   for(let j=0;j<13;j++){
     const x=((j*317+W*3+t*11-drift*.08)%(W+500))-120,b=horizon*(.16+(j*.243)% .58)
     path('#fffbd34d',0,x-186,b,x-49,b-8,x-22,b-32,x+11,b-35,x+52,b-14,x+246,b)
   }
   for(let j=0;j<2;j++)for(let i=0;i<14;i++){
     const w=W/9,x=w*(i-2)-(drift*.12)%w,b=horizon-z*(128+126*cos(i*13+j*3)**2-j*89)
     path(late?['#aa535a','#713753'][j]:['#468495','#285573'][j],0,x-w*1.6,horizon,x,b,x+65,b+31,x+w*2,horizon)
     path('#ffce9d55',0,x-w*1.6,horizon,x,b,x-29,b+76,x-17,b+67,x-95,horizon)
   }
   for(let i=0;i<78;i++)pine((i-1)*W/74-(drift*.28)%(W/74),horizon+12,(.18+.28*cos(i*7)**2)*z,late?'#432646':'#163f49')
   rect(0,horizon,W,H,late?grad(horizon,H,'#ef995c','#98415b','#301e48'):grad(horizon,H,'#77ede1','#158ea1','#0a344e'))
   if(!late)stone(W*(shore?.5:.84)-drift*.029,horizon-6,z*(shore?1.19:.76))
   for(let j=0;j<165;j++){
     const f=(j*.618)%1,y=horizon+(H-horizon)*f
     const x=(j*317+W*10+12*sin(t+j)-drift*(.2+.67*f))%W
     rect(x,y,18+f*62,1+f*5,j%3?'#d1fff539':'#071e3c36',4)
     if(j%2)rect(sun+(26+f*147)*sin(j*3+t*.72),y,19+51*f,4,'#fff89d85',2)
   }
   for(let j=0;j<4;j++){
     const x=W*.31+j*61+18*t,y=horizon-182*z+29*sin(j*9+t)
     path(ink,3,x-16,y-6+5*sin(4*t),x,y+4,x+16,y-6+5*sin(4*t))
   }
 }
 function portrait(id,x,y,size,tilt){
   const m=catalog.cast[id],img=stage.players.get(id),a=m.avatarCrop,w=size*a.zoom
   if(!img?.naturalWidth)return
   local(x,y,1,()=>{
     c.translate(0,size);c.rotate(tilt);c.translate(0,-size)
     c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   })
 }
 function paddle(x,y,angle,u){
   local(x,y,1,()=>{
     c.rotate(angle)
     rect(-7,-77,14,205,'#532637',6);rect(-4,-77,6,194,'#ffd57f',4)
     rect(-19,-87,38,15,ink,6)
     path('#51253a',0,-7,77,-28,111,-24,196,23,196,28,111,7,77)
     path('#ffaf44',0,-3,81,-21,115,-17,188,16,188,21,115,3,81)
     rect(-17,154,34,11,'#e95233')
     if(u>.25)glow(0,169,33,'#cfffff9e')
   })
 }
 function canoe(boat,x,y,k,t,shake=0){
   const tone=live.teams[boat.team].color,seat=boat.seats
   const roll=.019*sin(4*t)+.112*shake,rock=8*k*sin(t*4+boat.no)
   y+=rock
   local(x,y,k,()=>{
     oval(0,16,396,35,'#0d213d77')
     for(let i=0;i<23;i++){
       const u=(i*.618+t*1.5)%1
       oval(-317-u*278,7+u*47*cos(i*41),63*(1-u)+3,9*(1-u)+1,'#dafff4b0')
     }
     c.rotate(roll)
     path(ink,0,-414,-159,-336,-109,-29,-97,291,-105,417,-167,354,-42,0,-8,-328,-34)
     const coords=seat.map((id,j)=>seat.length===2?(j? -149:149):216-j*216)
     const tempo=2*PI*t
     for(const [j,id] of seat.entries()){
       const px=coords[j],phase=tempo+j*shake,lean=.125*sin(phase)+shake*.12
       const py=-211+12*cos(phase)
       if(id===speaker){
         glow(px,py,191,tone+'aa')
         focus={x:x+k*(px+263*roll+110*lean),y:y+k*(py-89+px*roll)}
       }
       c.save();c.beginPath();c.rect(-380,-545,760,463);c.clip()
       portrait(id,px,py,163,lean)
       c.restore()
     }
     path('#2b1629',0,-430,-173,-328,-116,0,-95,299,-110,431,-182,386,-68,298,9,-279,9,-381,-71)
     path(tone,0,-411,-151,-331,-108,0,-84,311,-102,415,-159,370,-72,291,0,-273,0,-370,-74)
     path('#30203575',0,-386,-118,-254,-43,220,-46,390,-121,360,-63,288,0,-268,0,-370,-73)
     path('#fff2ac',7,-408,-148,-329,-105,0,-82,311,-99,413,-155)
     for(let j=-2;j<=2;j++)path(ink,6,j*28-9,-58,j*28+6,-42,j*28-9,-26)
     for(const d of [-1,1])for(let i=0;i<3;i++)path('#fff0bc',7,d*(284+i*15),-89,d*(249+i*15),-19)
     for(const [j,px] of coords.entries()){
       const phase=tempo+j*shake,a=.86*sin(phase),pull=cos(phase)
       const xx=px-65+20*sin(phase),yy=-117+42*pull
       c.save()
       c.beginPath();c.rect(-520,-500,1040,524);c.clip()
       paddle(xx,yy,a,pull)
       c.restore()
       if(pull>.13){
         const splash=xx+(yy-16)*Math.tan(a)
         oval(splash,19,39,7,'#74deddbf')
         path(foam,4,splash-38,14,splash,23,splash+34,12)
       }
       if(pull>0){
         oval(xx-146*sin(a),14,59,9,'#dcfffdbb')
         for(let q=0;q<14;q++){
           const f=(t*2+q*.17)%1
           oval(xx-154*sin(a)-99*f,9-(39+47*shake+q*3)*pull*sin(f*PI),4+q%5,7,'#edffffcd')
         }
       }
     }
     path(foam,6,-311,1,-274,10,225,12,314,-9,370,-36)
   })
 }
 function buoy(x,y,k,t){
   local(x,y+5*sin(t*4),k,()=>{
     oval(0,2,63,8,'#ecffff92');c.rotate(.06*cos(t*4))
     path('#ff572e',0,-35,0,-19,-74,19,-74,35,0)
     rect(-27,-49,54,17,'#fff3c9');rect(-7,-125,14,65,ink)
     path('#ffc043',0,0,-133,79,-109+11*cos(t*5),0,-92)
   })
 }
 function fleet(s,t,time,still){
   const g=game(),kind=s.river,finish=kind==='finish',late=finish||kind==='duo'||kind==='return'
   const progress=ease(0,s.seconds,t)
   lakeView(t,late,still?0:t*107,kind==='beach')
   if(s.boat){
     const bump=kind==='crew'&&s.boat.bump
     const rush=bump?ease(1.7,3.8,t)*(1-ease(4,6.8,t)):0
     const shake=rush*sin(t*9)
     const scale=Math.min(W/1070,H/739)*(1+.09*sin(progress*PI))
     if(bump){
       const bx=W*(1.345-.14*t)
       buoy(bx,H*.745+13*shake,z*1.17,t)
       for(let j=0;j<20;j++){
         const f=(t*1.22+j*.19)%1
         oval(bx+sin(7*j)*123*f,H*.74-126*rush*sin(f*PI),rush*5,rush*8,foam)
       }
     }else buoy(W*(1.12-.165*t),H*.637,.8*z,t)
     canoe(s.boat,X+W*((progress-.5)*.117-.051*rush),H*.82+19*shake,scale,t,shake)
     if(!late)buoy(W*(1.39-.16*t),H*.923,z*.91,t+1)
     return
   }
   if(finish){
     const x=W*.752
     for(let i=0;i<22;i++)path(i%2?foam:ink,8,x,H*(.454+.024*i),x,H*(.478+.024*i))
     buoy(x,H*.46,.82*z,t)
     const last=g.legs[g.loser].total,win=last-g.gap
     const cross=9+Math.min(3.2,g.gap*.19)
     const race=time<9?mix(win-36,win,time/9):mix(win,last,ease(9,cross,time))
     for(const [j,b] of g.anchors.entries()){
       const scale=Math.min(W/1670,H/1250)
       const at=j===g.winner?9:cross
       const entry=431*scale/W+.038
       const nose=still?(time>=at?.79:entry):time<at?mix(entry,.752,time/at):.752+(time-at)*.041
       canoe(b,W*nose-431*scale,H*(j?.896:.611),scale,t)
     }
     buoy(x,H*.98,.75*z,t)
     if(!s.broll){
       stage.querySelector('time').textContent=clock(Math.floor(race))
       stage.dataset.finish=time>=cross?'both':time>=9?'first':'race'
     }
     return
   }
   if(kind==='beach'){
     const sand=W*(1.12-.49*ease(0,6,t))
     path('#c8fff4',0,sand+W*.18,H*.506,W*1.4,H*.5,W*1.4,H,sand-82,H,sand+6,H*.8,sand-40,H*.72)
     path(grad(H*.48,H,'#f5d490','#a1463b'),0,sand+W*.198,H*.504,W*1.4,H*.5,W*1.4,H,sand-53,H,sand+33,H*.8,sand-19,H*.72)
     for(let j=0;j<14;j++)pine(sand+W*.213+j*27,H*.57,z*(.86+.44*sin(9*j)),j%2?'#153b40':'#22504a')
     for(let j=0;j<37;j++)oval(sand+53+j*23%633,H*(.62+(j*.237)%.37),17,4,'#74333b6e')
     const arriving=g.crews.flat()
     for(const [j,id] of s.lines.map(l=>l[0]).entries()){
       const boat=arriving.find(b=>b.seats.includes(id))
       const size=Math.min(W/1610,H/1260)
       const stop=5.6+(g.legs[boat.team].there-Math.min(...g.legs.map(l=>l.there)))*.027
       const x=W*(.211+ease(0,stop,t)*.45)-size*282
       canoe(boat,x,H*(j?.872:.617),size,Math.min(t,stop))
     }
     return
   }
   const positions=[]
   for(const [k,boats] of g.crews.entries())for(const [i,b] of boats.entries()){
     const featured=b.seats.includes(speaker)
     const row=i/boats.length
     const slot=(i+.5)/boats.length
     const left=small?(k?.71:.29):slot
     const y=small?.43+row*.53+k*.057:.53+k*.25+.084*(i%2)
     const span=small?.335:Math.min(.195,.86/boats.length)
     const x=W*(left+span*((t/s.seconds-.5)*.41+.032*sin(t+i)))
     positions.push({b,x,y:y*H,size:span*W/843,featured})
   }
   for(const q of positions.sort((a,b)=>a.y-b.y)){
     if(!q.featured)canoe(q.b,q.x,q.y,q.size,t+q.b.no*.05)
   }
   const hero=positions.find(q=>q.featured)
   if(hero){
     const size=Math.min(W/1580,H/990)
     const dir=hero.b.team?1:-1
     const x=X+dir*W*.112*(1-progress)
     canoe(hero.b,x,H*.902,size,t)
   }
   if(kind==='launch'){
     buoy(W*(.95-.079*t),H*.94,z*.86,t)
     const px=W*(.25-.36*ease(0,2.1,t))
     if(px>0)local(px,H*.886,z,()=>{
       for(let j=0;j<7;j++)rect(-669,j*23,666+j*7,20,grad(j*23,j*23+20,'#e7a255','#66333c'),5)
       rect(-61,-166,53,316,'#512538',6)
       oval(-34,-162,29,9,gold)
       for(let j=0;j<3;j++)rect(-69,-118+j*12,68,10,'#edc68d',3)
     })
   }
 }
 function beacon(s,t,time,still){
   const g=game(),k=s.team,leg=g.legs[k]
   lakeView(t,false,0,true)
   const horizon=H*.566
   path(grad(horizon,H,'#fcd886','#be7148','#572837'),0,0,horizon,X,horizon+19,W,horizon,W,H,0,H)
   for(let j=0;j<90;j++)oval((j*373)%W,horizon+(.15+j*.651)%1*(H-horizon),7+j%23,3,j%2?'#49223c38':'#ffe6a43b')
   const unit=Math.min(W/1400,H/900)
   for(const d of [-1,1]){
     pine(X+d*W*.47,H*.62,unit*2.35,'#0e383d')
     local(X+d*.39*W,H*.635,unit,()=>{
       rect(-7,-302,14,316,ink)
       path(live.teams[k].color,0,0,-300,130,-285+9*sin(t*3),94,-240,120,-203,0,-206)
     })
   }
   const ready=leg.wet?11.8:9.2
   const power=ease(ready,ready+1.35,t),wood=ease(0,5,t)
   const flame=power*(1+.07*sin(t*11))
   local(X,H*.871,unit,()=>{
     oval(0,12,177,41,'#25193588')
     for(let j=0;j<17;j++)oval(151*sin(j*.37),32*cos(j*.37),31,19,grad(-23,48,'#94786d','#422f3d'))
     for(let i=0;i<8;i++){
       const q=ease(i*.084,i*.084+.4,wood)
       local((1-q)*161*(i%2?1:-1),-9*i,q,()=>{
         c.rotate(i%2?.24:-.24)
         rect(-119,-13,238,32,grad(-13,19,'#ffb553','#522333'),8)
         oval(112,3,14,15,'#ed9f57')
       })
     }
     if(power){
       glow(0,-83,326*flame,'#ff8b29e8')
       for(let j=0;j<13;j++){
         const x=88*cos(j*2.4),h=flame*(273-Math.abs(x)*2+24*sin(9*t+j))
         path(j%2?'#ff7b13':'#ffb61f',0,x-34,-9,x-26,-h*.5,x+27*sin(t*8+j),-h,x+29,-h*.32,x+31,-12)
         path('#fff49b',0,x-17,-14,x+12,-h*.56,x+19,-14)
       }
       for(let j=0;j<15;j++){
         const q=(j*.16+t*.36)%1
         oval(80*q+35*sin(t+j),-137-q*411,36+56*q,34+32*q,'#fff5ce2a')
       }
     }
     if(t>5)for(let j=0;j<35;j++){
       const f=(t*1.6+j*.177)%1
       oval((power?67:123*f)*sin(j*51+t),-51-f*(power?321:81),3,5,gold)
     }
   })
   const hands=leg.helpers
   const crew=s.people.filter(id=>!hands.includes(id))
   const scale=stage.clientWidth/W
   for(const [j,id] of [...crew,...hands].entries()){
     const near=hands.includes(id),index=hands.indexOf(id),dir=index===0?-1:1
     const f=j/Math.max(1,crew.length-1)
     const x=near?X+dir*W*(.18+.152*(1-ease(0,3,t))):W*(.088+.824*f)
     const y=near?H*.92:H*(.662+.06*(j%2))
     const h=near?Math.min(H*.52,W*.367):Math.min(H*.309,W*.18)
     const bend=near?ease(2+j%2,5,t)*(1-ease(ready,ready+2,t)):0
     const node=stage.nodes.get(id)
     node.querySelector('.is-torso').style.transform='scaleY('+(1-.128*bend)+') rotate('+(-12*dir*bend)+'deg)'
     place(node,x*scale,y*scale,h*scale,near?-dir*4*bend:1.6*sin(3*t+j),dir*7)
     stride(node,7*t,near?1-ease(1,3,t):0,0,still?0:power*3*Math.abs(sin(6*t+j)))
     node.classList.toggle('calling',id===speaker)
     if(id===speaker)focus={x:x-dir*bend*h*.126,y:y-h+.091*h*bend}
   }
   stage.querySelector('time').textContent=clock(Math.floor(leg.fire*Math.min(1,time/ready)))
 }
 function keepsake(s,t){
   rect(0,0,W,H,grad(0,H,'#151834','#773f37','#23132c'))
   for(let i=0;i<17;i++){
     rect(0,i*H/17,W,H/17-5,grad(i*H/17,(i+1)*H/17,'#905039','#4b2633'))
     rect((i*149)%W,i*H/17+12,213,3,'#f0974f44')
   }
   rect(0,0,W,H,'#18112d77')
   const pull=ease(6,11.8,t)
   for(const [j,id] of s.people.entries()){
     const x=X+(j?1:-1)*W*(.32+pull*.37)
     const size=Math.min(W*.247,H*.416)
     portrait(id,x,H*.538,size,.06*sin(t*2+j))
     if(id===speaker)focus={x,y:H*.538-size*.5}
   }
   rect(0,H*.678,W,H*.33,grad(H*.678,H,'#e2a35a','#6f3030','#331d33'))
   for(let j=0;j<=5;j++)rect(0,H*(.68+j*.066),W,5,ink)
   local(X,H*.767,Math.min(W/1080,H/860)*(1+.9*pull),()=>{
     rect(-188,-174,376,380,ink,65);rect(-176,-157,352,350,'#285452',62)
     rect(-197,-65,394,218,'#467563',36)
     rect(-185,-57,370,19,'#ffc06c',8)
     local(0,-70-66*pull,1,()=>{
       c.rotate(-.16*sin(t*.71))
       glow(0,0,187,'#ffbe488d')
       path('#562c24',0,-93,0,-65,-46,-6,-54,51,-13,101,-46,93,0,108,51,43,20,-28,53,-76,33)
       path('#ed9747',0,-86,-6,-60,-47,-8,-57,51,-19,94,-45,85,0,98,38,44,13,-27,46,-71,26)
       oval(-56,-11,11,11,ink);oval(-59,-14,4,4,gold)
       path('#703626',7,-23,14,27,-4,9,-14,27,-4,16,14)
       for(let j=0;j<4;j++)path('#77412c',4,53+j*8,3-j*3,57+j*8,12-j*2)
     })
   })
 }
 function mount(s,root){
   el('mark').hidden=true
   root.className='cinematic riverScene'
   const fire=s.river==='flame',ids=s.people
   const cast=ids.map(id=>fire?actor(catalog.cast[id]):'<img alt="'+person(id)+'" src="'+esc(catalog.cast[id].src)+'">').join('')
   root.innerHTML='<canvas id="set"></canvas><div class="riverLens"><div class="jettyCast" '+(fire?'':'hidden')+'>'+cast+'</div></div>'+
     '<div class="riverVignette"></div><div class="riverTitle"><b>'+esc(s.label)+'</b><span>'+esc(s.headline)+'</span></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div>'+
     (fire||s.river==='finish'?'<time></time>':'')+
     (s.event?'<div id="change" hidden class="'+(s.event.value<0?'negative':'')+'">Bizalom '+(s.event.value>0?'+':'')+s.event.value+'</div>':'')
   const imgs=[...root.querySelectorAll('img')]
   root.players=new Map(ids.map((id,j)=>[id,imgs[j]]))
   if(fire){
     pierArrival.mount(root.querySelector('.riverLens'),s)
     root.nodes=new Map(ids.map((id,j)=>[id,root.querySelector('.jettyCast').children[j]]))
     for(const id of game().legs[s.team].helpers)root.nodes.get(id).style.zIndex=2
   }
   Promise.all(imgs.map(img=>img.decode())).then(()=>{if(imgs[0].isConnected)progress(s)}).catch(()=>{})
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set')
   lake.fit(canvas)
   const ratio=canvas.width/canvas.height,still=reduced.matches
   W=Math.max(1000,900*ratio);H=W/ratio;X=W/2;z=Math.min(1,W/1490);small=ratio<1.17
   c=canvas.getContext('2d')
   const scale=canvas.width/W
   c.save();c.scale(scale,scale)
   const line=s.lines[Math.floor(time/4)]
   speaker=line?.[0];focus=null
   const t=still?s.seconds-.05:time
   if(s.river==='keepsake')keepsake(s,t)
   else if(s.river==='flame')beacon(s,t,time,still)
   else fleet(s,t,time,still)
   c.restore()
   const bubble=stage.querySelector('.lifeTalk')
   bubble.hidden=!line||s.broll
   if(!bubble.hidden){
     const x=focus?.x??X,y=focus?.y??H*.46
     bubble.style.setProperty('--source',100*x/W+'cqw')
     bubble.style.setProperty('--speaker',live.teams[Number(speaker>=11)].color)
     // Keep the far boat visible even while the nearer crew is speaking.
     const twoLanes=s.river==='finish'||s.river==='beach'
     const limit=twoLanes?(small?.237:.135):.5
     bubble.style.top=100*Math.max(small?.145:.084,Math.min(limit,y/H-(small?.181:.255)))+'%'
     if(bubble.dataset.beat!==String(Math.floor(time/4))){
       bubble.dataset.beat=Math.floor(time/4)
       bubble.querySelector('h1').textContent=catalog.cast[speaker].name
       bubble.querySelector('p').textContent=line[1]
     }
   }
   if(s.event&&!s.broll){
     el('change').hidden=time<4
     if(el('journal').dataset.live!==String(time>=4))campPlayer.chapters(season.shows[episode].shots,cut,time>=4)
   }
 }
 function journal(shots,index,time){
   const parts=shots.slice(0,index+1).filter(s=>s.river||s.ritual||s.event)
   el('journal').innerHTML='<h3>Hajónapló</h3>'+parts.reverse().map(s=>{
     const id=shots.indexOf(s),e=s.event
     const shown=id<index||time>=(s.river?4:3.3)
     return '<button data-cut="'+id+'">'+(s.boat?s.boat.seats.map(i=>avatar(catalog.cast[i])).join(''):'')+
       '<span><b>'+esc(s.chapter||s.story)+'</b><br>'+esc(e&&shown?e.title:s.label)+'</span>'+
       (e&&shown?'<strong class="'+(e.value<0?'negative':'')+'">'+(e.value>0?'+':'')+e.value+'</strong>':'')+'</button>'
   }).join('')
 }
 function report(g){
   return '<details class="matchReport paddleReport"><summary>Kenuverseny · Részidők</summary><div>'+g.crews.map((crew,k)=>{
     const r=g.legs[k]
     return '<table><caption>'+esc(live.teams[k].name)+' · '+clock(r.total)+'</caption><thead><tr><th>Legénység</th><th>Oda</th><th>Vissza</th></tr></thead><tbody>'+
       crew.map(b=>'<tr><th>'+b.no+'. '+b.seats.map(person).join(' · ')+'</th><td>'+clock(b.there)+'</td><td>'+clock(b.back)+'</td></tr>').join('')+
       '</tbody><tfoot><tr><th>Jelzőtűz · '+clock(r.fire)+(r.delay?' · Célfotó +1 mp':'')+'</th><td>'+clock(r.there)+'</td><td>'+clock(r.back)+'</td></tr></tfoot></table>'
   }).join('')+'</div></details>'
 }
 return {mount,draw,journal,report}
})()
