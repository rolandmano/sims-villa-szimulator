// The scenery, poses and radio signals all follow the scrubber, including in recaps.
const horrorFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine}=filmBrush()
 const {min,max,sin,cos,PI}=Math
 const ink='#101327',paper='#fff2ca',gold='#ffb647',aqua='#61f9d6',red='#ff544e'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let stage,c,W,t,small,k,source,speaker,still
 function begin(cv,unit){
   c=cv.getContext('2d');bind(c,W)
   c.save();c.scale(unit,unit);c.lineCap='round';c.lineJoin='round'
 }
 function pose(id,x,y,h,lean=0,walk=0,hop=0){
   const el=stage.cast.get(id)
   place(el,x*k,y*k,h*k,lean,lean*1.6)
   stride(el,t*(walk>1?14:10),walk,hop,sin(3*t+x*.06)*.78)
   el.style.zIndex=Math.round(y);el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
 }
 function lamp(x,y,col,scale=1){
   at(x,y,scale,()=>{
     glow(0,0,85,col)
     box(-21,-33,42,66,ink,8);box(-16,-26,32,49,col,6)
     box(-10,-19,20,37,paper,4)
     box(-29,-36,58,8,ink,3);box(-29,24,58,10,ink,3)
     line(0,-27,0,25,ink,3)
   })
 }
 function boards(y,h,w,num){
   for(let j=0;j<num;j++){
     const top=y+j*h
     box(-w/2,top,w,h+1,'#211934')
     box(-w/2+3,top+2,w-6,h-4,j%2?'#623347':'#764157',5)
     box(-w/2+7,top+3,w-14,4,'#db876544',3)
     for(const side of [-1,1])oval(side*(w*.5-21),top+h/2,4,4,ink)
   }
 }
 function cabin(x,y,z,open=0,lit=true){
   at(x,y,z,()=>{
     boards(-294,30,674,10)
     path('M-381 -287L-289 -435H290L380 -287Z','#201d37',9)
     for(let j=0;j<5;j++)box(-293-j*17,-428+j*29,586+j*34,23,'#562d45',3)
     path('M-195 -288L0 -484L194 -288Z','#b15a42',9)
     path('M-147 -291L0 -441L149 -291Z','#47233b',4)
     oval(0,-355,37,37,ink);oval(0,-355,25,25,lit?gold:'#223446')
     glow(0,-355,69,lit?gold:'#5c6e86')
     for(const dx of [-211,211]){
       box(dx-76,-227,152,152,ink,7)
       for(let j=0;j<4;j++)box(dx-66+j%2*71,-218+Math.floor(j/2)*70,61,58,lit?grad(-224,-74,paper,gold,'#ff553e'):'#225169')
       if(lit)glow(dx,-149,118,gold)
       box(dx-85,-83,170,15,ink)
     }
     box(-84,-255,168,255,'#070d1d')
     at(-76,-246,1,()=>{
       c.scale(1-.94*open,1)
       box(0,0,152,245,'#673041')
       for(let x=8;x<150;x+=34)box(x,3,28,239,'#853e48')
       oval(124,126,9,9,gold)
     })
     for(let i=0;i<3;i++)box(-119-i*20,i*16,238+i*40,13,'#422137')
   })
 }
 function scene(zone,pan){
   const water=zone===1,trees=zone===2,kitchen=zone===3
   const mist=['#706a9e','#3d9ba4','#59887b','#b26c58'][zone]
   box(0,0,W,900,'#080e282d')
   for(let j=0;j<18;j++){
     const x=W*(j-.5)/16
     if(trees||j<4||j>12)pine(x+pan*.25,550,1+sin(j*3.8)*.48,'#0e2031')
   }
   if(zone===0)cabin(W*.54+pan,572,min(1.11,W/620),.73*ease(4,8,t))
   if(water){
     at(W*.27+pan,555,min(1,W/596),()=>{
       for(const dx of [-260,260])box(dx,-201,32,302,ink)
       path('M-330 -165L-227 -277H221L335 -165Z','#37304a',9)
       for(let j=0;j<3;j++)box(-226-j*25,-267+j*32,460+j*50,22,'#86454a',3)
       path('M-228 -54Q0 -7 232 -54L185 5H-155Z','#c14436',8)
       line(-225,-52,232,-52,gold,7)
       lamp(4,-131,gold,.72)
     })
   }
   if(kitchen){
     at(W/2,0,1,()=>{
       boards(0,32,W+70,20)
       box(-W*.31,163,W*.62,317,ink)
       box(-W*.30,182,W*.60,283,grad(182,468,'#26314c','#256570'))
       for(let i=0;i<7;i++)box(W*(i/10-.30),168,12,308,ink)
       for(let i=0;i<13;i++){
         const x=W*(i/12-.5),y=201+55*sin(i)
         line(x,0,x,y,ink,6)
         oval(x,y,44,48,ink);oval(x-3,y-3,36,37,'#395067')
       }
       box(-W/2,490,W,24,ink);box(-W/2,490,W,7,'#e28c65')
       for(const side of [-1,1])lamp(side*W*.39,450,gold)
     })
   }
   box(0,611,W,290,grad(611,900,water?'#836061':trees?'#314341':'#6f3b49',ink))
   if(!trees)for(let i=0;i<9;i++){
     const y=610+i*23+i*i*1.75
     box(0,y,W,6,'#160f29');box(0,y+6,W,2,'#ac625c')
     for(let j=0;j<9;j++)oval((j+.25)*W/9+pan*.5,y+13,3,3,ink)
   }
   if(trees)for(let i=0;i<55;i++){
     const x=(i*93)%W,y=634+(i*89)%251
     oval(x,y,8+i%17,3,'#99725e50')
   }
   for(let i=0;i<8;i++){
     const x=(W+400)*((i*.193+t*.013)%1)-200
     c.globalAlpha=.22;glow(x,551+55*sin(i),238,mist);c.globalAlpha=1
   }
   for(let i=0;i<31;i++){
     const x=(W+80)*((i*.103+t*.017)%1)-40,y=552+112*sin(i+t*.6)
     c.globalAlpha=.37+.29*sin(i*7+t*3);glow(x,y,12,aqua);oval(x,y,2,2,paper);c.globalAlpha=1
   }
 }
 function trap(type,x,y,z,trigger){
   at(x,y,z,()=>{
     const hit=trigger*sin(t*24)
     oval(0,7,128,15,'#0d0e2288')
     box(-110,-6,220,10,ink,4)
     if(type===0||type===2){
       for(const side of [-1,1])box(side*115-6,-123,12,123,ink,5)
       line(-115,-90,115,-90,paper,4)
       for(let i=-2;i<=2;i++)at(i*41,-90,1,()=>{
         line(0,0,0,27,ink,4)
         if(type===0){
           box(-17,20,34,52,'#9bafba',5);box(-17,29,34,31,red)
           oval(0,20,17,5,paper);oval(0,44,8,8,gold)
         }else{
           oval(0,49,19,29,'#ff593f');box(-19,41,38,15,paper,3)
         }
       },hit*.53+.08*sin(i+t*2))
     }else if(type===1){
       for(let j=0;j<4;j++)box(-89,-93+22*j,178,20,'#bc7238',2)
       line(-73,-88,70,-17,ink,11)
       at(-90,-98,1,()=>{
         box(0,-16,184,22,ink,3);box(0,-14,181,9,gold)
       },-.12*max(0,sin(t*4))-trigger*.87)
       if(trigger)for(let i=0;i<5;i++)line(4,-99-i*13,24*sin(i*3),-111-i*13,paper,6)
     }else if(type===3){
       const h=94+trigger*170
       for(let j=0;j<7;j++){
         line(-109+j*36,-h,-99+j*33,0,'#e3bc76',4)
         line(-109,-h*j/6,109,-h*j/6,'#e3bc76',4)
       }
       for(const side of [-1,1])box(side*112-5,-284,10,284,ink)
     }else if(type===4){
       for(let j=0;j<14;j++){
         const dy=trigger*34*cos(j*2.6)
         line(-96+14*sin(j),-j*5-dy,96-32*cos(j),-j*4+dy,ink,16)
         line(-96+14*sin(j),-j*5-dy,96-32*cos(j),-j*4+dy,'#bc724d',9)
       }
     }else if(type===5){
       line(68,0,68,-227,ink,13);line(68,-227,-31,-227,ink,13)
       at(-22,-225,1,()=>{
         line(0,0,0,48,ink,5)
         path('M-14 92L-102 241H100L14 92Z','#fdd47b42')
         lamp(0,70,trigger?red:gold,1.21)
       },sin(t*3)*(.34+trigger*.46))
     }else if(type===6){
       for(let j=-1;j<=1;j++){
         const u=j*(51+trigger*43),v=-47-43*(1-Math.abs(j))-trigger*38
         oval(u,v,47,45,ink);oval(u,v,42,39,'#9cadae');oval(u-5,v-6,32,26,'#d7e4dc');oval(u,v,14,14,ink)
       }
     }else{
       path('M-56 -73Q-41 -201 37 -112L64 -49L107 -94L78 -20H-51Z','#c34234',7)
       box(-57,-37,128,31,ink,5);oval(-9,-98,43,12,gold)
       for(let i=0;i<6;i++)oval(107+sin(t*3+i)*13,-102-((t*68+i*22)%132),10+i,14,'#eeeeff59')
     }
     if(trigger){
       glow(0,-74,156,red)
       for(let j=0;j<3;j++)line(88+j*26,-110,110+j*32,-166+hit*7,gold,8)
     }
   })
 }
 function gate(x,z,closed,opened){
   at(x,728,z,()=>{
     if(small)c.scale(1,max(1,1.05/z))
     for(const dx of [-97,97]){
       box(dx-10,-377,20,377,ink);box(dx-5,-377,7,377,'#c67954')
       for(let i=0;i<9;i++)box(dx-10,-42*i-30,20,13,paper)
     }
     const color=opened?closed?red:aqua:gold
     box(-125,-425,250,65,ink,9)
     label(opened?closed?'IDŐN TÚL':'KIJUTOTT':'KIJÁRAT',0,-382,33,color)
     glow(0,-457,75,color);oval(0,-454,18,18,color)
   })
 }
 function course(s,front){
   const r=s.run,ending=s.horrorCut==='escape',ok=r.clear[+ending]
   const atTrap=ease(4.4,8.2,t),alarm=!ok&&t>=6.3
   const type=r.i^(+ending),sidestep=type===3||type===5
   const z=min(1.04,W/770),h=min(403,W*.66)
   const arc=sin(PI*ease(5,7.8,t))
   const approach=ease(.15,5.25,t)
   const x=W*(.159+.212*approach+.237*atTrap+(small?.193:.248)*ease(8,11.88,t))
   const jump=sidestep?0:arc
   const depth=sidestep&&ok?arc:0
   const y=758-jump*(ok?121:26)-6*Math.abs(sin(t*6))-depth*88
   const chefX=W*(-.077+.326*ease(1.5,9,t)),chefY=650
   if(!front){
     scene(r.zone,54*sin(t*.4))
     if(ending)gate((small?.781:.735)*W,z,!r.exit,t>=12)
     pose('guide',chefX,chefY,h*.81,4,.72)
     pose(r.id,x,y,h*(1-depth*.22),ok?5+arc*6:6-arc*19,t>11.8?0:alarm?1.4:.95,jump)
     return
   }
   const beamY=chefY-h*.4,beamX=chefX+h*.048
   const target=592+122*sin(t*1.9)
   const far=W*(.8+.14*sin(t*.9))
   const beam=c.createLinearGradient(beamX,beamY,far,target)
   beam.addColorStop(0,'#ffecada3');beam.addColorStop(.64,'#ffdf7b30');beam.addColorStop(1,'#ffdf7b00')
   path('M'+beamX+' '+beamY+' L'+far+' '+(target-150)+' V'+(target+105)+'Z',beam)
   glow(beamX,beamY,48,paper)
   trap(type,W*.492,776,z,alarm?ease(6.3,6.6,t):0)
   if(alarm)glow(.49*W,711,174*max(.1,1-ease(6.6,8.7,t)),red)
   if(s.broll)return
   const times=ending?[2,8]:[2]
   for(const time of times){
     if(t<time||t>=time+1)continue
     const ok=r.replies[(ending?1:0)+times.indexOf(time)]
     for(let m=0;m<3;m++){
       c.globalAlpha=(1-(t-time))*.78
       c.beginPath();c.arc(x,y-.8*h,18+m*13+46*(t-time),-1,1)
       c.lineWidth=4;c.strokeStyle=ok?aqua:red;c.stroke()
     }
     c.globalAlpha=1
   }
 }
 function garden(s){
   const screen=s.horrorCut==='screen',rules=s.horrorCut==='rules'
   const hosts=rules||s.horrorCut==='roll'
   const winner=s.champ
   const z=min(1,W/941)
   box(0,564,W,345,grad(564,900,'#494352','#192137','#110f26'))
   for(const side of [-1,1]){
     pine(W*(.5+side*.44),611,1.66,ink)
     pine(W*(.5+side*.36),611,1.16,'#111f2a')
     lamp(W*(.5+side*.39),538,gold,z)
   }
   for(let j=0;j<21;j++){
     const x=W*j/20,y=90+94*sin(PI*j/20)
     line(x-W/20,90+94*sin(PI*(j-1)/20),x,y,ink)
     glow(x,y+9,29,gold);oval(x,y+9,6,9,screen&&t>12?ink:gold)
   }
   if(screen||rules){
     at(W*.5,rules&&small?383:small?424:401,rules?min(z,small?.67:W/1320):z,()=>{
       const off=screen&&t>=12
       for(const dx of [-345,345])box(dx-7,-170,14,454,ink)
       box(-372,-171,744,342,ink,10)
       box(-357,-158,714,316,off?'#101b31':rules?'#102737':'#528893')
       if(screen&&!off){
         c.save();c.beginPath();c.rect(-355,-158,710,316);c.clip()
         for(let j=0;j<10;j++)pine(j*81-360,138,.95,'#22364b')
         cabin(0,136,.66,ease(7.5,10,t),false)
         const id=s.lines[1][0],img=stage.cast.get(id).querySelector('img')
         if(img.complete&&img.naturalWidth){
           const u=ease(2,4.4,t)
           c.drawImage(img,-313,28-76*u,229,229)
         }
         box(-355,-158,710,316,'#80ffd025')
         for(let j=-155;j<156;j+=6)box(-355,j,710,2,'#14153355')
         label('CAM 09',234,-101,27,aqua)
         oval(149,-112,10,10,red)
         c.restore()
         path('M-345 153L0 433L345 153Z','#fff2c922')
       }else if(off){
         for(let j=0;j<90;j++)box(-343+515*(.5+.5*sin(j*137+t*5)),-145+j*3,45+j%13*10,1,'#91bbad55')
         label('NINCS JEL',0,19,53,paper)
       }else{
         const stats=['Két riasztó     2 × 2 pont','Három válasz     3 × 1 pont','Kijutás 60 mp alatt     3 pont']
         stats.forEach((v,j)=>label(v,0,-66+78*j,36,(j===0?t>=4&&t<8:t>=8&&t<12)?gold:paper))
       }
     })
   }
   const cast=s.people
   for(const [j,id] of cast.entries()){
     const center=hosts&&!rules&&!small?.5+(j<4?-1:1)*(.19+j%4*.082):(j+.5)/8
     const hero=id===winner&&t>=4
     const y=rules?798:small?692+j%2*98:734+38*sin(j*2.7)
     const h=rules?min(183,W*.252):min(hosts?295:268,W*.285)
     const tween=hero?ease(4,5.6,t):0
     const jump=hero?24*Math.abs(sin(4*t)):0
     const stand=screen&&id===s.lines[1][0]?ease(4,5,t):0
     const node=stage.cast.get(id)
     pose(id,mix(W*center,W*.51,tween),y+(815-y)*tween-jump,h+stand*44+tween*min(164,W*.24),3*sin(3*t+j),0,hero?.6:0)
     node.style.filter=screen&&id!==speaker?'brightness(.63)':''
   }
   if(hosts){
     const y=rules?614:small?574:747
     const h=rules?(small?min(167,W*.34):min(336,W*.30)):min(small?278:415,W*.46)
     const d=rules?(small?.397:.388):small?.35:.115
     pose('host',W*(.5-d),y,h,3+sin(t*3))
     pose('guide',W*(.5+d),y,h*1.04,-3)
     if(!rules&&t>4)for(let i=0;i<41;i++){
       const x=W*.5+sin(i)*W*.19
       at(x,271+(i*71+t*120)%456,1,()=>box(-4,-9,9,18,i%2?gold:aqua),i+t*3)
     }
   }
 }
 function ghost(s){
   const lit=t>=11.4,z=min(1.16,W/595),u=ease(2,7,t)
   box(0,582,W,319,grad(582,900,lit?'#96533a':'#342947',ink))
   cabin(W/2,623,z,1,lit)
   const size=min(409,W*.47)
   pose(s.people[0],W*.173,771,size,-6*u)
   pose(s.people[1],W*.82,745,size,8*u)
   pose('guide',W*(.98-.26*ease(6,9,t)),552,min(size*.76,W*.33),-3,.6*(1-ease(8,9,t)))
   at(W*.5,627,z*(.73+.39*u),()=>{
     const sw=sin(t*2)*.07
     if(lit)glow(0,-153,236,gold)
     line(0,0,0,-268,'#c58250',11)
     at(0,-254,1,()=>{
       path('M-19 0L-73 26L-107 165L-70 170L-53 112L-64 221L65 220L51 111L74 166L107 158L72 25L14 0Z',lit?'#e4a126':'#0a1422',7)
       if(lit){
         line(0,23,0,216,'#8a4921',5)
         for(let j=0;j<5;j++)oval(12,46+j*35,5,5,ink)
         for(const x of [-35,35])box(x-15,129,30,40,'#b5762b',3)
       }
       for(let j=0;j<19;j++){
         const x=j*5-45
         line(x*.56,-50,x,-9+27*cos(j*.4),lit?'#e4d8c0':'#101326',9)
       }
       if(!lit)for(const x of [-18,18]){
         glow(x,-17,30,red);oval(x,-17,6,5,paper)
       }
     },sw)
     if(lit){
       box(-31,-302,62,12,'#577995',3)
       oval(0,-302,17,9,'#689bb0')
       box(-57,-32,114,52,'#219195',8)
       oval(0,-32,57,14,'#5dfcef')
     }
   })
   if(!lit)box(0,0,W,900,'#08133143')
 }
 function verdict(s){
   const rows=s.bottom
   const h=min(454,W*.53)
   box(0,545,W,355,grad(545,900,'#5a3942',ink))
   for(let j=0;j<2;j++){
     const x=W*(.20+.60*j)
     pine(x,566,1.36,'#102133')
     lamp(x+(j?1:-1)*.12*W,520,gold)
     pose(rows[j].id,x,725,h,(j?8:-3)*ease(4,5,t))
     at(x,773,min(1,W/811),()=>{
       box(-152,-58,304,107,ink,14)
       label(sim(rows[j].id).name,0,-12,32,paper)
       label(t<4?'? / 10':rows[j].score+' p · '+nightTime(rows[j].ms),0,28,26,t<4?gold:j?red:aqua)
     })
   }
   pose('host',W*.50,657,h*.96,2)
 }
 function mount(s,root){
   stage=root
   const ids=new Set([...s.people,...s.lines.map(([id])=>id)])
   if(s.run)ids.add('guide')
   if(s.horrorCut==='roll')ids.add('guide')
   stage.className='cinematic enduranceScene horrorScene horror-'+s.horrorCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('horror')+'<b>'+esc(s.headline)+'</b></div>'+
     '<div class="tapeMode"></div><div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'+
     (s.run?'<span class="radioCheck" hidden></span><section class="radioLink">'+avatar(sim(s.run.partner))+'<span>RÁDIÓ<br>'+person(s.run.partner)+'</span><i></i></section>':'')
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function board(s,time){
   const {run:r,horrorCut:mode}=s
   if(r){
     const escape=mode==='escape'
     const shown=Number(escape)+Number(time>=8)
     const count=Number(escape)+Number(time>=2)+Number(escape&&time>=8)
     const cleared=r.clear.slice(0,shown).filter(Boolean).length
     const replies=r.replies.slice(0,count).filter(Boolean).length
     if(escape&&time>=12)return nightTime(r.ms)+' · Kijutás +'+r.exit+' · Összesen '+r.score+' / 10'
     const alarm=time<8?r.props[+escape]:r.clear[+escape]?'Kikerülte! +2':'Riasztás! +0'
     return alarm+' · Csapdák '+cleared*2+'/4 · Válaszok '+replies+'/3'
   }
   if(mode==='screen')return time<12?'Kertmozi · 22:40':'Adáshiba · 09'
   if(mode==='rules')return '10 pont · Az utolsó helyezett kiesik'
   if(mode==='ghost')return time<12?'09 · Ismeretlen jel':'A Séf esőkabátja'
   if(mode==='roll')return time<4?'Nyolc lezárt felvétel':'Győztes · '+sim(s.champ).name+' · '+s.points+' pont'
   return time<4?'Az utolsó két hely':'Kiesett · '+sim(s.bottom[1].id).name+' · Nincs szavazás'
 }
 function draw(s,time){
   stage=el('stage')
   const cv=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(cv)
   const unit=cv.height/900,mode=s.horrorCut,r=s.run
   W=cv.width/unit;k=stage.clientWidth/W;small=W<1070;still=reduced.matches
   const part=min(s.lines.length-1,Math.floor(time/4))
   const [id,speech]=s.lines[part]
   t=still?part*4+2:time
   speaker=id;source=W/2
   lake.shore(cv,t,2,cv.height*.514,61*sin(.35*t))
   begin(cv,unit)
   if(r)course(s,false)
   else if(mode==='ghost')ghost(s)
   else if(mode==='result')verdict(s)
   else garden(s)
   c.restore()
   fx.hidden=!r
   if(r){
     if(fx.width!==cv.width||fx.height!==cv.height){fx.width=cv.width;fx.height=cv.height}
     begin(fx,unit);c.clearRect(0,0,W,900);course(s,true);c.restore()
     stage.classList.toggle('ir',mode==='alarm'?time<6.45:time<3.75)
     stage.classList.toggle('danger',!r.clear[Number(mode==='escape')]&&time>=6.4&&time<8.5)
     const mic=stage.querySelector('.radioLink')
     const check=stage.querySelector('.radioCheck')
     const finalCall=mode==='escape'&&time>=8
     check.hidden=!(time>=2&&time<4||finalCall&&time<10)
     if(!check.hidden){
       const index=finalCall?2:Number(mode==='escape')
       const calm=r.replies[index]
       check.classList.toggle('late',finalCall)
       check.classList.toggle('panic',!calm)
       const message=(index+1)+'. jel · '+(calm?'Higgadt válasz +1':'Pánik +0')
       if(check.textContent!==message)check.textContent=message
     }
     mic.hidden=time>=8
     mic.classList.toggle('on',id===r.partner)
     if(id===r.partner)source=W*.84
   }
   const zoom=still?1:r?1+.085*ease(2,6,t)*(1-ease(7,10,t)):mode==='ghost'?1+.155*ease(1,8,t)*(1-ease(10,12,t)):1+.04*ease(0,10,t)
   for(const layer of [cv,lens,fx]){
     layer.style.transformOrigin='50% 62%'
     layer.style.transform=s.broll?'translateY(-13%) scale(1.04)':'scale('+zoom+')'
   }
   if(s.broll)return
   const tape=stage.querySelector('.tapeMode')
   const runTime=time+(mode==='escape'?12:0)
   const clock=r&&!small?(runTime>=24?nightTime(r.ms):(r.ms*runTime/24000).toFixed(1).replace('.',',')+' mp')+'  ':''
   const tag=r?clock+'● '+pad(1+r.i)+'  '+(stage.classList.contains('ir')?'IR':'REC'):mode==='ghost'?'● 09 REC':'● REC'
   if(tape.textContent!==tag)tape.textContent=tag
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof id==='string'?gold:aqua)
   bubble.style.setProperty('--source',(50+zoom*(100*source/W-50))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(id).name+(id===r?.partner?' · rádión':'')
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
     if(i>index||s.horrorCut!=='escape'||i===index&&time<12)continue
     const r=s.run
     log.unshift('<button data-cut="'+(i-1)+'">'+avatar(sim(r.id))+'<span>'+person(r.id)+' · '+r.route+'</span><strong>'+r.score+'/10 · '+nightTime(r.ms)+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Lezárt felvételek · '+log.length+' / 8</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport keyReport horrorReport"><summary>Éjszakai próba · 8 felvétel</summary><table><thead><tr><th>Helyezés</th><th>Pálya · rádiótárs</th><th>Riasztók / 4</th><th>Higgadtság / 3</th><th>Kijutás / 3</th><th>Idő</th><th>Pont</th></tr></thead><tbody>'+
    g.ranking.map((r,j)=>'<tr class="'+(j===7?'horrorOut':j===0?'protected':'')+'"><th>'+(j+1)+'. '+person(r.id)+'</th><td>'+r.route+' · '+person(r.partner)+'</td><td>'+r.traps+'</td><td>'+r.composure+'</td><td>'+r.exit+'</td><td>'+nightTime(r.ms)+'</td><td>'+r.score+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
