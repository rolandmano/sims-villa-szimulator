// Episode 18. Wheels, legs, scenery and replay are driven by the same scene clock.
const bikeFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,PI}=Math
 const ink='#20192c',honey='#ffb545',paper='#fff2ca',mint='#66efd1'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,t,stage,source,speaker,compact,scale
 function begin(canvas,k){
   c=canvas.getContext('2d');bind(c,W)
   c.save();c.scale(k,k);c.lineCap='round';c.lineJoin='round'
 }
 function pose(id,x,y,h,lean=0,hop=0){
   const el=stage.cast.get(id)
   place(el,x*scale,y*scale,h*scale,lean)
   stride(el,t*7,0,hop,1.3*sin(3*t+x))
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
 }
 function rim(x,y,angle,col){
   at(x,y,1,()=>{
     for(const [r,color] of [[83,ink],[78,'#424257'],[72,ink],[66,col],[61,ink]]){
       c.strokeStyle=color;c.lineWidth=r===83?6:5;c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke()
     }
     for(let i=0;i<24;i++){
       const a=i*PI/12,u=cos(a),v=sin(a)
       line(79*u,79*v,83*u-2*v,83*v+2*u,'#817388',2)
       if(i%2===0)line(0,0,61*u,61*v,'#d7e4dc',2.4)
     }
     for(const z of [-1,1])box(z*48-6,-4,12,8,honey,2)
     oval(0,0,11,11,ink);oval(0,0,5,5,paper)
   },angle)
 }
 function bike(r,spin,phase,build=9,spare=false,loose=false){
   const col=spare?mint:r.color
   const frame=ease(0,1.4,build),rear=ease(1.2,3.2,build),front=ease(2.3,4.35,build)
   const fit=ease(4,5.6,build)
   const tube=(x,y,X,Y,color=col,w=13)=>{
     line(x,y,X,Y,ink,w+7);line(x,y,X,Y,color,w);line(x,y-3,X,Y-3,'#fffada88',2.3)
   }
   for(const [dir,move] of [[-1,rear],[1,front]]){
     rim(dir*(124+(1-move)*158),-86,spin-dir*(1-move)*2.1,col)
   }
   at(0,-120*(1-frame),1,()=>{
     tube(-124,-86,-42,-197);tube(-124,-86,-7,-112)
     tube(-7,-112,-56,-233);tube(-7,-112,82,-206,col,17)
     tube(-42,-197,82,r.i%3===0&&!spare?-143:-206)
     if(!spare&&r.i%3===1)tube(-20,-160,69,-180,paper,5)
     if(!spare&&r.i%3===2){
       path('M82 -172L106 -230H174L165 -177Z','#bf6437',5)
       for(let j=0;j<4;j++)line(111+j*16,-223,107+j*16,-182,honey)
     }
     tube(124,-86,82,-206)
     at(0,-75*(1-fit),1,()=>{
       tube(82,-206,70,-243,'#c7ccd8',9)
       tube(70,-243,94,-257,'#c7ccd8',8)
       line(92,-257,121,-259,ink,12)
       path('M-87 -243Q-77 -255 -54 -244L-16 -242Q-10 -233 -27 -231H-80Z','#483246',5)
       if(r.bell){
         oval(100,-269,11,10,honey);line(89,-265,111,-265,ink)
         if(build>5.5&&build<7)glow(100,-269,54,honey)
       }
     })
     at(19,-178,.87,()=>{
       box(-30,-18,60,37,ink,6);box(-27,-15,54,30,paper,4)
       label(pad(r.i+1),0,10,26,ink)
     },-.08)
     if(build>4){
       c.globalAlpha=fit
       for(const y of [-1,1]){
         if(loose&&y===1){
           path('M-124 -76Q-58 26 -7 -89',null,6)
           continue
         }
         line(-124,-86+y*10,-7,-112+y*23,ink,6)
         c.setLineDash([4,5]);c.lineDashOffset=-spin*11
         line(-124,-86+y*10,-7,-112+y*23,'#d5bb94',2.6)
         c.setLineDash([])
       }
       oval(-7,-112,27,27,ink);oval(-7,-112,22,22,'#acb8bb')
       at(-7,-112,1,()=>{
         for(let j=0;j<6;j++)oval(14*cos(j*PI/3),14*sin(j*PI/3),5,5,ink)
         tube(-32,0,32,0,'#e1ebdf',6)
         for(const z of [-1,1])at(z*32,0,1,()=>box(-15,-3,30,7,ink,2),-phase)
       },phase)
     }
   })
 }
 function marshal(x,y,k){
   at(x,y,k,()=>{
     box(-5,-170,10,170,ink);oval(0,-170,9,9,honey)
     for(let i=0;i<6;i++)for(let j=0;j<4;j++)
       box(i*15,-166+j*15+4*sin(4*t+i*.7),16,16,(i+j)%2?paper:ink)
   })
 }
 function garage(s){
   const r=s.bike,id=r.id,k=min(1.47,W/670),cy=compact?714:764
   dock()
   for(const d of [-1,1]){
     const x=W/2+d*W*.424
     box(x-17,0,34,692,'#4e2531');box(x-11,0,9,675,'#ac603a')
     at(x,389,min(.9,W/1180),()=>{
       box(-122,-122,244,244,ink,13);box(-115,-115,230,230,'#1c4142',10)
       for(let i=0;i<10;i++)for(let j=0;j<10;j++)oval(i*22-98,j*22-98,3,3,'#112732')
       rim(0,5,d*.07*t,r.color)
     })
   }
   for(let j=0;j<18;j++){
     const w=W/18,x=w*j
     box(x,-30,w+1,111+9*sin(j),'#572233',16)
     box(x,-37,w+1,108+9*sin(j),j%2?'#e7583a':paper,16)
   }
   const distance=min(W*.305,326)
   pose(id,W*.5-distance,cy-24,min(491,W*.59),4+3*sin(t*4))
   pose(r.rider,W*.5+distance,cy-41,min(463,W*.54),r.helped?-6+sin(t*3)*3:3)
   at(W/2,cy,k,()=>{
     for(const dx of [-180,180])box(dx,-87,27,94,ink)
     box(-223,-113,449,35,'#793242',9);box(-218,-112,437,11,honey)
     for(const x of [-145,145])line(x,-100,x*.55,-187,ink,10)
   })
 }
 function tools(s){
   const r=s.bike,k=min(1.26,W/642),cy=compact?714:764
   at(W/2,cy-23,k,()=>{
     bike(r,5*max(0,t-6.3),t*3,t)
     if(t>4.1&&t<6.45){
       at(-7,-112,1,()=>{
         line(0,0,0,-94,ink,20);line(0,0,0,-94,'#8dc6c7',12)
         path('M-8 -86Q-32 -97 -14 -119L-9 -103H9L14 -119Q32 -97 8 -86Z','#deeff1',4)
         oval(0,0,14,14,'#deeff1');oval(0,0,7,7,ink)
       },sin(t*8)*.48+.65)
     }
     if(t>6.1&&t<7.5)for(let i=0;i<12;i++){
       const a=PI*i/6,d=22+122*(t-6.1)
       line(82+d*cos(a),-212+d*sin(a),82+(d+13)*cos(a),-212+(d+13)*sin(a),paper,4)
     }
   })
 }
 function road(distance,leg,finish){
   const wood=leg===0,mud=leg===1,bend=leg===2
   for(let j=0;j<2;j++){
     const gap=j?344:162
     for(let i=-1;i<=W/gap+2;i++){
       const x=i*gap-distance*(j?.37:.16)%gap
       if(!j||x<W*.25||x>W*.75)pine(x,478,j?1.31:.56,j?'#122f34':'#27504a')
     }
   }
   box(0,455,W,445,grad(455,900,'#719046','#38432e','#152d33'))
   box(0,510,W,366,grad(510,875,...(mud?['#bc8358','#84472e','#472934']:['#ffc471','#dc8549','#a34439'])))
   if(wood){
     for(let j=-1;j<W/100+1;j++){
       const x=j*100-distance%100
       box(x,510,99,365,'#693340');box(x+6,511,88,364,'#b7683f');box(x+6,511,6,365,'#f8b263')
       for(const y of [529,859])oval(x+50,y,6,6,ink)
     }
   }else for(let i=0;i<94;i++){
     const x=(i*369-distance)%(W+360),y=532+(i*137)%327
     oval(x< -180?x+W+360:x,y,mud?33+i%6*16:12+i%7*4,mud?8:3,mud?'#512c3588':'#883e364d')
   }
   for(let j=-1;j<W/256+1;j++){
     const x=j*256-distance%256
     box(x,396,16,130,ink);box(x+2,395,10,125,'#965033')
     line(x,429,x+256,429,ink,9)
     for(let i=0;i<8;i++)box(x+i*32,422,32,12,i%2?paper:'#fa5031')
     if(bend){
       box(x-46,330,112,77,ink,9)
       for(const a of [-32,10])at(x+a,338,1,()=>path('M0 0H19L50 31L19 61H0L30 31Z',honey))
       box(x-80,456,170,63,'#e19a40',14);box(x-74,460,159,9,paper,5)
       for(const u of [-43,41])box(x+u,456,8,63,'#974535')
     }
   }
   if(finish!=null){
     const x=finish
     for(let i=0;i<2;i++)for(let j=0;j<18;j++)box(x+i*20,512+j*20,21,21,(i+j)%2?paper:ink)
     marshal(x,518,1.32)
     box(x-56,284,124,54,ink,7);label('CÉL',x+6,324,37,paper)
   }
 }
 // The CSS rig uses a 300-unit torso. Solve hip–knee–shoe for each crank tip.
 function pedal(el,phase,push){
   const rig=el.firstChild
   rig.lastChild.style.transform='rotate('+(8+push*7+sin(phase)*1.6)+'deg) scaleX(.85)'
   const hip=parseFloat(el.style.getPropertyValue('--hip')||8)*3
   for(let j=0;j<2;j++){
     const side=j?1:-1,thigh=rig.firstChild.children[j],shin=thigh.firstChild
     const dx=47+side*(32*cos(phase)-hip),dy=105+push*13+side*32*sin(phase)
     const d=Math.hypot(dx,dy),upper=80,lower=102
     const knee=Math.acos(min(1,(upper*upper+lower*lower-d*d)/(2*upper*lower)))
     const angle=-Math.atan2(dx,dy)-Math.acos(min(1,(upper*upper+d*d-lower*lower)/(2*upper*d)))
     thigh.style.transform='rotate('+angle+'rad)'
     shin.style.transform='rotate('+(PI-knee)+'rad)'
     shin.firstChild.style.rotate=(-angle-PI+knee)+'rad'
   }
 }
 function ride(r,id,x,y,k,dist,angle,push=0,spare=false,loose=false){
   const el=stage.cast.get(id),wrap=el.parentElement
   wrap.style.transform='translate('+x*scale+'px,'+y*scale+'px) rotate('+angle+'rad) scale('+k*scale+')'
   wrap.style.zIndex=Math.round(y)
   const phase=dist/147
   place(el,-54,-39-13*push,480,0)
   pedal(el,phase,push)
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=max(.06*W,min(W*.94,x))
   const cv=wrap.firstChild,scenery=c
   begin(cv,1)
   c.clearRect(0,0,500,390);c.translate(250,360)
   bike(r,dist/83,phase,9,spare,loose)
   c.restore()
   c=scenery;bind(c,W)
 }
 function pack(s){
   const {bikeCut:mode,lanes,leg}=s
   const grid=mode==='grid',heat=mode==='heat',retry=mode==='retry'
   if(heat&&t>=12){
     road(0,3,null)
     const k=min(.71,W/1390)
     s.order.forEach((r,j)=>{
       const x=W*(j+.5)/3
       ride(r,r.rider,x,682,k,0,0)
       at(x,730,min(1,W/1030),()=>{
         box(-156,-26,312,80,ink,13)
         label((j+1)+'. '+r.model,0,5,26,r.color)
         label(bikeTime(r.qual),0,39,23,paper)
       })
     })
     return
   }
   const start=grid?14:retry?10:1
   const v=max(0,t-start)
   const incident=mode==='leg'&&s.stopped.length>0
   const speedTime=incident?min(v,7.6):v
   const distance=770*(speedTime-.5*min(speedTime,1)*(2-min(speedTime,1)))
   const check=heat?W*(.735+.28*max(0,10.7-t)):null
   road(distance,leg,check)
   const rows=lanes.length>3?2:1,columns=Math.ceil(lanes.length/rows)
   const size=min(rows>1?.62:.87,W/(columns*457))
   const gate=grid||retry
   if(gate){
     const u=min(W*.118,135)
     pose('host',u,512,min(256,W*.28),3)
     if(grid)pose('guide',W-u,512,min(256,W*.28),-3)
     for(let i=0;i<3;i++){
       const x=W/2+(i-1)*58,col=t>=start?mint:t>start-3+i?'#ff5839':'#56343b'
       box(x-29,287,59,61,ink,8);oval(x,318,21,21,col)
       if(t>=start-3+i)glow(x,318,40,col)
     }
   }
   for(const [j,r] of lanes.entries()){
     const row=Math.floor(j/columns),i=j%columns
     const id=heat?r.rider:r.id
     const broken=mode==='leg'&&r.leg===leg
     const brake=broken?ease(7.5,10,t):0
     const fall=incident?ease(7.3,9.5,t):0
     const baseScale=heat?min(.68,size):size*(rows===2&&row===0?.81:1)
     const k=broken&&s.stopped.length<=3?mix(baseScale,min(.91,W/(s.stopped.length*535)),brake):baseScale
     const base=rows>1?589+row*215:lanes.length===1?741:593+207*j/(lanes.length-1)
     const wave=sin(v*1.6+j*3)*min(W*(compact?.006:.032),48)*ease(0,1,v)
     let x=W*((i+.5)/columns+(rows>1?(row-.5)*.081:0))+wave
     if(heat){
       // The three wheels cross in the qualifying order, even after a seek.
       const end=10.72+(r.place-1)*.46
       x=mix(x,W*.735-210*k+W*(t-end)*.139,ease(7.5,10.7,t))
     }else if(gate)x+=W*.04*v*v
     else if(incident){
       if(!broken)x+=W*fall
       else x=mix(x,W*((s.stopped.indexOf(r)%3+.5)/min(3,s.stopped.length)),brake)
     }
     const roll=distance+(broken?0:fall*W)
     const stopY=s.stopped?.length>3&&s.stopped.indexOf(r)<3?571:779
     const y=mix(base+(leg===2?20*sin(t*1.34):0),stopY,brake)+(leg===0?4:1)*sin(roll*.04)
     const tilt=(leg===2?.083*sin(t*1.36):.014*cos(roll*.026))+brake*.14
     const moving=v>0&&brake<1
     if(moving)for(let f=0;f<10;f++){
       const a=(f*.13+v*1.7)%1
       oval(x-k*(164+131*a),y-k*117*a*(1-a),k*(11-a*9),k*(7-a*5),leg===1?'#683430':'#ffdf955f')
     }
     oval(x,y+1,192*k,13*k,'#301a3266')
     ride(r,id,x,y,k,roll,tilt,0,retry,leg===0&&brake>.4)
     if(leg===1&&brake>.5)oval(x,y,153*k,17*k,'#612e24')
     if(brake>.7){
       at(x,y-538*k,1,()=>{
         box(-54,-24,108,32,ink,9);label('KIÁLLT',0,0,20,'#ffb49a')
       })
     }
   }
 }
 // Re-use the exact last two trajectories, including the moment the order reverses.
 function finish(s){
   const replay=s.bikeCut==='photo'
   const time=t
   const k=min(.79,W/904)
   const finishX=W*(compact?.74:.67)
   const distance=time*589
   road(distance,3,finishX+W*max(0,5.3-time))
   const delta=min(1.05,.26+s.gap/320)
   const last=s.lanes.length-1
   for(const [j,r] of s.lanes.entries()){
     const tail=j===last
     const size=tail?k*.74:k
     const y=tail?609:802
     const crossing=tail?9:9-delta
     const target=finishX-210*size+W*(time-crossing)*.116
     const approach=W*(tail?.555:.318)-W*.021*sin(time+j-last)
     const x=mix(approach,max(.265*W,target),ease(5.2,7.85,time))
     const burst=tail?0:ease(4.4,6.6,time)
     oval(x,y,188*size,15*size,'#39223964')
     ride(r,r.id,x,y,size,distance+x,-.026*burst,burst,s.retry)
   }
   if(time>=9.49){
     for(const [j,r] of s.lanes.entries()){
       const y=j?548:754
       at(W*(compact?.21:.27),y,min(1,W/876),()=>{
         box(-146,-60,292,96,ink,12)
         label(sim(r.id).name,0,-20,31,r.color)
         label(bikeTime(r.time),0,17,29,paper)
       })
     }
   }
   if(replay||time>=9.5){
     line(finishX,316,finishX,867,'#fffad3',3)
     for(let j=0;j<20;j++)line(finishX-7,355+25*j,finishX+7,355+25*j,honey,2)
     box(finishX-6,489,12,355,'#fff7dd40')
   }
 }
 function leaders(s){
   const k=min(.57,W/1080)
   const lineX=W*.682
   road(596*min(4,t),3,lineX+max(0,3.8-t)*W*.31)
   s.crowd.forEach((id,j)=>{
     const x=W*(.123+.156*j)+W*.42*max(0,4-t)
     pose(id,x,510-24*Math.abs(sin(4*t+j)),min(218,W*.29),3*sin(7*t+j),.4)
   })
   for(const [j,r] of s.lanes.entries()){
     const y=571+219*(j+.5)/s.lanes.length
     const x=lineX-210*k+W*(t-4-j*1.39)*.131
     oval(x,y,185*k,12*k,'#371a2566')
     ride(r,r.id,x,y,k,t*708,-.052,1,s.retry)
   }
 }
 function podium(s){
   dock()
   const first=s.lanes[0],last=s.lanes.at(-1),d=min(W*.319,451),h=min(496,W*.59)
   pose('host',W/2,702,h*.93,2)
   pose(first.id,W/2-d,768-absJump(),h,-3,1)
   pose(last.id,W/2+d,766,h,2+5*ease(4,6,t))
   for(let j=0;j<32;j++){
     const y=245+(j*57+t*134)%458
     at(W/2-d+sin(j*319+t*.68)*d*.46,y,1,()=>box(-4,-9,9,18,j%2?honey:mint),j+t*3)
   }
   function absJump(){return 31*Math.abs(sin(4*t))*(1-ease(3,5,t))}
 }
 function mount(s,root){
   stage=root
   const ids=new Set([...s.people,...s.lines.map(([id])=>id)])
   stage.className='cinematic enduranceScene bikeScene bike-'+s.bikeCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('bike')+'<b>'+esc(s.headline)+'</b></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   if(s.lanes&&s.bikeCut!=='result')for(const r of s.lanes){
     const id=s.bikeCut==='heat'?r.rider:r.id
     const wrap=document.createElement('div')
     wrap.className='bikeRider'
     wrap.innerHTML='<canvas width="500" height="390"></canvas>'
     lens.firstElementChild.append(wrap)
     wrap.append(stage.cast.get(id))
   }
   return true
 }
 function board(s,time,part){
   const {bikeCut:mode,lanes,bike}=s
   if(bike)return time<4?'Műhely · '+pad(1+bike.i)+' / 09 · '+bike.model:
     (bike.helped?'Közös szerelés':'Önálló szerelés')+' · '+(time<6?'Láncfeszítés':bike.quality+' / 100')
   if(mode==='heat'){
     if(time>=12)return 'Döntős építők · '+s.order.slice(0,2).map(r=>sim(r.id).name).join(' és ')
     const r=lanes[part]
     return sim(r.rider).name+' hajtja · '+r.model+' · Építette '+sim(r.id).name
   }
   if(mode==='grid')return time<11?'Döntő · 6 saját gép':time<14?'Rajt · '+Math.ceil(14-time):'RAJT!'
   if(mode==='retry')return 'Pótverseny · 100 m · Azonos gépek'
   if(mode==='leg')return time<9||!s.stopped.length?'Szakasz · '+(s.leg+1)+' / 3 · '+lanes.length+' versenyző':
      s.stopped[0].dnf+' · '+s.stopped.map(r=>sim(r.id).name).join(', ')
   if(mode==='leaders')return time<4?'Közeledik az élmezőny':lanes.filter((r,i)=>time>=4+i*1.39).map(r=>r.rank+'. '+sim(r.id).name).join(' · ')
   if(mode==='sprint')return time<9.5?'Célegyenes · Az utolsó két versenyző':'Célfotó · Állókép'
   if(mode==='photo')return time<4?'◀◀ Visszatekerés':time<8?'Lassítás · A döntő előzés':lanes.map(r=>sim(r.id).name+' · '+bikeTime(r.time)).join('  /  ')
   return time<4?'Győztes · '+sim(lanes[0].id).name:'Kiesett · '+sim(lanes.at(-1).id).name+' · Nincs szavazás'
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(canvas)
   const unit=canvas.height/900,mode=s.bikeCut
   W=canvas.width/unit;compact=W<1050;scale=stage.clientWidth/W
   const part=min(s.lines.length-1,Math.floor(time/4))
   const [who,speech]=s.lines[part]
   speaker=who;source=W/2
   t=reduced.matches?part*4+2:time
   if(mode==='sprint')t=min(9.5,t)
   if(mode==='photo')t=9.5-5.8*ease(.4,3.8,t)+5.8*ease(4,10.6,t)
   lake.shore(canvas,t,['result','photo','sprint','leaders'].includes(mode)?0:1,canvas.height*.478,55*sin(t*.4))
   begin(canvas,unit)
   if(mode==='work')garage(s)
   else if(mode==='result')podium(s)
   else if(mode==='leaders')leaders(s)
   else if(mode==='sprint'||mode==='photo')finish(s)
   else pack(s)
   c.restore()
   const foreground=mode==='work'||mode==='result'
   fx.hidden=!foreground
   if(foreground){
     if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
     begin(fx,unit);c.clearRect(0,0,W,900)
     if(mode==='work')tools(s)
     else for(const [j,r] of [s.lanes[0],s.lanes.at(-1)].entries()){
       at(W/2+(j?1:-1)*min(W*.319,451),801,min(.75,W/1010),()=>bike(r,0,0,9,s.retry))
     }
     c.restore()
   }
   const zoom=reduced.matches?1:mode==='photo'?1.1:mode==='work'?1+.06*ease(1,6,t):1
   for(const layer of [canvas,lens,fx]){
     layer.style.transformOrigin='50% 62%'
     layer.style.transform=s.broll?'translateY(-13%) scale(1.05)':'scale('+zoom+')'
   }
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof who==='string'?honey:mint)
   bubble.style.setProperty('--source',(50+zoom*(100*source/W-50))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(who).name
     bubble.querySelector('p').textContent=speech
   }
   const score=stage.querySelector('.soloScore'),text=board(s,time,part)
   if(score.textContent!==text){
     score.textContent=text
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index)break
     const at=i===index?time:Infinity
     const item=(r,note)=>log.unshift('<button data-cut="'+i+'">'+avatar(sim(r.id))+'<span>'+person(r.id)+' · '+r.model+'</span><strong>'+esc(note)+'</strong></button>')
     if(s.bike&&at>=6)item(s.bike,s.bike.quality+' / 100')
     if(s.order&&s.bikeCut==='heat'&&at>=12)for(const r of s.order.slice().reverse())item(r,r.heat+'. futam · '+r.place+'. · '+bikeTime(r.qual))
     if(s.bikeCut==='leg'&&at>=9)for(const r of s.stopped)item(r,r.dnf)
     if(s.bikeCut==='result'&&at>=4)for(const r of s.lanes.slice().reverse())item(r,r.rank+'. · '+bikeTime(r.time))
   }
   el('journal').innerHTML='<h3>Műhely és versenynapló</h3>'+log.join('')
 }
 function report(g){
   const value=r=>r.rank?r.rank+'. · '+bikeTime(r.time):'—'
   return '<details class="matchReport keyReport bikeReport"><summary>Szerelés, selejtezők és befutók · 9 kerékpár</summary><table><thead><tr><th>Építő</th><th>Gép · minőség</th><th>Tesztelő</th><th>Futam · hely · idő</th><th>Döntő</th>'+(g.retry?'<th>Pótverseny</th>':'')+'</tr></thead><tbody>'+
    [...g.finish,...g.field.filter(r=>!r.rank)].map(r=>'<tr class="'+(r.id===g.out?'bikeOut':r.id===g.champion?'protected':'')+'"><th>'+person(r.id)+'</th><td>'+r.model+' · '+r.quality+'/100</td><td>'+person(r.rider)+'</td><td>'+r.heat+'. · '+r.place+'. · '+bikeTime(r.qual)+'</td><td>'+(r.place===3?'Nem jutott döntőbe':r.dnf||(g.retry?'Egyedüli befutó':value(r)))+'</td>'+(g.retry?'<td>'+value(r)+'</td>':'')+'</tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
