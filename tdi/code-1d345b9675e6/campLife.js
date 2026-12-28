// Camp blocking uses the season's own IDs. Positions are reconstructed from
// the shot clock, including when seeking directly to a reply or an empty bed.
const campLife=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,PI}=Math
 const isCamp=s=>['walkIn','settle','dialogue'].includes(s.kind)
 function mount(s,stage){
   const walk=s.kind==='walkIn',room=s.kind==='settle'||s.location==='cabin'
   const team=live.teams[s.team??0],beds=season.opening.beds[s.team??0]
   const available=s.awake??season.shows[episode].before
   const party=walk?s.people:[...new Set([...beds.filter(id=>available.includes(id)),...s.people])]
   const mates=s.kind==='dialogue'?(s.reverse?[...s.people].reverse():s.people):[]
   const crowd=party.filter(id=>!mates.includes(id))
   const actors=party.map(id=>actor(catalog.cast[id])).join('')
   const plates=room?beds.map((id,j)=>'<div class="bedEdge" data-bed="'+j+'"><span></span><b>'+person(id)+'</b></div>').join(''):''
   const exterior=walk?live.teams.map((team,i)=>'<div class="lodgeSign lodge'+i+'" style="--camp:'+team.color+'">'+emblem(team)+'<b>'+esc(team.name)+'</b></div>').join(''):''
   const table=s.location==='mess'?'<div class="messTable">'+Array.from({length:crowd.length},()=>'<i></i>').join('')+'</div>':''
   const token=s.event?'<div id="change" hidden class="'+(s.event.value<0?'negative':'')+'">Bizalom '+(s.event.value<0?'−':'+')+Math.abs(s.event.value)+'</div>':''
   const caption=walk?'Erdei ösvény · 17:55':room&&s.lines?team.name+' · Ágyfoglalás':s.label
   el('mark').textContent=caption
   stage.className='cinematic lifeScene'
   stage.style.setProperty('--tone',team.color)
   stage.innerHTML='<div class="lifeView"><div class="lifeLens">'+
     '<div class="jettyCast">'+actors+'</div><canvas id="set"></canvas>'+plates+exterior+table+'</div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div>'+
     (s.kind==='settle'?'<div class="bedCount">'+emblem(team)+'<b></b></div>':'')+token+'</div>'
   const view=stage.firstElementChild,lens=view.firstElementChild
   pierArrival.mount(lens,s)
   const nodes=new Map(party.map((id,i)=>[id,lens.firstElementChild.children[i]]))
   for(const [id,n] of nodes){
     n.dataset.sim=id
     if(s.location==='embers'&&crowd.includes(id))n.classList.add('onLog')
     n.style.setProperty('--team',live.teams[Number(id>=11)].color)
   }
   view.scene={lens,mates,beds,team,crowd,nodes,edges:[...view.querySelectorAll('.bedEdge')],bubble:view.querySelector('.lifeTalk')}
   return true
 }
 function pose(a,x,y,height,tilt,turn,step,phase,sit=0,layer=0){
   a.style.zIndex=layer||Math.round(y)
   place(a,x,y,height,tilt,turn)
   if(step||a.walking){
     stride(a,phase,step,0,0)
     a.walking=step
   }
   a.firstElementChild.lastElementChild.style.transform='translateY('+(60*sit)+'%)'
   a.firstElementChild.firstElementChild.style.opacity=1-sit
   a.style.setProperty('--shadow',1-sit)
 }
 function say(state,id,line,x){
   const {bubble,nodes}=state
   if(state.id!==id){
     if(state.id!=null)nodes.get(state.id).classList.remove('chatting')
     state.id=id
     nodes.get(id).classList.add('chatting')
     bubble.querySelector('h1').textContent=catalog.cast[id].name
     bubble.querySelector('p').textContent=line
     bubble.style.setProperty('--speaker',live.teams[Number(id>=11)].color)
   }
   bubble.style.setProperty('--source',x*100+'cqw')
 }
 function walk(s,state,c,t,elapsed,w,h,small,still){
   campArt.clearing(c,t)
   const q=still?6:elapsed
   const index=Math.min(3,Math.floor(elapsed/4)),[speaker,line]=s.lines[index]
   const scale=1+.095*ease(0,14,q)
   state.lens.style.transform='scale('+scale+')'
   for(let side=0;side<2;side++){
     const sign=side?1:-1
     const order=season.opening.beds[side]
     for(let i=0;i<order.length;i++){
       const id=order[i],a=state.nodes.get(id)
       // The two campers carrying the conversation bring up the rear.
       const rank=i<2?i+9:i-2
       const trail=(q+2.9-rank*.43)/(i===1?9.35:7.65)
       const approach=ease(-.25,.84,trail),bend=ease(.63,1.18,trail)
       const climb=ease(1.12,1.53,trail)
       const door=ease(1.53,1.60,trail)
       const x=.5+sign*mix(.019+.023*(i%3)+.106*approach,.2875,bend)
       const y=mix(.536+.362*approach,.683,bend)-climb*.105
       const height=mix(.144+(small? .19:.244)*approach,small? .173:.208,bend)-door*.036
       a.style.opacity=1-door
       pose(a,x*w,y*h,h*height,1.1*sin(t*4+i),sign*(6+32*bend),still?0:.91,t*8.4+i,0)
       if(id===speaker)say(state,id,line,.5+(x-.5)*scale)
     }
   }
 }
 function rooms(s,state,c,t,elapsed,w,h,small,still){
   const {nodes,beds,edges,team,mates}=state
   const settle=s.kind==='settle'
   const q=settle?elapsed:23
   const squeak=s.room===1&&q>4&&q<14||s.story==='A nyikorgó létra'&&!s.reverse
   const prank=s.room===0||s.story==='Kié a felső ágy?'
   campArt.dorm(c,still||!settle?23:t,team,squeak,prank,s.label)
   let count=0
   const lineIndex=q<5?0:q<10?1:q<16.45?2:3
   const [speaker,line]=s.lines?.[lineIndex]||[]
   const order=s.room===1?[1,2,0,3,4,5,6,7,8,9,10]:[0,2,3,4,5,1,6,7,8,9,10]
   const zoom=settle&&!still? .032*sin(PI*q/22):0
   state.lens.style.transform='scale('+(1+zoom)+')'
   for(let i=0;i<11;i++){
     const id=beds[i],node=nodes.get(id),edge=edges[i],moving=mates.includes(id)
     const {x,y,width,rise,lower}=campArt.bed(i,small)
     const start=order.indexOf(i)*1.59
     const at=q-start
     const cross=still?1:ease(0,2.1,at)
     const climb=lower?0:still?1:ease(2,3.54,at)
     const seated=still?Number(at>=0):ease(lower?2:3.34,lower?2.75:4,at)
     const occupied=node&&seated===1
     if(occupied)count++
     edge.style.left=x*100+'%';edge.style.top=y*100+'%'
     edge.style.width=width*96+'%';edge.style.height=rise*34+'%'
     edge.classList.toggle('taken',!!occupied)
     edge.classList.toggle('vacant',!node)
     edge.classList.toggle('empty',!occupied||moving)
     if(!node||moving)continue
     const side=x>.5?1:-1
     const ladder=lower?x:x+width*.319
     const px=mix(mix(.5-side*.098,ladder,cross),x-.01,seated)
     const py=mix(.982,y+(lower? .012:rise),cross)-rise*climb-.008*seated
     const height=mix(mix(small? .308:.462,1.38*rise,cross),1.28*rise,seated)
     const steps=still?0:ease(-.1,.24,at)*(1-ease(lower?1.85:3.2,lower?2.3:3.65,at))
     node.style.opacity=still?Number(at>=0):ease(-.22,.31,at)
     pose(node,px*w,py*h,height*h,sin(t*2+id)*.76-side*3*steps,side*27*steps,steps,t*9.3+id,seated,occupied?2:6)
     if(id===speaker)say(state,id,line,.5+(px-.5)*(1+zoom))
   }
   if(settle){
     const n=el('stage').querySelector('.bedCount b')
     n.textContent=count+' / 11'
   }
 }
 function conversation(s,state,c,t,elapsed,w,h,small,still){
   const {mates,nodes,crowd}=state
   const cabin=s.location==='cabin',mess=s.location==='mess',pier=s.location==='pier'
   const first=s.reverse?1:0,active=s.people[0]
   const night=campArt.lightAt(s.label)==='night'
   if(cabin)rooms(s,state,c,t,elapsed,w,h,small,still)
   else{
     if(pier){
       pierArrival.draw(c,null,{cast:night},0,t,still,{zoom:.93,eye:.297,center:.5,pan:15*sin(t*.4)})
     }else if(mess){
       campArt.draw(c,s,t)
       state.lens.style.setProperty('--steam',.66+.23*sin(t*4))
     }
     else{
       lake.draw(c,t,{style:2,focus:960,zoom:1.04})
       campArt.embers(c,t,true)
     }
     crowd.forEach((id,i)=>{
       const a=nodes.get(id),side=i%2?1:-1,k=Math.floor(i/2)
       const x=mess? .5+((i+.5)/crowd.length-.5)*.873:.5+side*(.142+k*.071)
       const y=mess? .623:pier? .583+.051*k:.707+.028*k
       const size=mess?(small? .261:.402):(small? .179:.235)+.011*k
       const react=sin(PI*ease(2+i*.2,3.2+i*.2,t))
       pose(a,x*w,y*h,h*size,side*(-2+react*3)+sin(t*3+i),side*13,0,0,mess?1:0,2)
     })
   }
   const turn=still?1:ease(0,1.3,elapsed)
   const focus=first?1:-1
   const zoom=still?0:s.reverse? .044:.044*turn
   const pan=focus*zoom*(s.reverse?2*turn-1:1)
   state.lens.style.transform='translateX('+(-pan*18)+'%) scale('+(1+zoom)+')'
   for(let j=0;j<mates.length;j++){
     const side=j?1:-1,a=nodes.get(mates[j]),speaks=mates[j]===active
     const x=.5+side*(small? .18:.113)
     const step=still||s.reverse?1:ease(0,1,elapsed)
     const y=.955-(1-step)*.092
     const emph=speaks?turn:1-turn
     const size=small? .386+.064*emph:.494+.073*emph
     const nod=sin(PI*ease(2.4,3.19,t))
     const lean=speaks?sin(t*4.6)*1.46:side*nod*(s.event?.value<0?5:-4)
     pose(a,x*w,y*h,h*size,lean-side*1.6,side*18,sin(step*PI),t*9,0,speaks?12:11)
     if(speaks)say(state,active,s.text,.5+(x-.5)*(1+zoom)-pan*.18)
   }
 }
 function draw(s,c,elapsed){
   const view=el('stage').querySelector('.lifeView')
   if(!view)return
   lake.fit(c)
   const w=c.clientWidth,h=c.clientHeight,small=w<1.2*h,still=reduced.matches
   const t=still?0:elapsed
   const render=s.kind==='walkIn'?walk:s.kind==='settle'?rooms:conversation
   render(s,view.scene,c,t,elapsed,w,h,small,still)
 }
 return {mount,draw,isCamp}
})()
