// The camera, legs, splash and dialogue are all sampled on the shot clock.
const cliffFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,PI}=Math
 const impact=3.8,launch=1.65
 const isShot=s=>s.kind==='ascent'||s.kind==='dive'
 function mount(s,stage,tag){
   const r=s.row
   const rows=season.opening.match.jumps
   const faces=rows.map(({id})=>actor(catalog.cast[id],id===r?.id)).join('')
   const scores=r?'<div class="scores">'+live.teams.map((team,i)=>'<div class="'+(r.team===i?'current':'')+'">'+tag(i)+'<b id="score'+i+'">'+r.before[i]+' mp</b></div>').join('')+'</div>':''
   const title=r?pad(r.turn+1)+' / 22 · '+live.teams[r.team].name:'Wawanakwa · Sziklaösvény'
   const badge='<div class="ledgeName"><small>'+esc(title)+'</small><h1>'+esc(s.headline)+'</h1></div>'
   stage.className='cinematic cliffShot '+s.kind
   el('mark').hidden=true
   stage.style.setProperty('--tone',r?live.teams[r.team].color:'#ffd276')
   stage.innerHTML='<div class="cliffView"><div class="jettyCast">'+faces+'</div><canvas id="set"></canvas><div class="rockShade"></div>'+
     badge+scores+'<div class="shout"><div class="reactionFace"></div><div><b></b><p class="speech"></p></div></div>'+
     (r?'<div class="surfaceFoam" hidden></div><div id="verdict"></div>':'')+'</div>'
   const view=stage.firstElementChild
   pierArrival.mount(view,s)
   const actors=[...view.firstElementChild.children]
   const nodes=new Map(rows.map(({id},i)=>[id,actors[i]]))
   view.film={rows,actors,nodes,view,shout:view.querySelector('.shout')}
   return true
 }
 function reaction(s,film,i,t,still){
   const {shout,nodes}=film,[speaker,line]=s.calls[i]
   if(film.voice!==speaker){
     if(film.voice!=null)nodes.get(film.voice).classList.remove('calling')
     film.voice=speaker
     nodes.get(speaker).classList.add('calling')
     const m=catalog.cast[speaker]
     shout.dataset.speaker=speaker
     shout.style.setProperty('--speaker',live.teams[Number(speaker>=11)].color)
     shout.querySelector('.reactionFace').innerHTML=avatar(m)
     shout.querySelector('b').textContent=m.name
     shout.querySelector('p').textContent=line
   }
   const intro=still?1:ease(0,.23,t)
   shout.style.transform='translateX('+(-8*(1-intro))+'%)'
   shout.style.opacity=.66+intro*.34
 }
 function climb(film,time,still){
   const {actors}=film
   const q=still?8.5:time
   // First up the path is also first off the board. The trail compresses
   // into staggered ranks once the hikers reach the lookout.
   const pan=still?1:ease(.25,6.6,q),close=still?0:ease(9,16,q)
   const z=1+.39*(1-pan)+.22*close
   const cam={z,left:.22*close,top:.39*(1-pan)}
   actors.forEach((a,i)=>{
     const row=Math.floor(i/8)
     const goal=1544-52*(i%8)-row*17
     const distance=206+q*171-i*64
     const atTop=ease(1134,goal,distance)
     const x=Math.min(goal,distance)
     const moving=still?0:1-ease(goal-45,goal,distance)
     const stair=mix(campArt.stairY(x),campArt.stairY(x+13),((x-110)%32)/32)
     const phase=(x-110)*PI/32
     const y=stair+atTop*(row*24-44)+2*moving
     const height=(173-35*ease(100,1110,x))*(1-atTop*(.36-row*.067))
     pose(film,a,cam,x,y,height,1.3*sin(i+q*3)+moving*5,26*(1-atTop),moving,phase)
     a.style.zIndex=i+1
   })
   return cam
 }
 function pose(film,a,cam,x,y,height,tilt,turn,move=0,phase=0){
   const {w,h,unit}=film,{z,left,top}=cam
   place(a,w*(x*z/1600-left),h*(y*z/900-top),height*unit*z,tilt,turn)
   if(move||a.walking){
     stride(a,phase,move,0,0)
     a.walking=move
   }
 }
 function dive(film,r,q,still){
   const {actors,rows,view}=film
   const end=980+r.error*110/.54
   const flight=r.jump?ease(launch-.67,launch+.87,q):0
   const follow=r.jump?ease(2.42,4.27,q):0
   const close=1-flight
   const push=still?0:ease(0,1.42,q)*(r.afraid ? .19 : .095)
   const z=still?1:1+(.64+push)*close+.53*follow
   const cam={end,z,follow,left:still?0:close*(.165+.30*push)+follow*Math.max(0,Math.min(.53,end*1.53/1600-.604)),top:still?0:.487*follow+.125*push*close}
   const impactTime=q-impact
   view.dataset.phase=impactTime>=0?(r.jump?'water':'return'):q<launch?'edge':r.jump?'air':'retreat'
   const t=still?0:q
   for(let j=0;j<rows.length;j++){
     if(j===r.turn)continue
     const a=actors[j],landed=j<r.turn
     const index=landed?j:j-r.turn-1
     const line=Math.floor(index/8),column=index%8
     const x=landed?1322+column*34+line*12:299-column*39+line*12
     const y=landed?611-line*27:295-line*26
     const sameTeam=r.team===rows[j].team
     const beat=impactTime-index%3*.08
     const bounce=!still&&r.jump&&sameTeam&&beat>0?Math.max(0,sin(beat*8))*Math.max(0,1.15-beat)*(r.bull?19:11):0
     const lean=still?0:sin(PI*ease(launch,impact,q))*(r.jump?5:-5)
     const nod=still?0:sin(PI*ease(.08,1.08,beat))*(r.jump?3:-4)
     const size=(landed?104:122)-line*10
     pose(film,a,cam,x,y-bounce,size,1.35*sin(t*4+j*5)+(landed?-1:1)*(3+lean+nod),landed?-14:15)
     a.style.zIndex=4-line
   }
   const a=actors[r.turn]
   a.style.zIndex=8
   const step=ease(0,1.15,q)
   const bend=sin(PI*ease(1.09,launch,q))
   const u=r.jump?Math.min(1,Math.max(0,(q-launch)/(impact-launch))):0
   const back=r.jump?0:ease(2,4.84,q)
   const moving=still?0:(1-ease(.88,1.26,q))+(!r.jump?sin(PI*back):0)
   const surface=ease(.42,1.18,impactTime)
   // Match the waterline to the actor scale, including narrow portrait views.
   const depth=r.jump?(213*ease(0,.31,impactTime)-126*surface)*film.unit*900/film.h:0
   const x=mix(364+163*step-177*back,end,u)
   const y=298+388*u*u-216*u*(1-u)+depth+surface*5*sin(6*t)
   const airborne=sin(PI*u)
   const angle=r.jump?[21,-16,11][r.style]*airborne:-(r.afraid?10:6)*sin(PI*back)
   const height=211-43*u-35*back-15*bend+15*airborne
   pose(film,a,cam,x,y,height,angle+6*bend,17*(1-u)-42*sin(back*PI),moving,t*10)
   // Tilt about the hips in the air. Bring each knee up independently.
   const rig=a.firstElementChild
   if(r.jump&&q>=launch){
     rig.style.transform='rotate('+(r.style===2?360*ease(.08,.92,u):0)+'deg)'
     for(let k=0;k<2;k++){
       const side=k?1:-1
       const thigh=rig.firstElementChild.children[k]
       const curl=airborne*(r.style===2?54:r.style===1?32:k?14:35)
       thigh.style.transform='rotate('+(side*curl)+'deg)'
       thigh.firstElementChild.style.transform='rotate('+(-side*curl*1.6)+'deg)'
     }
   }else if(!moving)stride(a,0,0,0,0)
   a.style.setProperty('--feet',r.jump&&q>launch?0:1)
   const water=(686*cam.z/900-cam.top)*100
   view.firstElementChild.style.clipPath='inset(0 0 '+Math.max(0,100-water)+'% 0)'
   return cam
 }
 function draw(s,c,elapsed){
   const view=c.parentNode,film=view.film
   lake.fit(c)
   film.w=c.clientWidth;film.h=c.clientHeight
   film.unit=Math.min(film.h/900,Math.sqrt(film.w*film.h/(1350*900)))
   const still=reduced.matches,r=s.row
   const q=still&&r?(elapsed<impact?1.18:5.48):elapsed
   const cam=r?dive(film,r,q,still):climb(film,elapsed,still)
   campArt.summit(c,still?0:elapsed,cam,r,q-impact)
   if(r){
     const foam=view.querySelector('.surfaceFoam')
     foam.hidden=!r.jump||q<impact
     if(!foam.hidden){
       const x=cam.z*cam.end/1600-cam.left,y=686*cam.z/900-cam.top
       const width=film.unit*cam.z*(82+42*ease(.24,.91,q-impact)+9*sin(q*7))
       foam.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+width+'px'
     }
   }
   const i=r?Number(elapsed>=impact):Math.min(3,Math.floor(elapsed/4))
   reaction(s,film,i,elapsed-(r?i*impact:i*4),still)
 }
 return {mount,draw,isShot,impact}
})()
