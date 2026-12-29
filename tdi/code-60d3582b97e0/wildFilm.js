// Coordinates are in a 900-unit high frame. The two canvases share the Sim camera.
const wildFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,abs,PI}=Math
 const ink='#251b2f',cream='#fff1ca',gold='#ffb73b',mint='#72ffcc',red='#f45936'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let stage,W,c,k,t,small,speaker,source
 function pose(id,x,y,h,lean=0,walk=0,hop=0){
   const el=stage.cast.get(id)
   place(el,x*k,y*k,h*k,lean,lean*1.72)
   stride(el,t*10,walk,hop,.67*sin(t*3+x))
   el.style.zIndex=Math.round(y)
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
 }
 function eye(x,y,blink){
   oval(x,y,6,blink?1:8,ink)
   if(!blink)oval(x+2,y-3,2,2,'white')
 }
 function animal(kind,x,y,size,walk=0,dir=1,look=0){
   const [hare,fox,duck,mask,dam,nut,skunk]=wildlife.map((_,i)=>kind===i)
   const fur=['#d18b5d','#ec5721','#aaa395','#90949d','#a05b38','#df662e','#303048'][kind]
   const dark=['#8c503c','#862e26','#59433b','#49465a','#64332a','#972d25','#131324'][kind]
   const step=t*(nut?17:hare?10:duck?7:11)+kind
   const bounce=walk*abs(sin(step))*(hare?31:nut?16:6)
   const blink=(t+kind*.71)%3.1<.13
   at(x,y,size,()=>{
     c.scale(dir,1)
     oval(0,0,85,11,'#17202165')
     c.translate(0,-bounce)
     if(duck){
       for(const side of [-1,1]){
         const u=side*walk*sin(step)*15
         line(side*13,-37,side*13+u,-7,'#e4762a',7)
         oval(side*13+u+7,-6,16,6,gold)
       }
       at(0,-54,1,()=>{
         path('M-25 -9L-91 -32Q-75 7-51 9Z','#213841',4)
         oval(0,2,66,38,ink);oval(0,0,63,35,'#c9bfb1')
         oval(37,-7,26,38,'#88442e')
         line(28,-32,58,-32,cream,9)
         at(40,-39,1,()=>{
           oval(0,-20,31,34,ink);oval(0,-21,28,30,'#106959')
           oval(2,-32,20,14,'#218973')
           path('M18 -17Q64 -13 57 -3Q39 5 17 -4Z',gold,3)
           eye(8,-25,blink)
         },look*.44)
         at(-3,-8,1,()=>{
           path('M21 1Q-9 -28-66 -5Q-37 33 12 20Z','#817972',3)
           path('M-14 3L-55 -4L-38 12L-14 16Z','#314b94')
           line(-37,14,-13,17,cream,4)
         },.1+walk*.35*sin(step))
       },walk*.087*sin(step))
       return
     }
     at(-45,-51,1,()=>{
       if(hare)oval(-19,0,22,22,cream)
       if(fox){
         path('M5 8Q-28 -49-113 -33Q-86 24-19 24L3 19Z',fur,4)
         path('M-108 -31L-70 -29L-81 -20L-58 -13L-75 -6L-88 -5Z',cream)
       }
       if(mask){
         line(0,7,-90,-24,ink,39);line(0,7,-90,-24,fur,33)
         for(let j=0;j<4;j++)line(-23*j-13,-15-j*8,-23*j-24,12-j*8,dark,12)
       }
       if(dam){
         oval(-45,15,62,20,ink);oval(-45,15,60,17,'#643831')
         for(let j=0;j<6;j++){
           line(-87+j*13,4,-72+j*13,26,ink,2)
           line(-72+j*13,4,-87+j*13,26,ink,2)
         }
       }
       if(nut||skunk){
         path('M7 17C-129 25-132 -145-44 -129C-1 -124-18 -62-54 -79Q-51 -44-5 -19Z',fur,5)
         path('M-13 9Q-117 -37-80 -102Q-57 -139-34 -103Q-64 -120-66 -73Q-64 -32-13 9',skunk?cream:'#ffa454')
       }
     },(dam?-.26:0)+sin(t*3+kind)*.13+walk*.15*cos(step))
     for(const side of [-1,1])for(const rear of [-1,1]){
       const u=(hare?rear:side*rear)*sin(step)*walk
       const v=max(0,(hare?rear:side*rear)*cos(step))*walk
       const px=rear*38+side*7
       const col=side===-1?dark:fur
       line(px,-45,px+u*18,-10-v*13,col,hare&&rear<0?27:18)
       oval(px+u*18+5,-8-v*13,hare?21:15,8,fox?ink:col)
     }
     oval(0,-55,67,39,ink);oval(0,-56,64,36,fur)
     oval(7,-41,48,20,skunk?dark:dam?'#c88049':'#ffdfb3')
     if(skunk)path('M-58 -72Q-6 -112 54 -70Q17 -81 -58 -72Z',cream)
     if(hare||nut||dam)oval(-31,-49,32,31,fur)
     at(49,-87+sin(t*3)*2+look*14,1,()=>{
       for(const side of [-1,1]){
         at(side*20,-27,1,()=>{
           if(hare){
             oval(0,-35,14,47,ink);oval(0,-35,11,45,fur);oval(0,-38,6,35,'#ffb39e')
           }else if(fox||nut){
             path('M-15 6L0 -29L16 9Z',fur,4);path('M-8 1L0 -16L7 3Z',dark)
           }else{
             oval(0,-4,14,15,dark);oval(0,-5,8,8,'#e49887')
           }
         },side*(.29+.14*sin(t*4+side))-.23)
       }
       oval(0,0,43,41,ink);oval(0,0,40,38,fur)
       if(mask||fox)path('M-42 -6Q-25 8 0 4Q29 7 44 -7Q30 36 0 38Q-33 34-42 -6Z',cream)
       if(mask)for(const side of [-1,1])at(side*20,-3,1,()=>oval(0,0,20,14,'#34303e'),side*.18)
       if(skunk)path('M-10 -37L0 8L10 -37Z',cream)
       for(const side of [-1,1]){
         if(mask||skunk)oval(6+side*17,-4,7,9,'#eee4ce')
         eye(6+side*17,-4,blink)
       }
       if(dam){box(2,23,17,17,cream,2);line(11,28,11,40,dark,2)}
       for(const side of [-1,1])oval(10+side*10,17,15,11,cream)
       oval(10,9,10,7,hare?'#cf6660':ink)
       line(10,16,10,21,dark,2)
       if(hare||mask)for(const side of [-1,1])for(const j of [0,1])line(9+20*side,16+j*4,9+46*side,12+j*11,ink,1.8)
     },look*.27+.05*sin(3*t))
   })
 }
 function paw(x,y,z,kind,col){
   at(x,y,z,()=>{
     if(kind===2)path('M0 16L-23 -17L-8 -8L0 -27L9 -7L23 -17Z',col)
     else{
       oval(0,5,14,10,col)
       const n=kind===3||kind===4?5:4
       for(let j=0;j<n;j++){
         const a=(j/(n-1)-.5)*2.5
         oval(18*sin(a),-3-15*cos(a),4,kind===0?10:6,col)
       }
     }
   },1.18)
 }
 function bait(r,x,y,z){
   at(x,y,z,()=>{
     oval(0,0,40,8,'#24243357')
     switch(r.kind){
       case 0:
         path('M-35 -5L22 -29L30 -6Z','#ff7627',3)
         for(let j=0;j<3;j++)line(24,-17,32+j*10,-46+j*14,'#73bc38',8)
         break
       case 1:
       case 5:
         oval(0,-20,22,21,r.kind===1?red:'#8e4727')
         line(0,-40,6,-52,ink,5);oval(12,-44,11,5,'#81b64f')
         if(r.kind===5)box(-23,-40,46,16,'#613426',6)
         break
       case 4:
         line(-36,-6,40,-24,'#703720',8)
         for(let j=0;j<4;j++)oval(j*16-14,-20-j*4,9,6,'#93b951')
         break
       default:
         for(let j=0;j<8;j++){
           const u=sin(j*3.8)*25,v=-10-j*3
           oval(u,v,10,10,r.kind===2?'#99cb3c':r.kind===3?'#713e89':'#425abc')
           oval(u-3,v-4,2,2,'white')
         }
     }
   })
 }
 function habitat(kind,pan){
   const water=kind===2||kind===4
   for(let j=0;j<20;j++){
     const x=W*(j-1)/17+pan*.25
     if(j<5||j>14||kind===5||kind===6)pine(x,557,1.3+.65*sin(j*38),j%2?'#16504a':'#273e42')
   }
   if(water){
     box(0,499,W,149,grad(499,648,'#78c4a0','#249589','#185d69'))
     for(let j=0;j<52;j++)box((j*193)%W+15*sin(t+j),503+j*79%122,8+j%9*7,3,'#fffcb56c',2)
   }
   const grass=['#93b440','#b09048','#bab973','#7c9a50','#98aa57','#7e9640','#62944d'][kind]
   if(!water)box(0,537,W,137,grad(537,674,'#29513d',grass))
   box(0,637,W,263,grad(637,890,grass,'#6a8c46','#183834'))
   path('M0 739Q'+W*.37+' 671 '+W+' 710V831Q'+W*.48+' 788 0 853Z',grad(685,836,'#dea956','#d38447','#ad5439'))
   for(let j=0;j<81;j++){
     const x=((j*179+pan+W)%(W+60))-30,y=678+j*53%156
     oval(x,y,5+j%21,3,j%2?'#ffdf842f':'#7839333b')
   }
   if(kind===3||kind===4||kind===1){
     at(W*.69+pan,572,min(1.3,W/750),()=>{
       for(let j=0;j<6;j++)at(-230+j*88,45,1,()=>{
         box(-26,-55,61,125,'#673b2a',6)
         box(-23,-53,18,119,'#b67338',4)
         oval(3,-54,31,9,'#ffb759')
       },kind===4?.6*sin(j):0)
       for(let j=0;j<3;j++)at(0,j*26,1,()=>{
         box(-331,-34,649,42,'#563032',10);box(-320,-29,632,26,'#a25a30',8)
         line(-304,-22,311,-22,'#cd8240',4);oval(303,-15,14,18,'#ffbf6a')
       },kind===4?.21*sin(j*4):0)
       if(kind===3){
         for(let j=-2;j<3;j++)box(j*125-8,-101,16,85,'#51282a')
         line(-252,-94,252,-94,gold,9)
       }
     })
   }
   for(let i=0;i<34;i++){
     const x=W*((i*37%83)/83)+pan*.68,y=619+38*sin(i*7)
     if((kind===2||kind===4)&&(x>W*.75||x<W*.26)){
       const tip=x+16*sin(i+t),h=135+36*cos(i)
       line(x,y,tip,y-h,'#477045',5);line(tip,y-h,tip,y-h+38,'#703332',12)
     }else if(!water){
       const color=kind===1?'#356f5b':'#356042'
       oval(x,y,52,21+i%29,color)
       if(kind===1||kind===0)for(let j=0;j<5;j++)oval(x+27*sin(j*4),y-13+j*3,6,6,kind===1?'#6c83b6':cream)
     }
   }
   for(const side of [-1,1]){
     const x=W*(.5+.49*side)+pan*.52
     at(x,611,min(1.7,W/631),()=>{
       path('M-80 30L-30 -87L-53 -710H51L23 -113L63 26L0 8Z','#432935')
       path('M-66 26L-25 -85L-46 -710H-9L-4 -141Z','#8a4532')
       for(let j=0;j<6;j++)oval(66*sin(j*4),-450+55*sin(j*3),101,76,j%2?'#23483b':'#245847')
     })
   }
   for(let j=0;j<14;j++){
     c.globalAlpha=.54
     const x=(W+91)*((t*.019+j*.135)%1)-45,y=534+93*sin(j+t)
     glow(x,y,16,'#ffe273');oval(x,y,3,3,cream)
     c.globalAlpha=1
   }
 }
 function leaves(kind){
   for(let j=0;j<36;j++){
     const x=W*j/35
     const y=915-76*Math.pow(abs(j/17.5-1),6)
     at(x,y,.75+.33*sin(j*13),()=>{
       for(let m=-2;m<3;m++)at(0,0,1,()=>path('M0 0Q-39 -55 0 -107Q27 -45 0 0Z',m%2?'#133e37':'#235541'),m*.48+.09*sin(t*2+j))
       if(kind===0||kind===6){
         for(let m=0;m<5;m++)oval(cos(m*1.257)*10,-68+sin(m*1.257)*10,7,9,kind===0?cream:'#e38e93')
         oval(0,-68,7,7,gold)
       }
     })
   }
 }
 function paddock(x,z,closed,front){
   at(x,754,z,()=>{
     if(!front){
       oval(0,0,198,29,'#31273166')
       for(let j=-4;j<=4;j++){
         box(j*40-18,-201,36,184,'#6e3b2b',6)
         box(j*40-14,-196,26,172,'#ac6337',4)
       }
       box(-184,-198,365,168,'#273842')
       box(-167,-180,334,144,'#496357')
       box(-182,-196,363,9,'#f8ac52')
       box(-187,-244,374,54,ink,9)
       label(closed?'CÉLFOTÓ':'KIFUTÓ',0,-207,30,closed?mint:cream)
       glow(132,-219,41,closed?mint:gold);oval(132,-219,11,11,closed?mint:gold)
       return
     }
     box(156,-214,31,239,'#64372b',6);box(163,-210,11,227,'#efac58',4)
     box(-172,-16,341,37,'#793829',5);box(-169,-12,339,11,'#ffca6c')
     if(closed){
       at(-176,13,1,()=>{
         box(-15,-215,30,222,'#713726',5)
         box(-9,-213,12,216,'#ffc471')
       },-1.54*(1-ease(11.25,12,t)))
     }
   })
 }
 function run(s,front){
   const r=s.row,pen=s.wildCut==='pen'
   const progress=ease(.4,8.5,t),h=min(424,W*.46),z=min(1.05,W/1140)
   const left=pen?.174:.12+.228*progress,right=pen?.40:.32+.211*progress
   if(!front){
     habitat(r.kind,pen?0:96-176*progress)
     if(pen)paddock(W*.787,z,t>=12,false)
     pose(r.helper,W*right,small?573:621,h*.72,-4*sin(t*1.6),pen?0:.81*(1-ease(6,9,t)))
     pose(r.id,W*left,769,h,pen?5+sin(t*3)*2:3+5*progress,pen?0:1-ease(7,9,t))
     return
   }
   if(!pen){
     for(let i=0;i<7;i++)paw(W*(.33+i*.084)-progress*W*.189,725+(i%2)*45-6*i,min(1,W/840),r.kind,'#884933')
     const u=ease(4,9,t)
     animal(r.kind,W*(.88-.212*u),693-(r.kind===5?170*(1-u):0),min(1.21,W/635)*(.72+.28*u),sin(u*PI),-1,ease(9,12,t))
     if(t<8)for(let j=0;j<4;j++)at(W*(.81+.043*j),716,min(1,W/540)*(1-ease(5,8,t)),()=>{
       path('M0 0Q-91 -32-63 -173Q7 -149 0 0Z',j%2?'#518441':'#2c6949')
       line(0,0,-53,-145,'#b6c761',4)
     },.6*sin(j+t))
   }else{
     const approach=ease(.4,4,t),detour=r.retry?ease(4,6.6,t):0
     const final=ease(7.5,11.3,t)
     const u=mix(.345+.197*approach-.157*detour,.798,final)
     const walk=sin(PI*approach)+sin(PI*detour)+sin(PI*final)
     const turn=r.retry&&t>4.32&&t<7.24
     bait(r,.833*W,728,z)
     animal(r.kind,W*u,750,z*1.1,walk,turn?-1:1,final*(.51+.45*sin(t*5)))
     paddock(W*.787,z,t>=11.25,true)
     if(r.retry&&t>=4&&t<7){
       at(W*u,746-z*216,z,()=>{
         const jolt=sin(PI*(t-4)/3)
         for(let j=-1;j<2;j++)line(24*j,-2,40*j,-22-jolt*25,gold,9)
       })
     }
     if(t>=12){
       for(const dx of [-1,1])for(const dy of [-1,1]){
         const x=W*.787+198*dx*z,y=750+z*(-107+145*dy)
         line(x,y,x-45*dx*z,y,cream,6);line(x,y,x,y-46*dy*z,cream,6)
       }
       if(!reduced.matches&&t<12.25){c.globalAlpha=.49*(1-ease(12,12.25,t));box(0,0,W,900,'white');c.globalAlpha=1}
     }
   }
   leaves(r.kind)
 }
 function ensemble(s,front){
   const draw=s.wildCut==='draw',release=s.wildCut==='release',prize=s.wildCut==='prize'
   if(!front){
     dock()
     for(const side of [-1,1])pine(W*(.5+side*.48),577,1.42,'#183b31')
     const h=min(313,W*.4)
     pose('host',W*.34,596,h,-2+sin(t*3))
     pose('guide',W*.665,596,h*1.03,4)
     for(const [j,id] of s.people.entries()){
       const selected=prize&&id===s.winner
       const u=selected?ease(4,5.75,t):0
       const jump=selected?u*23*abs(sin(t*4)):0
       const high=min(draw||release?202:239,W*.25)
       let x=small?(j+.5)/7:j<3?.067+j*.099:j===3?.5:.738+(j-4)*.098
       if(prize&&!selected){
         const slot=j-Number(j>s.people.indexOf(s.winner))
         const target=slot<3?.065+.12*slot:.695+.12*(slot-3)
         x=mix(x,target,ease(4,5.75,t))
       }
       const y=small?690+j%2*47:draw||release?718:762
       pose(id,mix(W*x,W*.506,u),mix(y,808,u)-jump,mix(high,min(475,W*.57),u),3*sin(j+2*t),2*u*(1-u),jump/37)
     }
     return
   }
   if(draw){
     for(const [j,kind] of s.species.entries()){
       const z=min(.94,W/1650)*ease(j*.24,j*.24+.5,t)
       if(!z)continue
       const px=small?(j+.5)/7:j<3?.067+j*.099:j===3?.5:.738+(j-4)*.098
       at(W*px,756,z,()=>{
         box(-81,-60,162,122,ink,12);box(-76,-55,152,112,cream,9)
         animal(kind,1,44,.53)
       },.09*sin(t*3+j))
     }
   }
   if(release){
     const z=min(.82,W/1420)
     for(let j=0;j<7;j++){
       at(W*(j+.5)/7,790,z,()=>{
         box(-93,-126,186,149,'#713828',6)
         box(-82,-116,164,132,'#2f3936')
         for(let i=0;i<4;i++)box(-83+i*44,-116,31,127,'#415643')
       })
     }
     for(const [j,kind] of s.species.entries()){
       const start=.72+(6-j)*.78
       const p=ease(start,start+4.4,t)
       const open=ease(start-.65,start,t)
       const from=(j+.5)/7
       animal(kind,W*mix(from,1.19,p),790+j%2*18,z*.78,sin(PI*p))
       at(W*from,790,z,()=>{
         box(-92,0,184,20,'#a15e36',3)
         box(-88,0,176,6,gold)
         at(86,3,1,()=>box(-8,-142,16,146,'#d08d41',4),open*1.52)
       })
     }
     if(t>4)at(W*.53,681,min(1,W/650),()=>{
       oval(0,0,49,10,'#48252f');oval(0,-6,48,9,red);oval(0,-10,32,5,cream)
       glow(0,-15,63,gold)
     })
   }
   if(prize&&t>=4){
     for(let j=0;j<52;j++){
       const y=200+((j*91+142*(t-4))%619)
       at(W*(.5+.32*sin(j*6.4+t*.12)),y,.9,()=>box(-6,-9,12,18,[mint,cream,red,gold][j%4]),j+t*4)
     }
   }
 }
 function dinner(s,front){
   if(!front){
     dock()
     const h=min(461,W*.53)
     pose(s.people[0],.436*W-min(.185*W,175),744,h,3)
     pose(s.people[1],.436*W+min(.185*W,175),744,h,-4)
     const u=ease(4,8,t)
     pose(s.people[2],W*(1.09-.225*u),683,h*.8,7*u,sin(PI*u))
     return
   }
   at(.436*W,710,min(1.34,W/880),()=>{
     box(-199,0,29,133,ink);box(170,0,29,133,ink)
     box(-241,-32,482,88,'#9b3733',8)
     box(-241,-33,482,37,'#e56b40',5)
     for(let j=-5;j<=5;j++)box(j*42,-32,19,88,'#fff2bb44')
     box(-241,12,482,16,'#ffe4a54d')
     for(const side of [-1,1]){
       const x=side*104
       oval(x,-17,79,16,ink);oval(x,-21,77,13,cream)
       const u=side===1?ease(1.2,3.8,t):1
       at(mix(-109,x,u),-23-51*sin(PI*u),1,()=>{
         box(-39,-42,78,43,'#692333',6);box(-39,-28,78,10,cream)
         box(-40,-47,80,11,cream,6);oval(0,-52,11,11,red)
         line(2,-61,11,-73,'#45522e',4)
       })
       line(x+side*79,-39,x+side*100,-7,cream,6)
       line(x+side*75,-37,x+side*88,-31,cream,7)
     }
     box(-18,-92,36,71,'#722331',6);box(-13,-87,26,56,cream)
     glow(0,-100,78,'#ffc35d');oval(0,-106,11,18+sin(t*5)*4,gold);oval(0,-102,6,12,cream)
   })
 }
 function mount(s,root){
   stage=root
   const ids=new Set(s.people)
   if(!s.row&&s.wildCut!=='dinner'){ids.add('host');ids.add('guide')}
   stage.className='cinematic enduranceScene wildScene wild-'+s.wildCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('wild')+'<b>'+esc(s.headline)+'</b></div><div class="wildClock"></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function board(s,time){
   const r=s.row
   switch(s.wildCut){
     case 'brief':return 'Jutalompróba · 7 versenyző'
     case 'draw':return 'Állatkártyák · Nincs védettség'
     case 'trail':return (r.i+1)+' / 7 · '+r.animal+(time>=4?(r.helps?' · Jó nyom':' · Téves irány'):'')
     case 'pen':return time>=12?'Befogva · '+sim(r.id).name+' · '+wildTime(r.cs):time<4?'Csalétek · '+r.bait:r.retry?time<8?'Megriadt!':'Újabb kísérlet · +'+wildTime(r.delay):'Közeledik a kapuhoz'
     case 'release':return 'Hét befogás · Szabad az út!'
     case 'prize':return time<4?'A hét célfotó':'Vacsorát nyert · '+sim(s.winner).name
     case 'dinner':return 'A stégen · 19:25'
   }
 }
 function draw(s,time){
   stage=el('stage')
   const cv=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(cv)
   const unit=cv.height/900,mode=s.wildCut,r=s.row
   W=cv.width/unit;k=stage.clientWidth/W;small=W<1100
   const part=min(s.lines.length-1,Math.floor(time/4))
   const [id,speech]=s.lines[part]
   const still=reduced.matches
   t=still?part*4+2:time
   speaker=id;source=W/2
   lake.shore(cv,t,mode==='dinner'||mode==='prize'?0:1,cv.height*.5,42*sin(t*.4))
   if(fx.width!==cv.width||fx.height!==cv.height){fx.width=cv.width;fx.height=cv.height}
   for(const layer of [cv,fx]){
     c=layer.getContext('2d');bind(c,W)
     c.save();c.scale(unit,unit);c.lineCap='round';c.lineJoin='round'
     if(layer===fx)c.clearRect(0,0,W,901)
     if(r)run(s,layer===fx)
     else if(mode==='dinner')dinner(s,layer===fx)
     else ensemble(s,layer===fx)
     c.restore()
   }
   const zoom=still?1:mode==='trail'?1+.18*ease(4,10,t):mode==='pen'?1+.14*ease(7.5,12,t):1+.035*ease(0,10,t)
   const focus=r ? .72 : .5
   for(const layer of [cv,lens,fx]){
     layer.style.transformOrigin=(focus*100)+'% 65%'
     layer.style.transform=s.broll?'translateY(-14%) scale(1.04)':'scale('+zoom+')'
   }
   if(s.broll)return
   if(r){
     const cs=mode==='trail'?r.track*time/12:r.track+(r.cs-r.track)*min(time/12,1)
     const clock=stage.querySelector('.wildClock')
     clock.textContent=wildTime(Math.floor(cs))
     clock.classList.toggle('locked',mode==='pen'&&time>=12)
   }
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof id==='string'?gold:mint)
   bubble.style.setProperty('--source',(100*(focus+zoom*(source/W-focus)))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(id).name
     bubble.querySelector('p').textContent=speech
   }
   const score=stage.querySelector('.soloScore'),text=board(s,time)
   if(score.textContent!==text){
     score.textContent=text
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index||s.wildCut!=='pen'||i===index&&time<12)continue
     const r=s.row
     log.unshift('<button data-cut="'+(i-1)+'">'+avatar(sim(r.id))+'<span>'+person(r.id)+' · '+r.animal+'</span><strong>'+wildTime(r.cs)+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Célfotók · '+log.length+' / 7</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport keyReport wildReport"><summary>Állatbefogás · 7 célfotó</summary><table><thead><tr><th>Helyezés</th><th>Állat · társ</th><th>Keresés</th><th>Becsalogatás</th><th>Várakozás</th><th>Összesen</th></tr></thead><tbody>'+
     g.ranking.map((r,j)=>'<tr><th>'+(j+1)+'. '+person(r.id)+'</th><td>'+r.animal+' · '+person(r.helper)+'</td><td>'+wildTime(r.track)+'</td><td>'+wildTime(r.lure)+'</td><td>'+(r.delay?'+'+wildTime(r.delay):'–')+'</td><td>'+wildTime(r.cs)+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
