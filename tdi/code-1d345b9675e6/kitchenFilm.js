// Episode 10. The set, food and actors all use the same seekable shot clock.
const kitchenFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#28182b',paper='#fff1c8',gold='#ffbc55'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,H,X,z,t,small,still,stage,focus,speaker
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
 function herb(x,y,k){
   at(x,y,k,()=>{
     for(let i=0;i<5;i++){
       c.rotate(1.27)
       path(i%2?'#337647':'#6aa636',0,0,0,-12,-12,-10,-20,1,-37,10,-22,13,-12)
       path('#c6d75c',2,0,0,0,-27)
     }
   })
 }
 function fruit(x,y,k,color){
   at(x,y,k,()=>{
     oval(2,7,30,26,ink);oval(0,3,28,26,color);oval(-9,-7,9,5,'#fff6dba3')
     herb(0,-18,.41)
   })
 }
 function pine(x,y,k){
   at(x,y,k,()=>{
     for(let j=0;j<4;j++)path('#174749',0,0,-176+j*35,-20-j*6,-103+j*35,2,-116+j*35,22+j*6,-100+j*35)
   })
 }
 function view(late){
   const w=W*.281,h=H*.507,y=H*.115
   box(X-w-17,y-15,w*2+34,h+22,ink,18)
   c.save();c.beginPath();c.rect(X-w,y,2*w,h);c.clip()
   box(X-w,y,w*2,h,late?grad(y,y+h,'#893c68','#ff9f61','#ffed95'):grad(y,y+h,'#2ea9c2','#f9e69e','#fffac5'))
   const sun=X+w*(late?.52:-.4)
   glow(sun,y+h*.51,218*z,'#ffec93ee');oval(sun,y+h*.51,74*z,paper)
   for(let i=-1;i<=5;i++){
     const x=X-w+i*w*.48+19*sin(.35*t+i)
     path('#ffefc691',0,x,260,x+64,252,x+118,228,x+182,252,x+275,260)
     path(late?'#91425c':'#548e89',0,x-w*.71,490,x,287+71*sin(i*8),x+w*.57,490)
   }
   for(let i=-1;i<37;i++)pine(X-w+w*i/17,480,(.43+.288*cos(i*7))*z)
   box(X-w,471,2*w,h,late?'#ba6256':'#339d9f')
   for(let j=0;j<47;j++)box(X-w+(w*2*j*.619+18*t)%(2*w),476+(j*53)%84,62*z,3,'#fff7b678')
   for(let j=1;j<5;j++)box(X-w+2*w*j/5-9*z,y,18*z,h,'#4e2a2a')
   box(X-w,296,w*2,16,'#4e2a2a')
   c.restore()
   box(X-w-29,y+h,2*w+58,24,'#d27740',6)
 }
 function jar(x,y,k,col){
   at(x,y,k,()=>{
     box(-29,-73,58,77,'#251934',12);box(-25,-68,50,68,'#edffff83',11)
     box(-24,-51,48,50,col,10);box(-26,-81,52,15,'#edac60',5)
     box(-23,-41,46,24,'#ffedb9',3);box(-9,-32,19,4,ink)
     box(-19,-64,6,50,'#ffffff90',3)
   })
 }
 function hall(late,tone){
   box(0,0,W,H,grad(0,H,ink,'#783839','#ac6037','#371d32'))
   for(let i=0;i<11;i++){
     box(0,i*60,W,55,grad(i*60,i*60+55,'#ac5934','#643131'))
     for(let j=0;j<7;j++)box((j*351+i*303)%W,i*60+18,158,3,'#f9a55945')
   }
   view(late)
   for(let d of [-1,1]){
     const x=X+d*W*.398
     for(let j=0;j<3;j++){
       const y=243+j*127
       box(x-.094*W,y,.188*W,21,ink);box(x-.094*W,y,.188*W,7,'#ef9b57')
       for(let i=-2;i<=2;i++){
         const u=x+i*W*.036
         if(!j&&d<0){
           path(ink,10,u,27,u,178)
           oval(u,177,W*.016,W*.018,'#f5a450');oval(u,181,W*.014,W*.015,'#983c29')
         }else jar(u,y-1,W/2190,[tone,'#8baa4d','#d13d27','#efa23c'][(j+i+3)%4])
       }
     }
     box(x-.127*W,546,W*.25,159,'#30514c')
     box(x-.135*W,541,W*.27,20,'#ffc075')
     for(let j=-1;j<2;j++)box(x+j*W*.079-W*.03,586,W*.06,102,'#193b3c',8)
   }
   box(0,663,W,H-663,'#65383c')
   for(let i=0;i<4;i++)for(let j=-12;j<12;j+=2){
     const x=X+(j+i%2)*W*.091
     box(x,663+i*61,W*.091,61,'#bf8058')
   }
   path(ink,30,0,0,W,0)
   for(let i=0;i<4;i++){
     const x=W*(.06+i*.293)+6*sin(t*1.6+i),y=121+38*(i%2)
     path(ink,7,x-7,-3,x,y)
     oval(x,y,24,28,'#fff5b1');glow(x,y,142*z,'#ffad3883')
     path('#293536',0,x-63*z,y,x-26*z,y-47*z,x+26*z,y-47*z,x+63*z,y)
     box(x-61*z,y-6,122*z,7,gold)
   }
   box(0,0,W,H,'#2116322e')
 }
 function counter(y,tone){
   box(0,y,W,H-y,'#3f202b')
   for(let j=0;j<5;j++)box(0,y+27*j,W,25,grad(y+27*j,y+27*j+26,'#ffbf6a','#be693c'))
   box(0,y+135,W,H-y-135,grad(y+135,H,'#542633','#76332c'))
   for(let i=0;i<24;i++)box(i*W/24,y+135,4,120,'#29172987')
   box(0,y+136,W,16,tone)
   for(let d of [-1,1])for(let i=0;i<3;i++)path(paper,7,X+d*(61+45*i),y+196,X+d*(46+45*i),y+178,X+d*(61+45*i),y+160)
 }
 function steam(x,y,k,amount){
   for(let i=0;i<19;i++){
     const u=(i*.618+t*.51)%1
     oval(x+k*(sin(7*i)*68+u*34*cos(i+t)),y-k*u*193*amount,k*(10+u*26),k*(12+u*38),'rgba(255,244,215,'+(.34*(1-u))+')')
   }
 }
 function lemon(x,y,k){
   oval(x,y,44*k,24*k,'#fb9926');oval(x,y-4*k,41*k,23*k,'#fff5a9')
   for(let i=0;i<8;i++){
     const a=i*PI/4
     path('#ffbe20',0,x,y-4*k,x+k*36*cos(a),y+k*(19*sin(a)-4),x+k*36*cos(a+.68),y+k*(19*sin(a+.68)-4))
   }
 }
 function main(k){
   if(k===0){
     path('#dd7041',0,-85,0,-153,-44,-144,43)
     oval(8,3,113,48,ink);oval(8,-4,111,46,grad(-50,39,'#ffce70','#d46a31','#9a3724'))
     oval(87,-9,7,7,ink)
     for(let j=-1;j<=1;j++)path('#803b27',7,34*j+9,-39,34*j-12,-6,34*j+2,29)
     lemon(-44,13,.83)
   }else{
     for(let i of [-1,1])at(44*i,0,.91,()=>{
       c.rotate(.31*i)
       box(-9,-79,18,57,paper,7);oval(7,-79,12,10,paper);oval(-7,-79,12,10,paper)
       oval(0,5,50,64,ink);oval(0,4,46,59,grad(-55,64,'#ffac49','#da562c','#7d2527'))
       oval(13,-9,19,12,'#ffd07294')
     })
   }
   herb(55,23,.9)
 }
 function cake(k,count,slump,berries,assembly){
   const icing=k?'#592737':'#fff0c6',sponge=k?'#9e4941':'#df9045'
   for(let j=0;j<count;j++){
     const drop=assembly==null||!j?0:1-ease(j*1.58-.79,j*1.58,assembly)
     if(drop===1)continue
     const y=-j*45-147*drop,x=j*slump*27+54*drop
     box(x-115,y-26,230,54,sponge)
     oval(x,y+24,115,29,sponge)
     oval(x,y+9,115,29,icing);box(x-115,y-22,230,33,icing)
     oval(x,y-21,115,29,k?'#7d3940':paper)
     for(let i=0;i<8;i++)box(x-100+i*26,y+16-12*cos(i*.9),12,18,icing,5)
   }
   for(let j=0;j<berries;j++){
     const a=PI*j/5
     const fall=assembly==null?0:1-ease(5+j*.43,5.55+j*.43,assembly)
     if(fall<1)fruit((count-1)*slump*27+82*cos(a),18*sin(a)-45*(count-1)-35-121*fall,.51,k?'#fd335b':'#494097')
   }
 }
 function plate(d,x,y,k){
   at(x,y,k,()=>{
     oval(0,12,201,63,'#39192e69');oval(0,0,192,60,'#81a2a2');oval(0,-9,194,61,paper)
     oval(0,-9,170,49,'#48938b');oval(0,-9,163,45,'#ffdbab')
     if(d.course===0){
       oval(0,-14,131,55,'#b3cede');box(-131,-65,262,52,'#b3cede')
       oval(0,-66,144,53,paper);oval(0,-63,129,44,d.k?'#f8992e':'#df4623')
       for(let j=0;j<30;j++)oval(cos(j*.42)*j*3,-64+sin(j*.42)*j,6,4,paper)
       herb(0,-76,.88);steam(0,-85,.77,1)
     }else if(d.course===1){
       main(d.k)
       for(let j=0;j<5;j++)oval(j*23-91,27+5*cos(j),13,10,'#7fa538')
       steam(0,-45,.61,.8)
     }else cake(d.k,3,d.slip&&!d.rescued?1:0,10)
   })
 }
 function cook(d,u){
   const {course,k,slip,rescued}=d
   const panic=slip?ease(3.6,4.7,u)*(rescued?1-ease(7.5,9.3,u):1):0
   const heat=1+panic*.94
   if(course<2){
     box(-221,24,442,61,ink,18)
     box(-217,38,434,43,'#42606b',12)
     for(let j of [-1,1])oval(j*132,56,19,19,'#ff8150')
     glow(0,-8,203,'#ff9b2b96')
     for(let i=0;i<15;i++){
       const x=i*20-142
       path(i%2?'#ff8b23':'#ffd648',0,x-18,27,x+9*sin(i+t),-heat*(44+24*sin(9*t+i)),x+20,26)
     }
   }
   if(!course){
     oval(0,0,151,35,'#193042')
     box(-193,-87,386,29,ink,12)
     box(-151,-133,302,135,grad(-133,0,'#38626a','#1d3746'),16)
     for(let j=0;j<3;j++)box(-124+j*15,-112,10,101,'#8ce9e835',6)
     oval(0,-131,164,45,'#ffd899');oval(0,-131,152,38,'#29212e')
     const y=-111-ease(0,3,u)*18-panic*11
     oval(0,y,148,34,k?'#ffad38':'#dc401f')
     for(let j=0;j<15;j++){
       const f=(t*1.3+.37*j)%1
       oval(123*sin(j*8),y+18*sin(39*j)-f*14,5+7*f,3+6*f,'#fff6b270')
     }
     at(57*sin(5*t),y,1,()=>{
       c.rotate(.49*sin(4*t))
       box(-8,-151,16,151,'#cd793f',7);oval(0,-139,11,15,'#ffd997')
     })
     for(let j=0;j<7;j++){
       const f=ease(.17+j*.28,1+j*.28,u)
       if(f>0&&f<1)fruit((j%2?1:-1)*144*(1-f),y-159*(1-f),.61,k?gold:'#f45b39')
       if(panic)box(j*43-138,-106+12*sin(j),15,panic*(63+61*sin(14*j)),k?gold:'#f65021',8)
     }
     steam(0,y,1,heat)
   }else if(course===1){
     const toss=still?0:max(0,sin(PI*min(1,max(0,(u-2.7)/1.44))))
     at(0,-38-12*toss,1,()=>{
       c.rotate(-.16*toss)
       box(126,-29,221,28,ink,14);box(181,-24,160,14,'#a13e2d',6)
       oval(0,10,176,49,ink);oval(0,-12,187,51,'#799798');oval(0,-13,178,46,'#232035')
       at(29*panic,-21-toss*206,1,()=>{
         c.rotate(PI*2*ease(2.7,4.14,u));main(k)
       })
     })
     steam(0,-97,1.05,heat)
     if(panic)for(let i=0;i<13;i++){
       const f=(i*.478+t*.51)%1
       oval(81*sin(i*8+t),-87-f*212,panic*(26+44*f),panic*(32+39*f),'#251a3470')
     }
     if(u>8)lemon(61,-57,1.1*ease(8,9,u))
   }else{
     oval(0,38,174,42,'#4e2034');oval(0,26,174,42,paper)
     cake(k,3,panic,10,still?12:u)
     for(let i=0;i<34;i++){
       const f=(i*.34+t)%1
       if(u>8)oval(115*sin(i*7),-244+105*f,3,4,'#fff2e4')
     }
   }
   if(slip&&!still)for(let i=0;i<27;i++){
     const f=(u-4-.023*i)/1.1
     if(f>=0&&f<1)oval(210*sin(i*8)*f,-137-180*sin(f*PI)+f*189,7,9,course===2?paper:gold)
   }
 }
 function actorPose(id,x,y,h,lean=0,walk=0,hop=0){
   const n=stage.kitchenCast.get(id),scale=stage.clientWidth/W
   place(n,x*scale,y*scale,h*scale,lean,-lean*.83)
   stride(n,9*t,still?0:walk,0,hop)
   n.classList.toggle('speaks',speaker===id)
   if(speaker===id)focus=x+h*lean*.017
 }
 function group(s){
   const front=s.kitchen==='cook'
   const crew=s.people,active=front?[s.dish.a,s.dish.b]:[]
   const crowd=crew.filter(id=>!active.includes(id))
   const rows=front?3:small?4:6
   for(const [j,id] of crowd.entries()){
     const depth=Math.ceil(crowd.length/rows)
     const capacity=Math.ceil(crowd.length/depth)
     const row=Math.floor(j/capacity),count=min(capacity,crowd.length-row*capacity)
     const walk=1-ease(j*.093,2.4+j*.093,t)
     const h=front?min(H*.307,W*.382):min(H*(small?.213:.354)+row*28,W*.87/count*2.54)
     const span=front?.45:.86
     const behindPan=front&&s.dish.course===1&&!small&&count===1
     const moveAside=behindPan?.135*ease(1.7,2.7,t)*(1-ease(4.5,6,t)):0
     const x=X+W*(span*((j%capacity+.5)/count-.5)+walk*(j%2?.13:-.13)-moveAside)
     const y=H*(front?.727:small?.9-(depth-1-row)*.168:.918-(depth-1-row)*.148)
     actorPose(id,x,y,h*(1-.22*walk),1.25*sin(t*3+j),walk)
   }
   if(front)for(const [j,id] of active.entries()){
     const dir=j?1:-1,back=s.dish.slip?sin(PI*ease(3.95,5.67,t)):0
     const reach=ease(.1,2.4,t)
     const x=X+dir*W*((small?.29:.247)+.109*(1-reach)+.04*back)
     const y=.934*H,h=min(H*.574,W*.777)
     actorPose(id,x,y,h,-dir*(5*reach-13*back)+2*sin(t*3),1-reach,back*6)
   }
 }
 function display(s,u){
   const kind=s.kitchen
   if(kind==='brief')return group(s)
   const y=H*.72,unit=min(1,W/1240)
   if(kind==='cook')group(s)
   else{
     const ids=kind==='taste'?[s.lines[0][0],s.dish.a]:kind==='sauce'?['guide']:s.people
     const leads=kind==='pantry'?[ids[1],ids[2]]:kind==='plate'?[ids.at(-1),ids[0]]:ids
     for(const [j,id] of leads.entries()){
       const d=leads.length===1?0:j?1:-1,walk=1-ease(0,2,t)
       const h=min(H*.799,W*1.01)
       const taste=kind==='taste'?sin(PI*ease(1.3,3.8,t)):0
       actorPose(id,X+d*W*(.245+.084*walk),y+h*.54,h,-d*(4+4*taste)+1.4*sin(t*3+j),walk)
     }
   }
   counter(y,live.teams[s.team??0].color)
   if(kind==='cook'){
     const scale=min(1.05,W/785)
     at(X,y+49,scale,()=>cook(s.dish,u))
     for(let j=0;j<4;j++){
       const x=X+(j%2?1:-1)*W*(.349+.047*(j>1))
       if(j%2)fruit(x,y+88-22*j,unit*1.48,j===1?'#e34931':gold)
       else jar(x,y+91-15*j,unit*1.41,j?'#eea835':'#9dba55')
     }
   }else if(kind==='pantry'){
     for(let j=0;j<9;j++){
       const v=ease(.22*j,1.3+.22*j,t),x=W*(.085+.103*j)
       at(x,y+72-211*(1-v),unit*1.9,()=>{
         if(j%3===0)jar(0,0,1,j?'#9aaa46':'#d3572b')
         else if(j%3===1)fruit(0,-15,1.43,j===4?'#652576':'#ee492d')
         else lemon(0,0,1.3)
       })
     }
   }else if(kind==='plate'){
     for(const [j,d] of s.menu.entries()){
       const f=ease(.3+1.4*j,1.79+1.4*j,t)
       plate(d,W*(.18+.32*j)-W*(1-f),y+68+11*sin(j*4),min(1.14,W/1346))
     }
   }else if(kind==='taste'){
     plate(s.dish,X,y+72,min(1.38,W/526))
     const drop=ease(1.42,3.36,t)
     at(X-W*.072,y-171+drop*130,min(1.32,W/736),()=>{
       c.rotate(.78-drop*.42)
       box(-7,-118,14,121,'#e1faff',7)
       if(s.dish.course===0){
         oval(0,6,26,38,'#e1faff');oval(2,8,19,30,'#7096a2')
       }else{
         box(-16,-23,32,28,'#b1d6db',9)
         for(let i=-1;i<=1;i++)box(i*13-3,0,6,42,paper,3)
       }
     })
   }else if(kind==='sauce'){
     for(let j=0;j<2;j++){
       const f=u>=4&&j===s.duel.pick
       at(X+(j?1:-1)*.233*W,y+41,unit*1.5,()=>{
         if(f)glow(0,0,177,'#ffed8799')
         oval(0,26,103,34,ink);oval(0,0,98,57,paper)
         oval(0,-24,106,43,'#fffbbd');oval(0,-24,95,34,j?'#a4472e':'#f6a434')
         herb(0,-26,.83)
         box(-38,23,76,45,f?live.teams[j].color:ink,9)
         c.fillStyle=f?ink:paper;c.font='32px Sim';c.textAlign='center';c.fillText(j?'II':'I',0,57)
       })
     }
   }
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   root.className='cinematic kitchenScene'
   const people=s.kitchen==='taste'?[s.lines[0][0],s.dish.a]:s.kitchen==='sauce'?['guide']:s.people
   const tm=live.teams[s.team]
   root.style.setProperty('--board',tm?.color||gold)
   root.innerHTML='<canvas id="set"></canvas><div class="cookLens"><div class="jettyCast">'+
     people.map(id=>actor(sim(id))).join('')+'</div></div><canvas class="cookFx"></canvas><div class="cookShade"></div>'+
     '<div class="cookTitle"><b>'+esc(s.label)+'</b><span>'+esc(s.headline)+'</span></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="cookTag" hidden></div>'+
     (s.before?'<div class="cookScore">'+live.teams.map(t=>'<span style="--team:'+t.color+'">'+emblem(t)+'<b></b></span>').join('')+'</div>':'')
   const lens=root.querySelector('.cookLens')
   pierArrival.mount(lens,s)
   root.kitchenCast=new Map(people.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   const lead=season.shows[9].kitchen.leads[s.team]
   if(root.kitchenCast.has(lead)){
     root.kitchenCast.get(lead).querySelector('.is-torso').insertAdjacentHTML('beforeend',
       '<svg class="toque" viewBox="0 0 120 90"><path fill="#fffce5" stroke="#351f26" stroke-width="4" d="M24 80 20 48Q-12 21 29 15Q48 -7 78 12Q118 7 110 42L99 52 96 80Z"/><path fill="#b9c9cf" d="M32 30 48 59 68 58 75 29 74 59 99 53 94 77H27L22 45 39 53Z"/><path fill="var(--board)" d="M24 58H98L96 71H26Z"/></svg>')
   }
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.cookFx')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   H=900;W=H*canvas.width/canvas.height;X=W/2;z=min(1,W/1420);small=W<H*1.15
   still=reduced.matches;t=still?5:time
   const line=s.lines[Math.floor(time/4)]
   speaker=line?.[0];focus=null
   const detail=s.kitchen==='cook'?ease(1.4,3.55,t)*(1-ease(4.4,6.6,t)):0
   const scale=canvas.height/H,zoom=still?1:1+.059*ease(0,s.seconds,t)+detail*(small?.07:.134)
   for(const layer of [canvas,stage.querySelector('.cookLens'),fx]){
     layer.style.transformOrigin='50% 62%'
     layer.style.transform='scale('+zoom+')'
   }
   c=canvas.getContext('2d');c.save();c.scale(scale,scale)
   hall(!!s.before||s.kitchen==='sauce',live.teams[s.team??0].color)
   if(s.kitchen==='brief'){
     // Extend the tiled floor under the back row in the wide shot.
     for(let i=0;i<6;i++)for(let j=-12;j<12;j++){
       box(X+j*W*.091,522+i*64,W*.091+1,65,(j+i)%2?'#7b443a':'#c48651')
     }
   }
   c.restore()
   c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,H)
   display(s,time)
   c.restore()
   const bubble=stage.querySelector('.lifeTalk')
   bubble.hidden=!line||s.broll
   if(!bubble.hidden){
     const x=X+((focus??X)-X)*zoom
     bubble.style.setProperty('--source',100*x/W+'cqw')
     bubble.style.setProperty('--speaker',typeof speaker==='string'?gold:live.teams[s.team].color)
     if(bubble.dataset.beat!==String(Math.floor(time/4))){
       bubble.dataset.beat=Math.floor(time/4)
       bubble.querySelector('h1').textContent=sim(speaker).name
       bubble.querySelector('p').textContent=line[1]
     }
   }
   const shown=s.kitchen==='taste'?time>=4:time>=8,tag=stage.querySelector('.cookTag')
   const d=s.dish
   let msg=''
   if(s.before){
     const board=shown?s.after:s.before
     stage.querySelectorAll('.cookScore b').forEach((el,k)=>{if(el.textContent!==String(board[k]))el.textContent=board[k]})
     if(shown)msg='Íz '+d.taste+'/6   ·   Tálalás '+d.look+'/4   ·   +'+d.points+' pont'
   }else if(s.event&&shown)msg=s.event.title+' · Bizalom '+(s.event.value>0?'+':'')+s.event.value
   else if(s.kitchen==='sauce'&&time>=4)msg=live.teams[s.duel.pick].name+' · A Séf választása'
   else if(s.kitchen==='plate')msg=time>=7.8?'Lejárt az idő!':'Tálalás · '+Math.ceil(8-time)+' mp'
   tag.hidden=!msg||s.broll
   if(tag.textContent!==msg)tag.textContent=msg
   if(!s.broll&&stage.dataset.kitchenBeat!==s.kitchen+shown){
     stage.dataset.kitchenBeat=s.kitchen+shown
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const rows=[]
   shots.slice(0,index+1).forEach((s,i)=>{
     if(!s.dish)return
     const taste=s.kitchen==='taste'
     if(i===index&&time<(taste?4:8))return
     const d=s.dish
     rows.unshift('<button data-cut="'+i+'">'+avatar(catalog.cast[d.a])+
       '<span><b>'+esc(d.title)+'</b><br>'+esc(live.teams[d.k].name)+' · '+(taste?'Kóstolás':'Elkészítés')+
       '</span><strong>'+(taste?d.points+' / 10':d.slip?d.rescued?'Megmentve':'Hiba':'Elkészült')+'</strong></button>')
   })
   el('journal').innerHTML='<h3>Konyhanapló</h3>'+rows.join('')
 }
 function report(g){
   return '<details class="matchReport kitchenReport"><summary>Főzőpróba · A zsűri pontjai</summary><div>'+g.groups.map((group,k)=>
     '<table><caption>'+esc(live.teams[k].name)+' · '+g.totals[k]+' / 30</caption><thead><tr><th>Fogás</th><th>Íz</th><th>Tálalás</th><th>Pont</th></tr></thead><tbody>'+
     g.dishes.filter(d=>d.k===k).map(d=>'<tr><th>'+esc(d.title)+'<small>'+d.crew.map(person).join(' · ')+'</small></th><td>'+d.taste+'/6</td><td>'+d.look+'/4</td><td>'+d.points+'</td></tr>').join('')+
     '</tbody></table>').join('')+'</div></details>'
 }
 function diningRoom(canvas,time,late){
   H=900;W=H*canvas.width/canvas.height;X=W/2;z=min(1,W/1420);t=time
   c=canvas.getContext('2d');c.save();c.scale(canvas.height/H,canvas.height/H)
   hall(late,gold)
   c.restore()
 }
 return {mount,draw,journal,report,diningRoom}
})()
