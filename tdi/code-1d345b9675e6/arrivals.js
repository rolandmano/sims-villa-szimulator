// Villa InterviewStage's Sim cutout, fabric sample and two-part leg rig.
// Poses are evaluated from the film clock so that pause, replay and seeks agree.
const pierArrival=(()=>{
 const measurements=new Map()
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ease=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,f)=>a+(b-a)*f
 const {sin,cos,PI}=Math
 // Use the median of an opaque band over each leg. Ignore the seam and the
 // outside edges, where fingers, pockets or accessories can cover the fabric.
 function measure(img){
   const sample=document.createElement('canvas')
   sample.width=sample.height=96
   const c=sample.getContext('2d')
   c.drawImage(img,0,0,96,96)
   let pixels
   try{pixels=c.getImageData(0,0,96,96).data}catch{return}
   let l=96,r=0,t=96,b=0
   for(let i=0;i<96*96;i++){
     if(pixels[i*4+3]<96)continue
     const x=i%96,y=Math.floor(i/96)
     l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1)
   }
   if(t>=b)return
   const width=96/(b-t)*img.naturalWidth/img.naturalHeight
   // Centre the hips under the visible outfit even with asymmetric hair and accessories.
   const bottom=[]
   for(let x=l;x<r;x++)if(pixels[4*((b-3)*96+x)+3]>110)bottom.push(x)
   const mid=bottom.length>5?(bottom[0]+bottom.at(-1)+1)/2:(l+r)/2
   const hip=Math.min(10,Math.max(6,width*(bottom.length||.7*(r-l))/96*22))
   function swatch(q){
     const x0=bottom[Math.floor(bottom.length*q)]??Math.floor(mid)
     const channels=[[],[],[]]
     for(let y=b-5;y<b;y++)for(let x=x0-2;x<=x0+2;x++){
       const i=(y*96+x)*4
       if(x<0||x>=96||pixels[i+3]<165)continue
       channels.forEach((v,j)=>v.push(pixels[i+j]))
     }
     if(!channels[0].length)return null
     return '#'+channels.map(v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)].toString(16).padStart(2,'0')).join('')
   }
   const center=swatch(.5)||'#262843'
   return [t,b,mid,+hip.toFixed(2),swatch(.3)||center,swatch(.7)||center]
 }
 function fit(img){
   const actor=img.closest('.is-actor')
   if(!actor?.isConnected||!img.naturalWidth)return
   if(!measurements.has(img.src)){
     // file:// cannot read canvas pixels. Use the same measurements baked
     // from the local library, without relaxing the browser's origin policy.
     const sample=(location.protocol==='file:'&&costumeFits[actor.dataset.person])||measure(img)||costumeFits[actor.dataset.person]
     if(!sample)return
     const [t,b,mid,hip,left,right]=sample
     const width=96/(b-t)*img.naturalWidth/img.naturalHeight
     if(measurements.size>120)measurements.clear()
     measurements.set(img.src,{
       '--cut-h':96/(b-t)*100+'%','--cut-w':width*100+'%',
       '--cut-x':-mid/96*100+'%','--cut-y':-t/96*100+'%',
       '--fabric':left,'--fabric-right':right,'--hip':hip+'%'
     })
   }
   for(const [k,v] of Object.entries(measurements.get(img.src)))actor.style.setProperty(k,v)
 }
 function actor(m,lead=false){
   const leg='<div class="is-thigh"><div class="is-shin"><i></i></div></div>'
   return '<div class="is-actor '+(lead?'traveller':'waiting')+'" data-person="'+esc(m.id)+'"><div class="is-rig"><div class="is-feet">'+leg+leg+'</div><div class="is-torso"><img alt="'+esc(m.name)+'" src="'+m.src+'"></div></div></div>'
 }
 function cast(s){
   return '<section class="jettyCast">'+s.waiting.map(m=>actor(m)).join('')+actor(s.m,true)+'</section>'
 }
 function exchange(s){
   const friendly=s.value>0,speakerRight=s.speakerIndex%2
   const speaker=s.waiting[s.speakerIndex]
   const names=speakerRight?[s.m,speaker]:[speaker,s.m]
   return cast(s)+'<section class="pierExchange '+(friendly?'friendly':'tense')+(speakerRight?' fromRight':'')+'">'+
     '<div class="talk"><strong>'+esc(s.label)+'</strong><p class="speech">'+esc(s.line)+'</p></div>'+
     '<div class="talkNames">'+names.map(m=>'<b>'+esc(m.name)+'</b>').join('')+'</div>'+
     '<div class="bondResult">'+(friendly?'+':'')+s.value+' bizalom</div>'+
     '<div class="responseMark" aria-hidden="true">'+(friendly?'♥':'?!')+'</div></section>'
 }
 function art(s,goal,tags){
   return cast(s)+
     '<section class="pierIntro"><section class="arrivalId"><small>'+pad(s.index+1)+' / 22 · Wawanakwa</small><h2 style="--chars:'+s.m.name.length+'">'+esc(s.m.name)+'</h2><strong>'+tags+'</strong></section>'+
     '<section class="pierWords"><p class="speech">'+esc(s.line)+'</p><div class="motive"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="15" cy="17" r="13"/><circle cx="15" cy="17" r="7"/><path d="M15 17 29 3M23 9V3m0 6h6"/></svg><div><small>Motiváció</small><b>'+esc(goal)+'</b></div></div></section></section>'+
     '<section class="ashore"><b>'+esc(s.m.name)+'</b> · '+(s.index===21?'Teljes a csapat!':(s.index+1)+' / 22 a stégen')+'</section>'
 }
 function mount(frame,s){
   const actors=frame.firstElementChild.children
   frame.dataset.flank=s.index%2?'right':'left'
   for(const a of actors){
     const img=a.querySelector('img')
     if(img.complete)fit(img)
     else img.onload=()=>fit(img)
   }
 }
 function place(a,x,y,height,tilt,turn=0){
   // The 300px torso plus articulated legs measure 480px from crown to sole.
   a.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(height/480)+') rotate('+tilt+'deg) rotateY('+turn+'deg)'
 }
 function stride(a,phase,effort,step,bob){
   const gait=sin(phase)*effort
   const rig=a.firstChild
   rig.style.transform='translate('+1.35*gait+'%,'+(-bob-1.6*Math.abs(gait))+'%) rotate('+1.7*gait+'deg)'
   for(let j=0;j<2;j++){
     const side=j?1:-1,k=side*gait
     const lift=Math.max(0,k)*7+(j?step*12:0)
     const thigh=rig.firstChild.children[j],shin=thigh.firstChild
     thigh.style.transform='rotate('+side*(-3+2*k)+'deg) rotateX('+(28*k)+'deg) translateY('+(-lift*1.68)+'px)'
     shin.style.transform='rotate('+(side*4*k)+'deg) translateY('+(-lift*1.32+Math.max(0,-k)*8.4)+'px)'
     shin.firstChild.style.rotate=(-side*4*k)+'deg'
   }
 }
 function draw(canvas,frame,s,dt,time,still,camera){
   const w=canvas.width,h=canvas.height,ratio=canvas.clientWidth/w
   const portrait=w/h<1.09
   const pair=s.kind==='pair',chat=pair?(still?3:dt):0
   const focus=ease(0,1.56,chat)
   const beat=pair||camera?8:still?(dt<1.6?1.25:dt<6.7?5.25:7.7):Math.min(8,dt)
   const evening=camera?!!s.cast:s.index>=17,style=evening?2:s.index>=11?0:1
   const side=s.index%2?1:-1
   const arrival=1-(1-clamp(beat/1.53))**2
   const disembark=ease(1.47,2.38,beat)
   const reveal=ease(5.27,7.04,beat)
   const walk=clamp((beat-1.75)/5.64)
   const depth=.07*disembark+.93*walk
   const close=ease(1.88,4.24,beat)*(1-reveal)
   const zoom=camera?camera.zoom:2.13-.41*ease(1.3,4.7,beat)-.72*reveal
   const eye=camera?h*camera.eye:h*(portrait? .42-.045*close-.085*focus:.37-.09*close+.012*reveal-.044*focus)
   const centre=camera?w*camera.center:w*(.5+(portrait?0:side*(.107*(1-reveal)+.062*close)))
   const deck=d=>eye+h*(portrait? .134:.155)*zoom/(1-.67*d)
   const size=d=>h*(portrait? .128:.181+.025*close)*zoom/(1-.67*d)
   const cliff=camera&&s.location==='cliff'
   if(cliff)campArt.draw(canvas,s,time)
   else lake.shore(canvas,time,style,eye,camera?camera.pan:side*(36-94*close+38*focus))
   const c=canvas.getContext('2d')
   const line=(color,l,...points)=>{
     c.beginPath();c.strokeStyle=color;c.lineWidth=l
     c.moveTo(points[0],points[1])
     for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
     c.stroke()
   }
   const poly=(color,...points)=>{
     c.fillStyle=color;c.beginPath();c.moveTo(points[0],points[1])
     for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
     c.closePath();c.fill()
   }
   const oval=(color,x,y,rx,ry)=>{
     c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*PI);c.fill()
   }
   const box=(color,x,y,width,height)=>{c.fillStyle=color;c.fillRect(x,y,width,height)}
   const grad=(y,end,a,b)=>{const g=c.createLinearGradient(0,y,0,end);g.addColorStop(0,a);g.addColorStop(1,b);return g}
   function lamp(x,y,r){
     const glow=c.createRadialGradient(x,y,0,x,y,4*r)
     glow.addColorStop(0,'#ffec96ef');glow.addColorStop(1,'#ff963000')
     oval(glow,x,y,4*r,4*r)
     oval('#fff1ba',x,y,r,r)
   }
   // The deck gate and the Sim share one moving anchor until the first foot lands.
   const leave=ease(3.35,7.5,beat)
   const boatScale=Math.min(size(0)*.0096,w/245)
   const bx=centre+side*(w*((portrait? .38:.31)*(1-arrival)-.96*leave)+boatScale*11)
   const by=deck(0)-boatScale*(6+1.15*sin(time*3.1)+5*(1-arrival)+8*leave)
   if(!camera){
     c.save();c.translate(bx,by);c.scale(-side*boatScale,boatScale)
     oval('#051f2d85',0,32,144,6)
     for(let j=0;j<36;j++){
       const p=(j/36+time*.88)%1
       box('#fffdd6ac',-108-p*(80+290*(1-arrival+leave)),25+sin(j*3.94)*p*16,33*(1-p),1.6)
     }
     // Painted motor launch, cabin glazing, deck gate, ropes, flag and life preserver.
     poly('#142a32',-122,-5,-144,-9,-138,24,-109,24)
     poly('#792d2a',-119,-6,82,-8,153,-23,102,29,-107,29)
     poly('#e75430',-120,-8,81,-9,153,-23,112,18,-112,23)
     poly('#ffaf3d',-116,14,132,-9,119,2,-114,17)
     poly('#fff1c2',-125,-11,78,-13,155,-27,152,-20,-124,-4)
     poly('#2a3440',-106,-11,-100,-57,-54,-57,-31,-12)
     poly('#338993',-100,-16,-96,-52,-58,-52,-41,-16)
     poly('#9de1dc',-93,-51,-79,-51,-96,-30,-99,-30)
     line('#fcdfad',4,-76,-53,-76,-14)
     box('#e39239',-110,-64,65,8);box('#fff1c2',-111,-65,67,4)
     box('#4d3033',-83,-100,2.5,36)
     poly('#d33e32',-82,-99,-123,-94+sin(time*6)*2,-111,-87,-121,-80,-82,-82)
     line('#fff0b0',2,-93,-94,-100,-88,-93,-85)
     lamp(-53,-66,2.3)
     line('#f5e4bd',2,27,-11,27,-34,112,-39,128,-24)
     line('#e1d6b3',2,73,-36,73,-14)
     for(const x of [-96,-74,-52,36,55,74]){
       oval('#ffdc94',x,1.3,4,4);oval('#153746',x,1,3,3)
     }
     for(let j=0;j<8;j++){
       c.beginPath();c.arc(91,-14,12,j*PI/4,(j+1)*PI/4+.018)
       c.lineWidth=6;c.strokeStyle=j%2?'#f04c23':'#fff4d7';c.stroke()
     }
     box('#582d22',-20,-11,40,13);box('#e4aa64',-20,-2,40,3)
     for(let j=0;j<22;j++){
       const p=(j/22+time*1.35)%1
       oval('#fff7dabd',118-237*p,25+sin(j*31)*5-(1-arrival+leave)*26*sin(PI*p),1+4*(1-p),2.3)
     }
     c.restore()
   }

   // Perspective walkway opening onto the wide assembly platform.
   const half=d=>w*(portrait? .147:.101)*zoom/(1-.67*d)
   const woods=['#a95b37','#ac673f','#965238','#c07244','#ae6140']
   for(let j=cliff?17:0;j<35;j++){
     const d=j*.04,y=deck(d),end=deck(d+.04)
     if(y>=h)break
     const wide=j>=15,u=wide?w:half(d),v=wide?w:half(d+.04)
     const gap=(end-y)*.08
     poly('#442733',centre-u,y-1,centre+u,y-1,centre+v,end+1,centre-v,end+1)
     poly(grad(y,end,woods[j%5],woods[(j+3)%5]),centre-u,y+gap,centre+u,y+gap,centre+v,end-gap,centre-v,end-gap)
     box('#ffcc8f85',centre-u,y+gap,2*u,Math.max(1,gap*.6))
     for(let k=0;k<8;k++){
       const x=centre+u*(1.72*sin(72*j+k*9.4)-.16)*(wide? .45:.49)
       box(k%2?'#ffcf6a42':'#34172347',x,y+(end-y)*(.22+.55*(k%3)/2),u*(.07+.12*cos(j+k)),gap*.63)
     }
     for(const sign of [-1,1])oval('#452731',centre+sign*(wide?w*.28:.93*u),(y+end)*.5,gap*1.2,gap*.6)
   }
   if(!cliff)for(const sign of [-1,1]){
     let last
     for(let j=0;j<=4;j++){
       const d=j*.15,y=deck(d),r=Math.min(half(d)*.053,h*.017*zoom)
       const x=centre+sign*half(d),cap=y-7*r
       if(last){
         c.beginPath();c.moveTo(...last)
         c.quadraticCurveTo((x+last[0])/2,cap+r*4,x,cap+r)
         c.lineWidth=r*.32;c.strokeStyle='#e2b174';c.stroke()
       }
       oval('#371b239c',x,y,r*1.75,r*.46)
       box('#4d3031',x-r,cap,r*2,r*7)
       box('#8b4937',x-r*.72,cap,r*.86,r*6.8)
       for(let n=0;n<3;n++)box(n===1?'#925337':'#f3c68a',x-r*1.1,cap+(.6+n*.29)*r,r*2.2,r*.27)
       oval('#f3b26d',x,cap,r,r*.35)
       if(j%2===0){
         box('#432633',x-.75*r,cap-2*r,1.5*r,r*2)
         box('#ffb34e',x-.53*r,cap-1.76*r,1.06*r,1.52*r)
         poly('#3a2326',x-r,cap-1.95*r,x,cap-2.8*r,x+r,cap-1.95*r)
         lamp(x,cap-r,r*.46)
       }
       last=[x,cap+r]
     }
   }
   // Gate at the end of the pier, above the waiting Sims.
   if(reveal>0&&(!camera||s.cast)){
     c.save()
     const span=w*.478*zoom,base=deck(.60),top=h*(camera? .072:.145-.08*(zoom-1)-.25*focus)
     const post=Math.min(w*.019,h*.017)*zoom
     c.globalAlpha=ease(.38,.95,reveal)
     for(const sign of [-1,1]){
       const x=centre+sign*span
       box('#502b28',x-post*.55,top,post*1.1,base-top)
       box('#b36939',x-post*.36,top,post*.42,base-top)
       for(let j=0;j<3;j++)box('#ffd383',x-.75*post,top+post*(1+j*.4),post*1.5,post*.25)
       lamp(x,top,post*.6)
       const n=portrait?6:14
       for(let i=0;i<n;i++){
         const point=u=>[x-sign*span*u,top+h*(.07*sin(PI*u)-u*.014)]
         const [x0,y0]=point(i/n),[x1,y1]=point((i+1)/n)
         line('#3f2423',post*.24,x0,y0,x1,y1)
         const wave=sin(time*3+i*1.6)
         poly(['#ffb938','#f25f34','#41c5b7','#fff2c3'][i%4],x0,y0,x1,y1,(x0+x1)/2+post*.45*wave,(y0+y1)/2+post*(2.88+.28*wave))
         if(i%2)lamp(x0,y0+post*.36,post*.33)
       }
     }
     c.translate(centre,top-h*.009)
     const unit=Math.min(w*.0026,h*.00112)*zoom
     c.scale(unit,unit);c.rotate(-.036)
     poly('#442733',-136,-26,137,-26,129,1,136,27,-135,27,-129,0)
     poly('#c77339',-129,-22,131,-22,122,1,130,21,-128,21,-122,0)
     box('#8e4125',-122,-17,244,36)
     c.textAlign='center';c.fillStyle='#ffefb5';c.font='30px Sim'
     c.fillText('GYÜLEKEZŐ',0,11,205)
     for(const sign of [-1,1])oval('#fec768',sign*111,0,3.8,3.8)
     c.restore()
   }
   if(evening)box('#24144145',0,deck(0),w,h)
   if(camera)return
   // Keep the centre aisle clear. Pull back to include only those already ashore.
   const actors=frame.firstElementChild.children,cols=portrait?4:6
   let startPose
   for(let i=0;i<actors.length-1;i++){
     const a=actors[i],sign=i%2?1:-1,row=Math.floor(i/(cols*2)),col=Math.floor(i/2)%cols
     const off=portrait? .161+col*.087+(row===1? .041:0):.127+col*.063+row*.027
     const x=centre+sign*w*(off*zoom+.54*(1-reveal)**2+focus*(.46-off)*.145)
     const y=eye+h*zoom*((portrait? .23:.307)+row*(portrait? .082-.022*focus:.1))
     const height=h*zoom*(portrait? .18+row*.028:.299+row*.071)*(1-(portrait? .238:.025)*focus)
     if(pair&&i===s.speakerIndex){
       startPose={x,y,height}
       continue
     }
     const response=sin(PI*ease(1.82+(i%5)*.11,2.6+(i%5)*.11,chat))
     const idle=sin(time*2.9+i*7)
     a.hidden=Math.abs(x-w*.5)>w*.5+height*.31
     if(!a.hidden){
       const hop=response*(s.value>0? .019:.005)*h
       place(a,x*ratio,(y-hop)*ratio,height*ratio*(1+.003*idle),sign*(-2+response*(s.value>0?-4:5))+idle*.6,sign*19)
     }
   }
   const lead=actors[actors.length-1],step=sin(PI*disembark)
   if(pair){
     // The first speaker steps out of their own row. The newcomer answers with
     // a nod or a recoil. The rest of the cast react in a short ripple.
     const speaker=actors[s.speakerIndex]
     const direction=s.speakerIndex%2?1:-1
     const move=ease(0,1.3,chat),answer=ease(1.7,2.4,chat),positive=s.value>0
     const reaction=sin(PI*answer),settle=ease(2.4,3.15,chat)
     const gap=w*(portrait? .156:.083)*(1+(positive?-.12:.21)*answer)
     const stridePower=sin(PI*move)
     for(const [a,first] of [[speaker,true],[lead,false]]){
       const sign=first?direction:-direction
       const x=mix(first?startPose.x:centre,centre+sign*gap,move)
       const y=mix(first?startPose.y:deck(1),h*(portrait? .816:.866),move)
       const height=mix(first?startPose.height:size(1),h*(portrait? .383:.51),move)
       const lean=first?-3*move+1.6*sin(chat*10)*move*(1-settle):positive?-4*reaction-2*settle:7*reaction+2*settle
       place(a,x*ratio,(y-(!first&&!positive?reaction*h*.012:0))*ratio,height*ratio,sign*lean,sign*move*(22+4*sin(chat*4)))
       stride(a,(chat+.12)*PI*3.85,stridePower,0,first?0:positive?-4*reaction:0)
       a.style.zIndex=first?'2':'1'
     }
     frame.dataset.phase='exchange'
     frame.style.setProperty('--speak',ease(.19,.62,chat))
     frame.style.setProperty('--meeting',move)
     frame.style.setProperty('--result',ease(2.03,2.45,chat))
     frame.style.setProperty('--moment',reaction)
     return
   }
   const effort=ease(1.38,1.85,beat)*(1-ease(6.84,7.39,beat))
   const phase=(beat-1.68)*2*PI/.8
   const x=mix(bx,centre,disembark),y=mix(by,deck(depth),disembark)-size(depth)*.046*step
   place(lead,x*ratio,y*ratio,size(depth)*ratio,-side*step*4,side*(15*(1-disembark)+8*reveal))
   stride(lead,phase,effort,step,.6*sin(time*3))
   frame.dataset.phase=beat<1.47?'boat':beat<2.38?'step':beat<7.39?'walk':'group'
   frame.style.setProperty('--fare',ease(.16,.86,beat)*(1-ease(5.74,6.28,beat)))
   frame.style.setProperty('--words',ease(1.28,1.98,beat)*(1-ease(5.81,6.35,beat)))
   frame.style.setProperty('--group',ease(6.38,6.95,beat))
 }
 return {art,exchange,mount,draw,actor,place,stride,ease,mix,measure}
})()
