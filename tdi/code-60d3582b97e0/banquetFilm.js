// Episode 14. Background, Sim rig and table props run from one scrub-safe clock.
const banquetFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#27182d',paper='#fff1cc',gold='#ffc453',colors=['#ff7651','#58e4bf']
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,t,still,stage,speaker,source,accent,small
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
 function fish(x,y,k){
   at(x,y,k,()=>{
     path(ink,0,-46,0,-85,-30,-81,20)
     path('#529096',0,-44,0,-79,-21,-76,14)
     oval(0,0,58,27,ink);oval(0,0,54,23,'#73ada2');oval(4,8,47,13,'#c7eaca')
     path('#2d6066',0,-16,-11,6,-34,18,-16)
     for(let i=-38;i<=3;i+=13)path('#3e757a',3,i,-9,i+6,3)
     oval(30,-6,11,11,paper);oval(33,-5,6,6,ink)
     path(ink,4,43,6,55,4)
   })
 }
 function worm(x,y,k){
   at(x,y,k,()=>{
     for(let j=0;j<=12;j++){
       const u=j/12,b=u*(23*sin(4*t+4*u)-55),a=39*u
       oval(a,b,11,11,ink);oval(a,b,8,8,j%2?'#fe8264':'#fbac86')
       if(j===12){oval(a,b-4,5,5,paper);oval(a+2,b-4,2,2,ink)}
     }
   })
 }
 function dish(index,x,y,k,col,drained=0){
   at(x,y,k,()=>{
     if(index===0){
       c.scale(1+.036*sin(8*t),1-.06*sin(8*t))
       oval(0,-8,108,22,'#47662b')
       box(-93,-93,186,95,col,28);oval(0,-83,88,24,'#daff81')
       for(let j=-2;j<3;j++)oval(j*34,-43,12,43,'#53881750')
       path('#416137',22,-24,-87,23,-122);path('#669332',14,-24,-89,22,-124)
       oval(-56,-58,9,23,'#ffffffaa')
     }else if(index===1){
       path('#9b552c',0,-78,-86,78,-86,0,12);path(gold,0,-65,-81,65,-81,0,2)
       for(let j=-2;j<=2;j++)path('#b96737',4,j*22,-81,j*6,-21)
       for(const [a,b] of [[-42,-98],[40,-98],[0,-151]]){
         oval(a,b,51,46,ink);oval(a,b,47,42,col)
         for(let j=3;j>0;j--)oval(a-6,b-4,j*12,j*10,j%2?'#ffe5ee':'#944693')
         path('#7fa335',7,a,b-41,a+13,b-65)
       }
     }else if(index===2){
       oval(0,-29,115,41,'#a34425');oval(0,-42,117,43,'#f9a344')
       oval(0,-52,115,35,col);oval(0,-56,46,13,ink)
       for(let i=0;i<24;i++)box(73*cos(i*13),-54+sin(i*13)*22,10,5,i%2?paper:gold)
       c.rotate(-.25);fish(28,-74,1.14)
     }else if(index===3){
       for(let j=0;j<4;j++){
         oval(0,-12-j*29,109,25,'#943638');oval(0,-20-j*29,109,24,col)
         if(j===2)for(let m=-2;m<=2;m++)worm(m*41,-71,m%2?-1:1)
       }
       box(-39,-149,69,34,gold,6);box(-39,-149,69,10,paper,4)
     }else if(index===4){
       oval(0,-12,75,25,ink);box(-106,-58,212,51,'#40b8ac',24)
       oval(0,-55,114,31,paper);oval(0,-54,101,21,col)
       c.rotate(.23)
       box(-58,-107,102,57,'#ba9b74',19);box(-12,-173,56,94,'#e1cea0',7)
       for(let j=0;j<2;j++)box(-12,-166+18*j,56,10,'#c85845')
       box(20,-185,14,40,gold,4)
     }else if(index===5){
       path(ink,0,-104,-94,32,-145,106,-102,106,-8,-104,-8)
       path(col,0,-99,-90,34,-136,100,-97,100,-16,-99,-16)
       path('#fff3ad',0,-98,-89,34,-139,101,-97,47,-78)
       for(let j=0;j<13;j++)oval(75*sin(43*j),-53+cos(23*j)*24,8+j%8,8,'#2c726c')
       oval(45,-104,17,14,'#dc4933')
     }else if(index===6){
       for(let i=0;i<6;i++)oval(0,-18-i*21,107-i*16,22,i%2?'#ffdab6':paper)
       for(let j=0;j<2;j++){
         at(j?47:-37,-122,.79,()=>{
           c.rotate((j?1:-1)*.52)
           path(col,0,-22,-55,22,-55,24,-19,8,17,-12,31,-4,4)
           path('#527935',9,0,-51,4,-78,-13,-82)
           path('#ffde81',5,9,-46,10,-22)
         })
       }
     }else if(index===7){
       oval(0,-11,102,22,'#683031');box(-90,-92,180,90,'#81392c',20)
       oval(0,-85,91,25,col)
       for(let j=-2;j<=2;j++)worm(31*j,-91+14*cos(22*j),j%2?1:-1)
     }else if(index===8){
       for(let i=0;i<3;i++){
         const w=112-i*28,b=-i*49
         box(-w,b-56,w*2,53,col,10);box(-w,b-34,w*2,9,'#db5979')
         oval(0,b-54,w,13,paper)
         for(let j=-w+8;j<w;j+=21)oval(j,b-48,9,14,paper)
       }
       fish(0,-172,.93);path(ink,0,0,-175,14,-183,14,-162,-14,-183,-14,-162)
     }else{
       box(-72,-153,144,148,'#adf0ec',19);box(-64,-136+120*drained,128,121-120*drained,col,12)
       for(let i=0;i<28*(1-drained);i++)oval(52*sin(i*8),-25-(i*22+t*55)%98*(1-drained),5,6,i%2?paper:'#488662')
       path('#ff7548',13,17,-74,52,-195,89,-203)
       oval(-11,-139+120*drained,43,16*(1-drained),paper)
     }
     for(let j=0;j<3;j++){
       const u=(t*.63+j*.32)%1
       oval(-78+j*73+17*sin(8*u),-97-u*117,10+u*7,10+u*7,'rgba(226,255,124,'+(.56*(1-u))+')')
     }
     if([2,4,5,7,8].includes(index))for(let j=0;j<2;j++){
       const a=122*sin(2*t+j*4),b=-141+29*cos(6*t+j*3)
       oval(a,b-6,13,5,'#ffffecc2');oval(a,b,7,5,ink)
     }
   })
 }
 function cover(x,y,k,u){
   if(u>=1)return
   at(x+u*54,y-u*426,k,()=>{
     c.rotate(u*-.32);c.globalAlpha=1-ease(.5,1,u)
     oval(0,-160,22,18,gold)
     const metal=grad(-160,0,paper,'#b4dada','#618696','#28384b')
     c.beginPath();c.arc(0,0,157,PI,2*PI);c.fillStyle=metal;c.fill()
     oval(-58,-101,32,14,'#ffffffe6');box(-172,-16,344,24,metal,12)
     box(-172,-13,344,5,paper,3)
   })
 }
 function pose(id,x,y,h,lean,k,walk=0,hop=0){
   const el=stage.castMap.get(id),px=stage.clientWidth/W
   place(el,x*px,y*px,h*px,lean,lean*1.3)
   stride(el,t*9,walk,hop,.57*sin(3*t+x*.02))
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id){source=x;accent=colors[k]||gold}
 }
 function table(x,y,w,k){
   box(x,y,w,208,grad(y,y+170,'#ffe9af','#d89a64','#8f4435'))
   box(x,y+94,w,170,colors[k]);box(x,y+95,w,14,paper)
   for(let j=0;j<16;j++)box(x+j*w/16,y+109,w/32,126,'#3b152b37')
   for(let j=0;j<4;j++)box(x,y+114+j*32,w,15,'#45193137')
 }
 function tasting(s){
   const r=s.plate,hero=1-ease(3.12,4.14,t)
   const drink=r.duel
   pose('guide',W*.5,small?577:775,small?256:448,sin(t)*1.5)
   for(let k=0;k<2;k++){
     const {id,friend,pass,time}=r.pair[k],side=k?1:-1
     const scale=min(1,W/1100)
     const x=W*(.5+side*(small?.25:.221))
     const h=min(685,W*.79),base=636+h*.47
     const u=ease(8,8+time/10,t),done=t>=8+time/10
     const bites=(pass?3:2)*u
     const lift=drink?ease(7.5,8,t)*(1-ease(8+time/10,8.6+time/10,t)):sin(PI*(bites%1))**3*(1-Number(done))
     const recoil=pass?0:ease(.78,1,u)
     const bob=done&&pass?sin(PI*ease(8+time/10,8.52+time/10,t)):0
     const shiver=sin(t*22)*recoil*(1-ease(16,18,t))
     const head=x+side*(recoil*26+shiver*5)*scale
     pose(friend,W*(k?.925:.075),(small?619:701)-16*sin(t*4+k)*Number(speaker===friend),min(349,W*.3),-side*(5+sin(t*3)*3),k)
     const tilt=side*(recoil*6-1.6*lift+2.6*sin(t*2.7)*u)
     const feet=base+(38*lift-22*bob)*scale
     pose(id,head,feet,h,tilt,k)
     const mouthX=head+h*.854*sin(tilt*PI/180),mouthY=feet-h*.854*cos(tilt*PI/180)
     table(W*(k*.5+.005),631,W*.49,k)
     at(x,686,scale,()=>{
       oval(0,8,183,43,'#57233570');oval(0,0,180,40,ink);oval(0,-7,179,38,paper)
       oval(0,-7,134,25,'#d3b798')
       if(!drink&&(!done||!pass))dish(r.index,0,-12,(1-u*(pass?1:.57))*.69,r.color)
       cover(0,-8,.9,ease(2.94,3.98,t))
       if(recoil)for(let i=0;i<6;i++)oval(104*cos(i),-16+17*sin(i),7,4,r.color)
     })
     if(drink){
       // The glass stays full size. The liquid recedes as the straw reaches the Sim.
       const rise=mouthY+132*scale
       at(mix(x,mouthX+side*58*scale,lift),mix(673,rise,lift),scale*.65,()=>{
         c.scale(-side,1)
         dish(9,0,0,1,r.color,u)
       })
     }else if(lift>.001){
       const mouth=mouthY+6*scale
       at(mix(x+side*80*scale,mouthX,lift),mix(657,mouth,lift),scale,()=>{
         c.scale(side,1)
         path(ink,14,0,0,98,20);path('#d3eded',8,0,0,98,20)
         oval(0,0,32,12,ink);oval(0,-3,31,9,'#b3d8d0')
         oval(0,-10,20*(1-lift*.82),10,r.color)
       })
     }
     if(done){
       const px=x+side*h*.19,py=base-h*.85
       for(let j=0;j<3;j++){
         const a=(t*1.6+j/3)%1
         const X=px+side*51*a*scale,Y=py+(pass?-88:86)*a*scale
         if(pass){
           path(gold,4*scale,X-11*scale,Y,X+11*scale,Y)
           path(paper,4*scale,X,Y-11*scale,X,Y+11*scale)
         }else oval(X,Y,7*scale,13*scale,'#83ecf8')
       }
     }
   }
   if(hero){
     box(0,0,W,900,'rgba(20,12,33,'+hero*.61+')')
     const k=min(r.index===8||r.index===1?1.52:1.82,W/408)*(1+.05*sin(t))
     at(W*.5,752+(1-hero)*445,k,()=>{
       oval(0,15,184,39,'#1c102c88');oval(0,0,183,37,'#86b4ba');oval(0,-8,183,34,paper)
       oval(0,-8,146,23,'#d1a878')
       dish(r.index,0,-14,1,r.color)
       cover(0,-8,1,ease(.38,1.35,t))
     })
   }
 }
 function lineup(s){
   const prize=s.course==='prize'
   const hosts=prize?['host']:['host','guide']
   hosts.forEach((id,j)=>pose(id,W*(prize?.5:j?.554:.446),small?531:704,small?min(249,W*.37):373,sin(t*2+j)*1.2))
   for(let k=0;k<2;k++){
     const side=k?1:-1,won=prize&&k===s.winner,react=prize?ease(4,4.6,t):0
     for(let j=0;j<5;j++){
       const id=s.people[k*5+j],u=prize?1:ease(.13*j,.13*j+1.84,t)
       const x=W*(.5+side*(.137+j*.071))
       const hop=won?react*max(0,sin(t*7+j*3)):0
       const h=min(350,W*.245)*(1+.029*j)
       pose(id,mix(x+side*.36*W,x,u),min(716,604+h*.32)-min(56,h*.17)*hop+14*(won?0:react),h,side*(sin(t*3+j)*2+(won?-7*hop:5*react)),k,4*u*(1-u),hop*.6)
     }
     table(W*(.01+.554*k),627,.426*W,k)
     for(let j=0;j<5;j++){
       const px=W*(.5+side*(.137+j*.071)),v=min(1,W/1710)
       oval(px,671,62*v,15*v,paper)
       at(px,662,v,()=>{
         path(colors[k],0,-35,0,0,-42,33,0)
         if(won&&react>0){
           c.translate(0,-66*react+sin(t*5+j)*9);c.rotate(-.25)
           box(-41,-20,82,40,gold,5);box(-32,-13,64,26,ink,4)
           box(-26,-8,42,16,paper,3)
         }
       })
     }
   }
   if(prize&&t>=4)for(let i=0;i<96;i++){
     const y=((t-4)*(105+i%8*12)+i*93)%1070-155
     box(W*(.08+.36*s.winner+.46*(i*.618%1)),y,5+5*cos(t*4+i),13,i%2?gold:colors[s.winner])
   }
 }
 function weekend(s){
   const x=W/2
   for(let k=0;k<2;k++){
     const a=x*k
     c.save();c.beginPath();c.rect(a,0,x,900);c.clip()
     box(a,0,x,900,k?grad(0,750,'#432649','#f78e56','#ffc575'):grad(0,665,'#138fa6','#8fe9db','#ffedab'))
     glow(a+x*.6,300,234,'#ffec868a');oval(a+x*.6,300,72,72,'#fff4b1')
     for(let j=0;j<33;j++){
       const X=a+j*x/32,Y=407+47*sin(j*.33)
       path(k?'#393340':'#207979',0,X-44,493,X,Y-53-42*cos(j*32),X+39,493)
     }
     box(a,486,x,414,k?'#563038':'#2caab2')
     if(k)for(let j=0;j<7;j++)box(a,520+j*65,x,59,'#894437')
     else{
       for(let j=0;j<85;j++)box(a+(j*.618*x+t*31)%x,501+j*4,51,3,'#ecffff99')
       // The terrace separates the swimmers' deck from the lake behind it.
       for(let j=0;j<9;j++){
         box(a,566+j*27,x,27,'#774937')
         box(a,566+j*27,x,24,j%2?'#e7aa65':'#ce8449')
         for(let m=0;m<5;m++)box(a+(m*173+j*91)%x,572+j*27,62,3,'#89402855')
       }
       for(let j=0;j<7;j++){
         const post=x*(j+.5)/7
         box(post-5,473,10,109,'#873a37')
         box(post-8,470,16,10,paper)
       }
       box(a,488,x,9,'#fff6bb')
       for(const dx of [.31,.69])at(a+dx*x,636,min(1,x/587),()=>{
         path(ink,9,-65,0,-105,-106,-45,-106,20,0,-65,0,-73,25,-57,-7,79,-7,90,25)
         for(let j=0;j<6;j++)path(j%2?paper:'#f2673e',0,-100+10*j,-103,-89+10*j,-103,-1+10*j,-4,-12+10*j,-4)
       })
       const u=a+x*.188
       path(paper,8,u,353,u,647)
       for(let j=0;j<6;j++)path(j%2?'#ff7850':paper,0,u,253,u+(j-3)*64,367,u+(j-2)*64,367)
     }
     const party=s.people.slice(k*5,k*5+5)
     const order=party.filter(id=>!s.lines.some(l=>l[0]===id)).concat(k?[s.lines[1][0],s.lines[3][0]]:[s.lines[0][0],s.lines[2][0]])
     order.forEach((id,i)=>{
       const front=i>=3
       const pos=[.15,.5,.85,.31,.69][i]
       const h=front?min(429,x*.87):min(245,x*.51)
       pose(id,a+x*pos,(front?787:617)+4*sin(t*3+i),h,2*sin(2*t+i)+(speaker===id?4:0),k)
     })
     if(k){
       glow(a+x*.5,789,190,'#ff9437aa')
       for(let j=0;j<9;j++){
         const px=a+x*.5+sin(7*j)*min(x*.12,72)
         path(j%2?gold:'#f55a28',0,px-23,807,px+12*cos(5*t+j),736-42*sin(6*t+j),px+24,807)
       }
       for(let j=-2;j<3;j++)oval(a+x*.5+j*35,807,24,16,ink)
     }else{
       box(0,795,x,105,grad(795,900,'#bdf9e6d9','#169bab'))
       box(0,785,x,10,paper)
       for(let j=0;j<64;j++)oval((j*.618%1)*x,830+29*cos(j*6+t*3),9,7,'#cffffc91')
     }
     c.restore()
   }
   path(ink,9,x,0,x,900);path(gold,3,x,0,x,900)
 }
 function luggage(){
   const k=min(1,W/892)
   for(let j=0;j<2;j++){
     const u=ease(2+j*2,2.38+j*2,t)
     if(!u)continue
     at(W*.5+(j?1:-1)*145*k,724-(1-u)*554+sin((1-u)*PI)*32,k*(j?.84:1),()=>{
       c.rotate(j?.073:-.06)
       oval(0,11,166,19,'#201427a8')
       box(-47,-218,94,58,ink,11);box(-34,-206,68,31,'#45404c',7)
       box(-135,-181,270,190,ink,18);box(-127,-174,254,175,j?'#457779':'#994731',11)
       box(-124,-169,248,20,'#ffffff3c')
       for(let a of [-87,87]){
         box(a-14,-174,28,175,'#442734')
         box(a-16,-96,32,29,gold,5);box(a-11,-91,22,17,ink,3)
       }
       c.rotate(.1*sin(t*2))
       path(gold,3,33,-210,59,-148)
       box(35,-153,51,73,paper,4);oval(60,-142,4,4,ink)
       c.fillStyle=ink;c.font='bold 47px sans-serif';c.fillText('?',46,-90)
     })
   }
   for(let j=0;j<2;j++){
     const x=W*.5+(j?1:-1)*min(W*.316,348)
     box(x-29,655,58,265,grad(655,917,'#b06342','#38182b'));oval(x,655,31,9,'#f8bb72')
     glow(x,658,150,'#ffae43aa');box(x-24,624,48,68,ink,6);box(x-16,631,32,49,gold,5)
   }
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   root.className='cinematic banquetScene '+s.course
   const hosts={taste:['guide'],prize:['host'],seating:['host','guide'],bags:['host'],split:[]}
   const ids=[...hosts[s.course],...s.people]
   root.innerHTML='<canvas id="set"></canvas><div class="dinnerCast"><div class="jettyCast">'+ids.map(id=>actor(sim(id))).join('')+
     '</div></div><canvas class="china"></canvas><div class="dinnerShade"></div>'+
     '<div class="dishTop">'+menuArt('banquet')+'<b>'+esc(s.plate?s.label+' · '+s.headline:s.label)+'</b></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div>'+
     '<div class="dinnerHUD"></div>'
   const lens=root.querySelector('.dinnerCast')
   pierArrival.mount(lens,{index:0})
   root.castMap=new Map(ids.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 const seconds=n=>(n/10).toFixed(1).replace('.',',')+' mp'
 const status=p=>p.pass?seconds(p.time):'Feladta'
 function hud(s,time){
   const b=stage.querySelector('.lifeTalk')
   const line=s.lines[min(s.lines.length-1,Math.floor(time/4))]
   b.hidden=s.course==='bags'&&time>=8
   b.style.setProperty('--source',(100*source/W)+'cqw')
   b.style.setProperty('--speaker',accent)
   if(b.dataset.line!==line[1]){
     b.dataset.line=line[1]
     b.querySelector('h1').textContent=sim(speaker).name
     b.querySelector('p').textContent=line[1]
   }
   const display=stage.querySelector('.dinnerHUD')
   const r=s.plate,done=time>=16
   const state=r?(time<4?'dish':time<8?'ready':done?'result':'eat'):s.course==='prize'&&time>=4?'won':s.course
   if(display.dataset.state!==state){
     display.dataset.state=state
     if(state==='bags')display.innerHTML=''
     else if(state==='split')display.innerHTML='<b>Fürdőterasz</b><b>A táborban</b>'
     else{
       const score=state==='won'?s.totals:r?(done?r.after:r.before):null
       display.innerHTML=['Paprika','Menta'].map((name,k)=>{
         const p=r?.pair[k],win=state==='won'?k===s.winner:done&&k===r?.point
         const text=!p?name:p&&state==='dish'?name:name+' · '+person(p.id)
         return '<div class="diner'+(win?' best':'')+'" style="--cloth:'+colors[k]+'"><b>'+text+'</b>'+
           (score?'<strong>'+score[k]+'</strong>':'')+(p&&done?'<em>'+status(p)+(win?' · +1':'')+'</em>':'')+
           (state==='eat'?'<i><u></u></i>':'')+'</div>'
       }).join('')
       if(state==='result'&&r.point==null)display.insertAdjacentHTML('beforeend','<small>Nincs pont</small>')
     }
     if(r)journal(season.shows[episode].shots,cut,time)
   }
   if(state==='eat')display.querySelectorAll('u').forEach((el,k)=>{
     const p=r.pair[k],frac=min(1,(time-8)*10/p.time)
     el.style.transform='scaleX('+frac+')'
     el.style.background=frac===1?(p.pass?'#71f4a8':'#ef5846'):paper
   })
 }
 function draw(s,time){
   stage=el('stage')
   const film=el('set'),fx=stage.querySelector('.china')
   lake.fit(film)
   if(fx.width!==film.width||fx.height!==film.height){fx.width=film.width;fx.height=film.height}
   const scale=film.height/900
   W=film.width/scale;small=W<1130;still=reduced.matches
   t=still?Math.floor(time/4)*4+2:time
   speaker=s.lines[min(s.lines.length-1,Math.floor(time/4))][0]
   source=W/2;accent=gold
   const split=s.course==='split',night=s.course==='bags'
   if(night){
     lake.draw(film,t,{style:2,focus:960,zoom:1.04,jetty:true})
     c=film.getContext('2d');c.save();c.scale(scale,scale)
     // The side landing extends behind Chris as he walks out of frame.
     for(let j=0;j<10;j++){
       const y=701+j*24
       box(0,y,W,24,ink)
       box(0,y,W,21,grad(y,y+20,'#92543e','#492539'))
       box(0,y,W,3,'#cf8654')
       for(let i=0;i<8;i++)oval(W*(i+.22)/8,y+7,4,3,ink)
     }
     c.restore()
   }
   else if(split){
     c=film.getContext('2d');c.save();c.scale(scale,scale);weekend(s);c.restore()
   }else{
     kitchenFilm.diningRoom(film,t,s.plate?.index>=6||s.course==='prize')
     if(small){
       c=film.getContext('2d');c.save();c.scale(scale,scale)
       const y=s.plate?573:527
       box(0,y,W,230,grad(y,y+230,'#e99e54','#4b2b37'))
       for(let i=0;i<7;i++)box(0,y+i*32,W,4,ink)
       box(0,y,W,7,gold)
       c.restore()
     }
   }
   c=fx.getContext('2d');c.save();c.scale(scale,scale);c.clearRect(0,0,W,900)
   if(night){
     const u=ease(7.85,9,t)
     pose('host',W*(.214-u*.51),799,min(489,W*.44),-3,2,u*(1-u)*4)
     luggage()
   }else if(s.plate)tasting(s)
   else if(!split)lineup(s)
   c.restore()
   const zoom=still?1:night?1+.13*ease(7.8,14,t):split?1.025:1+.052*ease(3,8,t)+.04*ease(9,14,t)*(1-ease(15,17,t))
   const center=split?.5-.28*cos(PI*t/4):.5
   for(const layer of [film,stage.querySelector('.dinnerCast'),fx]){
     layer.style.transformOrigin=center*100+'% 62%'
     layer.style.transform='scale('+zoom+')'
   }
   source=center*W+(source-center*W)*zoom
   if(!s.broll)hud(s,time)
 }
 function outcome(r){
   return r.point==null?'Nincs pont':person(r.pair[r.point].id)+' · +1'
 }
 function journal(shots,index,time){
   const list=shots.flatMap((s,i)=>s.plate&&(i<index||i===index&&time>=16)?
     ['<button data-cut="'+i+'">'+menuArt('banquet')+'<span>'+esc(s.headline)+'</span><strong>'+outcome(s.plate)+'</strong></button>']:[])
   el('journal').innerHTML='<h3>A Séf pontozólapja</h3>'+list.reverse().join('')
 }
 function report(g){
   return '<details class="matchReport dinnerReport"><summary>Kóstolók · Minden fogás</summary><table><thead><tr><th>Fogás</th><th>Paprika</th><th>Menta</th></tr></thead><tbody>'+
    g.rounds.map(r=>'<tr><th>'+esc(r.title)+'</th>'+r.pair.map((p,k)=>'<td class="'+(k===r.point?'scored':'')+'">'+person(p.id)+'<small>'+status(p)+(k===r.point?' · +1':'')+'</small></td>').join('')+'</tr>').join('')+
    '</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
