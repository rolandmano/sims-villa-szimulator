// The shore, Sim rigs, tub and hand tools share one camera and race clock.
const poolFilm=(()=>{
 const {sin,cos,PI}=Math
 const {place,stride,ease,mix,actor}=pierArrival
 const clamp=v=>Math.min(1,Math.max(0,v))
 const fmt=v=>(v/10).toFixed(1).replace('.',',')+' mp'
 const stages=['Alap','Váz','Deszkák','Abroncsok','Vízpróba','Kész']
 let c
 function gradient(y,end,...colors){
   const g=c.createLinearGradient(0,y,0,end)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   return g
 }
 function box(x,y,w,h,color,r=0){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,w,h,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()
 }
 function path(color,width,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
   else {c.closePath();c.fillStyle=color;c.fill()}
 }
 function wood(x,y,w,h,seed=0){
   box(x,y,w,h,gradient(y,y+h,'#ffd182','#de863e','#9b4e2c'),3)
   box(x,y+h-3,w,3,'#542735',1)
   for(let j=0;j<5;j++)box(x+w*(.07+.13*j),y+h*(.48+.22*sin(seed+j*3)),w*.24,1.8,'#74342577',1)
   for(const end of [x+6,x+w-6])oval(end,y+h/2,2,2,'#693434')
 }
 function shore(canvas,t,pan){
   const w=canvas.width,h=canvas.height
   lake.shore(canvas,t,1,h*.297,pan)
   c=canvas.getContext('2d')
   c.save();c.resetTransform();c.scale(w/1800,h/900)
   path('#fdf4c3',0,0,396,430,408+5*sin(t),810,391,1030,398,1520,390+5*cos(t),1800,410,1800,900,0,900)
   path(gradient(392,900,'#f8cd7d','#edac63','#d6814f','#8a453d'),0,0,405,430,416,810,398,1030,405,1520,401,1800,419,1800,900,0,900)
   for(let j=0;j<145;j++){
     const x=(j*373)%1811,y=424+(j*179)%480
     oval(x,y,5+4*sin(j),1.7,j%2?'#ffde9566':'#75352a42')
   }
   for(const side of [-1,1]){
     c.save();c.translate(side===1?0:1800,0);c.scale(side,1)
     for(let j=0;j<15;j++){
       const x=14*j,y=410+j*1.6
       path('#443340',0,x-45,y,x-30,y-41+sin(j)*26,x+7,y-56+sin(j)*22,x+53,y)
       path('#b4684c',0,x-45,y,x-30,y-41+sin(j)*26,x+7,y-56+sin(j)*22,x+22,y-33+sin(j)*15)
     }
     for(let j=0;j<19;j++){
       const x=j*14,h=84+sin(j*3.6)*55
       path(j%2?'#142d30':'#21493d',0,x-66,900,x-59,900-h,x+10,884)
     }
     c.restore()
   }
   c.restore()
 }
 function station(t,k,p){
   const side=k?1:-1,color=live.teams[k].color
   c.save();c.scale(-side,1)
   wood(-426,-329,13,310)
   oval(-420,-328,10,9,'#ffb84a')
   const flutter=7*sin(t*4)
   path('#502e32',0,-415,-317,-309,-315+flutter,-332,-287,-308,-251+flutter,-415,-252)
   path(color,0,-415,-314,-317,-312+flutter,-340,-287,-317,-256+flutter,-415,-255)
   for(let i=0;i<3;i++)path('#183437',0,-377,-308+i*9,-390-i*3,-290+i*9,-364+i*3,-290+i*9)
   box(-380,-276,6,14,'#183437')
   for(let j=0;j<6;j++){
     const n=1-clamp(p*7-j)
     if(n)wood(-484+8*(j%2),38-14*j,145,15,j)
   }
   c.restore()
 }
 const point=a=>[270*sin(a),76*cos(a)]
 function shell(p,t,k,clock,slow){
   const tone=live.teams[k].color
   oval(0,20,293,89,'#6a34287d')
   oval(0,6,277,78,'#70362c')
   oval(0,0,275,78,'#502435')
   c.save();c.beginPath();c.ellipse(0,0,272,76,0,0,2*PI);c.clip()
   for(let j=0;j<10;j++){
     const a=ease(.014*j,.014*j+.04,p)
     if(a)wood(-278,-76+15.3*j,558*a,16,j)
   }
   c.restore()
   const level=clamp((p-.684)/.316),water=-12-121*level
   for(let half=0;half<2;half++){
     // Fill behind the near wall, whose gaps really show the inside of the tub.
     if(half&&level){
       oval(0,water,266,73,gradient(water-70,water+70,'#146388','#1ac6c5','#91fff3'))
       for(let j=0;j<22;j++){
         const a=j*7.6+t*.43,r=sin(j*8)*.89
         oval(238*sin(a)*r,water+62*cos(a)*r,11+7*sin(t*4+j),2,'#e1fffbb3')
       }
     }
     for(let j=0;j<16;j++){
       const a=(half?-.5:.5)*PI+j*PI/16,b=a+PI/16
       const [x,y]=point(a),[X,Y]=point(b)
       const n=16*half+j
       const post=j%4===0
       const start=post?.147+.009*(n/4):.214+.0104*n
       const progress=ease(start,start+.045,p)
       if(!progress)continue
       const top=-145*progress
       path(gradient(y+top,y,j%2?'#e69a51':'#ffb35a','#ac562e','#5b2833'),0,x,y+top,X,Y+top,X,Y+3,x,y+3)
       path('#532439',2.4,x,y+top,x,y+3)
       path('#ffcd84',6,x,y+top,X,Y+top)
       if(progress>.6){
         path('#7b392c99',2,x+(X-x)*.31,y+top+10,x+(X-x)*.36,y-14)
         oval((x+X)/2,(y+Y)/2+top+20,3,3,'#562b33')
       }
       if(half)for(const [v,offset] of [[-111,.545],[-27,.59]]){
         if(p<offset+.003*j)continue
         path('#342739',13,x,y+v,X,Y+v)
         path('#ab9080',6,x,y+v-2,X,Y+v-2)
         oval((x+X)/2,(y+Y)/2+v-2,2.4,2.4,'#ffe9a4')
       }
     }
   }
   if(p>.658){
     c.beginPath();c.ellipse(0,-145,271,76,0,0,2*PI);c.lineWidth=12;c.strokeStyle=tone;c.stroke()
     c.beginPath();c.ellipse(0,-147,264,73,0,0,2*PI);c.lineWidth=3;c.strokeStyle='#ffebb0';c.stroke()
     // Depth gauge faces the camera, with a red maximum line.
     box(98,-100,20,150,'#381f32',5)
     box(102,-96,12,142,'#193b50',3)
     box(102,45-132*level,12,132*level,'#62f9ed',2)
     for(let j=0;j<9;j++)box(102,40-14*j,6,2,'#e5ffff')
     box(93,-89,31,5,'#ff3e30',2)
     if(p<1)hose(t,water,k)
   }
   if(p>.55){
     const leak=k===slow&&clock>=32&&clock<38.35
     oval(0,13,18,18,'#38243a');oval(0,13,14,14,'#ffd57d');oval(0,13,10,10,leak?'#142c44':'#753134')
     if(leak){
       oval(59,127,45+7*(clock-32),11+clock-32,'#58d4ddad')
       for(let i=0;i<30;i++){
         const z=(t*1.75+i/30)%1
         oval(59*z+z*4*sin(i*8),13+114*z*z,5,6,i%2?'#95eeff':'#eaffff')
       }
       if(clock<=37.1){oval(96,104,14,12,'#713026');oval(96,100,14,11,'#eb9555')}
     }
   }
 }
 function hose(t,y,k){
   c.save();c.scale(k?-1:1,1)
   for(const [color,width] of [['#163847',17],['#387460',11],['#9dcc5b',4]]){
     c.beginPath();c.moveTo(-455,63);c.bezierCurveTo(-277,110,-370,-235,-245,-191)
     c.lineWidth=width;c.strokeStyle=color;c.stroke()
   }
   box(-260,-202,32,23,'#324251',4);box(-248,-202,6,23,'#adc7c9')
   for(let i=0;i<48;i++){
     const a=(t*1.35+i/48)%1
     oval(-230+99*a,-190+(y+190)*a*a-19*sin(a*PI),6,6,i%2?'#b1f7fa':'#f6ffff')
   }
   for(let i=0;i<23;i++){
     const q=(i*.733+t*1.26)%1
     oval(-131+sin(i*4)*60*q,y-28*sin(q*PI)*(1+.56*cos(i)),3,4,'#dcffff')
   }
   c.restore()
 }
 // Tool coordinates are derived from the same foot positions as the actors.
 function assembly(t,clock,poses,still){
   const lead=poses[0]
   if(clock<13){
     // Unroll the plan between the foreman's hands.
     c.save();c.translate(lead.x,lead.y-91)
     const d=still?1:ease(0,1.3,clock)
     c.rotate(.05*sin(t*3));c.scale(.37+.63*d,1)
     box(-54,-33,108,66,'#eedfac',3)
     box(-51,-30,102,60,'#235580')
     for(let j=0;j<9;j++)box(-48+j*12,-30,1,60,'#a5eaff44')
     for(let j=0;j<5;j++)box(-51,-25+j*12,102,1,'#a5eaff44')
     c.beginPath();c.ellipse(0,1,33,23,0,0,2*PI);c.lineWidth=2;c.strokeStyle='#e7feff';c.stroke()
     path('#c7f5ff',1,-38,0,38,0);path('#c7f5ff',1,0,-27,0,27)
     for(const side of [-1,1])box(50*side-5,-35,10,70,'#fff0c1',3)
     c.restore()
   }
   if(clock>=7&&clock<22){
     for(const j of [6,7]){
       const a=poses[j],sign=j===6?-1:1
       const u=(clock-7)/3.3+j*.5,pass=still?.23:u%1
       if(pass>.87)continue
       c.save()
       const put=ease(.53,.87,pass)
       c.translate(mix(a.x-sign*44,sign*246,put),mix(a.y-110,-76,put))
       c.rotate(sign*.26*(1-put))
       c.globalAlpha=ease(0,.1,pass)*(1-ease(.74,.87,pass))
       wood(-26,-74,52,148,j)
       box(-25,-60,50,5,'#ffecb6')
       c.restore()
     }
   }
   if(clock>=29){
     const drop=ease(29,31.7,clock)
     c.save()
     c.globalAlpha=drop
     c.translate(-106,41-50*(1-drop))
     c.rotate(-.05-.26*(1-drop))
     for(const side of [-1,1]){
       const x=side*39
       box(x-7,-149,15,209,'#342333',5)
       box(x-5,-148,10,205,'#e1ac68',4)
       box(x-4,-147,3,200,'#fff2b7')
     }
     for(let j=0;j<5;j++)wood(-44,-104+35*j,89,13,j)
     c.restore()
   }
 }
 function tools(t,clock,k,focus,poses,still){
   const front=poses[2]
   if(clock<16){
     const v=ease(8,13,clock)
     const x=mix(front.x,poses[10].x,.5)
     const y=front.y-98
     c.save();c.translate(x,y)
     if(clock<8){
       c.translate(0,-66*ease(5.1,7.8,clock))
       c.rotate(.07*sin(t*4))
       c.globalAlpha=1-ease(7.46,8,clock)
       wood(-162,-12,324,26)
       wood(-152,13,319,20,3)
     }else{
       box(-130,0,260,12,'#ffc946')
       for(let j=0;j<26;j++)box(-130+j*10,0,1.5,j%5?5:10,'#52232f')
       box(-147,-10,36,32,'#252536',6);oval(-129,6,9,9,'#ffb631')
       box(126,-4,4,19,'#eee')
       path('#fff2ba',2,0,12,0,89)
       oval(0,92,18,6,v===1?'#60ffe2':'#ff6238')
     }
     c.restore()
   }
   if(clock>=16&&clock<24){
     const flip=k===1?(still?Number(clock>22):ease(21.3,22.94,clock)):1
     const f=k===1?ease(23,24,clock):ease(18,21,clock)
     const from=poses[9]
     c.save();c.translate(mix(from.x-62,191,f),mix(from.y-121,-17,f)-50*sin(PI*f))
     c.rotate(PI*flip+.14*(1-f))
     c.globalAlpha=1-ease(.85,1,f)
     wood(-29,-81,58,162)
     path('#263047',0,0,56,-17,35,-6,35,-6,14,6,14,6,35,17,35)
     box(-19,-64,38,12,live.teams[k].color)
     c.restore()
   }
   if(clock>=24&&clock<32){
     for(const side of [-1,1]){
       const hit=still?0:(t*2)%1
       const x=side*154,y=clock<28?-48:38
       c.save();c.translate(x,y);c.scale(side,1)
       c.translate(80,0);c.rotate(.78*sin(hit*PI))
       wood(-79,-6,94,15)
       box(-92,-25,24,47,'#293444',3);box(-92,11,24,8,'#9babb0')
       c.restore()
       if(hit<.44&&!still)for(let j=0;j<8;j++){
         const a=j*7,dist=hit*116
         path('#ffec87',3,x+dist*sin(a),y+dist*cos(a),x+1.4*dist*sin(a),y+1.4*dist*cos(a))
       }
     }
   }
   if(clock>=32&&clock<38.35&&focus===k){
     const v=ease(37.1,38.35,clock)
     if(v){
       oval(96*(1-v),104-91*v-65*sin(PI*v),15,14,'#713026')
       oval(96*(1-v),99-91*v-65*sin(PI*v),15,12,'#eb9555')
     }
   }
 }
 function pose(j,t,clock,k,p,still){
   // Five people at the far rim, two carpenters and two pairs carrying parts.
   const base=[0,125,-137,-125,-242,242,-352,352,-372,372,137]
   const row=j===2||j===10?3:j<6?0:j<8?1:2
   const dir=base[j]<0?-1:1
   let x=base[j],y=[-89,-32,88,154][row],h=[207,239,258,278][row],effort=0,tilt=0
   const phase=12*t+j*4.11
   if(row===3){
     const haul=ease(0,5,clock),adjust=ease(8.7,13,clock)
     x+=mix(-147*(k?-1:1),0,haul)-106*adjust*(1-ease(14,17,clock))
     const apart=ease(14,18,clock)
     x+=dir*91*apart
     const reach=ease(34,37,clock)*(1-ease(38.45,40.5,clock))
     if(j===10)x-=dir*133*reach
     if(j===2)x+=79*reach
     effort=sin(haul*PI)+sin(adjust*PI)+sin(apart*PI)+sin(reach*PI)
     const work=ease(23,24,clock)*(1-ease(31.5,32,clock))
     y-=work*(68-59*ease(27.5,28,clock))
     tilt=-dir*(reach*12+(1-apart)*3+work*(6+4*cos(4*PI*t)))
   }else if(row===2){
     const cycle=still?.25:(clock/5+k*.37+j*.52)%1
     const load=clock<23?1:1-ease(23,25,clock)
     x+=dir*51*cos(cycle*2*PI)*load
     effort=Math.abs(sin(cycle*2*PI))*load
     tilt=-dir*(2+5*ease(24,26,clock)*(1-ease(31,32,clock)))
   }else if(row===1){
     const carry=clock>=7&&clock<22?(clock-7)/3.3+j*.5:0
     effort=still?0:Math.abs(sin(2*PI*carry))
     x+=dir*46*(still?0:sin(2*PI*carry))
     const hammer=ease(22,24,clock)*(1-ease(32,33,clock))
     x-=dir*31*hammer
     tilt=-dir*(3+hammer*(4+4*cos(t*4*PI)))
   }else{
     x+=12*sin(t*1.6+j)
     y+=9*cos(j*2.7)
     tilt=2.3*sin(t*3+j)
   }
   const done=p>=1
   return {x,y,h,phase,effort:still||done?0:effort,tilt:still||done?0:tilt,row}
 }
 function mount(s,stage){
   const crews=s.match.builders.map(b=>b.crew.map(m=>m.id))
   el('mark').hidden=true
   stage.className='cinematic poolFilm'
   stage.innerHTML='<section class="jettyCast">'+crews.flat().map(id=>actor(catalog.cast[id])).join('')+'</section>'+
     '<canvas id="set"></canvas><canvas class="tubs"></canvas><canvas class="equipment"></canvas>'+
     '<section class="poolHud"><h1 id="work">'+esc(s.headline)+'</h1>'+
     live.teams.map((tm,k)=>'<div class="buildClock" style="--cloth:'+tm.color+'">'+emblem(tm)+'<div><b>'+esc(tm.name)+'</b><small id="state'+k+'"></small></div><strong id="watch'+k+'"></strong><i></i></div>').join('')+'</section>'+
     '<section class="poolTalk"><b></b><p class="speech"></p></section>'
   pierArrival.mount(stage,{index:0})
   const nodes=[...stage.firstElementChild.children]
   stage.players={crews,nodes,layers:[...stage.querySelectorAll('canvas')],talk:stage.querySelector('.poolTalk'),clocks:[...stage.querySelectorAll('.buildClock')]}
   return true
 }
 function draw(s,time){
   const stage=el('stage'),{crews,nodes,layers,talk,clocks}=stage.players
   const [bg,tubs,kit]=layers
   layers.forEach(lake.fit)
   const w=bg.clientWidth,h=bg.clientHeight
   if(!w||!h)return
   const ratio=bg.width/w,still=reduced.matches
   const clock=8*s.part+time,t=still?0:clock
   const line=s.part===5?(time>=6?2:time>=3?1:0):Math.min(s.calls.length-1,Math.floor(time*s.calls.length/8))
   const [speaker,words,side]=s.calls[line]
   const compact=w/h<1.32,portrait=w/h<.81
   const stacked=portrait&&s.focus==null&&!s.broll
   const focus=stacked?null:compact?side:s.focus
   const wide=focus==null
   const scale=Math.min(w/(wide&&!stacked?2010:portrait?932:1000),h/(stacked?1680:740))*(still?1:1+.026*ease(0,8,time))
   const center=h*(s.broll?.553:portrait?.65:.744)
   const pan=wide?0:(focus?1:-1)*147
   shore(bg,t,pan+(still?0:24*sin(time*.45)))
   const builders=s.match.builders,slow=Number(builders[1].raw>builders[0].raw)
   const max=builders[slow].raw,run=clamp(clock/46)*max
   for(const layer of [tubs,kit]){
     const ctx=layer.getContext('2d')
     ctx.resetTransform();ctx.clearRect(0,0,layer.width,layer.height)
   }
   let anchor=0
   for(const [k,b] of builders.entries()){
     const p=clamp(run/b.raw),done=p>=1
     const clockNode=clocks[k]
     clockNode.classList.toggle('finished',done)
     clockNode.style.setProperty('--done',100*p+'%')
     const state=stages[[.146,.21,.545,.658,1].filter(n=>p>=n).length]
     const stamp=fmt(done?b.raw:Math.floor(run))
     const small=el('state'+k),watch=el('watch'+k)
     if(small.textContent!==state)small.textContent=state
     if(watch.textContent!==stamp)watch.textContent=stamp
     const show=wide||k===focus
     const cx=wide&&!stacked?w*(k?.75:.25):w/2
     const cy=stacked?h*(k?.816:.518):center
     const poses=crews[k].map((id,j)=>{
       const node=nodes[k*11+j]
       node.hidden=!show
       if(!show)return
       const a=pose(j,t,clock,k,p,still)
       const speaking=id===speaker&&!s.broll
       const x=cx+a.x*scale
       if(speaking)anchor=x
       node.classList.toggle('calling',speaking)
       node.style.zIndex=a.row>1?4:1+a.row
       const lift=still?0:done?Math.max(0,sin(t*6+j))*8:sin(t*3+j)*.86
       place(node,x,cy+a.y*scale,a.h*scale,a.tilt+(speaking?sin(t*6)*1.6:0),-a.x*.048)
       stride(node,a.phase,a.effort,0,lift)
       return a
     })
     if(!show)continue
     for(const layer of layers){
       c=layer.getContext('2d')
       c.setTransform(scale*ratio,0,0,scale*ratio,cx*ratio,cy*ratio)
       if(layer===bg)station(t,k,p)
       if(layer===tubs){
         shell(p,t,k,clock,slow)
         assembly(t,clock,poses,still)
       }
       if(layer===kit)tools(t,clock,k,s.focus,poses,still)
       c.resetTransform()
     }
   }
   if(talk.dataset.line!==String(line)){
     talk.dataset.line=line
     talk.firstElementChild.textContent=catalog.cast[speaker].name
     talk.lastElementChild.textContent=words
     talk.style.setProperty('--cloth',live.teams[side].color)
   }
   const left=clamp(anchor/w)
   const half=talk.offsetWidth/2
   const x=Math.min(w-half-10,Math.max(half+10,left*w))
   talk.style.left=x+'px'
   talk.style.setProperty('--tip',Math.min(half*2-30,Math.max(30,anchor-x+half))+'px')
 }
 return {mount,draw}
})()
