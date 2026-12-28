// Parade ground, obstacle lanes and lakeside. Geometry and poses are functions of shot time.
const drillFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#28182b',paper='#fff1c8',gold='#ffbc55'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,H,t,small,still,stage,speaker,water,night,rain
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

 const color=id=>id==='guide'?gold:live.teams[+(id>=11)].color
 function banner(x,y,k,reverse){
   const wind=sin(t*3+x)
   at(x,y,k,()=>{
     box(-5,-204,10,208,ink)
     oval(0,-205,8,8,gold)
     if(reverse)c.scale(-1,1)
     const d=wind*10
     path(ink,0,0,-193,111,-180+d,89,-149+d,113,-110+d,0,-124)
     path(gold,0,4,-189,104,-177+d,81,-149+d,106,-116+d,4,-128)
     path('#ac3625',0,4,-184,94,-172+d,75,-149+d,94,-121+d,4,-133)
     for(let j=0;j<2;j++)path(paper,6,26+j*17,-172+d*.3,43+j*17,-155+d*.3,26+j*17,-138+d*.3)
   })
 }
 function watchtower(x,y,k){
   at(x,y,k,()=>{
     for(const a of [-1,1]){
       path(ink,19,88*a,0,65*a,-193)
       path('#854328',10,86*a,0,65*a,-193)
       path('#422731',13,72*a,-159,-80*a,-20)
     }
     box(-88,-242,176,77,'#42272b')
     for(let j=-1;j<2;j++){
       box(-20+52*j,-231,42,44,'#e78a3b')
       box(-19+52*j,-229,40,26,'#ffe692')
     }
     path(ink,0,-119,-231,0,-309,123,-231)
     path('#8e3331',0,-110,-243,-6,-307,108,-243)
     path('#dc6837',0,-95,-249,-6,-307,86,-249,2,-281)
     box(-115,-179,230,21,'#8e4b2e')
     box(-115,-178,230,6,'#ed9849')
     if(water){
       const end=(x>W/2?-1:1)*(450+110*sin(t*.71))
       path('#fff8bb27',0,0,-230,end-84,122,end+85,122)
       glow(0,-211,107,'#ffd957cf')
     }
   })
 }
 function ridges(track){
   const colors=night?['#191432','#4c3470','#f47650']:rain?['#1c2948','#54618a','#c2c6af']:
     track==='mud'?['#446289','#f7a166','#ffe49d']:track==='hurdle'?['#117c9b','#6fc6c8','#f8e6ab']:['#13365e','#33a4d0','#f4f4b7']
   box(0,0,W,510,grad(0,480,...colors))
   if(night)for(let i=0;i<120;i++)oval(W*(i*.613%1),i*93%325,1.9,1.9,'#ffecb7ab')
   const light=W*(night?.67:track==='mud'?.39:.67)
   glow(light,281,222,night?'#ffe9b577':'#ffce87d4')
   oval(light,281,79,79,night?'#fff5cd':'#fff0bf')
   for(let j=0;j<11;j++){
     const x=(W*(j*.416%1)+t*(rain?74:13))%(W+450)-225,y=39+j*113%311
     path(rain?'#293954c9':'#ffe6c855',0,x-163,y,x-76,y-12,x-35,y-55,x+22,y-45,x+51,y-17,x+179,y)
     box(x-74,y+12,141,3,'#ffefcc45')
   }
   for(let j=0;j<2;j++){
     for(let i=0;i<7;i++){
       const x=i*.186*W-13*sin(t*.47+j),y=235+j*87+56*cos(7*i+2*j)
       path(water?['#433955','#29354b'][j]:['#aa6755','#594152'][j],0,x-W*.2,487,x,y,x+W*.2,487)
       path('#1718314a',0,x,y,x-19,y+63,x+21,y+46,x-14,480,x+W*.191,480)
     }
   }
   for(let i=0;i<66;i++)pine(i*W/64,465,.37+.57*(1+sin(i*137))*(.2+Math.abs(i-32)/35),water?'#10283a':'#153f3d')
   const k=min(1,W/1360)
   watchtower(W*.138,486,k);watchtower(W*.9,461,k*.8)
   if(water){
     box(0,454,W,460,grad(454,900,night?'#98516a':'#5d7794','#1d5469','#122240'))
     for(let i=0;i<170;i++){
       const x=(i*.618*W+28*t)%W,y=459+i*2.7
       box(x,y,7+33*(1+sin(i*7)),2+sin(t+i),Math.abs(x-light)<82+i*.53?'#ffe59099':'#8cffff40')
     }
   }else{
     box(0,453,W,459,grad(453,900,'#d09954','#a45936','#4f3136'))
     // Track markings and ruts recede towards the tree line.
     for(const a of [.286,.639,.985]){
       const x=val=>W*(.55+(a-.55)*val)
       for(let j=0;j<7;j++){
         const u=(j/7)**1.62
         path('#ffdfa557',2+6*u,x(.38+u*.8),460+u*465,x(.38+u*.8+.034+j*.003),479+u*465+j*2)
       }
     }
     if(track==='mud')for(let j=0;j<22;j++){
       const x=W*(.618*j%1),y=554+j*15
       oval(x,y,34+j*4,5+j*.64,'#603332')
       oval(x,y-2,33+j*4,4+j*.61,'#954b2b')
       oval(x-19,y-4,9+j,2,'#fec78672')
     }
     for(let i=0;i<57;i++){
       const x=W*(.618*i%1),y=462+i*8
       oval(x,y,41+19*cos(i),3+i*.062,i%2?'#60303b43':'#ffc66347')
     }
     for(const side of [-1,1]){
       for(let i=0;i<8;i++){
         const x=W*(.5+side*(.21+.047*i)),y=453+i*i*9.5
         box(x-5,y-84,10,92,ink)
         for(let j=0;j<3;j++)box(x-5,y-76+j*26,10,12,gold)
         if(i<7)path('#ffe291',6,x,y-67,x+side*W*.047,y-67+(2*i+1)*9.5)
       }
     }
   }
   for(let i=0;i<2;i++)banner(i?W*.965:W*.035,532,k,i)
 }
 function plank(x,y,k){
   at(x,y,k,()=>{
     box(-220,0,440,230,'#412133')
     for(let i=0;i<7;i++){
       box(-220,i*33,440,28,'#79402e')
       box(-220,i*33,440,6,'#bf6837')
       for(const dx of [-180,180])oval(dx,14+i*33,5,5,ink)
     }
     box(-225,-6,450,12,gold)
   })
 }
 function tire(x,y,k){
   at(x,y,k,()=>{
     oval(0,10,96,32,'#381e2b')
     oval(0,2,91,31,'#45404c')
     oval(0,0,77,25,'#17192a')
     oval(0,5,67,16,'#86442c')
     for(let j=-3;j<=3;j++)path('#71616a',4,j*22,23-j*j*1.03,j*22-4,33-j*j*1.03)
   })
 }
 function spray(x,y,k,age,mud){
   if(age<=0||age>=1.6)return
   at(x,y,k,()=>{
     c.globalAlpha=1-ease(.5,1.6,age)
     for(let i=0;i<38;i++){
       const dx=age*181*sin(i*8),dy=age*(-322-124*cos(84*i)+age*340)
       if(dy<=10)oval(dx,dy,4+i%8,8+i%11,mud?i%2?'#753b29':'#c47b3a':i%2?'#e4faff':'#74e6ef')
     }
     for(let j=0;j<3;j++){
       c.beginPath();c.ellipse(0,0,age*(86+35*j),age*(14+j*6),0,0,PI*2)
       c.lineWidth=7;c.strokeStyle=mud?'#b67540':'#cffaff';c.stroke()
     }
   })
 }
 function gate(x,y,k,fallen,front){
   at(x,y,k,()=>{
     if(!front){
       for(const a of [-138,138]){
         box(a-7,-152,14,161,ink)
         box(a-5,-152,10,121,paper)
         box(a-25,-4,52,10,ink)
         for(let j=0;j<4;j++)box(a-5,-139+31*j,10,16,'#db3a29')
       }
     }else{
       c.translate(-139,-103+fallen*100)
       c.rotate(.24*sin(PI*fallen))
       box(0,-9,278,20,ink,4)
       box(2,-7,274,14,'#dc3525')
       for(let i=0;i<5;i++)box(9+i*56,-7,24,14,paper)
     }
   })
 }
 function lamp(red){
   const x=W*.635,y=small?357:336
   at(x,y,small?.51:.85,()=>{
     box(-7,0,14,218,ink)
     box(-76,-40,152,80,ink,13);box(-68,-34,136,68,'#555344',9)
     for(const a of [-1,1]){
       const on=(a===-1)===red,col=a===-1?'#ff3e30':'#6dff98'
       oval(33*a,0,29,29,ink)
       oval(33*a,0,23,23,on?col:'#343244')
       if(on)glow(33*a,0,80,col+'bc')
     }
   })
 }
 function perch(x,y,k,beam,tilt,team){
   at(x,y,k,()=>{
     const d=beam?163:73
     oval(0,92,132,21,'#0e203254')
     for(let j=0;j<3;j++)box(-106,81+j*8,201,3,'#99f7f78c')
     box(-47,-3,94,98,ink,10);box(-38,6,68,85,'#774030')
     box(-31,12,17,80,'#af5f3d')
     for(let j=0;j<4;j++)box(-47,29+j*7,94,4,'#ffc079')
     c.rotate(tilt)
     box(-d,-10,d*2,36,ink,5);box(-d+5,-6,2*d-10,23,'#b5673d')
     box(-d,-8,2*d,9,team)
     for(const a of [-1,1])oval(a*(d-17),10,5,5,ink)
   })
 }
 function podium(){
   const size=min(1,W*.0006)
   at(.139*W,790,size,()=>{
     // Signal lamps and the instructor's timber podium.
     for(const a of [-1,1]){
       box(a*107-11,-149,22,157,ink,5)
       box(a*107-7,-146,11,149,'#965234')
       glow(a*107,-157,45,'#ffb434cc')
       box(a*107-14,-171,28,34,ink,4)
       box(a*107-10,-166,20,20,'#ffb832',4)
       box(a*107-5,-164,9,16,paper,4)
     }
     box(-121,-132,242,121,ink,6)
     for(let i=0;i<4;i++){
       box(-115,-126+28*i,230,25,i%2?'#84402e':'#9e5632')
       box(-115,-126+28*i,230,4,'#de9149')
       for(const a of [-1,1])oval(a*97,-114+28*i,4,4,ink)
     }
     path(ink,0,-58,-132,58,-132,45,-45,0,-17,-45,-45)
     path('#1c5048',0,-51,-125,51,-125,38,-49,0,-26,-38,-49)
     for(let j=0;j<3;j++)path(gold,9,-28,-106+j*19,0,-91+j*19,28,-106+j*19)
     box(-90,-137,180,8,'#ffcd70')
   })
 }
 function position(id,x,y,h,tilt,phase,gait,lift=0,turn=0){
   const n=stage.drillCast.get(id),px=stage.clientWidth/W
   place(n,x*px,y*px,h*px,tilt,turn)
   stride(n,phase,still?0:gait,lift,still?0:sin(3*t+phase)*.5)
   n.classList.toggle('speaks',speaker===id)
   n.style.zIndex=Math.round(y)
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   root.className='cinematic drillScene'
   const ids=['guide',...s.people]
   root.innerHTML='<canvas id="set"></canvas><div class="drillLens"><div class="jettyCast">'+
     ids.map(id=>actor(sim(id))).join('')+'</div></div><canvas class="drillFx"></canvas><div class="drillShade"></div>'+
     '<div class="drillTitle">'+menuArt('drill')+'<b>'+esc(s.label)+'</b></div><div class="drillCount"></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="drillResult" hidden></div>'
   const lens=root.querySelector('.drillLens')
   pierArrival.mount(lens,s)
   root.drillCast=new Map(ids.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   if(s.drop!=null){
     const n=root.drillCast.get(s.drop),frame=document.createElement('div')
     frame.className='drillDrop'
     n.before(frame);frame.append(n)
   }
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.drillFx'),lens=stage.querySelector('.drillLens')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   H=900;W=H*canvas.width/canvas.height;small=W<1060
   const track=s.drillCut,scale=canvas.height/H,opening=s.drop==null
   rain=track==='beam';night=track==='post';water=night||rain
   const mud=track==='mud',jump=track==='hurdle',halt=track==='signal'
   const line=s.lines[min(2,Math.floor(time/4))]
   speaker=line[0]
   still=reduced.matches;t=still?(time<5?2.9:time<8?5.9:9):time
   // Keep opponents in their original order, so screen position never gives away the fall.
   const featured=opening?s.lines.slice(1).map(l=>l[0]):[s.drop,s.reply]
   const [one,two]=s.people.filter(id=>featured.includes(id))
   const back=s.people.filter(id=>id!==one&&id!==two)
   const hit=opening?0:ease(4.65,5.48,t)
   const dark=halt&&(t>=4&&t<8||t<1.6)
   c=canvas.getContext('2d');c.save();c.scale(scale,scale)
   ridges(track)
   if(water)plank(W*.122,789,min(1.05,W*.00071))
   if(halt)lamp(dark)
   const cols=Math.ceil(back.length/2)
   for(const [j,id] of back.entries()){
     const row=+(j>=cols),col=j%cols,n=row?back.length-cols:cols
     const slots=[[.62],[.32,.62],[.32,.62,.926],[.274,.562,.684,.929],[.242,.345,.57,.684,.9]]
     const x=W*(small?.166+.77*(col+.5)/n:row?slots[n-1][col]:.215+.729*(col+.5)/n)
     const y=(small?462:448)+row*(small?116:109)
     const h=min(small?143:155,W*(small?.19:.14))+row*8
     const walk=water||dark?0:.72,phase=t*10+id
     const hop=jump?max(0,sin(phase*.25))*h*.23:0
     if(rain)perch(x,y,h/493,true,.07*sin(3*t+j),color(id))
     if(mud)tire(x,y,h/490)
     if(jump){gate(x,y,h/482,0,false);gate(x,y,h/482,0,true)}
     oval(x,y+3,h*.17,h*.045,color(id))
     position(id,x,y-hop,h,2*sin(phase*.3),phase,walk)
   }
   const chefX=.139*W,chefH=min(small?338:427,W*.49)
   position('guide',chefX,788,chefH,-3+sin(t*3),t,0,0,-12)
   const layer=[podium]
   const drift=water?0:ease(0,4,t)
   const h=min(small?282:363,W*.419)*(1-.095*(1-drift)*(water?0:1))
   for(const [j,id] of [one,two].entries()){
     const falling=id===s.drop,fail=falling?hit:0
     const slid=falling?ease(4.45,5.8,t):0
     let x=W*(j?.814:.464),floor=water?744:707+73*drift
     const k=h/389,phase=11*t+j*2
     let y=floor,tilt=1.6*sin(phase*.5),gait=1,step=0
     if(water){
       const sway=sin(3.2*t+j)
       perch(x,floor,k,rain,rain?.136*sway:0,color(id))
       tilt=sway*(rain?6:3)+(j?-1:1)*fail*(34-28*ease(5.5,6.17,t))
       step=night?1:.15
       x+=(j?-1:1)*h*(small?.19:.35)*slid
       y+=h*(.57*fail*fail+.07*sin(7*t)*fail+.14*fail*ease(6,7.85,t))
       gait=0
     }else if(jump){
       const pulse=max(0,cos((t-4.9)*PI/1.26))
       const low=falling?ease(4,4.7,t):0
       y-=h*.32*pulse*(1-.83*low)
       tilt-=6*pulse+fail*9
       step=pulse*.8
       gait*=1-fail
       gate(x,floor,k,fail,false)
     }else if(mud){
       for(let j=2;j>=0;j--)tire(x,floor-j*56*k,k*(1-j*.11))
       step=.44+.28*sin(phase)
       x+=(j?-1:1)*h*.27*slid
       tilt+=(j?-1:1)*fail*(18-15*ease(5.6,6.45,t))
       y+=28*k*fail
       gait*=1-fail
     }else{
       const stopped=dark&&!(falling&&t>4&&t<5.4)
       gait=stopped?0:.89
       x+=h*.176*slid
       y+=21*fail
       tilt=stopped?0:tilt
       for(let i=0;i<5;i++)box(x-h*.29+h*.122*i,floor+3,h*.091,7,paper)
     }
     const node=stage.drillCast.get(id)
     if(falling){
       const leaving=still?Number(time>=8):ease(6.6,8.05,time)
       node.style.opacity=String(1-leaving)
       if(!water){
         x+=(j?1:-1)*leaving*h*.31;y-=leaving*h*.21
         gait+=leaving;step*=1-leaving
       }
     }
     if(falling&&water)node.parentElement.style.clipPath='inset(0 0 '+max(0,100-(floor+83*k)/9)+'% 0)'
     position(id,x,y,h,tilt,phase,gait,step)
     if(jump)layer.push(()=>gate(x,floor,k,fail,true))
     if(falling&&water&&time>=4.96)layer.push(()=>{
       const level=floor+k*83
       oval(x,level,h*.183,5,'#96edffe6')
       for(let i=0;i<4;i++)oval(x+11*sin(i+t),level+7+i*6,13+i*11,2,'#7bd3ff8a')
       spray(x,level,k,t-5.01,false)
     })
     if(mud)layer.push(()=>spray(x,floor,k*(falling&&hit?1:.38),falling&&hit?t-4.91:(t+j*.2)%1.3,true))
     if(falling&&halt&&hit)layer.push(()=>{
       glow(x,floor,95*k,'#ff5533db')
       path('#ff664b',10*k,x-33*k,floor-22*k,x+33*k,floor+22*k)
       path('#ff664b',10*k,x+33*k,floor-22*k,x-33*k,floor+22*k)
     })
     layer.push(()=>{
       if(falling&&time>=8)return
       const ringW=h*.184
       if(!falling||!fail){
         c.beginPath();c.ellipse(x,floor,ringW,ringW*.19,0,0,2*PI)
         c.strokeStyle=color(id);c.lineWidth=4;c.stroke()
       }
     })
   }
   c.restore()
   c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,H)
   for(const f of layer)f()
   if(rain){
     for(let j=0;j<196;j++){
       const y=(j*273.13+1150*t)%930
       const x=(W*(1+j*.613%1)-y*.24)%W
       path('#d2ffff60',2,x,y,x-9,y+33)
     }
     if(!still)box(0,0,W,H,'rgba(215,242,255,'+.48*max(0,1-Math.abs(t-2.44)*8)+')')
   }
   if(night)for(let j=0;j<36;j++)glow(W*(.618*j%1)+18*sin(t+j),615+184*sin(j*14+t*.32),7,'#ffed8faa')
   c.restore()
   const zoom=still?1:1+.034*ease(0,4,t)+.082*hit*(1-ease(6,8,t))
   for(const part of [canvas,lens,fx]){
     part.style.transformOrigin='48% 63%'
     part.style.transform='scale('+zoom+')'
   }
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   const source=speaker==='guide'?13.9:speaker===one?46.4:81.4
   bubble.style.setProperty('--source',(48+(source-48)*zoom)+'cqw')
   if(bubble.dataset.line!==line[1]){
     bubble.dataset.line=line[1]
     bubble.style.setProperty('--speaker',color(speaker))
     bubble.querySelector('h1').textContent=sim(speaker).name
     bubble.querySelector('p').textContent=line[1]
   }
   const result=stage.querySelector('.drillResult'),done=!opening&&time>=8
   if(result.dataset.done!==String(done)){
     result.dataset.done=String(done)
     result.hidden=!done
     result.style.left=small?'50%':s.drop===one?'46%':'78%'
     stage.querySelector('.drillCount').textContent=(s.people.length-Number(done))+' talpon'
     if(done){
       result.style.setProperty('--stripe',color(s.drop))
       result.innerHTML=avatar(sim(s.drop))+'<span><b>'+person(s.drop)+' · '+s.rank+'. hely</b><small>Erőnlét '+s.energy+'% · Bizalom '+(s.event.value>0?'+':'')+s.event.value+'</small></span>'
     }
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const rows=[]
   shots.slice(0,index+1).forEach((s,i)=>{
     if(!s.drillCut||s.drop==null||i===index&&time<8)return
     rows.unshift('<button data-cut="'+i+'">'+avatar(sim(s.drop))+'<span><b>'+person(s.drop)+'</b><br>'+esc(s.label)+'</span><strong>'+s.rank+'. hely</strong></button>')
   })
   el('journal').innerHTML='<h3>Kiképzési napló</h3>'+rows.join('')
 }
 function report(game){
   return '<details class="matchReport drillReport"><summary>Katonai kiképzés · Egyéni sorrend</summary><div><table><thead><tr><th>Hely</th><th>Sim</th><th>Utolsó szakasz</th><th>Erőnlét</th></tr></thead><tbody>'+
    game.order.map(r=>'<tr><td>'+r.rank+'.</td><th>'+person(r.id)+'<small>'+esc(live.teams[r.team].name)+'</small></th><td>'+esc(r.title)+'</td><td>'+r.energy+'%</td></tr>').join('')+'</tbody></table></div></details>'
 }
 return {mount,draw,journal,report}
})()
