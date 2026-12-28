// The hosts, waiting line and both squads share a single, seekable shot.
const muster=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,PI}=Math
 function art(s){
   return '<section class="jettyCast assemblyCast">'+[...s.roles,...(s.cast||[])].map(m=>actor(m)).join('')+'</section>'+
     '<section class="musterSpeech">'+(s.onPier?'<b></b>':'<h1></h1>')+'<p class="speech"></p></section>'+
     (s.teams?s.teams.map((team,i)=>'<section class="teamFlag flag'+i+'" style="--cloth:'+team.color+'">'+emblem(team)+'<div>'+esc(team.name)+'<small></small></div></section>').join('')+
     '<section class="called"></section>':'')
 }
 function caption(frame,s){
   frame.dataset.flank=s.who?'right':'left'
   frame.dataset.phase=s.kind
   frame.querySelector('.musterSpeech :is(b,h1)').textContent=s.roles[s.who].name
   frame.querySelector('.speech').textContent=s.line
   if(!s.cast)return
   const call=s.kind==='roll'
   const id=call?s.calls[s.n]:-1
   const name=frame.querySelector('.called')
   name.textContent=call?s.cast[id].name:''
   name.hidden=!call
   for(const [i,flag] of frame.querySelectorAll('.teamFlag').entries()){
     flag.classList.toggle('calling',!!s.team&&s.who===i)
     flag.classList.toggle('offside',s.kind==='salute'&&s.who!==i)
   }
   for(const [j,node] of [...frame.firstElementChild.children].entries()){
     const index=s.calls.indexOf(j-2)
     node.dataset.spot=j<2?'host':j-2===id?'moving':s.kind==='assembly'||call&&index>s.n?'queue':'squad'
   }
 }
 function draw(canvas,frame,s,dt,time,still){
   const w=canvas.clientWidth,h=canvas.clientHeight,small=w/h<1.09
   const t=still?(s.kind==='roll'?(dt<.5?0:dt<3.53?2:3.85):(s.end-s.start)*.65):dt
   const nodes=frame.firstElementChild.children
   const sign=s.who?1:-1
   const welcome=s.kind==='welcome',salute=s.kind==='salute',call=s.kind==='roll'
   const cameraIn=welcome?ease(.15,4.5,t):0
   const group=salute?ease(0,1.22,t)*(1-ease(6.6,8,t)):0
   const push=call?ease(.15,1.6,t)*(1-ease(2.15,3.8,t)):0
   const camera=welcome?
     {zoom:1.04+.21*cameraIn,eye:.32-.048*cameraIn,center:small? .5:.5+sign*(.135+.07*cameraIn),pan:sign*(35+90*cameraIn)}:
     {zoom:.92+.055*push+.15*group,eye:(small? .306:.278)-.022*group,center:.5-sign*(.05*push+.16*group),pan:sign*(32*push+74*group)}
   if(s.location==='embers'){
     lake.draw(canvas,time,{style:2,focus:965,zoom:1.04+cameraIn*.08})
     campArt.embers(canvas,time,true)
   }else{
     pierArrival.draw(canvas,frame,s,dt,time,still,camera)
   }
   frame.style.setProperty('--talk',still?1:.6+.4*ease(0,.22,t))
   frame.style.setProperty('--focus',group)
   if(welcome){
     // Make room for wrapped instructions on a narrow broadcast or trial stage.
     const bottom=small?(frame.querySelector('.speech').getBoundingClientRect().bottom-canvas.getBoundingClientRect().top)/h:0
     const floor=small&&!s.onPier? .929:.827
     for(let i=0;i<2;i++){
       const active=i===s.who
       const x=small?(i? .748:.255):.5+sign*(active? .063+.068*cameraIn:.241+.102*cameraIn)
       const y=small?(active?floor:floor-.066):(active? .848+.035*cameraIn:.754)
       const height=small?Math.min(y-bottom-.063,active? .39+.101*cameraIn:.364):(active? .52+.22*cameraIn:.464+.048*cameraIn)
       const lean=sin(time*2.7+i)*(active?1.18:.45)
       nodes[i].style.zIndex=active?2:1
       place(nodes[i],x*w,y*h,h*height,lean,active?0:19)
       stride(nodes[i],0,0,0,sin(time*3+i)*(active?1.1:.42))
     }
     return
   }
   // A gentle push towards the called Sim, then a pullback as they reach their crest.
   const progress=ease(.38,3.53,t),landed=progress>=1
   const count=call?s.n+Number(landed):s.kind==='assembly'?0:22
   const flags=frame.querySelectorAll('.teamFlag small')
   for(let i=0;i<2;i++){
     const label=Math.floor((count+1-i)/2)+' / 11'
     if(flags[i].textContent!==label)flags[i].textContent=label
   }
   const positions=s.positions
   const shift=sign*.014*push
   function queue(id){
     const n=positions[id],cols=small?8:11,row=Math.floor(n/cols),col=n%cols
     const width=small? .61:.388
     return [.5+width*((col+.5*(row%2))/(cols-1)-.5)-shift,
       (small? .506:.536)+row*(small? .049:.072),small? .125+row*.012:.179+row*.028]
   }
   function squad(id){
     const side=id<11?-1:1,slot=id%11,cols=small?4:6
     const row=Math.floor(slot/cols),col=slot%cols
     const width=small? .245:.233
     const fraction=small?(col+(row===2? .5:0))/3:(col+.5*(row%2))/5
     const lane=.171+width*(fraction-.5)
     const x=side<0?lane:1-lane
     const groupX=.5+sign*(small?0:.083)+(fraction-.5)*(small? .77:.58)
     const y=(small? .631:.675)+row*(small? .081:.116)
     const height=small? .16+row*.023:.227+row*.051
     return [mix(x-shift,side===sign?groupX:x+side*.48,group),
        mix(y,(small? .526:.66)+row*(small? .093:.155),group),
        mix(height,small? .159+row*.025:.307+row*.061,group)]
   }
   const lineup=s.kind==='assembly'?ease(0,2.4,t):1
   for(let id=0;id<22;id++){
     const a=nodes[id+2],index=s.calls.indexOf(id),moving=call&&index===s.n
     const direction=id<11?-1:1
     let [x,y,size]=index<count?squad(id):queue(id)
     let tilt=sin(time*2.52+id)*.82,turn=direction*13,gait=0
     if(lineup<1){
       const n=positions[id],row=Math.floor(n/(small?8:12))
       x=mix(n===21? .5:.5+(n%2?1:-1)*((small? .161:.127)+Math.floor(n/2)%(small?4:6)*(small? .087:.063)),x,lineup)
       y=mix(n===21? .837:.655+row*.083,y,lineup)
       size=mix(n===21? .46:small? .18:.268,size,lineup)
       gait=sin(lineup*PI)
     }
     if(moving){
       const origin=queue(id),dest=squad(id)
       const across=ease(.45,1.97,t),join=ease(2.04,3.52,t)
       const walk=(a,b,c)=>mix(mix(a,b,across),c,join)
       x=walk(origin[0],.5+direction*(small? .273:.183),dest[0])
       y=walk(origin[1],small? .827:.836,dest[1])
       size=walk(origin[2],small? .339:.444,dest[2])
       gait=ease(.35,.68,t)*(1-ease(3.21,3.55,t))
       turn=direction*(20-18*push)
       tilt+=direction*2*sin(PI*progress)
       frame.style.setProperty('--tag-x',Math.max(14,Math.min(86,x*100))+'%')
       frame.style.setProperty('--tag-y',(y-.043)*100+'%')
       frame.style.setProperty('--tag',ease(.42,1.12,t)*(1-ease(2.79,3.6,t)))
       a.dataset.spot=landed?'squad':'moving'
     }else if(index<count&&direction===sign){
       const wave=salute?ease(1.35+(id%11)*.13,2.16+(id%11)*.13,t):ease(3.1,3.96,t)
       y-=sin(PI*wave)*(salute? .038:.013)
       tilt+=sin(PI*wave)*4
     }
     a.style.zIndex=moving&&!landed?95:Math.round(y*90)
     place(a,x*w,y*h,size*h,tilt,turn)
     if(moving||lineup<1||a.dataset.walking){
       stride(a,t*PI*3.2,gait,0,0)
       if(gait)a.dataset.walking='1'
       else delete a.dataset.walking
     }
   }
   for(let i=0;i<2;i++){
     const active=i===s.who
     const a=nodes[i],dir=i?1:-1
     const x=.5+dir*(small? .087:.061)-shift*.42
     const height=small? .231:.343
     const step=active?push:0
     const y=(small? .829:.854)+step*.012
     a.style.zIndex=90
     const edge=small? .5+dir*.093:.5-sign*.364+dir*.066
     place(a,mix(x,edge,group)*w,(y+(small? .038:0)*group)*h,h*(height+.022*step+(small?-.075:.043)*group),sin(time*3+i)*(active?1.35:.46)+dir*step*3,dir*step*18)
     stride(a,time*9,0,0,sin(time*3.2+i)*(active?1.2:.49))
   }
 }
 return {art,caption,draw}
})()
