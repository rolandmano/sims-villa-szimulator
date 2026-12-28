// Episode 15. All poses and particle paths are functions of shot time, including in the recap.
const enduranceFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#21192e',gold='#ffd168',paper='#fff1cc',foam='#a2fff0'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 const clock=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(pad).join(':')
 let c,W,stage,t,speaker,source,still,small
 function at(x,y,k,f){
   c.save();c.translate(x,y);c.scale(k,k);f();c.restore()
 }
 function path(col,width,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(width){c.strokeStyle=col;c.lineJoin=c.lineCap='round';c.lineWidth=width;c.stroke()}
   else{c.fillStyle=col;c.fill()}
 }
 function box(x,y,w,h,col,r=0){
   c.fillStyle=col
   if(!r)return c.fillRect(x,y,w,h)
   c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,a,b,col){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v))
   return g
 }
 function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
   oval(x,y,r,r,g)
 }
 function pose(id,x,y,h,lean,gait=0,hop=0,z=1){
   const el=stage.nodes.get(id),px=stage.clientWidth/W
   place(el,x*px,y*px,h*px,lean,lean*1.3)
   stride(el,t*9,gait,hop,sin(3*t+x*.013)*.75)
   el.style.zIndex=z
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
   return el
 }
 function bell(x,y,k,ring){
   at(x,y,k,()=>{
     c.rotate(.28*sin(8*t)*ring)
     glow(0,0,131,'#ffd55798')
     oval(0,-65,15,19,ink);oval(0,-65,10,14,gold);oval(0,-65,5,8,ink)
     const fill=grad(-58,57,'#fff6b8','#ffb42c','#ce6223','#fff1a7')
     path(ink,0,-68,37,-49,7,-42,-37,-21,-58,17,-58,41,-38,50,5,68,37,68,50,-68,50)
     path(fill,0,-59,37,-43,7,-35,-33,-17,-52,14,-52,36,-32,45,9,59,38)
     path(paper,7,-29,-3,-23,-29,-13,-39)
     oval(0,44,68,14,gold);oval(0,46,57,9,'#753522')
     oval(20*ring*sin(8*t),50,15,13,ink);oval(20*ring*sin(8*t),51,12,11,gold)
     if(ring>.2)for(const d of [-1,1])for(let i=-1;i<=1;i++)path(paper,6,d*79,i*29,d*(105+11*sin(t*9)),i*46)
   })
 }
 function planks(){
   for(let j=0;j<10;j++){
     box(0,601+j*33,W,34,ink)
     box(0,601+j*33,W,29,grad(601+j*33,630+j*33,'#b36333','#632b2a'))
     box(0,601+j*33,W,4,'#ffb869')
     for(let i=0;i<11;i++)oval(W*(i+.33)/11,612+j*33,4,3,ink)
   }
 }
 function ceremony(s,fg){
   const win=s.solo==='gold',u=win?ease(4,5.6,t):ease(1.3,4.1,t)
   if(!fg){
     planks()
     for(let j=0;j<2;j++){
       const x=W*(j?.93:.07)
       box(x-14,126,28,511,ink)
       box(x-10,126,9,507,'#bc6935')
       oval(x,148,19,19,gold)
       for(let i=0;i<4;i++)box(x-19,505+i*16,38,10,'#f8cb75')
     }
     path(ink,6,W*.07,157,W*.5,232,W*.93,157)
     for(let j=0;j<25;j++){
       const x=W*(.07+j*.86/24),y=230-74*Math.abs(1-j/12)
       glow(x,y,46,'#ffad5288');oval(x,y+3,7,10,j%3?paper:gold)
     }
     let side=0
     for(const id of s.people){
       if(win&&id===s.champion)continue
       const j=side++,sign=j%2?1:-1,col=Math.floor(j/2)
       const x=W*(.5+sign*((win?.155:.071)+col*(win?.056:.074)))
       const hop=win?0:sin(PI*ease(3+j*.11,3.54+j*.11,t))
       const size=min(325,W*.224)
       pose(id,x,641+col*13-28*hop,size,2*sign+sin(t*3+j)*2,0,hop)
     }
     if(win){
       const h=min(447,W*.39)
       pose('host',W*(.5-.096*u),804,h,-3+sin(t*2),0,0,3)
       const step=sin(PI*u)
       pose(s.champion,W*(.575+.017*u),646+168*u-29*max(0,sin((t-5.6)*6))*ease(5.6,6,t),mix(h*.69,h*1.05,u),3+sin(t*3),step,0,4)
     }
     return
   }
   if(!win){
     for(let j=0;j<2;j++){
       const sign=j?1:-1
       for(let i=0;i<4;i++){
         const a=(1-u)*.55*W,b=747+24*i
         const color=i%2?'#ffeb9d':live.teams[j].color
         path(color,0,W*.5+sign*a,b-22,W*(.5+sign*.62),b-105,W*(.5+sign*.62),b-57,W*.5+sign*a,b+6)
       }
     }
     glow(W*.5,729,200*u+.01,'#ffe584a8')
   }else if(u>0){
     const x=W*.592,y=812-min(447,W*.39)*.71
     bell(x,y,min(.63,W/1380)*u,u)
     for(let j=0;j<87;j++){
       const d=(t-4)*(.14+j%6*.021)
       const x=W*(.5+.38*sin(j*87)*min(1,d*3)),y=371-d*1000+1200*d*d+cos(72*j)*160
       box(x,y,5+5*cos(6*t+j),12,j%3?gold:paper)
     }
   }
 }
 function weather(phase){
   if(!phase)return
   box(0,0,W,900,phase===2?'#19194159':'#2a445028')
   for(let j=0;j<(phase===2?218:43);j++){
     const x=((j*.618%1)*(W+300)+t*(phase===2?340:670))%(W+300)-150
     const y=(j*173+t*(phase===2?851:34))%960-38
     if(phase===2)path('#cdeaf851',2,x,y,x+12,y+30)
     else if(j%3)path('#fff0cb57',3,x,y,x+97,y-8)
     else path('#ffc857',0,x,y,x+11,y-9,x+27,y,x+5,y+5)
   }
 }
 function swing(x,y,h,turn,bar,shade){
   const d=h*.35
   for(const side of [-1,1]){
     const px=x+d*side*cos(turn),py=y+d*side*sin(turn)
     path(ink,h*.021,bar+side*d,-8,px,py)
     path('#dfbc77',h*.009,bar+side*d,-8,px,py)
     oval(px,py-5,h*.029,h*.029,ink)
   }
   at(x,y,h/382,()=>{
     c.rotate(turn)
     box(-154,-3,308,34,ink,8)
     box(-147,0,294,23,'#b55b32',5)
     box(-148,0,296,8,shade)
     for(const side of [-1,1])for(let j=0;j<3;j++)box(side*127-6+j*5,-3,3,27,paper)
     for(let j=-1;j<2;j++)box(j*32-10,9,20,7,'#5b3324')
   })
 }
 function fan(x,y,k){
   at(x,y,k,()=>{
     oval(0,0,64,64,ink);oval(0,0,60,60,'#fb864d');oval(0,0,54,54,'#2c3548')
     c.save()
     c.rotate(7.7*t)
     for(let i=0;i<5;i++){
       c.rotate(2*PI/5)
       path('#cce4de',0,0,0,-12,-29,-6,-48,10,-49,21,-40,10,-26)
     }
     c.restore()
     for(let i=0;i<8;i++){
       c.rotate(PI/4)
       path(ink,3,0,0,0,-55)
     }
     oval(0,0,14,14,ink);oval(0,0,10,10,gold)
   })
 }
 function lakeSurface(phase){
   for(let j=0;j<4;j++){
     const y=542+j*81
     c.beginPath()
     for(let x=0;x<=W+10;x+=10){
       const wave=sin(x*.018+t*3+j)*8+cos(x*.042-t*4+j)*5
       c.lineTo(x,y+wave*(1+phase*.28))
     }
     c.strokeStyle='#c2fff63d';c.lineWidth=3;c.stroke()
     c.lineTo(W,y+72);c.lineTo(0,y+72)
     c.fillStyle=grad(y-18,y+70,'#49b3b64a','#0d3a5800');c.fill()
   }
   for(const side of [-1,1]){
     const x=W*(.5+.399*side)+sin(t*3)*6,y=747+sin(t*4+side)*9
     at(x,y,min(1,W/1170),()=>{
       oval(0,0,48,7,'#c7ffff85')
       c.rotate(sin(t*4)*.17)
       path(ink,0,-31,0,-16,-49,16,-49,31,0)
       path('#ff6028',0,-26,-4,-13,-45,13,-45,26,-4)
       path(paper,0,-22,-15,-18,-27,18,-27,22,-15)
       oval(0,-50,8,7,gold)
     })
   }
 }
 function field(s,foreground){
   const {phase,id,peer,load,rank}=s.run
   const gap=small?.245:.204
   const sign=rank%2?1:-1
   const h=min(356,W*.329)
   const shift=sin(t*(1.71+phase*.21))*(.034+phase*.014)
   const loose=ease(6.5,7.63,t)
   const fall=max(0,min(1,(t-7.58)/1.12))
   const impact=max(0,t-8.7)
   const X=W*(.5+sign*gap),water=762
   const landing=X+sign*h*.31
   if(foreground){
     if(t>=8.7){
       const d=min(1,impact/.97),k=h/390
       for(let i=0;i<4;i++){
         const u=(impact*.58+.25*i)%1
         c.beginPath();c.ellipse(landing,water+12,1+u*h*.69,3+u*h*.078,0,0,PI*2)
         c.strokeStyle='rgba(195,254,255,'+.83*(1-u)+')';c.lineWidth=5;c.stroke()
       }
       if(d<1)for(const dir of [-1,1]){
         const u=k*4*d*(1-d)
         at(landing,water,u,()=>{
           c.scale(dir,1)
           path('#56ceccdd',0,0,9,38,-133,55,-61,138,-103,102,-48,171,-54,109,13)
           path('#dcffff',0,26,-76,38,-133,55,-61,138,-103,103,-70,52,-48,38,-97)
         })
       }
       if(d<1)for(let i=0;i<85;i++){
         const x=landing+sin(2.39996*i)*285*d*k,y=water-4*d*(1-d)*(73+154*(.5+.5*cos(i*43.797+i*i*.037)))*k
         oval(x,y,(3+5*(1-d))*k,(5+10*(1-d))*k,i%3?'#76dfdeef':'#fff6e5')
       }
     }
     weather(phase)
     return
   }
   lakeSurface(phase)
   const back=load.filter(p=>p.id!==id&&p.id!==peer)
   for(let j=0;j<back.length;j++){
     const col=Math.floor(j/2),count=Math.ceil(back.length/2)
     const lane=small?(.5+col)*.48/count:[.063,.318,.382,.127,.446][col]
     const p=back[j],x=W*(.5+(j%2?1:-1)*lane),y=448+31*(j%2)
     const height=min(153,W/(back.length+.6)*1.24,small?153:W*.082)
     const dx=height*.072*sin(t*2.7+j*3)
     swing(x+dx,y,height,dx/height,x,'#4ad1b0')
     pose(p.id,x+dx,y,height,-dx/height*48,0,0,1)
   }
   for(const k of [-1,1]){
     const px=W*(.5+.47*k)
     box(px-11,0,22,601,ink);box(px-6,0,8,594,'#9b5836')
     for(let i=0;i<4;i++)box(px-14,480+22*i,28,12,i%2?paper:'#fe7749')
     if(phase===1)fan(px,518,min(.9,W/1720))
     oval(px,600,34,14,ink);oval(px,595,31,9,'#f98140')
   }
   const dy=phase*24
   for(const row of load.filter(p=>p.id===id||p.id===peer)){
     const dropping=row.id===id,dir=dropping?sign:-sign,bar=W*(.5+dir*gap)
     const x=bar+h*shift*dir
     const y=644+dy+13*cos(t*3.1+dir)
     const tilt=shift*1.85+sin(t*5+dir)*.042+(dropping?.29*dir*loose*cos(5*impact):0)
     swing(x,y,h,tilt,bar,dropping&&loose>.55?'#ff6e4a':gold)
     const wobble=sin(t*8)*(105-row.left)*.045
     const lean=tilt*24+wobble+(dropping?dir*loose*8:0)
     const px=dropping?mix(x,landing,fall):x
     const py=dropping?mix(y,water,fall*fall)-15*sin(PI*fall)+h*min(1.1,impact*2.8):y
     const node=pose(row.id,px,py,h,lean+(dropping?dir*fall*27:0),.15,0,3)
     node.hidden=dropping&&impact>.39
     node.style.opacity=dropping?1-min(1,impact*3.1):1
     if(!node.hidden){
       oval(px,water+26,h*.26,h*.038,'#07233867')
       if(row.left<48&&t<7.6)for(let i=0;i<3;i++){
         const a=(t*1.38+i*.32)%1
         oval(px+dir*h*(.112+.08*a),py-h*(.85-.15*a),h*.01,h*.019,'#aaf4ff')
       }
     }
   }
   const k=min(.82,W/1460),ring=rank===2?ease(8.7,9.3,t):0
   const hook=W*.5+65*k*sin(.28*sin(8*t)*ring)
   path(ink,10*k,W*.5,0,hook,478-65*k)
   path(gold,4*k,W*.5,0,hook,478-65*k)
   bell(W*.5,478,k,ring)
 }
 function mount(s,root){
   stage=root
   const pier=s.solo==='boat'||s.solo==='meet'
   const ids=pier?[...s.waiting,s.guest]:s.solo==='gold'?['host',...s.people]:s.people
   el('mark').hidden=true
   root.className='cinematic enduranceScene solo-'+s.solo
   root.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+ids.map(id=>actor(sim(id),id===s.guest)).join('')+
     '</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('endurance')+'<b>'+esc(s.run?s.label:s.solo==='boat'?s.chapter:s.headline)+'</b></div>'+
     (s.lines?'<div class="lifeTalk"><h1></h1><p class="speech"></p></div>':'<div class="mergeName"><small>Totál Dráma Sziget</small><h1>Egyéni játék</h1></div>')+
     '<div class="soloScore"></div>'
   const lens=root.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:s.index??0})
   root.nodes=new Map(ids.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   const scale=canvas.height/900
   W=canvas.width/scale;small=W<1100;still=reduced.matches
   t=still?(s.run?(time>=8.7?10:4):s.solo==='gold'&&time<4?1:6):time
   const line=s.lines?.[min(s.lines.length-1,s.run&&time<8.7?Number(time>=4):Math.floor(time/4))]
   speaker=line?.[0];source=W/2
   const pier=s.solo==='boat'||s.solo==='meet'
   if(pier){
     const meet=s.solo==='meet'
     const cue={kind:meet?'pair':'arrival',index:s.index,speakerIndex:0,value:s.event?.value}
     pierArrival.draw(canvas,lens,cue,meet?min(4,time):time,still?0:time,still)
     const actor=stage.nodes.get(speaker)
     const rect=actor.getBoundingClientRect(),frame=stage.getBoundingClientRect()
     source=W*(rect.x+rect.width/2-frame.x)/frame.width
   }else{
     const phase=s.run?.phase
     lake.shore(canvas,t,s.solo==='gold'||phase===2?2:phase===1?0:1,canvas.height*(s.run?.405:.52),sin(t*.32)*55)
     c=canvas.getContext('2d');c.save();c.scale(scale,scale)
     if(s.run)field(s,false)
     else ceremony(s,false)
     c.restore()
     c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,900)
     if(s.run)field(s,true)
     else ceremony(s,true)
     c.restore()
     const zoom=still?1:s.run?1+.045*ease(0,3,t)+.089*ease(5.4,8.6,t)*(1-ease(8.7,10,t)):1+.04*ease(0,7,t)
     const center=s.run?(s.run.rank%2?.69:.31):.5
     for(const layer of [canvas,lens,fx]){
       layer.style.transformOrigin=center*100+'% 62%'
       layer.style.transform='scale('+zoom+')'
     }
     source=center*W+(source-center*W)*zoom
   }
   if(s.broll)return
   if(line){
     const bubble=stage.querySelector('.lifeTalk')
     bubble.style.setProperty('--speaker',gold)
     bubble.style.setProperty('--source',(100*source/W)+'cqw')
     if(bubble.dataset.line!==line[1]){
       bubble.dataset.line=line[1]
       bubble.querySelector('h1').textContent=sim(speaker).name
       bubble.querySelector('p').textContent=line[1]
     }
   }else{
     const nameplate=stage.querySelector('.mergeName')
     nameplate.style.opacity=ease(2,3.8,t)
     nameplate.style.transform='translateY('+(1-ease(2,4,t))*64+'%) rotate(-3deg)'
   }
   const board=stage.querySelector('.soloScore')
   const r=s.run
   if(r){
     const done=time>=8.7
     const now=Math.floor(mix(r.start,r.clock,ease(0,8.7,time)))
     const stamp=clock(now)
     if(board.dataset.stamp!==stamp){
       board.dataset.stamp=stamp
       board.innerHTML='<b>'+stamp+'</b><span>'+(done?r.rank-1:r.rank)+' / 12 talpon</span>'+
         (done?'<strong>'+person(r.id)+' · '+r.rank+'. hely</strong>':'')
     }
   }else if(s.solo==='boat')board.textContent='Újra a szigeten · '+s.exit+'. részben távozott'
   else if(s.solo==='gold')board.textContent=time>=4?sim(s.champion).name+' · Védett':''
   else if(s.solo==='merge')board.textContent='12 játékos · 1 védettség'
   const seen=r?time>=8.7:s.solo==='gold'&&time>=4
   if(board.dataset.seen!==String(seen)){
     board.dataset.seen=String(seen)
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(!s.solo||i>index)continue
     if(s.solo==='boat'||s.run&&(i<index||time>=8.7)||s.solo==='gold'&&(i<index||time>=4)){
       const id=s.guest??s.run?.id??s.champion
       log.unshift('<button data-cut="'+i+'">'+avatar(sim(id))+'<span>'+person(id)+'</span><strong>'+
         (s.run?s.run.rank+'. hely · '+clock(s.run.clock):s.guest!=null?'Visszatért':'Védett')+'</strong></button>')
     }
   }
   el('journal').innerHTML='<h3>Egyéni játék</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport bellReport"><summary>Kitartáspróba · Mind a 12 helyezés</summary><table><thead><tr><th>Hely</th><th>Versenyző</th><th>Idő</th><th>Szakasz</th></tr></thead><tbody>'+
    g.order.map(p=>'<tr><td>'+p.rank+'.</td><th>'+person(p.id)+'</th><td>'+clock(p.clock)+'</td><td>'+p.reason+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report,clock}
})()
