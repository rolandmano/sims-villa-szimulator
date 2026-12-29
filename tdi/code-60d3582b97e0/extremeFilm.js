// The same trajectories drive normal playback, slow motion and next week's recap.
const extremeFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#28182b',paper='#fff1c8',gold='#ffbc55'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,H,t,small,still,stage,speaker,tone,scale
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

 function pine(x,y,k,color){
   at(x,y,k,()=>{
     box(-4,-100,8,105,color)
     for(let j=0;j<4;j++)path(color,0,0,-184+j*33,-22-j*7,-105+j*31,2,-117+j*31,26+j*6,-101+j*31)
   })
 }


 function backdrop(mode){
   const dusk=mode==='ski',night=mode==='flags',park=mode==='pipe'
   const pal=night?['#090e26','#3e3063','#e68573']:dusk?['#533777','#f77958','#ffcd70']:park?['#135e96','#40c1d5','#ffeda9']:['#164a8e','#55bcdc','#fff6bd']
   box(0,0,W,H,grad(0,640,...pal))
   if(night)for(let i=0;i<130;i++)oval(W*(i*.613%1),(i*173)%395,1.3,1.7,'#fff6cabf')
   const x=W*(night?.5:dusk?.34:.69),y=night?291:dusk?397:248
   glow(x,y,302,'#ffec9988');oval(x,y,93,93,night?'#ffecca':'#fff4bf')
   for(let j=0;j<12;j++){
     const a=((j*.567%1)*(W+544)+t*(night?4:mode==='chute'?43:14))%(W+544)-284,b=90+j*141%358
     path(night?'#ffcdaf27':'#fffee479',0,a-172,b,a-49,b-14,a-25,b-36,a+48,b-44,a+92,b-17,a+197,b)
     box(a-102,b+9,140,4,'#fff5cd50')
   }
   for(let j=0;j<3;j++){
     const shades=night?['#664165','#412f53','#241f41']:dusk?['#dd7652','#ad5146','#592e42']:['#679aa3','#41758a','#21495f']
     for(let i=0;i<9;i++){
       const a=i*.146*W-53-(j+1)*t*2,b=251+88*j+59*sin(31*i+j*7)
       path(shades[j],0,a-W*.19,570,a,b,a+W*.15,570)
       path('#18203550',0,a,b,a-16,b+86,a+32,b+53,a+7,570,a+W*.15,570)
     }
   }
   for(let j=0;j<83;j++)pine(j*W/80,566,.22+.56*(1+sin(j*3.86))*(.21+Math.abs(j-40)/30),night?'#101930':'#123844')
   box(0,554,W,355,night?grad(554,900,'#8e5370','#382e54','#0b1830'):dusk?grad(554,900,'#f59462','#4d7890','#162647'):grad(554,900,'#59cbd3','#19779a','#123856'))
   for(let i=0;i<214;i++){
     const a=(i*.618*W+(dusk?27:13)*t)%W,b=555+i*1.63
     box(a,b,13+17*(1+sin(7*i)),2+sin(t+i),Math.abs(x-a)<91+i*.57?'#fff5aa8b':'#8de6ed52')
   }
   for(let j=0;j<6;j++){
     const a=.063*W+25*t+j*53,b=215+27*sin(j*7+t*.47)
     path('#1c2338',3,a-11,b-6*sin(j+4*t),a,b+5,a+11,b-6*sin(j+4*t))
   }
 }
 function deck(x,y,w){
   box(x,y,w,208,'#381e30')
   for(let i=0;i<7;i++){
     box(x,y+30*i,w,25,i%2?'#864231':'#9e5632')
     box(x,y+30*i,w,5,'#df8a52')
     for(const a of [x+14,x+w-14])oval(a,y+13+30*i,4,4,ink)
   }
   box(x-8,y-7,w+16,14,gold,4)
 }
 function pose(id,x,y,h,lean,gait=0,turn=0,lift=0){
   const n=stage.sportCast.get(id),px=stage.clientWidth/W
   place(n,x*px,y*px,h*px,lean,turn)
   stride(n,11*t,gait,lift,still?0:.36*sin(t*4))
   n.classList.toggle('speaks',speaker===id)
 }
 function witness(id,left){
   const x=W*(left?.113:.891),h=min(334,W*.364),w=W*.195
   deck(x-w/2,777,w)
   pose(id,x,775,h,(left?2:-2)+1.4*sin(3*t),0,left?-11:11)
   box(x-w/2,777,w,9,tone)
   for(let j=0;j<5;j++){
     const dx=x+(j-2)*w*.17
     glow(dx,803,31,'#ffb54bab');oval(dx,803,6,6,paper)
   }
   return x
 }
 function jet(x,y,k){
   at(x,y,k,()=>{
     path(ink,0,-317,-99,-241,-95,-165,-25,146,-38,232,4,251,54,190,88,-31,90,-269,21)
     path('#f7e7b5',0,-306,-91,-242,-85,-171,-16,146,-31,224,10,242,49,188,77,-31,82,-260,15)
     path('#df4528',0,-306,-90,-244,-85,-167,-9,-281,-20)
     path('#e8582c',0,-238,9,242,28,246,52,55,43)
     path('#25485c',0,111,-26,140,-27,207,5,111,3)
     box(-76,-18,83,98,ink,8)
     box(-66,-10,62,81,'#384657',4)
     for(const a of [-143,34,72])oval(a,2,12,16,'#194966')
     path('#bd472a',0,7,-24,-133,-92,-50,-115,115,-27)
     path('#ffb438',0,6,-31,-84,-84,-47,-94,83,-31)
     box(235,11,29,25,ink,6)
     oval(263,22,10,93,'#fff9dc6e')
     path(ink,8,263,22-91*sin(47*t),263,22+91*sin(47*t))
     for(const a of [-27,137]){
       path(ink,7,a,80,a,105);oval(a,110,18,18,ink);oval(a,110,8,8,'#aaa9a1')
     }
   })
 }
 function parachute(x,y,h,angle,open){
   if(open<=.001)return
   const wx=x+.43*h*sin(angle*PI/180),wy=y-.43*h*cos(angle*PI/180)
   const top=y-1.42*h,l=h*.903*open
   for(let j=-3;j<=3;j++){
     const a=x+l*j/3,b=top+44*(j/3)**2
     path('#37293c',4,a,b,wx+Math.sign(j)*h*.092,wy)
     path('#fff6de',1.8,a,b,wx+Math.sign(j)*h*.092,wy)
   }
   at(x,top,l/178,()=>{
     for(let j=0;j<6;j++){
       const a=(j-3)*60,b=a+60,base=v=>(v/180)**2*45
       c.beginPath();c.moveTo(a,base(a));c.quadraticCurveTo(a+30,base(a+30)-27,b,base(b))
       c.lineTo(b*.69,-96+base(b)*1.32)
       c.quadraticCurveTo((a+30)*.69,-120+base(a+30)*1.32,a*.69,-96+base(a)*1.32)
       c.closePath();c.fillStyle=j%2===0?tone:paper;c.fill()
       c.strokeStyle=ink;c.lineWidth=4;c.stroke()
       path('#40243535',0,a,base(a),b,base(b),b*.69,-92+base(b)*1.32)
     }
   })
   box(wx-h*.097,wy-5,h*.194,10,ink,4)
   box(wx-6,wy-6,12,12,gold,2)
 }
 function chute(r){
   const cx=.41*W,k=min(1,W/1310),y=735
   const radius=min(.306*W,354)
   const offset=(r.metric/550)*radius*(r.slot%2?-1:1)
   deck(cx-radius-9,y+8,radius*2+18)
   for(let i=11;i>0;i--)oval(cx,y,radius*i/11,76*i/11,i===1?gold:i%2?'#ce3929':paper)
   for(const sign of [-1,1]){
     const px=cx+sign*radius
     path(ink,5,px,y,px,y-164)
     if(sign<0)path(tone,0,px,y-161,px+sign*54*k,y-142+sin(5*t)*8,px,y-121)
     else{
       // A striped windsock swings as the jumper drifts back across the target.
       const end=Math.cos(1.85*t),span=86*k*end
       const edge=(u,side)=>[px+u*span,y-146+u*(31-26*Math.abs(end)+7*sin(6*t+u*3))+side*(16-8*u)]
       for(let j=0;j<5;j++)path(j%2?paper:'#ed4931',0,...edge(j/5,-1),...edge((j+1)/5,-1),...edge((j+1)/5,1),...edge(j/5,1))
       oval(px,y-146,4,16,paper)
     }
   }
   const exit=ease(1.7,3.8,t),open=ease(3.5,4.52,t),land=ease(11.6,12.25,t)
   const u=min(1,max(0,(t-4)/8))
   const h=min(119+82*ease(4.5,11.8,t),W*.236)*(1+.17*land)
   const planeX=W*(.18+.09*min(t,2)+.32*max(0,t-2))
   const planeY=309+14*sin(t)
   jet(planeX,planeY,min(1,W/850))
   const x=mix(min(W*.36,planeX)-27*k,cx+offset,u)+sin(PI*u)*.069*W*sin(t*1.85)
   const feet=mix(planeY+57,511,exit)+u*224+8*sin(PI*u)*cos(t*3)
   const lean=exit*(1-open)*-28+sin(3*t)*9*open*(1-land)
   oval(cx+offset,y,13+30*u,8,'#2717256e')
   pose(r.id,x,feet,h*(.95+.05*exit),lean,.45*exit*(1-land),0,.3*(1-land))
   return {x,front:()=>{
     parachute(x,feet,h,lean,open*(1-ease(11.9,13.4,t)))
     if(t>=12){
       glow(cx+offset,y,75,gold+'c0');oval(cx+offset,y,9,6,gold)
       for(let j=0;j<4;j++)path(ink,3,cx+offset-13+j*8,y+12,cx+offset-13+j*8,y+29)
     }
   }}
 }
 function skateboard(x,y,k,angle,flip){
   at(x,y,k,()=>{
     c.rotate(angle)
     c.scale(1,cos(2*PI*flip))
     for(const a of [-53,53]){
       oval(a,13,13,13,ink);oval(a,13,8,8,gold);oval(a,13,3,3,ink)
     }
     path(ink,18,-88,-9,-72,0,71,0,89,-10)
     path(tone,9,-88,-9,-72,0,71,0,89,-10)
   })
 }
 function halfpipe(r){
   const l=.282*W,w=.645*W,base=783,depth=174
   const curve=u=>base-depth*(2*u-1)**2
   for(let j=0;j<=42;j++){
     const a=j/43,b=(j+1)/43,x=l+w*a,end=l+w*b
     path(j%2?'#a25237':'#aa593b',0,x,curve(a),end+2,curve(b),end+2,905,x,905)
     path('#392334',13,x,curve(a),end,curve(b))
     path('#fbb557',6,x,curve(a),end,curve(b))
     if(j%4===0)path('#672e2d',3,x,curve(a)+9,x-26*(1-a*2),920)
   }
   for(const a of [l,l+w]){
     box(a-33,601,66,300,'#512942');box(a-37,592,74,14,'#ebe1af')
     for(let i=0;i<7;i++)path(i%2?tone:gold,8,a-19,640+30*i,a,627+30*i,a+19,640+30*i)
   }
   const air=max(0,min(1,(t-6.75)/4.92)),jump=4*air*(1-air)
   const u=t<6.75?.5-.436*cos(3*PI*t/6.75):t<11.67?.936-.236*air:.7-.39*ease(11.67,14.4,t)
   const x=l+w*u,y=curve(u)-17-243*jump,angle=Math.atan((1-2*u)*4*depth/w)
   const shake=r.slip?sin((t-11.65)*10)*ease(11.55,11.86,t)*(1-ease(11.8,13.6,t)):0
   const h=min(276,W*.272)*(1-.18*jump)
   const spin=r.trick>=4?air*360:0
   const lean=angle*25*(1-jump)+shake*24-18*jump
   pose(r.id,x,y,h,lean,0,spin,.34*jump)
   return {x,front:()=>{
     skateboard(x,y+9+jump*33,h/262,angle*(1-jump)+shake*.42,air*(r.trick>3?2:1))
     if(shake)for(let j=0;j<18;j++)path(gold,3,x-62-j*6,y+sin(j*3)*12,x-41-j*6,y+sin(j*3)*12-6)
   }}
 }
 function spray(x,y,k,amount){
   for(let j=0;j<68;j++){
     const phase=(j*.618+t*1.6)%1,spread=phase*k*(1+sin(j*3.1)*.49)
     const px=x-spread*154,py=y-k*phase*(1-phase)*(190+169*cos(4.5*j))*amount
     oval(px,py,4+4*phase,2+3*phase,j%3?'#d9fcffbe':'#68dceb')
   }
 }
 function boat(x,y,k){
   at(x,y,k,()=>{
     path(ink,0,-103,0,-128,-59,24,-59,54,-38,136,-52,94,0)
     path(paper,0,-98,-7,-118,-52,21,-52,53,-30,124,-44,93,-7)
     path('#db4231',0,-110,-32,37,-25,115,-32,102,-15,-103,-14)
     path(ink,0,-12,-51,-25,-103,24,-91,59,-42)
     path('#58bfd1',0,-7,-56,-18,-95,23,-84,48,-49)
     box(-143,-55,39,48,ink,8)
     path(ink,5,-91,-51,-91,-138)
     path(tone,0,-90,-136,-148,-119+8*sin(7*t),-90,-100)
     for(const a of [-75,-48,-21])oval(a,-44,6,6,ink)
   })
 }
 function ski(r){
   const h=min(258,W*.227),k=h/256
   const age=min(1,max(0,(t-6.86)/4.99)),u=ease(0,6.86,t)
   const splash=max(0,1-Math.abs(12.12-t)*1.6)
   const ramp=.304*W
   const distance=(.063+.4*r.metric/20)*W
   const x=mix(.092*W,ramp,u)+age*distance+.036*W*ease(11.9,14.2,t)
   const start=737-129*ease(4.46,6.86,t)
   const y=mix(start,737,age)-4*age*(1-age)*(126+r.raw*9)+9*sin(t*5)*(1-u)+18*splash
   const lean=12-20*sin(PI*age)+(r.slip?28:10)*splash
   const bowX=W*(.38+.554*t/12),bowY=605+sin(5*t)*5
   spray(bowX-69*k,bowY,k*.58,.56)
   boat(bowX,bowY,k*.62)
   if(t<6.86){
     const beltX=x+h*.427*sin(lean*PI/180)
     path(ink,6,beltX,y-h*.42,bowX-60*k,bowY-14)
     path(gold,3,beltX,y-h*.42,bowX-60*k,bowY-14)
   }
   for(let j=0;j<=10;j++){
     const dx=ramp+W*(.063+.04*j),dy=744+3*sin(6*t+j)
     oval(dx,dy,13*k,6*k,'#47283988')
     oval(dx,dy-9*k,8*k,13*k,j%5===0?gold:'#ee482c')
     box(dx-8*k,dy-13*k,16*k,5*k,paper)
   }
   path(ink,0,W*.237,756,ramp+6,599,ramp+6,757)
   path(tone,0,W*.237,752,ramp,609,ramp,752)
   path(paper,8,W*.237,744,ramp,608)
   for(let i=0;i<3;i++)path(ink,4,ramp-19,728-i*26,ramp-10,716-i*26,ramp-4,728-i*26)
   pose(r.id,x,y,h,lean,0,0,.2*sin(PI*age))
   return {x,front:()=>{
     at(x,y,k,()=>{
       c.rotate(-.27*sin(PI*age)-.47*ease(4.5,6.8,t)*(1-ease(6.88,7.88,t)))
       for(const a of [-7,6]){
         path(ink,13,-68,a,51,a,77,a-16);path(a<0?tone:gold,6,-68,a,51,a,77,a-16)
       }
     })
     if(t<4.64||age===1)spray(x,y,k,.53+splash*1.62)
   }}
 }
 function flags(knot){
   backdrop('flags')
   const drop=ease(.93,5.12,t),k=min(1,W/1050)
   deck(W*.156,754,W*.688)
   for(let j=0;j<2;j++){
     const x=W*(j?.717:.283)
     box(x-8,161,16,608,ink,5);box(x-5,165,5,595,'#c28651')
     oval(x,157,15,15,ink);oval(x,153,11,11,gold)
     path('#deb872',3,x+14,175,x+18+4*sin(3*t),645,x+8,727)
     if(drop<1)at(x,192+drop*545,k*(1-ease(.84,1,drop)),()=>{
       if(j)c.scale(-1,1)
       const f=sin(3*t+j)*14
       path(ink,0,6,0,118,-14,212,f,187,59+f,217,129+f,109,112,6,131)
       path(live.teams[j].color,0,9,6,117,-9,204,6+f,180,60+f,207,122+f,109,106,9,125)
       pine(92,100,.46,ink)
       if(knot===j){
         const y=114+f
         path(ink,14,194,y,202,y+24,192,y+39)
         path(gold,8,194,y,202,y+24,192,y+39)
         path(ink,12,190,y,221,y+17)
         path(paper,6,190,y,221,y+17)
         oval(197,y+6,15,12,ink)
         oval(197,y+6,11,8,gold)
         path(paper,4,191,y+11,202,y+1)
       }
     })
     glow(x,720,101,'#ffa035bc');box(x-24,700,48,51,ink,6);box(x-15,704,30,39,'#ffb94b',5)
   }
   for(let i=0;i<25;i++)glow(W*(.618*i%1),559+134*sin(t*.4+31*i),6,'#ffeaa4b4')
   const end=stage.querySelector('.sportEnd')
   end.style.opacity=still?1:ease(6.9,8.35,t)*(1-ease(12.4,14,t))
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   root.className='cinematic extremeScene'
   if(s.stunt==='flags'){
     root.innerHTML='<canvas id="set"></canvas><div class="sportShade"></div><div class="sportEnd"><small>Wawanakwa · Éjfél</small><h1>Tízen maradtak</h1></div>'
     return true
   }
   const replay=s.stunt==='replay',r=s.run,ids=[r.id,replay?'host':r.buddy]
   root.style.setProperty('--flag',live.teams[r.k].color)
   root.innerHTML='<canvas id="set"></canvas><div class="sportLens"><div class="jettyCast">'+ids.map(id=>actor(sim(id))).join('')+
     '</div></div><canvas class="sportFx"></canvas><div class="sportShade"></div>'+
     '<div class="sportTitle">'+menuArt('extreme')+'<span><b>'+esc(s.label)+'</b> · '+esc(r.title)+'</span></div>'+
     '<div class="sportScore">'+live.teams.map(team=>'<span style="--team:'+team.color+'">'+emblem(team)+'<b></b></span>').join('')+'</div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="sportResult" hidden></div>'
   const lens=root.querySelector('.sportLens')
   pierArrival.mount(lens,s)
   root.sportCast=new Map(ids.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function measure(r){
   if(r.track==='chute')return r.metric+' cm a középponttól'
   if(r.track==='pipe')return 'Trükk '+r.trick+' / 5 · Érkezés '+r.landing+' / 5'
   return r.metric+' méter · '+r.raw+' × 2'
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set')
   lake.fit(canvas)
   scale=canvas.height/900;H=900;W=canvas.width/scale;small=W<1080
   still=reduced.matches
   c=canvas.getContext('2d');c.save();c.scale(scale,scale)
   if(s.stunt==='flags'){
     t=still?10:time
     flags(s.knot);c.restore()
     return
   }
   const r=s.run,replay=s.stunt==='replay',fx=stage.querySelector('.sportFx')
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   const beat=min(s.lines.length-1,Math.floor(time/4)),line=s.lines[beat]
   speaker=line[0]
   const q=replay?(r.track==='chute'?8.55:r.track==='pipe'?7.55:7.95)+.56*time:time
   t=still?(q>=12?13:q>=7?9:3):q
   tone=live.teams[r.k].color
   backdrop(r.track)
   const side=witness(replay?'host':r.buddy,r.track==='pipe')
   const {x,front}=({chute,pipe:halfpipe,ski})[r.track](r)
   c.restore()
   c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,H);front();c.restore()
   const zoom=still?1:1+(replay?.092:.034)*ease(1,8,t)+.036*ease(9,11.8,t)*(1-ease(12,14,t))
   for(const layer of [canvas,stage.querySelector('.sportLens'),fx]){
     layer.style.transformOrigin='50% 59%'
     layer.style.transform='scale('+zoom+')'
   }
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   const source=speaker===r.id?x:side
   bubble.style.setProperty('--source',(50+(source/W*100-50)*zoom)+'cqw')
   if(bubble.dataset.line!==line[1]){
     bubble.dataset.line=line[1]
     bubble.style.setProperty('--speaker',speaker==='host'?gold:live.teams[+(speaker>=11)].color)
     bubble.querySelector('h1').textContent=sim(speaker).name
     bubble.querySelector('p').textContent=line[1]
   }
   const result=stage.querySelector('.sportResult'),seen=replay||time>=12
   if(result.dataset.seen!==String(seen)){
     result.dataset.seen=String(seen);result.hidden=!seen
     stage.querySelectorAll('.sportScore b').forEach((el,k)=>el.textContent=(s.roundScore??(seen?r.after:r.before))[k])
     if(seen)result.innerHTML='<strong>'+person(r.id)+(r.duel?'':' · '+(replay?'':'+')+r.points+' pont')+'</strong><span>'+measure(r)+'</span>'
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const rows=[]
   shots.slice(0,index+1).forEach((s,i)=>{
     if(!s.stunt||!s.run||s.stunt==='replay'||i===index&&time<12)return
     const r=s.run
     rows.unshift('<button data-cut="'+i+'">'+avatar(sim(r.id))+'<span><b>'+person(r.id)+'</b><br>'+esc(r.title)+'</span><strong>'+(r.duel?r.metric+' cm':r.points+' pont')+'</strong></button>')
   })
   el('journal').innerHTML='<h3>Futamnapló</h3>'+rows.join('')
 }
 function report(g){
   return '<details class="matchReport sportReport"><summary>Extrém sportok · Minden futam</summary><div>'+g.groups.map((group,k)=>
     '<table><caption>'+esc(live.teams[k].name)+' · '+g.totals[k]+' pont</caption><thead><tr><th>Sportoló</th><th>Teljesítmény</th><th>Pont</th></tr></thead><tbody>'+
     g.runs.filter(r=>r.k===k).map(r=>'<tr><th>'+person(r.id)+'<small>'+(r.duel?'Szétugrás':r.title)+'</small></th><td>'+measure(r)+'</td><td>'+(r.duel?'–':r.points)+'</td></tr>').join('')+
     '</tbody></table>').join('')+'</div></details>'
 }
 return {mount,draw,journal,report}
})()
