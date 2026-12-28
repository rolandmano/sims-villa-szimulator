// Two canvases sandwich the regular Sim rig. Rebuild the field from the clock on every seek.
const paintFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {PI,sin,cos,min,max}=Math
 const ink='#20192c',cream='#ffebb9'
 const paint=['#ff5256','#14e6ef']
 const team=id=>Number(id>=11)
 const color=id=>live.teams[team(id)].color
 const outcome=r=>r.points<0?'Saját találat  −1':r.points?'Találat  +1':'Kitérés  ·  0'
 let c,W,H,X,z,t,small,still,stage,focus,speaker
 function local(x,y,k,fn){
   c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()
 }
 function path(fill,width,...p){
   c.beginPath();c.moveTo(...p.slice(0,2))
   for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
   if(width){c.strokeStyle=fill;c.lineWidth=width;c.lineCap=c.lineJoin='round';c.stroke()}
   else{c.fillStyle=fill;c.fill()}
 }
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function oval(x,y,a,b,col){
   c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);c.fillStyle=col;c.fill()
 }
 function glow(x,y,r,col){
   const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,col.slice(0,7)+'00')
   oval(x,y,r,r,f)
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v))
   return g
 }
 function fir(x,y,h,col){
   box(x-.021*h,y-h*.41,h*.042,h*.41,col)
   for(let j=0;j<4;j++){
     const a=h*(.082+.032*j),b=y-h+j*.17*h
     path(col,0,x,b,x-a,b+.356*h,x-.39*a,b+.323*h,x-.44*a,b+.36*h,x+a,b+.342*h)
   }
 }
 function trunk(x,y,k,shadow){
   local(x,y,k,()=>{
     path(shadow,0,-104,9,-53,-127,-73,-1460,31,-1460,45,-249,74,-35,153,16,27,0,-12,28)
     path('#db83475e',0,69,-37,35,-79,19,-590,19,-202,6,-336,24,-1040,46,-252)
     path('#271c32a4',0,-43,-620,-24,-200,-9,-433,-14,-44,-35,-16)
     for(let j=0;j<9;j++)path('#f998564d',6,10,-129*j-52,16,-129*j-97)
     path(shadow,0,-22,-523,-242,-752,-300,-893,-214,-763,-54,-657)
   })
 }
 function leaves(x,y,k){
   local(x,y,k,()=>{
     for(let n=0;n<11;n++){
       const a=n*.35-.2,r=64+32*(n%3)
       const u=r*cos(a),v=-r*sin(a)
       path(['#14424a','#1c6350','#498444'][n%3],0,0,0,u*.65-v*.16,v*.65+u*.16,u,v,u*.6+v*.16,v*.6-u*.16)
       path('#99ba514f',3,0,0,u*.78,v*.78)
     }
   })
 }
 function log(x,y,k){
   local(x,y,k,()=>{
     box(-172,-44,336,89,grad(-44,43,'#ffb960','#8b4632','#472031'))
     for(let i=0;i<5;i++)path('#44213496',6,-138,15*i-28,72+i*15,15*i-30)
     for(const [j,col] of [ink,'#efa65e','#af5833','#f6c074','#b35739'].entries())oval(-169,0,39-7*j,48-9*j,col)
   })
 }
 function tower(x,y,k){
   local(x,y,k,()=>{
     for(let d of [-1,1]){
       path('#3d2430',21,149*d,0,90*d,-459)
       path('#683133',13,102*d,-311,-131*d,-38)
     }
     box(-115,-465,230,123,'#382634')
     box(-94,-459,188,47,'#ffa34d')
     for(let i=0;i<4;i++)box(-132,-400+i*19,264,16,'#a55638')
     path('#482439',0,-177,-455,0,-557,177,-455)
     path('#dc6444',12,-178,-455,0,-557,178,-455)
     for(let d of [-1,1])path('#ed9651',8,d*34,-307,d*34,0)
     for(let i=0;i<10;i++)box(-40,-300+i*30,80,7,'#ffc471')
     box(0,-635,7,90,ink)
     path('#e3432e',0,4,-634,123,-606+9*sin(t*4),4,-578)
   })
 }
 function forest(zone,heat,scroll){
   const h=H*.56,sun=W*(heat?.31:.68)
   box(0,0,W,h+1,heat?grad(0,h,'#643456','#ff8155','#ffda7c'):grad(0,h,'#11799a','#7fe5db','#ffdd87'))
   glow(sun,h*.58,412*z,'#ffcd61d0');oval(sun,h*.58,89*z,89*z,'#fff5b4')
   for(let j=0;j<11;j++){
     const x=((j*.337*W+41*t)%(W*1.35))-W*.25,y=H*(.121+j%4*.063)
     path('#fff8d94a',0,x,y,x+103,y-5,x+164,y-24,x+207,y-19,x+250,y-5,x+390,y)
   }
   for(let j=-1;j<6;j++){
     const x=(j*.28+.11)*W-scroll*.09
     path(heat?'#94414d':'#487a86',0,x-W*.38,h,x,h*(.45+.19*sin(7*j)),x+W*.36,h)
   }
   for(let l=0;l<3;l++){
     const step=(29+25*l)*z
     for(let i=-1;i<W/step+13;i++)fir(i*step-scroll*(l+1)*.18,h+1,
       (.11+.068*l+.1*sin(i*8+l))*H,(heat?['#77314c','#502c45','#29263d']:['#387477','#19565a','#103c46'])[l])
   }
   box(0,h,W,H-h,grad(h,H,heat?'#bd6744':'#7f9b49','#cb8145','#562a38'))
   if(zone===0){
     path('#fff4ba',0,0,h,W,h,W,h*1.17,W*.58,h*1.124,W*.24,h*1.19,0,h*1.16)
     path(heat?'#ec8460':'#39adae',0,0,h,W,h,W,h*1.16,W*.58,h*1.114,W*.24,h*1.176,0,h*1.15)
     for(let j=0;j<50;j++)box((j*111+14*t)%W,h+H*(.012+.05*(j%11)/11),35*z,3,'#fff6b8bf')
   }
   if(zone===1)for(let i=0;i<3;i++)for(let j=0;j<=2-i;j++)log(W*(.42+.18*j+.09*i)-scroll*.29,H*.603-56*z*i,.61*z)
   if(zone===2)tower(.54*W-scroll*.36,H*.61,.78*z)
   for(let j=0;j<86;j++){
     const x=(W+W*(j*.618%1)-scroll*.6)%W,y=H*(.67+.343*(j*.373%1))
     oval(x,y,(7+j%7*10)*z,(3+j%3)*z,j%3?'#511d2e35':'#ffce754f')
   }
   trunk(-scroll*.47+68*z,H*.806,z*1.25,'#3b2433')
   trunk(W*1.03-scroll*.33,H*.747,z,'#3d2334')
   for(let d of [-1,1])for(let i=0;i<6;i++)leaves(X+d*(X-65*i*z)+d*12*sin(t),H*(.654+.028*cos(i)),.84*z)
   for(let j=0;j<6;j++){
     const x=W*(.06+j*.225)
     path('#ffe88014',0,x,0,x+78*z,0,x-H*.459,H*.9,x-H*.69,H*.9)
   }
   for(let j=0;j<58;j++){
     const x=(W+j*73+32*sin(t+j)-scroll*.3)%W,y=H*(.43+.263*cos(t*.62+j*5.2))
     oval(x,y,4*z,2*z,'#ffeca68a')
   }
 }
 // Antlers, goggles and bibs attach to the same torso that carries the Sim photo.
 function kit(deer,k){
   const branch='<path d="M119 28 Q80 8 68 -27 L64 -62 M73 -14 L39 -32 23 -67 M91 7 L99 -30 91 -49"/>'
   const rack=branch+'<g transform="translate(300 0) scale(-1 1)">'+branch+'</g>'
   return '<svg class="paintKit" viewBox="0 0 300 300" aria-hidden="true" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+
     (deer?'<g stroke-width="21">'+rack+'</g><g stroke="#ffb859" stroke-width="12">'+rack+'</g>':'')+
     '<g transform="translate(30 -11) scale(.8 .83)"><path stroke-width="4" fill="'+paint[k]+'" d="M95 53 Q93 15 150 14 Q207 15 205 53 L194 56 Q150 35 106 56Z"/>'+
     '<path stroke-width="3" fill="#84edff27" d="M99 62 Q150 51 201 62 L196 90 Q181 103 166 96 L150 86 135 96 Q119 103 104 90Z"/>'+
     '<path stroke-width="3" stroke="#fffa" d="M111 73L120 65M121 81L137 65M178 81L191 68"/></g>'+
     '<g transform="translate(36 57) scale(.76 .73)"><path stroke-width="5" fill="'+live.teams[k].color+'" d="M86 147 L120 136 150 163 180 136 214 147 200 213 211 276 89 276 100 213Z"/>'+
     '<circle cx="150" cy="210" r="36" fill="'+ink+'"/><circle cx="150" cy="210" r="26" fill="'+paint[k]+'"/><circle cx="150" cy="210" r="13" fill="'+cream+'"/></g></svg>'
 }
 function pose(id,x,y,h,lean,run,bob=0){
   const node=stage.actors.get(id),scale=stage.clientWidth/W
   place(node,x*scale,y*scale,h*scale,lean,-lean*.7)
   stride(node,t*12+id,still?0:run,0,bob)
   node.classList.toggle('speaks',speaker===id)
   if(speaker===id)focus={x:x+h*lean*.017,y:y-h}
   return {x:x+h*lean*.0096,y:y-h*(.562+.00625*bob)}
 }
 function lineup(s){
   const {hunters,deer}=s
   for(const k of [0,1]){
     const left=small?.08:.055
     for(const [row,group] of [hunters[k],deer[k]].entries()){
       const n=group.length
       for(const [i,id] of group.entries()){
         const y=small?.445+k*.289+row*.191:.645+row*.286
         const tile=small?.84:.417
         const x=small?left+(i+.5)*tile/n:k*.5+left+(i+.5)*tile/n
         const h=min(H*(small?.18:.314+row*.067),W*tile/n*2.6)
         const walk=1-ease(i*.18,i*.18+2.7,t)
         pose(id,W*(x+(k?1:-1)*.21*walk),H*y,h*(1-.18*walk),2*sin(t*2+i),walk)
       }
     }
   }
 }
 function splat(x,y,k,tone,age){
   if(age<0)return
   local(x,y,k,()=>{
     if(!still)c.scale(.27+.73*ease(0,.12,age),.27+.73*ease(0,.12,age))
     const points=[]
     for(let j=0;j<36;j++){
       const a=j*PI/18,r=(j%2?54:25)*(1+.32*sin(37*j))
       points.push(r*cos(a),r*sin(a))
     }
     path(ink,7,...points);path(tone,0,...points)
     oval(0,1,39,34,tone);oval(-9,-17,13,6,'#ffffffaa')
     for(let j=0;j<4;j++)oval(j*11-16,27+j,4,34*ease(0,1.3,age)*(1+.35*sin(j)),tone)
     if(!still&&age<.76)for(let i=0;i<31;i++){
       const a=i*2.41,d=(75+i%5*60)*ease(0,.76,age)
       oval(cos(a)*d,sin(a)*d+age*age*230,(6+i%6)*(1-age),7*(1-age),tone)
     }
   })
 }
 function blind(x,y,k,d,tone,kick){
   local(x,y,k,()=>{
     c.scale(d,1)
     for(const i of [-1,1])box(i*123-13,18,26,268,ink)
     for(let j=0;j<4;j++){
       const left=-157+7*sin(j*8),top=j*54
       box(left,top,313,54,ink)
       box(left+3,top,307,47,grad(top,top+47,'#d68a46','#71332c'))
       box(left+20,top+23,200+j*13,5,'#67312b99')
       for(const i of [-1,1])oval(i*126,top+17,5,5,ink)
     }
     box(-29,0,58,98,tone)
     path(cream,8,-17,27,0,41,17,27)
     path(cream,8,-17,53,0,67,17,53)
     // Pivot fixed to the hunting blind, no extra arms.
     box(61,-57,19,58,ink)
     c.translate(-kick*26,-58)
     box(12,-18,204,36,ink)
     box(13,-9,195,9,'#667579')
     box(33,-26,86,47,ink)
     box(41,-20,74,26,tone)
     box(76,-63,12,43,ink)
     oval(77,-67,53,23,ink);oval(77,-70,44,14,tone)
     for(let i=0;i<4;i++)box(164+i*13,-19,7,37,tone)
     box(206,-22,14,44,ink)
     glow(222,0,90*kick+.1,cream+'aa')
   })
 }
 function runScene(s,u){
   const {shooter,runner,mate,k,target,points,index}=s.run
   const d=index%2?-1:1,flip=f=>W*(d>0?f:1-f)
   const age=u-3.85
   const approach=ease(.4,3.8,t),zoom=ease(4,6.65,t),kick=still?0:ease(3.13,3.21,u)*(1-ease(3.22,3.68,u))
   const size=min(H*.518,W*.647),x=flip(.155-.056*zoom),y=H*(small?.672:.874)
   pose(shooter,x,y,size,3*d*sin(t*2)-6*d*kick,0)
   const height=min(H*.473,W*.565)
   const actors=[target===mate?runner:mate,target]
   let impact
   for(const [j,id] of actors.entries()){
     const near=j===1,hit=near&&points!==0
     const recoil=hit&&!still?sin(PI*ease(3.85,4.62,u)):0
     const evade=near&&!points&&!still?ease(2.84,3.71,u)-ease(4.02,4.84,u):0
     const leap=index%3===0?evade:0
     const dodge=evade-leap
     const move=near?approach:ease(0,5,t)
     const px=near?flip(.94-.221*move-.085*zoom+.07*dodge):flip(.44+.47*move)
     const py=H*(near?.89:small?.553:.685)-leap*height*.246
     const h=height*(near?.84+.16*move+.16*zoom-.33*dodge:.59)
     const step=1-ease(near?3.4:4,near?4.1:5,t)
     const pos=pose(id,px,py,h,d*(-9*step+15*dodge-14*recoil-11*leap+1.6*sin(t*3)),step,9*recoil)
     if(near)impact=hit?pos:{x:flip(.573),y:H*.602}
   }
   const kScale=size/480
   const top=y-size*.447
   blind(x,top,kScale,d,paint[k],kick)
   const wood=flip(.573)
   if(!points){
     for(const j of [0,1,2])log(wood+112*z,H*.61+j*54*z,.67*z)
   }
   const startX=x+d*219*kScale,startY=top-58*kScale
   const f=min(1,max(0,(u-3.18)/.67))
   if(f>0&&f<1&&!still){
     const paintX=mix(startX,impact.x,f),paintY=mix(startY,impact.y,f)-sin(f*PI)*H*.049
     path(cream,6*z,paintX-64*d*z,paintY,paintX,paintY)
     glow(paintX,paintY,47*z,paint[k]+'ba')
     oval(paintX,paintY,16*z,14*z,ink);oval(paintX,paintY,13*z,11*z,paint[k])
     oval(paintX,paintY-5*z,6*z,3*z,cream)
   }
   splat(impact.x,impact.y,height/506,paint[k],age)
   if(s.hunt==='replay'){
     const x=impact.x,y=impact.y,r=height*.284
     c.strokeStyle=cream;c.lineWidth=4*z
     c.beginPath();c.arc(x,y,r,0,PI*2);c.stroke()
     for(let i=0;i<4;i++){
       const a=PI*i/2
       path(cream,5*z,x+r*.85*cos(a),y+r*.85*sin(a),x+r*1.17*cos(a),y+r*1.17*sin(a))
     }
   }
 }
 function woodpecker(s){
   const x=W*.48,y=H*(small?.51:.456),scale=min(H/965,W/1100)
   trunk(x,y+330*scale,scale,'#512537')
   const tap=max(...[1.32,1.66,4.35,4.69].map(at=>1-ease(0,.15,Math.abs(t-at))))
   local(x+47*scale,y,scale,()=>{
     path(ink,0,45,19,91,31,174,166,86,115)
     for(const i of [0,1])path('#ffb655',9,79,43+32*i,9,38+32*i)
     oval(79,24,49,81,ink)
     oval(62,34,32,55,cream)
     path(ink,0,79,-22,125,-14,149,97,96,59)
     path(cream,7,103,7,125,48)
     c.translate(101-31*tap,-61+8*tap)
     c.rotate(.05-.14*tap)
     path('#ffac38',0,-27,-6,-91,3,-28,13)
     oval(0,0,46,43,ink)
     path('#ef3831',0,-40,-18,-21,-48,42,-64,21,-45,60,-47,34,-13)
     oval(-15,-4,18,18,cream);oval(-21,-6,9,9,ink)
     if(tap>.46)for(const d of [-1,1])path(cream,6,-93,d*14,-113,d*39)
   })
   for(const [j,id] of s.people.entries()){
     const side=j?1:-1
     pose(id,W*(.5+side*(.274+.13*(1-ease(0,2,t)))),H*.93,min(H*.524,W*.52),side*(4+2*sin(3*t)),1-ease(0,2,t))
   }
 }
 function tie(s,u){
   for(const [k,id] of s.duel.reps.entries()){
     const x=W*(k?.73:.27),y=H*(small?.492:.473),r=min(H*.136,W*.179)
     const tone=paint[k],age=u-3.85
     const aim=x+(k?1:-1)*r*(10.5-s.duel.rings[k])*.1
     pose(id,x+(k?1:-1)*min(W*.146,r*1.63),H*.925,r*2.55,2*sin(t*3),0)
     box(x-r*.09,y,r*.18,r*2.17,ink)
     for(let i=10;i>0;i--)oval(x,y,i*r*.1,i*r*.1,i%2?cream:i>4?ink:'#ba4b32')
     if(!still&&u>3.18&&u<3.85){
       const f=(u-3.18)/.67
       oval(mix(X,aim,f),mix(H,y,f),r*.19,r*.19,tone)
     }
     splat(aim,y,r/322,tone,age)
   }
 }
 function mount(s,root){
   stage=root;el('mark').hidden=true
   root.className='cinematic paintScene'
   const proof=s.hunt==='proof'
   const hunters=s.hunters?.flat()||s.duel?.reps||[s.run?.shooter]
   root.classList.toggle('woodpecker',proof)
   root.innerHTML='<canvas id="set"></canvas><div class="fieldLens"><div class="jettyCast">'+
     s.people.map(i=>actor(catalog.cast[i])).join('')+'</div></div><canvas class="paintFx"></canvas>'+
     '<div class="fieldFade"></div><h1 class="fieldTag"><b>'+esc(proof?'Az erdőben':s.hunt==='replay'?'Lassítás':s.duel?'Ráadás':(s.heat+1)+'. menet')+'</b>'+esc(s.hunt==='replay'?s.headline:s.label)+'</h1>'+
     '<div class="paintScore">'+live.teams.map((tm,k)=>'<div style="--ink:'+paint[k]+'">'+emblem(tm)+'<span>'+esc(tm.name)+'</span><b></b></div>').join('')+'</div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="hitCall"></div>'
   const lens=root.querySelector('.fieldLens')
   pierArrival.mount(lens,s)
   root.actors=new Map(s.people.map((id,j)=>{
     const n=lens.firstElementChild.children[j]
     if(!proof)n.querySelector('.is-torso').insertAdjacentHTML('beforeend',kit(!hunters.includes(id),team(id)))
     n.style.zIndex=s.run?.target===id?2:1
     n.dataset.role=hunters.includes(id)?'hunter':'deer'
     return [id,n]
   }))
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const back=el('set'),fx=stage.querySelector('.paintFx')
   lake.fit(back)
   if(fx.width!==back.width||fx.height!==back.height){fx.width=back.width;fx.height=back.height}
   H=900;W=H*back.width/back.height;X=W/2;small=W<H*1.15
   z=min(1,W/1420);still=reduced.matches
   const replay=s.hunt==='replay',u=replay?2.91+time*.41:time
   const line=s.lines[Math.floor(time/4)]
   speaker=line?.[0];focus=null
   t=still?4.6:u
   const scale=back.height/H
   c=back.getContext('2d');c.save();c.scale(scale,scale)
   forest(s.run?.zone??2,s.heat||s.duel,still?0:243*ease(0,6,t))
   c.restore()
   c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,H)
   if(replay){
     const d=s.run.index%2?-1:1,zoom=still?1:1+.45*ease(.24,2.4,time)
     for(const layer of [back,stage.querySelector('.fieldLens'),fx]){
       layer.style.transformOrigin=(50+d*22)+'% 61%'
       layer.style.transform='scale('+zoom+')'
     }
   }
   if(s.hunt==='proof')woodpecker(s)
   else if(s.run)runScene(s,u)
   else if(s.duel)tie(s,u)
   else lineup(s)
   for(const d of [-1,1])for(let i=0;i<5;i++){
     leaves(X+d*(X-65*i*z)+14*z*sin(t*.71+i),H*(1.03+.04*sin(i)),(1.71-i*.23)*z)
   }
   c.restore()
   const bubble=stage.querySelector('.lifeTalk')
   bubble.hidden=!line||s.broll
   if(!bubble.hidden){
     bubble.style.setProperty('--source',100*focus.x/W+'cqw')
     bubble.style.setProperty('--speaker',color(speaker))
     bubble.style.top=(small?8:11)+'%'
     const beat=Math.floor(time/4)
     if(bubble.dataset.beat!==String(beat)){
       bubble.dataset.beat=beat
       bubble.querySelector('h1').textContent=catalog.cast[speaker].name
       bubble.querySelector('p').textContent=line[1]
     }
   }
   const landed=u>=3.85,board=s.run?(landed||replay?s.run.after:s.run.before):s.board
   stage.dataset.phase=landed?'landed':'ready'
   stage.querySelectorAll('.paintScore b').forEach((el,k)=>{
     if(el.textContent!==String(board[k]))el.textContent=board[k]
   })
   const call=stage.querySelector('.hitCall')
   call.hidden=!!(s.run||s.duel)&&!landed
   const result=s.run?outcome(s.run):s.duel?'Céllövészet · '+s.duel.rings.join(' : '):s.headline
   call.style.setProperty('--ink',s.run?paint[s.run.k]:cream)
   if(call.textContent!==result)call.textContent=result
   if(!s.broll&&s.hunt==='run'&&stage.dataset.record!==String(landed)){
     stage.dataset.record=landed
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const rows=[]
   shots.slice(0,index+1).forEach((s,i)=>{
     if(s.hunt!=='run'||i===index&&time<3.85)return
     const r=s.run
     rows.unshift('<button data-cut="'+i+'">'+avatar(catalog.cast[r.shooter])+avatar(catalog.cast[r.target])+
       '<span><b>'+person(r.shooter)+' → '+person(r.target)+'</b><br>'+outcome(r)+'</span><strong>'+r.after.join(' : ')+'</strong></button>')
   })
   el('journal').innerHTML='<h3>Találatok · '+rows.length+'</h3>'+rows.join('')
 }
 function report(g){
   return '<details class="matchReport paintReport"><summary>Szarvasvadászat · Egyéni eredmények</summary><div>'+g.groups.map((group,k)=>
     '<table><caption>'+esc(live.teams[k].name)+' · '+g.totals[k]+' pont</caption><thead><tr><th>Sim</th><th>Lövés</th><th>Találat</th><th>Saját</th><th>Kitérés</th></tr></thead><tbody>'+
     group.map(id=>{
       const p=g.stats[id]
       return '<tr><th>'+person(id)+'</th><td>'+p.shots+'</td><td>'+p.hits+'</td><td>'+p.own+'</td><td>'+p.dodges+'</td></tr>'
     }).join('')+'</tbody></table>').join('')+'</div></details>'
 }
 return {mount,draw,journal,report}
})()
