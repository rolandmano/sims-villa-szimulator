// The camera and every performer use the same scene clock, including on seek.
const councilSet=(()=>{
 const {sin,cos,PI}=Math
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 let c,backdrop
 const oval=(x,y,w,h,fill)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=fill;c.fill()
 }
 const rect=(x,y,w,h,color,r=0)=>{
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function path(color,width,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
   else {c.closePath();c.fillStyle=color;c.fill()}
 }
 const poly=(color,...p)=>path(color,0,...p)
 const line=(color,w,...p)=>path(color,w,...p)
 function grad(x,y,X,Y,...colors){
   const g=c.createLinearGradient(x,y,X,Y)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 const sky=(a,b,...s)=>grad(0,a,0,b,...s)
 function light(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffb33200')
   oval(x,y,r,r,g)
 }
 const at=(x,y,k,f)=>{
   c.save();c.translate(x,y);c.scale(k,k);f();c.restore()
 }
 function spruce(x,y,h,tint){
   at(x,y,h/100,()=>{
     rect(-2,-95,4,96,tint)
     for(let i=0;i<5;i++){
       const w=8+i*3.1,v=-100+i*14
       poly(tint,0,v,-w,v+32,-w*.46,v+29,-w*.73,v+35,1,v+31,w*.62,v+36,w*.54,v+30,w,v+33)
       poly('#6285ac21',0,v,-w,v+32,-w*.4,v+25,-w*.54,v+30,0,v+26)
     }
   })
 }
 function paint(W,H,compact){
   const b=document.createElement('canvas'),X=W/2
   b.width=W*1.5;b.height=(H+320)*1.5;c=b.getContext('2d');c.scale(1.5,1.5);c.translate(0,320)
   const horizon=compact?453:324, moon=X*.53,night=horizon*.444
   const rnd=createRng(5903).next
   rect(0,-320,W,H+320,sky(-108,horizon,'#080e31','#30285e','#934571','#ff985e'))
   for(let i=0;i<252;i++)oval(W*rnd(),rnd()*(horizon+320)-320,1.5*rnd()+.2,1.1,'#fff6dcc9')
   light(moon,night,193,'#ffc79488')
   oval(moon,night,52,52,'#ffe7a4');oval(moon,night,48,48,'#fff4d2')
   for(let j=0;j<20;j++){
     const x=rnd()*W,y=rnd()*horizon*.7,w=70+rnd()*198
     poly('#e7c1ed26',x-w,y,x-9,y-12,x+20,y-12,x+26,y-6,x+w*.44,y-6,x+w,y+3)
   }
   for(let j=0;j<3;j++){
     const tint=['#66416a','#382c56','#201f43'][j]
     for(let x=-220;x<W+260;x+=98){
       const y=horizon-(170-j*44)*(.4+rnd()*.8)
       poly(tint,x-224,horizon,x-40,y+21,x,y,x+185,horizon)
       poly('#ffd0a314',x-224,horizon,x-40,y+21,x,y,x-50,y+54,x-42,y+55,x-61,y+73)
     }
   }
   for(let x=-8;x<W;x+=9)spruce(x,horizon,28+rnd()*61,'#151c38')
   rect(0,horizon,W,121,sky(horizon,horizon+115,'#a56585','#312e50','#192744'))
   for(let j=0;j<196;j++){
     const y=horizon+3+rnd()*89
     rect(moon+(rnd()-.5)*(y-horizon+56),y,8+rnd()*32,1.5,'#ffda9969')
   }
   for(const side of [0,1]){
     c.save();if(side){c.translate(W,0);c.scale(-1,1)}
     for(let x=-36;x<W*.256;x+=29)spruce(x,horizon+70,(1-x/W*3.65)*(270+260*rnd())+60,'#0e1a31')
     const pole=X-(compact?382:573)
     rect(pole-10,32,21,horizon+96,grad(pole-10,0,pole+11,0,'#2b1624','#62322c','#2e1926'))
     for(let i=0;i<5;i++)rect(pole-12,54+5*i,25,4,'#e4985b',2)
     let prevX,prevY
     for(let i=0;i<25;i++){
       const u=i/24,x=X*u,y=9+57*sin(PI*u)+25*u+59*ease((.23-u)*5)
       if(i)line('#120f21',3,prevX,prevY,x,y)
       prevX=x;prevY=y
       if(i%2){
         rect(x-3,y,6,9,'#432537');oval(x,y+12,5,7,'#fff0ae')
         light(x,y+12,36,'#ffb334b3')
       }
     }
     c.restore()
   }
   const ground=horizon+66
   oval(X,H+196,W*1.06,H+203-ground,sky(ground,H,'#492537','#7e423a','#331c30','#110e21'))
   for(let i=0;i<640;i++){
     const x=rnd()*W,y=ground+46+rnd()*(H-ground)
     oval(x,y,rnd()*19+3,1+rnd()*3,i%3?'#1e122633':'#ffaf5224')
   }
   return b
 }
 function log(x,y,w,angle){
   at(x,y,1,()=>{
     c.rotate(angle)
     rect(-w/2,-21,w,48,sky(-21,27,'#f8a455','#a65431','#532535','#321b28'),13)
     for(let i=0;i<11;i++){
       const dx=w*.32*sin(17*i)
       rect(dx-18,sin(35*i)*18,25+12*cos(i*63),2.6,'#41202d7d',1)
     }
     for(const side of [-1,1]){
       const u=side*w/2
       oval(u,2,12,23,'#311721');oval(u,2,10,20,'#cb7343');oval(u,2,7,14,'#713535');oval(u,2,5,11,'#e49450')
     }
   })
 }
 function flame(x,y,k,t){
   at(x,y,k,()=>{
     c.globalCompositeOperation='lighter'
     light(0,-71,249+16*sin(t*9),'#ff4a124d')
     light(0,-14,146,'#ff7129a1')
     c.globalCompositeOperation='source-over'
     for(let i=0;i<20;i++){
       const u=sin(14.8*i),v=sin(t*5+4*i),w=(i<12?34:19)*(1+.17*v)
       const h=(148-76*Math.abs(u)+33*v)*(i<12?1:.63)
       const a=u*(i<12?85:55),drift=23*sin(t*4.9+i)
       c.beginPath();c.moveTo(a-w,3)
       c.bezierCurveTo(a-w*1.42,-.49*h,a+drift+13,-.65*h,a+drift,-h)
       c.bezierCurveTo(a+w+drift,-h*.5,a+w*.83,-h*.32,a+w,4)
       c.closePath()
       c.fillStyle=i<12?sky(-h,0,'#ff5423','#ff9817','#ffd341'):sky(-h,0,'#ffca28','#fff8aa');c.fill()
     }
     light(0,-31,74,'#fffabb')
     for(let i=0;i<82;i++){
       const u=(t*(.25+.14*sin(i*7))+i*.618)%1
       const x=88*sin(14*i)+u*(27*sin(t*3+i)+54*u)
       oval(x,-31-245*u,2.1*(1-u),4.3*(1-u),i%4?'#ffe89a':'#ff752e')
     }
   })
 }
 function hearth(x,y,k,t){
   at(x,y,k,()=>{
     oval(0,14,205,49,'#190f20');light(0,-7,309,'#f6502161')
     for(let i=0;i<19;i++){
       const a=PI+i*2*PI/19,x=175*cos(a),y=45*sin(a)
       poly(sky(y-21,y+13,'#dc7550','#593344','#261831'),x-32,y+10,x-19,y-17,x+11,y-22,x+34,y-4,x+21,y+15,x-12,y+17)
       poly('#ffb86f66',x-19,y-17,x+11,y-22,x+5,y-12,x-13,y-8)
     }
     log(0,8,232,.15);log(-3,4,218,-.19);flame(0,3,1,t)
   })
 }
 // The original Sim cutouts end at the thighs. The camp blankets overlap the
 // lower crop, and the knees, boots and bench turn towards the pit.
 function boot(x,y,dir,angle){
   at(x,y,1,()=>{
     c.scale(dir,1);c.rotate(angle)
     rect(-16,-32,33,40,'#2a1921',8)
     rect(-19,-36,38,10,'#9b613d',4)
     rect(-16,-12,53,24,sky(-13,10,'#a35731','#452233'),9)
     rect(-17,5,55,9,'#171120',3)
     for(let i=0;i<3;i++)line('#ffc06e',2,1,-23+i*7,14,-20+i*7)
   })
 }
 function cutout(img,m,scale,clip,phase,t,lift,lean){
   if(!img?.naturalWidth)return
   const a=m.avatarCrop,z=scale*Math.min(3.2,Math.max(2.2,a.zoom))
   const breath=sin(t*2.7+phase)*2.4
   c.save()
   c.beginPath();c.rect(-z,-z,2*z,z+clip);c.clip()
   c.translate(0,clip);c.rotate(lean+.016*sin(t*1.7+phase))
   c.translate(0,-clip+breath-lift)
   c.drawImage(img,-z/2+a.offsetX*z/a.zoom/100,-z/2+a.offsetY*z/a.zoom/100,z,z)
   c.restore()
 }
 function camper(m,img,slot,i,t,react,hasSweet,sweet,standing){
   const [x,y,z,dir]=slot,phase=i*7.52
   at(x,y,z,()=>{
     oval(12*dir,241,116,22,'#1d102583')
     for(const a of [-61,61]){
       rect(a-14,142,31,99,grad(a-14,0,a+15,0,'#2c1622','#884531','#2c1622'),4)
       rect(a-14,196,31,4,'#291622')
     }
     log(0,153,158,-dir*.033)
     if(standing)return
     if(react)light(0,4,126,'rgba(255,195,73,'+react*.86+')')
     const side=dir*(17+8*cos(i*29))
     for(const a of [-1,1]){
       const u=a*31+side,foot=u+dir*(8+5*sin(phase+t*2.4))
       line('#181728',47,u,149,foot,223)
       line('#34314a',36,u,149,foot,223)
       line('#ffffff26',4,u+dir*11,160,foot+dir*11,208)
       boot(foot,231,dir,react*.12*sin(t*9))
     }
     // The front folds of the blanket hide the lower edge of the source image.
     c.save()
     c.beginPath();c.moveTo(-145,-128);c.lineTo(145,-128);c.lineTo(145,91)
     c.lineTo(64,111);c.lineTo(40,138);c.lineTo(-40,138);c.lineTo(-64,111);c.lineTo(-145,91);c.clip()
     cutout(img,m,107,150,phase,t,react*9,.036*dir+.013*dir*sin(phase+t))
     c.restore()
     // Checkered fabric rests over both raised knees.
     const colors=[['#b44832','#61273a'],['#237379','#173044'],['#7c4671','#3d2440'],['#966137','#472636']]
     const [a,b]=colors[i%4],left=side-61,right=side+61
     c.save();c.beginPath()
     c.moveTo(-75,106);c.quadraticCurveTo(0,137,75,106)
     c.lineTo(Math.max(right,74),144);c.lineTo(right+4,174);c.lineTo(side-3,181);c.lineTo(left-3,171);c.lineTo(Math.min(left,-74),141)
     c.closePath();c.clip()
     rect(-115,103,230,83,sky(109,180,b,a,b))
     for(let j=-4;j<=4;j++){
       line('#130e2944',9,j*20,112,j*20+side,153,j*20+side+2,183)
       line('#ffe5a125',2,j*20+6,112,j*20+side+6,153,j*20+side+9,183)
     }
     for(const v of [125,143,164]){
       line('#26172b66',7,-96,v,side,v+5,95,v-1)
       line('#ffcc792e',2,-96,v-6,side,v-1,95,v-7)
     }
     c.restore()
     line('#ffca7959',2,-74,106,-40,117,0,122,40,117,74,106)
     if(hasSweet)sweet(side,120,.2,.53)
     light(52*dir,99,113,'rgba(255,132,27,'+(.11+.04*sin(t*8+i))+')')
   })
 }
 function dais(cx,cy,scale,t,images,n,tray,active){
   at(cx,cy,scale,()=>{
     oval(0,348,286,35,'#20132394')
     for(const side of [-1,1]){
       const x=side*98,j=+(side>0)
       const actor=byId.get(j?live.guide:live.host)
       at(x,0,1,()=>{
         if(active===j)light(0,18,161,'#ffb64799')
         for(const a of [-1,1]){
           line('#23213b',45,a*27,195,a*32,325)
           boot(a*32,330,a,0)
         }
         cutout(images[j],actor,143,218,5*j,t,active===j?4:0,-side*.025)
       })
     }
     for(const x of [-157,157])rect(x-13,203,26,147,'#38202c',6)
     rect(-185,190,370,102,sky(190,292,'#994b2f','#361d28'),9)
     for(let i=0;i<5;i++)rect(-185,194+i*21,370,3,'#2414219c')
     rect(-197,178,394,23,sky(178,201,'#ffcf70','#a2502a','#441d22'),5)
     for(const x of [-156,156]){
       rect(x-19,131,38,48,'#3b1b2b',6);rect(x-13,137,26,35,'#ffb02e',5)
       oval(x,157,9,13,'#fff6b0');poly('#48222c',x-24,135,x,115,x+24,135)
       light(x,154,89+9*cos(t*5+x),'#ff9318a1')
     }
     at(0,171,.47,()=>tray(n))
     at(0,243,1,()=>{
       poly('#ffbf57',-46,-34,46,-34,41,20,0,50,-41,20)
       poly('#0c353b',-42,-30,42,-30,37,18,0,45,-37,18)
       for(let j=0;j<3;j++)poly('#ffd085',0,-24+11*j,-14-6*j,-3+11*j,14+6*j,-3+11*j)
       rect(-3,15,6,15,'#ffd085')
       for(const side of [-1,1])for(let i=0;i<3;i++){
         const a=(70+23*i)*side
         line('#ffb050',4,a-9*side,-11,a+3*side,0,a-9*side,11)
       }
     })
   })
 }
 const rows=[
   [[500,275,.89],[346,290,.91],[194,321,.94],[120,457,.99],[286,490,1.04],[471,535,1.1],
    [1100,275,.89],[1268,297,.94],[1441,340,.98],[1411,502,1.06],[1213,536,1.1]],
   [[322,433,.94],[156,464,.96],[84,624,1.01],[121,797,1.01],[276,860,1.04],[458,912,1.06],
    [758,433,.94],[930,486,.97],[986,667,1.05],[901,842,1.06],[702,904,1.09]]
 ]
 const farewell=r=>['exit','friend','goodbye'].includes(r)
 const uses=r=>farewell(r)||['circle','rules','tray','award','last'].includes(r)
 // Keep each performer's seat as the origin, even when seeking straight
 // into the reply. The two paths meet on the camera side of the fire.
 function farewellPath(r,time,ids,pos,pair,x,H,compact,motion){
   const out=pair[1],friend=pair[0]
   const side=pos[ids.indexOf(out)][0]<x?-1:1
   const reply=r==='goodbye',decision=r==='exit'
   const clock=motion?time:10
   const part=motion&&reply?ease((clock-5.3)/1.7):0
   const lean=motion&&reply?sin(PI*ease((clock-2.7)/2.8)):0
   return (decision?[out]:[out,friend]).map(id=>{
     const i=ids.indexOf(id),[a,b,z]=pos[i],leaving=id===out
     const dir=leaving?side:-side
     const age=leaving?(decision?clock-1.42:r==='friend'&&season.shows[episode].canoe?clock:4):reply?4:clock-.16
     const rise=ease(age/.86),step=ease((age-.74)/2.15)
     const foot=b+244*z
     const span=(compact?158:170)-lean*46
     const dest=x+dir*span+(leaving?side*part*365:0)
     const cross=!leaving&&Math.sign(a-x)!==dir
     const y=foot+(H*.954-foot)*ease(step*1.65)+(leaving?part*H*.26:cross?H*.07*sin(PI*step):0)
     const size=z+(1.46-z)*step+(leaving?part*.32:0)
     const X=a+(dest-a)*(cross?ease((step-.28)/.72):step)
     const walk=motion?sin(PI*step)+(leaving?sin(PI*part):0):0
     const phase=12*clock
     const speaking=reply===leaving&&!decision
     return {i,X,y,size,rise,walk,phase,dir,lean,part:leaving?part:0,speaking}
   })
 }
 function walkOn(stage,p,k,dx,dy,canvas,t){
   const {i,X,y,size,rise,phase,walk,dir,lean,part,speaking}=p
   const node=stage.querySelector('[data-seat="'+i+'"]')
   node.hidden=!rise
   if(!rise)return
   const ratio=canvas.clientWidth/canvas.width,z=k*ratio*size
   const crouch=1-rise,tilt=-dir*(2+lean*9-part*16)
   const nod=speaking?sin(4.5*t)*1.15:0
   pierArrival.place(node,(dx+X*k)*ratio,(dy+y*k)*ratio,356*z,0,dir*(13+lean*15))
   pierArrival.stride(node,phase,walk,0,sin(2.4*t+i)*.6)
   // Bend the knees first, keeping the boots on the ground through the rise.
   const feet=node.querySelector('.is-feet')
   feet.style.transformOrigin='center 160%'
   feet.style.transform='scaleY('+(1-.49*crouch)+')'
   node.querySelector('.is-torso').style.transform='translateY('+crouch*30+'%) rotate('+(tilt+nod)+'deg)'
   node.style.filter=speaking?'drop-shadow(0 0 9px #ffbf6a9c)':'drop-shadow(1px 3px 4px #27122375)'
 }
 function seats(){
   const sh=season.shows[episode]
   return sh.canoe?sh.canoe.groups[sh.canoe.loser]:sh.voters
 }
 function roster(ids=seats()){

   return [byId.get(live.host),byId.get(live.guide),...ids.map(i=>catalog.cast[i])]
 }
 function mount(r,participants){
   let cast=''
   if(farewell(r)){
     const {shots}=season.shows[episode],voters=seats()
     const pair=shots.find(p=>p.ritual==='friend').people
     cast='<div class="farewellRig"><div class="jettyCast">'+pair.filter((_,i)=>r!=='exit'||i===1).map(id=>
       pierArrival.actor(catalog.cast[id]).replace('data-person=', 'hidden data-seat="'+voters.indexOf(id)+'" data-person=')
     ).join('')+'</div></div>'
   }
   return cast+'<div class="setCast" hidden>'+roster(r==='circle'?participants:undefined).map(m=>'<img alt="'+esc(m.name)+'" src="'+esc(m.src)+'">').join('')+'</div>'
 }
 function draw(ctx,s,time,sweet,tray){
   const {canvas}=ctx,w=canvas.width,h=canvas.height,ratio=w/h
   const compact=ratio<1.17,W=compact?1080:1600,H=compact?1350:900
   const x=W/2,stand=compact?222:144,base=compact?730:665
   const sceneWidth=compact?1500:3000
   if(!backdrop||backdrop.width!==sceneWidth*1.5)backdrop=paint(sceneWidth,H,compact)
   c=ctx
   // A recap belongs to the next episode, whose voters can be a completely different group.
   const shots=season.shows[episode].shots,ids=s.ritual==='circle'?s.people:seats()
   const actors=el('stage').querySelectorAll('.setCast img')
   const places=rows[Number(compact)]
   const pos=ids.length===12?[...places.slice(0,6),...places.slice(0,6).map(([a,b,z])=>[W-a,b,z])]:places.filter((_,i)=>(ids.length>10||i!==5)&&(ids.length>9||i!==10)&&(ids.length>8||i!==4)&&(ids.length>7||i!==9)&&(ids.length>6||i!==3))
   const {ritual:r,award}=s,who=award?ids.indexOf(s.people[0]):-1
   const motion=!reduced.matches
   const t=motion?s.offset+time:0,u=motion?ease(time/s.seconds):.5
   const fly=award?(motion?ease((time-1.16)/.97):Number(time>=1.16)):0
   const reaction=award?(motion?ease((time-1.16)/.46):Number(time>=1.16)):0
   const goodbye=farewell(r)
   const called=award||goodbye?shots.filter(p=>p.award&&(goodbye||p.award<award)).map(p=>p.people[0]):[]
   const walkers=goodbye?farewellPath(r,time,ids,pos,shots.find(p=>p.ritual==='friend').people,x,H,compact,motion):[]
   const standing=new Set(walkers.filter(p=>p.rise>0).map(p=>p.i))
   let zoom=1,aim=x,level=H/2
   if(r==='circle')zoom=1+.046*u
   if(r==='rules'||r==='tray'){
     const v=r==='rules'?.83+.17*u:1-u
     zoom=1.04+v*(compact?.95:1.04)
     level=H/2+v*(stand+96-H/2)
     aim=x+v*(r==='rules'?-29:0)
   }
   if(award){
     const pan=motion?ease((time-1.16)/1.07):fly
     const [a,b]=pos[who]
     zoom+=pan*(compact?1.57:1.58)
     aim=x+(a-x)*pan
     level=H/2+(b+81-H/2)*pan
   }
   const close=!motion||!goodbye||r==='exit'?0:r==='friend'?ease((time-1.75)/2.6):1-ease((time-5)/2)
   // Follow the two walkers into a tighter two-shot without cutting off their feet.
   const wide=Math.min(w/W,h/H*(goodbye?.79:1))
   const near=Math.min(w/(compact?650:1090),h/(compact?815:760))
   const k=wide*zoom+(near-wide)*close
   const dx=w>=W*k?(w-W*k)/2:Math.min(0,Math.max(w-W*k,w/2-k*aim))
   const dy=goodbye?(h-H*k)*(compact?.68+.32*close:1):h>=H*k?(h-H*k)*.32:Math.min(0,Math.max(h-H*k,h/2-k*level))
   if(award){
     const xScreen=(pos[who][0]*k+dx)/w
     const tail=Math.max(8,Math.min(92,100*(xScreen-.13)/.74))
     el('stage').style.setProperty('--speaker-x',tail+'%')
   }
   c.save()
   c.fillStyle=sky(0,h,'#101333','#120c20');c.fillRect(0,0,w,h)
   c.setTransform(k,0,0,k,dx,dy)
   c.drawImage(backdrop,(W-sceneWidth)/2,-320,sceneWidth,H+320)
   const bleed=(w/k-sceneWidth)/2
   if(bleed>0){
     const edge=(W-sceneWidth)/2
     c.drawImage(backdrop,0,0,96,backdrop.height,edge-bleed,-320,bleed+1,H+320)
     c.drawImage(backdrop,backdrop.width-96,0,96,backdrop.height,edge+sceneWidth-1,-320,bleed+1,H+320)
   }
   for(let j=0;j<68;j++){
     const a=(j*237)%W+18*cos(t+j),b=(j*173)%base+15*sin(t*.7+j)
     c.globalAlpha=.42+.39*sin(t*2.7+j*64);oval(a,b,1.9,1.9,'#fff78c');light(a,b,12,'#ffb85978')
   }
   c.globalAlpha=1
   for(const side of [-1,1]){
     const pole=x+side*(compact?428:705),torch=compact?353:235
     rect(pole-10,torch,20,256,grad(pole-10,0,pole+10,0,'#2d1223','#bc6330','#3a1824'))
     for(let i=0;i<5;i++)rect(pole-14,torch+7*i,28,5,'#ffc056',2)
     flame(pole,torch,.29,t+side)
   }
   light(x,base,465+18*sin(t*7),'#ff852b69')
   // Wind catches the team pennants on the two posts behind the hosts.
   for(const side of [-1,1]){
     const px=x+side*(compact?243:245),height=compact?332:198
     at(px,height,compact?1.15:1,()=>{
       const sway=6*sin(3*t+side)
       rect(-4,-88,8,232,'#502532')
       oval(0,-95,8,11,'#fac06a')
       rect(-42,-81,84,7,'#e39346',3)
       const tone=s.team==null?'#ffc459':live.teams[s.team].color
       poly(tone,-34,-74,34,-74,34+sway,-9,sway,16,-34+sway,-9)
       poly('#10213abf',-29,-71,29,-71,29+sway,-12,sway,9,-29+sway,-12)
       for(let j=0;j<3;j++)poly(tone,0,-66+12*j,-11-4*j,-46+12*j,11+4*j,-46+12*j)
       rect(-2,-24,5,12,tone)
     })
   }
   const tableScale=compact?1.08:1
   dais(x,stand,tableScale,t,actors,s.capacity-called.length-Number(fly>0),tray,r==='rules'||r==='exit'?0:r==='tray'?1:-1)
   for(let i=0;i<ids.length;i++){
     const [a,b,z]=pos[i]
     camper(catalog.cast[ids[i]],actors[i+2],[a,b,z,a<x?1:-1],i,t,
       who===i?reaction:0,called.includes(ids[i])||(who===i&&fly===1),sweet,standing.has(i))
   }
   hearth(x,base,compact?.84:1.04,t)
   if(goodbye){
     let speaker=x-98*tableScale
     for(const p of walkers){
       if(p.speaking)speaker=p.X
       walkOn(el('stage'),p,k,dx,dy,canvas,t)
     }
     const card=el('stage').querySelector('.voiceCard')
     // Keep the fire and benches in soft focus behind the two speakers.
     canvas.style.filter=close?'brightness('+(1-.32*close)+') blur('+2.6*close+'px)':''
     if(compact&&r!=='exit')card.style.top=(8+Math.max(0,20-80*(ratio-.5))*close)+'%'
     else card.style.removeProperty('top')
     const tail=((speaker*k+dx)/w-.5)*canvas.clientWidth
     card.style.setProperty('--tail','clamp(1.7em, 50% + '+tail+'px, 100% - 1.7em)')
     card.style.opacity=motion&&r==='goodbye'?1-ease((time-5.6)/.7):1
   }
   // Near leaves frame the clearing as the camera moves in.
   for(const side of [-1,1]){
     for(let j=0;j<68;j++){
       const x=side<0?j*5:W-j*5,y=H+30-59*(1-j/68)
       const h=(119+85*sin(j*77))*(1-j/68),a=side*(21+69*sin(j*29)+5*sin(t*1.6+j/8))
       poly(j%3?'#131325':'#201a33',x-24,y+31,x+a*.4-8,y-h*.5,x+a,y-h,x+a*.4+9,y-h*.49,x+25,y+27)
     }
   }
   if(fly>0&&fly<1){
     const [a,b,z]=pos[who],dest=a+(a<x?1:-1)*(17+8*cos(who*29))*z
     const X=x+(dest-x)*fly,Y=(stand+tableScale*159)*(1-fly)+(b+120*z)*fly-205*sin(PI*fly)
     light(X,Y,110,'#ffce65d1')
     for(let j=0;j<21;j++){
       const p=(j/21+t*1.4)%1
       oval(X+cos(j*19)*p*74,Y+sin(j*19)*p*74,3*(1-p),4*(1-p),'#ffffc8')
     }
     sweet(X,Y,.2+4*sin(PI*fly),.52+.55*sin(PI*fly))
   }
   c.restore()
 }
 return {uses,mount,draw,farewell}
})()
