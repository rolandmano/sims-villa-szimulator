// Hide and seek. Positions and masks are rebuilt from the shot clock on every seek.
const hideFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,PI}=Math
 const ink='#20192c',honey='#ffb545',paper='#fff2ca',mint='#66efd1'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 const clock=n=>pad(Math.floor(n/60))+':'+pad(n%60)
 let c,W,t,still,stage,source,speaker,compact
 function begin(canvas,scale){
   c=canvas.getContext('2d');bind(c,W)
   c.save();c.scale(scale,scale);c.lineCap='round';c.lineJoin='round'
 }
 function pose(id,x,y,h,lean=0,walk=0,hop=0){
   const el=stage.cast.get(id),k=stage.clientWidth/W
   place(el,x*k,y*k,h*k,lean,lean*1.3)
   stride(el,t*(walk>1?14:10),walk,hop,sin(t*3+x*.01)*.68)
   el.style.zIndex=Math.round(y);el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
   return el
 }
 function badge(x,y,k,eye){
   at(x,y,k,()=>{
     path('M-42 2L-46 93L0 68L46 93L42 2Z',eye?'#ef5141':'#299f96',6)
     for(const [r,color] of [[61,ink],[55,honey],[48,paper],[42,'#172d33']])oval(0,0,r,r,color)
     if(eye){
       path('M-36 0Q0 -46 36 0Q0 41 -36 0Z',paper)
       oval(0,0,17,17,honey);oval(0,0,9,9,ink);oval(6,-6,4,4,paper)
     }else path('M0 -36L-22 -4L-12 -7L-29 17H-5V32H5V17H29L12 -7L22 -4Z',mint)
   },sin(5*t)*.08)
 }
 function cabin(){
   for(let j=0;j<20;j++){
     box(-366,-286+j*19,732,20,'#502532',8)
     box(-361,-285+j*19,722,12,j%2?'#9b4533':'#ae5537',4)
   }
   path('M-406 -267L-315 -387H312L406 -267Z','#452135',10)
   for(let i=0;i<5;i++)box(-322-16*i,-382+i*23,644+i*32,12,'#94333b')
   box(-405,-275,810,17,honey)
   for(const x of [-237,235]){
     box(x-88,-201,176,154,ink,8)
     for(let j=0;j<4;j++)box(x-75+j%2*81,-189+Math.floor(j/2)*68,69,60,grad(-188,-60,'#ffb848','#ffe9ac'))
     glow(x,-137,129,'#ffa32a')
   }
   box(-84,-199,168,287,ink);box(-72,-187,144,272,'#693339')
   oval(38,-64,10,10,honey)
   for(let j=0;j<3;j++)box(-386-17*j,62+j*24,772+j*34,22,j%2?'#52292c':'#d78344')
 }
 function setting(zone,night){
   if(zone===1){
     dock()
     for(let j=0;j<6;j++){
       const x=W*(.06+j*.176)
       box(x-22,474,44,124,ink);box(x-15,481,22,101,'#853f32')
       oval(x,474,23,10,honey)
       for(let n=0;n<3;n++)box(x-25,504+10*n,50,7,'#dbaf6a')
       if(j<5){
         c.beginPath();c.moveTo(x,510);c.quadraticCurveTo(x+W*.088,604,x+W*.176,510)
         c.strokeStyle='#b68752';c.lineWidth=7;c.stroke()
       }
     }
   }else{
     box(0,526,W,382,grad(526,900,zone?'#315548':'#989143','#375136','#142934'))
     for(let i=0;i<31;i++)pine(W*i/30,542,.42+.45*sin(i*57)**2,i%2?'#1e453b':'#103537')
     if(zone===0)at(W*.41,478,min(1.08,W/955),cabin)
     else for(let j=0;j<8;j++){
       const x=W*[.01,.1,.22,.38,.55,.72,.84,.97][j]
       at(x,554+62*cos(j*71),.84+.24*sin(j*91),()=>{
         path('M-118 13L-44 -49L-27 -760H54L36 -148L59 -52L109 4L29 -21L13 14L-41 -11Z','#1b202c')
         path('M-46 -16L-25 -730L-9 -268L13 -449L-4 -80Z','#62403e')
         for(let i=0;i<4;i++)oval((i-2)*75,-525+sin(i*31+j)*107,131,84,'#123734')
       })
     }
     path('M'+W*.43+' 548L'+W*.64+' 548L'+W*1.13+' 900H-100Z',zone?'#655040':'#b67645')
     for(let j=0;j<86;j++){
       const x=(j*273.18)%W,y=570+j*71%326
       oval(x,y,7+13*sin(j)**2,3,j%3?'#1b243735':'#ffd78a4f')
     }
   }
   if(night)box(0,0,W,900,grad(0,900,'#17214c65','#19204336','#10172d80'))
 }
 function fringe(){
   for(let j=0;j<64;j++){
     const x=(j*173+t*11)%(W+25)-12,y=441+j*89%390+sin(t*2+j)*17
     const k=sin(j*3+t)**2
     if(k>.6)glow(x,y,11,'#ffd768')
     oval(x,y,1+2*k,1+2*k,'#ffe27eb0')
   }
   for(const side of [-1,1])at(side===1?0:W,900,min(1,W/1000),()=>{
     c.scale(side,1)
     for(let j=0;j<14;j++)at(12*j,20,1,()=>{
       path('M-33 0Q-28 -123 0 -179Q22 -98 16 0Z',j%3?'#102729':'#184038')
     },.41+sin(t*.72+j)*.21)
   })
 }
 function board(x,y,w,h){
   box(x,y,w,h,ink,6);box(x+4,y+3,w-8,h-8,'#b86336',5);box(x+5,y+4,w-10,6,'#efa452')
   line(x+24,y+h*.68,x+w*.52,y+h*.59,'#85442e',3)
   for(const p of [x+12,x+w-12])oval(p,y+h/2,4,4,ink)
 }
 function cover(i,shake){
   const wood='#784438',cream='#edca87'
   switch(i){
     case 0:
       for(const x of [-220,220])box(x-9,-426,18,433,wood)
       line(-229,-395,229,-395,ink,8)
       for(let j=-1;j<2;j++)at(j*127,-395,1,()=>{
         path('M-67 0H67L74 342L-71 351Z',j===0?'#ab4348':'#e0c075',6)
         for(let n=0;n<8;n++)box(-66,11+43*n,134,17,'#fff6b342')
         for(let n=0;n<3;n++)box(-54+46*n,0,17,343,'#52253b55')
         for(const x of [-47,47])box(x,-14,9,31,cream,2)
       },.05*sin(t*3+j)+.11*shake)
       break
     case 1:
       path('M-242 -269L0 -427L242 -269Z',wood,10)
       for(const x of [-191,175])box(x,-271,22,271,ink)
       for(let j=0;j<5;j++)for(let n=0;n<6-j;n++){
         const x=-166+66*n+33*j+shake*(j===4?69:0),y=-27-j*59
         for(const [r,col] of [[35,ink],[30,wood],[24,cream],[16,'#a95934'],[13,'#dfa262'],[5,wood]])oval(x,y,r,r,col)
       }
       break
     case 2:
       for(const j of [-1,1,0])at(j*151,0,j?.73:1,()=>{
         path('M-96 0Q-128 -125 -93 -275H93Q128 -125 96 0Z','#ad542f',9)
         for(let n=-2;n<=2;n++)line(n*37,-260,n*37,-5,'#743536',6)
         for(const y of [-258,-182,-51]){box(-113,y,226,28,ink,5);box(-107,y+4,214,11,'#68708a')}
         oval(0,-275,99,19,ink);oval(0,-279,92,14,'#dc8444')
       },j?0:.062*shake)
       break
     case 3:
       box(-223,-429,446,428,wood)
       box(-202,-374,404,271,ink)
       for(let j=0;j<8;j++)board(-203,-376+32*j+shake*6,406,34)
       board(-244,-118,488,39);board(-230,-82,460,80)
       for(let j=0;j<9;j++)box(-235+j*52,-443,52,78,j%2?paper:'#d74a40',13)
       at(143,-124,1,()=>{line(0,0,0,-71,paper,8);oval(0,-81,14,24,paper)},-shake)
       break
     case 4:
       for(const x of [-178,155])box(x,-300,26,302,wood)
       for(let j=0;j<2;j++)at(0,-45-153*j,1,()=>{
         path('M-304 0Q-203 -180 0 -126Q188 -186 304 0Z','#c94538',10)
         path('M-266 -16Q-153 -104 0 -79Q155 -104 266 -16Z','#f07237')
         box(-308,-17,616,23,cream,8)
         oval(60,-55,19,13,ink)
       },shake*.032)
       break
     case 5:
       for(let j=0;j<49;j++)at(-196+j*8,6,1,()=>{
         const h=245+89*sin(j*71)
         line(0,0,0,-h,j%2?'#84953e':'#425c39',10)
         if(j%3===0)oval(0,-h,11,45,'#8e4a31')
         path('M0 -30Q-45 -77 -54 -218Q-17 -191 0 -30Z',j%2?'#638937':'#31543a')
       },sin(t*2+j*.24)*.08+.14*shake)
       break
     case 6:
       for(const x of [-204,187])box(x,-410,23,412,wood)
       for(let n=0;n<14;n++){
         line(-195,-386+n*28,197,-355+n*27,cream,6)
         line(-193+n*30,-385,-168+n*27+shake*22,0,cream,5)
       }
       for(let j=0;j<7;j++)oval(-180+j*59,-121+27*sin(j*.6),19,27,j%2?'#ef6543':paper)
       board(-215,-57,426,54)
       break
     case 7:
       for(const j of [-1,1,0])pine(j*105,-11,j?.9:1.26,j?'#195745':'#1d7353')
       for(let j=0;j<13;j++)oval(115*sin(j*68),-271+j*18+shake*(j%3)*58,11,18,wood)
       break
     case 8:
       for(const x of [-163,146])box(x,-375,23,375,wood)
       box(-180,-393,360,232,ink)
       for(let j=0;j<5;j++)board(-188,-237+j*32,376,34)
       path('M-222 -353L-167 -443H167L222 -353Z','#a04735',8)
       for(const x of [-86,86])box(x,-358,13,123,wood)
       for(let j=0;j<3;j++)board(-73,-87+j*30,146,25)
       break
     case 9:
       for(let j=0;j<4;j++)at([-143,110,47,-70][j],0,[.84,1.22,.65,.79][j],()=>{
         path('M-145 0L-91 -186L-62 -224L35 -241L105 -178L143 0Z','#595672',7)
         path('M-145 0L-91 -186L45 -108L87 0Z','#383853')
         path('M-99 -171L-62 -235L34 -251L100 -185L44 -197L12 -148L-44 -172Z','#608f54')
       })
   }
 }
 // The large and inset maps use the same coordinates and the same list of lit spots.
 const pins=[[194,140],[258,85],[291,177],[178,222],[377,280],[455,317],[554,241],[510,112],[616,142],[690,209]]
 function radar(x,y,k,points,blink,progress){
   at(x,y,k,()=>{
     box(0,0,842,408,ink,39);box(7,7,828,394,'#569899',34)
     box(14,14,814,380,'#123744',28)
     for(let j=0;j<20;j++)line(36+j*40,21,36+j*40,387,'#9bebe92a',2)
     for(let j=0;j<9;j++)line(23,39+j*40,819,39+j*40,'#9bebe92a',2)
     path('M76 183L143 97L307 47L415 129L539 61L690 96L772 202L682 287L537 268L489 353L343 342L250 265L98 287Z','#266357',5)
     path('M104 186L202 111L311 64L402 165L575 85L673 128L739 214L643 240L530 241L453 320L300 243L154 254Z','#44865e')
     for(let j=0;j<12;j++)pine(519+j*16,208+33*sin(j*77),.16,'#184837')
     for(let j=0;j<3;j++)at(170+j*53,154,1,()=>{box(-20,0,40,52,cream);path('M-29 0L0 -29L29 0Z','#bd5b37')})
     for(let j=0;j<6;j++)box(386+j*18,296,15,66,'#b68245')
     const a=t*.98
     c.beginPath();c.moveTo(420,211);c.arc(420,211,172,a-.91,a);c.fillStyle='#92fff53d';c.fill()
     line(420,211,420+172*cos(a),211+172*sin(a),mint,4)
     pins.forEach(([px,py],j)=>{
       const on=points.includes(j),off=blink===j&&progress>=8
       if(on&&!off)glow(px,py,42+7*sin(t*4+j),'#ffbc26')
       oval(px,py,21,21,ink);oval(px,py,15,15,on&&!off?honey:'#284247')
       if(on&&!off)oval(px-3,py-4,7,7,paper)
       if(off)oval(px,py,37*(1-ease(8,8.7,progress)),37*(1-ease(8,8.7,progress)),'#ff5538')
     })
   })
 }
 const cream='#edca87'
 function run(s){
   dock()
   const go=ease(1.3,7,t)
   pose('guide',W*.5,680,min(391,W*.32),sin(t*3)*2)
   s.people.forEach((id,j)=>{
     const side=j<5?-1:1,slot=j%5
     const u=ease(1.1+slot*.78,6.1+slot*.78,t)
     const x=W*(.5+side*((.121+slot*.073)*(1-u)+.51*u))
     pose(id,x,784-166*u+24*sin(slot*17),min(297,W*.207)*(1-.42*u),side*8*sin(u*PI),sin(PI*u)*1.25)
   })
   glow(W*.5,585,74*go+.01,'#ffcf47')
 }
 function honor(s,front){
   const [one,two]=s.safe
   if(!front){
     dock()
     pose('host',W*.5,712,min(396,W*.33),-3+2*sin(3*t))
     let i=0
     for(const id of s.people.filter(id=>!s.safe.includes(id))){
       const j=i++,d=j%2?1:-1
       pose(id,W*(.5+d*(.281+.055*Math.floor(j/2))),610+14*Math.floor(j/2),min(218,W*.18),2*sin(t*3+j),0,.46*max(0,sin(t*4+j)))
     }
   }
   for(const [j,id] of [one,two].entries()){
     const u=ease(j*4+.55,j*4+2.7,t),d=j?1:-1
     const x=W*(.5+d*(compact?.254:.161)),h=min(455,W*.382)*(.71+.29*u)
     const y=610+178*u
     if(!front)pose(id,x,y,h,-4*d*sin(t*3),sin(PI*u),max(0,sin(ease(4*j+2.7,4*j+3.4,t)*PI)))
     else if(u>0){
       glow(x,y-h*.51,h*.25,'#ffc844')
       badge(x,y-h*.51,h*.00138*u,j===1)
       for(let n=0;n<40;n++){
         const v=(t-4*j-.6)*.36-n%4*.11
         if(v>0&&v<1)box(x+sin(7*n)*v*h*.69,y-h*(.6+v*1.6-2.4*v*v),8,13,n%2?honey:mint)
       }
     }
   }
 }
 function hiding(s,front){
   const {row:r,hideCut:mode}=s
   const catchUp=mode==='catch',enter=mode==='shelter'
   const u=enter?ease(.1,4.35,t):1
   const near=mode==='near',retreat=near?ease(8,12,t):0
   const reveal=enter||near?0:ease(catchUp?7.92:4,catchUp?9.73:6.5,t)
   const k=min(1.06,W/(r.i===4?1320:1010))
   const x=W*(compact?.734:.698),y=718
   const target=mix(W*.103,x,u)-reveal*W*(compact?.256:.214)
   const walk=sin(PI*u)+sin(PI*reveal)
   const crouch=u*(1-reveal),size=min(385,W*.41)
   const pace=enter?0:ease(0,6.45,t)
   const hunterX=W*(.095+pace*.245-reveal*.072-retreat*.27+.028*sin(2*t)*(1-pace))
   if(!front){
     setting(r.zone,!enter)
     const el=pose(r.id,target,y+reveal*54,size*(1-.18*crouch),walk*7-8*crouch,walk*1.18)
     el.style.filter=crouch>.85?'brightness(.81) saturate(.8)':''
     if(!enter)pose(s.hunter??'guide',hunterX,762,min(432,W*.45),sin(t*3)*2+6*pace-5*reveal-12*retreat,sin(PI*pace)+sin(PI*retreat))
     return
   }
   // Light sweeps past the shelter once before it settles on the clue.
   if(!enter){
     const scan=ease(4.7,7.88,t),fade=near?1-ease(2.4,4,t):1-reveal
     const bx=mix(W*(.56+.31*sin(t*1.57)),x,scan)
     const by=mix(615+82*cos(t*3),y-size*.51,scan)
     const lampY=762-min(432,W*.45)*.55
     c.save();c.globalAlpha=.22+.78*fade
     c.beginPath();c.moveTo(hunterX+size*.1,lampY)
     c.lineTo(bx,by-k*147);c.lineTo(bx,by+k*147);c.closePath()
     c.fillStyle='#fff6a545';c.fill()
     glow(bx,by,165*k,'#ffe58d')
     at(hunterX+size*.1,lampY,size/399,()=>{
       c.rotate(Math.atan2(by-lampY,bx-hunterX))
       box(-47,-11,48,22,ink,7)
       box(-37,-6,25,5,honey)
       path('M-17 -11L0 -20V20L-17 11Z',ink,3)
       oval(0,0,6,16,paper);glow(0,0,41,'#ffffcb')
     })
     c.restore()
   }
   const shake=catchUp?sin(t*15)*ease(4.8,5.7,t)*(1-ease(7.5,8.2,t)):0
   c.save()
   c.globalAlpha=1-.56*crouch*(enter?ease(4.2,5,t):1-ease(2,3,t)+ease(6,7.7,t))
   at(x,y,k,()=>cover(r.i,shake))
   c.restore()
   if(near&&t>5.3&&t<10){
     const u=ease(5.3,10,t),flap=sin(t*14)
     at(x-W*.87*u,y-94*k-331*ease(5.3,8.7,t)+9*flap,k*min(1.3,10*u+.02),()=>{
       path('M17 0L83 -28L65 3L94 18L0 18Z',ink)
       oval(0,0,50,21,'#304b66')
       oval(-41,-14,22,22,ink)
       path('M-54 -21L-88 -10L-54 -4Z',honey)
       oval(-45,-20,5,5,paper)
       at(0,0,1,()=>{
         path('M-26 5Q-13 -50 72 -61L61 -39L76 -39L37 1Z','#203446',4)
         line(7,-13,50,-35,'#84beb7',7)
       },flap*.96)
     },.18)
   }
   if(catchUp&&t>7.85&&t<9.3){
     const pulse=sin(PI*(t-7.85)/1.45)
     for(let n=0;n<9;n++){
       const a=PI*(1+n/8),d=178*k
       line(x+cos(a)*d,y-size*.66+sin(a)*d,x+cos(a)*d*(1+pulse*.36),y-size*.66+sin(a)*d*(1+pulse*.36),honey,9*k*pulse)
     }
   }
   fringe()
 }
 function mount(s,root){
   stage=root
   const ids=new Set([...s.people,...s.lines.map(([id])=>id)])
   stage.className='cinematic enduranceScene hideScene hide-'+s.hideCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('sneak')+'<b>'+esc(s.row?.spot??s.headline)+'</b></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   const scale=canvas.height/900,mode=s.hideCut,r=s.row
   W=canvas.width/scale;compact=W<1050;still=reduced.matches
   const part=min(s.lines.length-1,Math.floor(time/4))
   const [who,speech]=s.lines[part]
   speaker=who;source=W/2
   t=still?part*4+2:time
   lake.shore(canvas,t,mode==='shelter'||mode==='scatter'?1:(mode==='catch'&&r.caught<5||mode==='radar'&&s.points.length===10)?0:2,canvas.height*.49,43*sin(t*.4))
   begin(canvas,scale)
   if(mode==='scatter')run(s)
   else if(mode==='honors')honor(s,false)
   else if(mode==='radar'){
     dock()
     const offset=compact?.305:.168
     pose(s.people[0]??'guide',W*offset,794,min(399,W*.35),3*sin(t))
     pose('host',W*(1-offset),794,min(399,W*.35),-3*cos(t*2))

   }else hiding(s,false)
   c.restore()
   begin(fx,scale);c.clearRect(0,0,W,900)
   if(mode==='radar'){
     const k=min(.96,W*(compact?.95:.514)/842)
     radar(W*.5-421*k,(compact?403:468)-204*k,k,s.points)
   }else if(mode==='honors')honor(s,true)
   else if(r)hiding(s,true)
   c.restore()
   const zoom=still?1:mode==='catch'?1+.12*ease(3,7.8,t)*(1-ease(8,10,t)):mode==='radar'?1:1+.044*ease(0,6,t)
   for(const layer of [canvas,lens,fx]){
     layer.style.transformOrigin='50% 62%';layer.style.transform='scale('+zoom+')'
   }
   if(s.broll)return
   if(mode==='catch'||mode==='signal'||mode==='near'){
     begin(fx,scale)
     const k=min(.32,W*.242/842)
     const left=(mode==='signal'||mode==='near')&&part===1||time>=8&&mode==='catch'
     radar(left?W*.059:W-842*k-W*.061,compact?241:85,k,s.points,mode==='catch'?r.i:-1,time)
     c.restore()
   }
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',who==='guide'?honey:mint)
   bubble.style.setProperty('--source',(50+zoom*(100*source/W-50))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(who).name
     bubble.querySelector('p').textContent=speech
   }
   const board=stage.querySelector('.soloScore')
   const done=time>=8
   let text
   if(mode==='catch'){
     const left=s.points.length-Number(done)
     text=done?sim(r.id).name+' előkerült · '+left+' rejtőzik'+(s.hits?' · '+sim(s.hunter).name+' +1 ('+s.hits+')':''):
       r.caught+'. keresés · '+s.area+' · '+clock(Math.floor(mix(s.start,r.seconds,ease(0,8,time))))
   }else if(mode==='near')text=s.area+' · Még ketten rejtőznek'
   else if(mode==='shelter')text=s.area+' · '+(r.i+1)+' / 10'
   else if(mode==='radar')text=s.points.length+' rejtőző · '+(s.points.length===10?'A Séf keres':'A Séf és hat kereső')
   else if(mode==='honors')text=part===0?'Utolsó rejtőző · '+sim(s.safe[0]).name:sim(s.safe[0]).name+' és '+sim(s.safe[1]).name+' · Védettek'
   else if(mode==='signal')text='Utolsó rejtőző · '+clock(r.seconds)
   else text='Előny · 10 perc'
   if(board.textContent!==text)board.textContent=text
   const step=mode==='catch'?Number(done):part
   if(board.dataset.step!==String(step)){
     board.dataset.step=step
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index||s.hideCut!=='catch'||i===index&&time<8)continue
     const r=s.row
     log.unshift('<button data-cut="'+i+'">'+avatar(sim(r.id))+'<span>'+person(r.id)+' · '+r.spot+'</span><strong>'+esc(sim(s.hunter).name)+' · '+clock(r.seconds)+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Megtalált játékosok · '+log.length+'</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport keyReport hideReport"><summary>Rejtekhelyek és találatok · 10 játékos</summary><table><thead><tr><th>Sim</th><th>Rejtekhely</th><th>Idő</th><th>Megtalálta</th><th>Találat</th></tr></thead><tbody>'+
    [g.survivor,...g.leaders].map(r=>'<tr class="'+(g.safe.includes(r.id)?'protected':'')+'"><th>'+person(r.id)+'</th><td>'+r.spot+'</td><td>'+clock(r.seconds)+'</td><td>'+(r.hunter==null?'Rejtve maradt':esc(sim(r.hunter).name))+'</td><td>'+r.hits+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
