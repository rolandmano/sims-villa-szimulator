// Episode 16. The same clock drives the actors, the prop, the camera and the reveal.
const keyFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#25182b',paper='#fff1c8',gold='#ffd457',mint='#84f6d2'
 const member=id=>id==='host'?byId.get(live.host):catalog.cast[id]
 const clock=n=>Math.floor(n/60)+':'+pad(n%60)
 let c,W,t,stage,source,speaker,still
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 function stars(x,y,r,u){
   for(let j=0;j<21;j++){
     const a=j*2.4,d=r*(.6+.38*sin(j*77)),s=1+u*7*(1+sin(t*6+j))
     const X=x+d*cos(a),Y=y+d*sin(a)
     line(X-s,Y,X+s,Y,paper,2);line(X,Y-s,X,Y+s,paper,2)
   }
 }
 function key(){
   path('M-28 -7H59V14H47V6H38V19H25V7H-28Z',gold,4)
   oval(-33,0,24,24,ink);oval(-33,0,20,20,gold);oval(-33,0,10,10,ink)
   line(-9,-3,55,-3,paper,3)
 }
 function pose(id,x,y,h,lean=0,walk=0,hop=0){
   const a=stage.people.get(id),k=stage.clientWidth/W
   place(a,x*k,y*k,h*k,lean,lean*1.35)
   stride(a,t*10,walk,hop,sin(t*3+(id==='host'?0:id*.3))*.65)
   a.style.zIndex=Math.round(y);a.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
 }

 function forest(){
   box(0,540,W,360,grad(540,900,'#839233','#38583c','#15272a'))
   for(let j=0;j<22;j++)pine(W*j/21,559, .65+.53*sin(71*j)**2,j%2?'#154444':'#285750')
   for(let i=0;i<6;i++)at(W*[.015,.145,.32,.72,.865,.98][i],592+43*cos(i*68),.85+.22*cos(i*6),()=>{
     path('M-90 0L-43 -81L-72 -670H47L25 -84L83 -2L21 -25L-4 5L-18 -26Z','#452835')
     path('M-39 -92L-59 -649L-26 -521L-12 -182L-6 -564L22 -620L6 -112L-12 -48L-26 -204Z','#8e5141')
     for(let j=-2;j<3;j++)oval(j*63,-491+24*cos(j*4),119,79,j%2?'#153d36':'#23533a')
   })
   for(let j=0;j<3;j++)at(W*(.27+j*.22),0,1,()=>path('M0 0H82L-175 713H-440Z','#ffe79823'))
   for(let i=0;i<83;i++)oval((i*113)%W,579+i*61%321,13+i%21,3,i%3?'#98ac5140':'#b9d36b75')
 }
 function mine(){
   box(0,0,W,900,grad(0,900,'#110f20','#3d2840','#a56349'))
   glow(W*.5,460,415,'#a97952')
   for(const f of [.52,.75,1])at(W/2,529,f,()=>{
     const d=W*.425
     for(const side of [-1,1]){
       box(side*d-35,-450,70,565,ink)
       box(side*d-28,-451,36,560,'#ab5940')
       line(side*d,-189,side*(d-153),-395,'#6d3540',46)
       oval(side*d,-297,9,9,gold)
       for(let j=0;j<6;j++)at(side*(d-90+j*27),118,.72+sin(j*3)*.2,()=>{
         path('M-24 0L-29 -89L0 -143L29 -85L20 -6Z','#477ca1',5)
         path('M0 -143L-6 -71L20 -6L29 -85Z',mint)
       },side*(j-2)*.24)
     }
     box(-d-67,-450,2*d+134,78,ink);box(-d-64,-445,2*d+128,48,'#99553f')
     for(const j of [-1,1]){
       const x=d*.69*j
       line(x,-402,x,-281,ink,6);glow(x,-275,142,'#ffa336')
       oval(x,-275,13,18,paper)
     }
   })
   for(let j=0;j<7;j++)box(0,616+j*34,W,19,'#4c2832')
   for(const y of [655,746]){box(0,y,W,20,ink);box(0,y,W,5,'#ece8d6')}
 }
 function marsh(){
   for(let j=0;j<2;j++)for(let i=0;i<26;i++){
     const x=j?W-i*5:i*5,y=824-14*(i%9),h=107+104*sin(i*35)
     line(x,y,x+12*sin(t+i),y-h,'#3f582f',8)
     if(!(i%4))oval(x+12*sin(t+i),y-h,9,28,'#902f2d')
   }
   c.save()
   c.beginPath()
   c.rect(0,0,W*.4,900);c.rect(W*.62,0,W*.38,900);c.rect(W*.4,0,W*.22,605)
   c.clip()
   box(W*.08,578,W*.84,204,grad(578,786,'#f3bb70','#763b31'),17)
   for(let j=0;j<7;j++)box(W*.08,580+j*30,W*.84,5,'#41283a')
   c.restore()
   for(const x of [.09,.39,.63,.91]){
     box(x*W-13,766,26,67,ink)
     oval(x*W,827,28,6,'#acfff564')
   }
   for(let j=0;j<26;j++){
     const x=(j*165)%W+11*sin(j+t),y=795+91*sin(j*3.4)**2
     oval(x,y,38,10,'#24565a');oval(x,y-5,33,8,'#75a750')
     if(j%4===0)oval(x,y-13,12,8,'#ffbbd5')
   }
 }
 function prop(i,u,map=false){
   const wood='#a25c37',red='#f45537',sea='#46ccc0'
   if(i===0){
     box(-98,-168,196,255,wood,37);oval(0,-143,99,36,ink);oval(0,-147,92,28,'#ffbc74')
     for(let j=0;j<4;j++)oval(0,-147,17+j*20,4+j*5,j%2?'#c06a39':'#e69b45')
     oval(0,0,68,82,'#e68c44');oval(0,0,58,74,ink)
   }else if(i===1){
     line(0,-88,0,-768,ink,7)
     for(let j=0;j<6;j++)box(-58-7*sin(j*.7)*4,-98+29*j,116+56*sin(j*.7),38,j%2?gold:'#f09122',22)
     oval(0,0,27,31,ink)
     for(let j=0;j<9;j++)at(137*cos(t*3+j),118*sin(t*4+j*2),1,()=>{
       oval(0,-9,8,11,paper);oval(0,0,16,10,ink);box(-5,-9,8,18,gold)
     })
   }else if(i===2){
     for(let j=0;j<10;j++)at(0,0,1,()=>{
       line(0,0,0,-182,paper,3)
       for(let h=34;h<170;h+=31)line(0,-h,.588*h,-.809*h,paper,2)
     },j*PI/5)
     at(75,-90+sin(t*4)*31,1,()=>{
       for(let j=-2;j<=2;j++)line(-40,16*j,40,-16*j,ink,4)
       oval(0,0,22,25,ink);oval(7,-2,4,6,gold);oval(-7,-2,4,6,gold)
     })
   }else if(i===3){
     path('M163 157L191 -153L243 -211L251 157Z','#663730',7)
     line(212,-122,224,132,wood,18)
     line(-175,89,212,35,wood,37)
     for(let j=0;j<24;j++)line(-109+18*cos(j),66*sin(j*79)+13,108+15*cos(j),40*sin(j)+22,j%2?wood:'#ffbc63',6)
     line(56,15,88,-90,paper,8);oval(88,-90,15,24,paper)
   }else if(i===4){
     path('M-79 74L-35 -82H35L79 74Z',red,7);box(-53,-22,106,38,paper)
     box(-98,53,196,24,ink,9);oval(0,-107,17,18,gold);glow(0,-106,92,'#ff911c')
   }else if(i===5){
     oval(0,52,170,54,'#387440')
     for(let j=-3;j<=3;j++)at(0,42,1,()=>path('M0 0Q-68 -68 0 -151Q67 -68 0 0Z',j%2?'#ef6194':'#ffc6d1',4),j*(.15+.31*u))
   }else if(i===6){
     box(-114,-62,228,144,ink,14);oval(0,-13,64,43,red)
     for(const d of [-1,1]){oval(d*71,-39+13*sin(t*6),31,24,red);oval(d*24,-45,8,9,paper)}
     for(let j=-4;j<=4;j++)line(j*27,-68,j*27,85,wood,9)
     for(const y of [-69,37,77])box(-122,y,244,10,gold)
   }else if(i===7){
     path('M-34 -153H34V-75L68 -36V94H-68V-36L-34 -75Z','#4ec5a8bf',8)
     box(-44,-155,88,21,paper,5);box(-48,-34,18,102,'#edffffbd',8)
   }else if(i===8){
     if(!map)line(0,-773,0,-107,ink,9)
     glow(0,0,251,'#ffb900')
     box(-72,-105,144,193,ink,22);box(-54,-78,108,148,'#ffe27c',16)
     path('M-108 -84L-48 -152H48L108 -84Z',wood,8)
   }else if(i===9){
     line(0,-800,0,-39,gold,10)
     oval(0,-72,52,52,ink);oval(0,-72,40,40,wood);oval(0,-72,21,21,gold)
     path('M-12 -25H12V18Q70 83 92 0Q112 109 1 77Q-35 63 -12 -25Z','#98b6cc',7)
   }else{
     for(let j=-3;j<4;j++)oval(j*33,-54,29,25+12*cos(j*42),ink)
     path('M-143 -57H143L112 65H-112Z','#875054',8);box(-150,-66,300,18,'#c7a77e')
     for(const d of [-1,1]){oval(77*d,84,29,29,ink);oval(77*d,84,13,13,gold)}
   }
   if(map)return
   const v=ease(4,7.7,t)
   if(i===7)c.rotate(2.86*u)
   c.globalAlpha=1-ease(7.7,8.35,t)
   glow(0,-144*v,63+32*u,'#ffb11a')
   at(0,-144*v,.38+.68*v,key,-.67+v*.45)
   stars(0,-144*v,95,.15+.62*v)
 }
 function prize(i){
   const red='#ff613e',blue='#6fceef'
   if(i===0){
     path('M0 -88L75 -61Q87 44 0 96Q-87 44 -75 -61Z',gold,7)
     path('M0 -70L59 -47Q60 34 0 76Q-60 34 -59 -47Z','#ac4e18')
     path('M0 -54L-34 0H-17L-41 32H41L17 0H33Z',gold)
     path('M-54 -38L0 -62V67Q-53 40 -54 -38Z','#fffccc44')
   }else if(i===1){
     for(const x of [-36,22])at(x,0,1,()=>{
       path('M-22 -62H24V49Q19 81 -44 68Q-79 45 -22 31Z',red,6);box(-27,-62,56,24,paper,4)
     },.23)
   }else if(i===2||i===7){
     if(i===2)for(const d of [-1,1])oval(d*46,-51,32,26,red)
     oval(0,0,70,70,ink);oval(0,0,62,62,i===2?red:gold);oval(0,0,52,52,paper)
     if(i===2){line(0,0,0,-38,ink,8);line(0,0,28,12,ink,7)}
     else at(0,0,1,()=>{path('M0 -49L12 0H-12Z',red);path('M0 49L12 0H-12Z',ink)},.7+.3*sin(t*5))
   }else if(i===3){
     box(-21,-37,42,107,red,8);path('M-41 -66H41L23 -15H-23Z',ink)
     oval(0,-65,39,12,paper);glow(0,-79,74,'#ffec93')
   }else if(i===4){
     box(-67,-35,134,91,blue,14);oval(0,-32,67,22,paper);oval(0,-33,58,14,'#53607c')
     oval(0,18,31,14,ink);path('M15 18L45 2V34Z',ink);oval(-16,15,4,4,paper)
   }else if(i===5){
     line(0,0,9,-77,ink,10);oval(-22,-67,36,13,'#75cb76')
     for(const d of [-1,1])oval(d*19,7,44,55,red)
     oval(-33,-21,10,14,paper)
   }else if(i===6){
     oval(48,0,39,43,red);oval(48,0,24,28,ink);box(-63,-54,117,118,red,17)
     oval(-4,-48,58,13,paper);oval(-4,-49,48,9,'#6f3731');label('W',-4,38,53,paper)
   }else if(i===8){
     box(-9,-36,18,128,'#ad591e',8);oval(0,-42,37,48,'#ecaa53');oval(0,-42,24,34,'#bd722a')
   }else if(i===9){
     path('M-96 -12L-48 54H48L96 -12L46 4L0 -58L-46 4Z',paper,5)
     path('M-96 -12L48 54H-48Z',blue)
   }else{
     box(-73,-32,146,91,'#b44b25');box(-73,-42,146,27,paper,8);box(-73,9,146,14,paper);oval(0,-56,18,19,red)
   }
 }
 function chest(row){
   const v=ease(4,4.63,t)
   oval(0,130,236,36,'#120d2777')
   at(0,-49,1,()=>{
     c.scale(1,1-.75*v)
     box(-180,-103,360,122,ink,37);box(-171,-95,342,106,'#bf5f31',32)
     for(const d of [-1,1])box(d*124-12,-95,25,109,gold)
     box(-159,-18,318,13,'#8e3d2c')
   })
   if(v>0){
     const y=-52-154*v
     glow(0,y,197*v,row.kind?'#57eac7':'#ffc23c')
     stars(0,y,163,v)
     at(0,y,v,()=>prize(row.kind),.06*sin(5*t))
   }
   box(-177,-43,354,174,ink,10)
   for(let j=0;j<4;j++)box(-169,-37+40*j,338,36,j%2?'#a84529':'#c05b31')
   for(const d of [-1,1]){
     box(d*124-12,-38,24,163,gold)
     for(let j=0;j<4;j++)oval(d*124,-21+j*41,6,6,'#813927')
   }
   box(-177,-49,354,12,gold);box(-38,-60,76,68,gold,10)
   oval(0,-37,13,13,ink);box(-5,-33,10,26,ink)
   label(pad(row.number),0,100,81,paper)
   if(t<2)at(0,-36,1.3,()=>at(-57,0,1,key),-.47+ease(.64,1.52,t)*1.48)
 }
 function route(s){
   const z=min(1,W/1370)
   dock()
   at(W/2,437,z,()=>{
     box(-615,-215,1230,450,'#321a26',40)
     box(-605,-207,1210,428,grad(-180,225,'#feebaf','#e0a351'),36)
     line(-175,-196,-175,218,'#68442833',9);line(170,-196,170,218,'#68442833',9)
     for(let j=0;j<3;j++){
       const x=365*(j-1),active=speaker===s.people[j*4]
       if(active)glow(x,-46,216,'#fffddd')
       at(x,-15,.52,()=>prop([0,4,8][j],.5,true))
       label(s.zones[j],x,159,39,ink)
       const u=ease(j*4,j*4+3.8,t)
       for(let n=0;n<26*u;n++)oval(x-154+12*n,93+14*sin(.37*n),6,6,'#c34628')
     }
   })
   s.people.forEach((id,j)=>pose(id,W*(.08+.084*j),832+12*sin(j),min(180,W*.218),3*sin(j+t)))
 }
 function search(s){
   const {id,peer,index,zone}=s.keyRow
   const walk=ease(0,4,t),v=ease(4,7.7,t),k=min(1,W/1290)
   const x=W*.51+(index===10?83*k*sin(2*t):index===4?-40*k*sin(1.7*t):0)
   const y=zone===1?661+12*sin(2*t):index===9?355+188*v:index===10?561:511
   const turn=index===7?-2.86*v:zone===1?.12*sin(3*t):0
   at(x,y,k,()=>prop(index,v),turn)
   const h=min(392,W*.41)
   if(t>7.7){
     const u=ease(7.7,8.66,t)
     const X=mix(x+144*k*sin(index===7?0:turn),W*.33,u),Y=mix(y-144*k*cos(index===7?0:turn),751-h-33,u)-67*sin(PI*u)
     glow(X,Y,72*k,'#ffb425')
     at(X,Y,k*1.1,key,-.36+u*PI*2)
   }
   pose(id,W*mix(.08,.33,walk),706+39*walk,h,3+9*sin(v*PI)-5*v,sin(PI*walk),max(0,sin(PI*ease(7.5,8.3,t))))
   pose(peer,W*(.697+.18*(1-walk)),724,h*.93,-3-6*sin(v*PI),sin(PI*walk))
   s.people.filter(i=>i!==id&&i!==peer).forEach((m,j)=>pose(m,W*(j?.864:.136),597,h*.56,3*cos(t+j)))
 }
 function lineup(s){
   const open=s.keyCut==='open',id=open?s.keyRow.id:s.champion
   const focus=open&&t>=2&&t<4,lead=focus?s.witness:id
   const small=W<1020,h=min(432,W*.5)
   const u=open?ease(4,5.1,t):ease(3,5,t)
   s.people.filter(i=>i!==lead).forEach((m,j)=>{
     pose(m,W*(.5+(j%2?1:-1)*(.245+.053*Math.floor(j/2))),598+j*7,min(240,W*.187),sin(t*3+j)*2,0,!open&&u===1?.35*max(0,sin(5*t+j)):0)
   })
   if(focus){
     box(0,0,W,900,'#25173270')
     pose(lead,W*.5,1190,847+21*sin(t*3),-3)
     return
   }
   const x=small?.28:.384
   if(open){
     pose(lead,W*x,789,h+38*u,5-9*u,.12,0)

   }else{
     pose('host',W*x,781,h,2)
     pose(id,W*(1-x),690+117*u,h*(.78+.22*u),3*sin(t*3),sin(u*PI),max(0,sin(PI*ease(5,5.8,t))))
   }
 }
 function mount(s,root){
   stage=root
   const ids=s.keyCut==='shield'?[...s.people,'host']:s.people
   el('mark').hidden=true
   root.className='cinematic enduranceScene keyScene key-'+s.keyCut
   root.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+ids.map(id=>actor(member(id))).join('')+
    '</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div><div class="pendant">'+menuArt('keyQuest')+
    '<b>'+esc(s.keyRow?.spot??s.headline)+'</b></div><div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   const lens=root.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   root.people=new Map(ids.map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   const scale=canvas.height/900
   W=canvas.width/scale;still=reduced.matches
   const {keyCut:mode,keyRow:r}=s,seek=mode==='seek',open=mode==='open',winner=mode==='shield'
   const part=open?(time<2?0:time<4?1:2):min(2,Math.floor(time/4))
   t=still?(open?[1,3,6]:[3,5,10])[part]:time
   const [id,speech]=s.lines[part]
   speaker=id;source=W/2
   lake.shore(canvas,t,winner?2:open?0:1,canvas.height*.49,53*sin(t*.4))
   c=canvas.getContext('2d');bind(c,W);c.save();c.scale(scale,scale);c.lineCap='round'
   if(seek){
     const background=[forest,marsh,mine][r.zone]
     background()
     search(s)
   }else if(mode==='map')route(s)
   else {dock();lineup(s)}
   c.restore()
   c=fx.getContext('2d');bind(c,W);c.save();c.scale(scale,scale);c.clearRect(0,0,W,900)
   if(seek){
     for(let j=0;j<45;j++){
       const x=(j*133+t*17)%W,y=(j*127+982-t*19)%948
       oval(x,y,3,3,'#fff8c48a')
     }
   }
   if(open&&part!==1)at(W*(W<1020?.72:.616),654,min(1.09,W*.00122),()=>chest(r))
   if(winner&&t>=4){
     const k=min(1,W/1020),x=W*(W<1020?.72:.616),y=789-.51*min(432,W*.5)
     glow(x,y,143*k,'#fb9f1f')
     at(x,y,k*.7*ease(4,4.7,t),()=>prize(0))
     for(let j=0;j<80;j++){
       const d=(j*.618+(t-4)*.26)%1
       box((.5+.47*sin(97*j+t*.24))*W,900*d,7,13,j%2?gold:mint)
     }
   }
   c.restore()
   const zoom=still?1:open?(part===1?1.06:1+.105*ease(0,2,t)*(1-ease(4,6,t))):1+.084*ease(0,6,t)*(1-ease(8,12,t))
   for(const layer of [canvas,lens,fx]){
     layer.style.transformOrigin='50% 62%';layer.style.transform='scale('+zoom+')'
   }
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',gold)
   bubble.style.setProperty('--source',(50+zoom*(100*source/W-50))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=member(id).name
     bubble.querySelector('p').textContent=speech
   }
   const board=stage.querySelector('.soloScore')
   const msg=seek?(r.index+1)+' / 11 · '+r.area+' · '+clock(Math.floor(r.time*ease(0,8,time)))+(time>=8?' · Megvan!':''):
     open?r.place+' / 11 · '+pad(r.number)+'. láda'+(time>=4?' · '+r.prize:''):winner?(time>=4?member(s.champion).name+' · Védett':'A pajzs átadása'):'11 kulcs · 3 útvonal'
   if(board.textContent!==msg)board.textContent=msg
   const reveal=time>=(seek?8:4)
   if(board.dataset.reveal!==String(reveal)){
     board.dataset.reveal=String(reveal)
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [j,s] of shots.entries()){
     if(j>index||!s.keyRow||j===index&&time<(s.keyCut==='seek'?8:4))continue
     const r=s.keyRow
     log.unshift('<button data-cut="'+j+'">'+avatar(member(r.id))+'<span>'+person(r.id)+'</span><strong>'+
       (s.keyCut==='seek'?r.spot+' · '+clock(r.time):r.number+'. láda · '+r.prize)+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Kulcskeresés</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport keyReport"><summary>A 11 kulcs és a ládák tartalma</summary><table><thead><tr><th>Sim</th><th>Rejtekhely</th><th>Idő</th><th>Láda</th><th>Nyeremény</th></tr></thead><tbody>'+
    g.order.map(r=>'<tr class="'+(r.kind===0?'protected':'')+'"><th>'+person(r.id)+'</th><td>'+r.spot+'</td><td>'+clock(r.time)+'</td><td>'+pad(r.number)+'</td><td>'+r.prize+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
