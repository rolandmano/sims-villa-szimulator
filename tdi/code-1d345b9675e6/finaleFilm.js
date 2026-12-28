// The race has one clock. Camera cuts sample it without rolling another result.
const finaleFilm=(()=>{
 const {bind,at,path,line,box,oval,label,glow,grad,pine}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const {mix,ease}=pierArrival
 const ink='#24182c',cream='#fff0c1',gold='#ffbc43',mint='#55f1d0',red='#f04335'
 const colors=[gold,mint],name=id=>catalog.cast[id].name
 const shore=['shore','arrival','dock','sides','fans','rules','gun','silver','cup','cheers','photo','night','end','name']
 const evening=['silver','cup','cheers','photo','night','end']
 function backdrop(s,cv,t){
   const key=s.finalCut
   if(key==='dawn')campArt.draw(cv,{location:'cabin',kind:'camp'},t)
   else if(shore.includes(key))lake.shore(cv,t,evening.includes(key)?2:key==='shore'?1:0,cv.height*.48,44*sin(t*.4))
 }
 function star(x,y,r,col,a=0){
   at(x,y,r/50,()=>path('M0 -50L13 -16L50 -15L21 8L31 44L0 24L-31 44L-21 8L-50 -15L-13 -16Z',col,4),a)
 }
 function sign(x,y,k,text,color=gold){
   at(x,y,k,()=>{
     path('M-174 -31H174L156 0L174 33H-174L-156 0Z',color,6)
     label(text,0,12,min(35,458/text.length),ink)
   },-.024)
 }
 function cup(x,y,k,t){
   at(x,y,k,()=>{
     glow(0,-75,140+13*sin(t*4),gold)
     for(const side of [-1,1]){
       const a=side*49
       for(let j=0;j<20;j++){
         const q=PI*j/19
         oval(a+side*35*sin(q),-94-31*cos(q),8,8,ink)
         oval(a+side*35*sin(q),-94-31*cos(q),5,5,gold)
       }
     }
     path('M-61 -135H61Q58 -57 12 -46V-24L43 -15H-43L-12 -24V-46Q-58 -57 -61 -135Z',grad(-135,-15,cream,gold,'#e37123',gold),5)
     line(-61,-135,61,-135,cream,7)
     box(-52,-16,104,24,ink,6);box(-39,-11,78,13,gold,2)
     star(0,-98,25,cream)
     star(55,-138,15+6*sin(6*t),cream,t)
   })
 }
 function confetti(W,z,t){
   for(let j=0;j<124;j++){
     const v=(j*.731+t*(.15+.04*cos(j)))%1
     at(W*((j*.618)%1)+30*sin(j+t*3),v*990-50,z,()=>box(-6,-12,12,23,[gold,mint,red,cream][j%4]),t*4+j)
   }
 }
 function sparks(W,z,t){
   for(let j=0;j<6;j++){
     const v=(j*.734+t*.42)%1,r=232*z*(1-(1-v)**3)
     const px=W*[.17,.77,.47,.3,.85,.58][j],py=[348,221,296,187,361,144][j]
     for(let i=0;i<24;i++){
       const a=i*PI/12,R=r*(i%2?.69:1),dx=R*cos(a),dy=R*sin(a)+v*v*91
       line(px+dx,py+dy,px+dx*1.1,py+dy*1.1,[gold,mint,cream][j%3],(1-v)*7*z)
     }
   }
 }
 const crossing=s=>min(...s.rows.map(r=>r.total))
 function raceTime(s,t){
   if(s.finalCut==='frame')return crossing(s)
   if(s.finalCut==='finish'){
     const end=crossing(s),base=s.tie?end-600:min(...s.rows.map(r=>r.splits[2]+r.legs[2]*.71))
     return t<11?mix(base,end,t/11):end+(t-11)*max(80,(max(...s.rows.map(r=>r.total))-end+150)/5)
   }
   const edge=u=>min(...s.rows.map(r=>r.splits[s.index]+r.legs[s.index]*u))
   return mix(edge(s.from),edge(s.to),min(1,t/(s.finalCut==='tie'?5:s.seconds)))
 }
 function paint(s,front,scene){
   const {c,W,z,t,sky,sand,stand,dock,wood,fire,phase}=scene
   bind(c,W)
   const {finalCut:type,rows,people:ids,winner}=s,x=W/2
   const [a,b]=rows.map(r=>r.id),bronze=s.bronze
   const h=min(W*.489,426)
   function flag(px,y,k,col){
     at(px,y,k,()=>{
       line(0,0,0,-203,ink,10);line(0,0,0,-203,cream,5)
       path('M2 -198Q53 -213 104 '+(-171+sin(5*t+px)*10)+'L69 -151L103 -123Q36 -154 2 -129Z',col,4)
       star(36,-168,18,cream)
     })
   }
   function ground(){
     for(let i=0;i<10;i++)wood(x,563+i*40,W+60,0,44)
   }
   if(type==='dawn'||type==='shore'||type==='arrival'||type==='silver'){
     if(!front){
       if(type==='dawn')ground()
       else dock()
       if(type==='arrival'){
         const u=phase(0,3.8)
         stand(ids[0],x,606+183*u,h*(.45+.65*u),sin(u*PI),-3)
       }else ids.forEach((id,j)=>{
         const u=phase(j,8+j),walk=type==='shore'||type==='dawn'
         const spread=walk?.097+.085*u:.195-.075*phase(6,11)
         stand(id,x+(j?1:-1)*W*spread,walk?609+143*u:786,h*(walk?.66+.34*u:1),walk?sin(PI*u):.65*sin(PI*phase(6,11)),j?-4:4)
       })
     }else if(type==='dawn'){
       for(let j=0;j<2;j++)at(W*(j?.83:.17),790,z,()=>{
         box(-33,-95,66,34,ink,8);box(-24,-88,48,20,gold)
         box(-95,-74,190,104,ink,17);box(-89,-68,178,92,colors[j],13)
         for(const side of [-1,1])box(side*62-6,-69,12,94,'#96442a')
         star(0,-26,25,cream)
       })
     }else if(type==='silver')sign(x,751,z,'2. · '+name(ids.find(id=>id!==winner)),'#d7e2f8')
     return
   }
   if(type==='ferry'){
     const u=phase(0,12),cx=W*(.35+.15*u),cy=611+111*u+5*sin(t*2.7),scale=min(1.31,W/1080)*(.63+.37*u)
     if(!front){
       sky()
       for(let i=0;i<38;i++){
         const v=(i*.729+t*.61)%1
         oval(cx-(368+170*v)*scale,cy+scale*(32+sin(i)*28),24*scale*(1-v),5*scale,cream)
       }
       at(cx,cy,scale,()=>{
         box(-348,-294,696,293,'#873a35',16)
         for(let j=0;j<8;j++)box(-337+85*j,-284,69,250,'#2f4757',5)
         box(-376,-102,752,32,ink,6);box(-371,-99,742,18,cream,6)
         path('M-387 -294L-347 -330H337L386 -294Z',red,6)
         box(-92,-392,184,62,cream,6)
         label('WAWANAKWA',0,-352,24,ink)
         flag(-250,-325,.62,mint)
       })
       ids.forEach((id,i)=>{
         const j=i%10,k=floor(i/10)
         stand(id,cx+(j-4.5+(k?.16:-.16))*75*scale,cy+(k*111-98)*scale,177*scale,0,4*sin(t*2+i),false)
       })
     }else at(cx,cy,scale,()=>{
       path('M-470 -31H447L506 -67L431 44Q405 88 336 88H-344Q-407 80 -470 -31Z',cream,8)
       path('M-438 18H445L414 55H-411Z',red)
       for(let j=-4;j<=4;j++)oval(j*80,-5,13,13,ink)
       for(const side of [-1,1]){
         oval(276*side,26,38,38,ink);oval(276*side,26,34,34,red);oval(276*side,26,19,19,cream)
       }
       for(let j=0;j<24;j++)oval(-365+j*32,85+7*sin(t*5+j),30,8,'#ceffffad')
     })
     return
   }
   // Fan blocks adapt to every split, including a completely one-sided crowd.
   function gallery(move=1,top=490,spread=.299){
     rows.forEach((row,j)=>{
       const n=row.fans.length,cols=max(1,Math.ceil(n/3)),side=j?1:-1
       const width=min(113,W*.34/cols),size=min(width*2.08,W*.225,202)
       const center=x+W*side*spread
       for(let k=0;k<3;k++)wood(center,top+18+k*55,W*.37,0,43)
       row.fans.forEach((id,i)=>{
         const k=floor(i/cols),count=min(cols,n-k*cols)
         const px=center+(i%cols-(count-1)/2+(k%2?.17:-.17))*width,py=top+k*55
         const origin=ids.indexOf(id)-2
         const u=move===1?1:ease(i*.016,.65+i*.016,move)
         stand(id,mix(W*(.14+.08*(origin%10)),px,u),mix(565+105*floor(origin/10),py,u)-abs(sin(t*4+i))*z*14,size,sin(u*PI),3*sin(i+t*2))
       })
       flag(center-W*.18,top+82,z*.84,colors[j])
       sign(center,top+149,min(z,W/1330),name(row.id)+' · '+n,colors[j])
     })
   }
   if(type==='dock'){
     if(!front){
       dock()
       ids.slice(2).forEach((id,i)=>{
         const u=phase(.38*i,5.5+.38*i)
         stand(id,W*(.5+((i%10)-4.5)*(.022+.065*u)),529+u*(52+86*floor(i/10)),min(W*.147,203)*(.48+.52*u),sin(PI*u),i%2?3:-3)
       })
       stand(a,W*.18,793,min(297,W*.32),0,4);stand(b,W*.82,793,min(297,W*.32),0,-4)
       stand('host',x,790,min(292,W*.32))
     }
     return
   }
   if(['sides','fans','rules','gun','chant','breath','split'].includes(type)){
     if(front)return
     if(['chant','breath','split'].includes(type)){sky(false,type!=='chant');sand(false)}
     else ground()
     if(type==='fans'){
       const row=rows[s.side],n=row.fans.length,cols=max(1,Math.ceil(n/3)),w=min(181,W*.8/cols)
       for(let k=0;k<3;k++)wood(x,530+k*82,W*.87,0,78)
       row.fans.forEach((id,i)=>{
         const k=floor(i/cols),count=min(cols,n-k*cols)
         stand(id,x+(i%cols-(count-1)/2)*w,506+k*82-abs(sin(i+5*t))*19*z,min(244,w*1.86),0,4*sin(i+t))
       })
       if(!n)stand('guide',x,638,min(W*.38,318))
       stand(row.id,W*.35,807,min(315,W*.37))
       sign(W*.66,744,z,name(row.id)+' · '+n,colors[s.side])
       flag(W*.097,643,z,colors[s.side])
       return
     }
     gallery(type==='sides'?phase(0,11):1,type==='chant'||type==='breath'?552:482)
     if(type==='chant'||type==='breath'){
       for(const j of [0,1])flag(x+(j-.5)*W*.18,754,z,colors[j])
       return
     }
     if(type==='split'){
       for(const side of [-1,1]){
         wood(x+side*W*.095,477,311,PI*.5,18*z)
         glow(x+side*W*.095,319,41*z,gold)
         oval(x+side*W*.095,319,11*z,11*z,cream)
       }
       for(const [j,row] of rows.entries()){
         const lag=(row.splits[s.index]-min(...rows.map(r=>r.splits[s.index])))/100
         const u=phase(0,9),shift=.24*Math.tanh(lag/7)
         stand(row.id,W*(.31+.52*u-shift),690+j*85,min(224,W*.26),1,7)
         sign(x,365+76*z*j,z*.95,duetTime(row.splits[s.index]),colors[j])
       }
       return
     }
     stand('host',x-W*.065,630,min(272,W*.262),0,4)
     stand('guide',x+W*.065,630,min(272,W*.262),0,-4)
     for(const [j,id] of [a,b].entries()){
       const v=type==='gun'?phase(8,12):0,px=W*(j?.69:.31)
       line(px-W*.107,773,px+W*.107,773,colors[j],15*z)
       stand(id,px,758+131*v,min(364,W*.43)*(1+.29*v),v?1:0,7*v)
     }
     if(type==='gun'&&t>=5&&t<9)sign(x,340,z,t>=8?'RAJT':String(8-floor(t)))
     return
   }
   if(s.index!=null||type==='finish'||type==='frame'){
     const end=type==='finish'||type==='frame',bridge=s.index===1
     const now=raceTime(s,t),stopped=type==='frame',time=stopped?11:t
     const progress=rows.map(r=>end?(now-r.total)/100:(now-r.splits[s.index])/r.legs[s.index])
     const lead=max(...progress)
     const lineX=W*.667
     const travel=lead*W*1.74
     if(!front){
       sky(false,end||s.index===2)
       if(!bridge)sand(false)
       if(!end){
         for(let j=0;j<21;j++){
           const px=(W*4+j*W/15-travel*.17)%(W*1.35)-W*.17
           pine(px,488,.24+.26*abs(sin(j)),j%2?'#30605b':'#235256')
         }
       }
       if(!end){
         for(let j=0;j<20;j++){
           const px=((j*W/13-travel*.37+W*4)%(W*1.26))-W*.13
           pine(px,522,.22+.38*abs(sin(j)),j%2?'#213f3e':'#336357')
         }
       }else{
         gallery(1,438,.29)
         for(let j=0;j<13;j++)box(lineX-W*.026,560+23*j,W*.052,23,j%2?ink:cream)
         line(lineX,541,lineX,857,red,4)
         flag(lineX,556,z,red)
       }
     }
     for(const [j,row] of rows.entries()){
       const v=progress[j],floorY=604+j*184,baseX=W*(.204+.46*lead)
       const px=end?lineX+W*.46*Math.tanh(v*.16):baseX+W*.39*Math.tanh((v-lead)*3)
       const size=min(284,W*.37)*(j?1:.86)
       let y=floorY,lean=7
       if(bridge){
         const wave=f=>type==='tilt'?sin(PI*f*7)*34:41*sin(PI*f*2)+7*sin(f*24+t*4)
         const local=f=>baseX+(f-lead)*W*1.17
         const pos=lead+(px-baseX)/(W*1.17)
         y+=wave(pos);lean=sin(pos*22)*10
         if(!front){
           for(let i=-20;i<=38;i++){
             const left=local(i/19),right=local((i+1)/19)
             if(right<0||left>W)continue
             const l=floorY+wave(i/19),r=floorY+wave((i+1)/19)
             wood((left+right)/2,(l+r)/2+12,Math.hypot(right-left,l-r)-3,Math.atan2(r-l,right-left),27)
             line(left,l-81*z,right,r-81*z,ink,7*z)
             if(i%3===0)line(left,l-90*z,left,l+40*z,cream,6*z)
             if(i%2===0)oval(left+12,l+7,6*z,6*z,colors[j])
           }
         }
       }else if(!end&&!front){
         line(0,floorY+35,W,floorY+35,colors[j],5*z)
         for(let i=0;i<30;i++){
           const dx=((W*4+i*W/20-travel)%W)
           line(dx,floorY+14,dx+29*z,floorY+14,'#71362766',6*z)
         }
         if(type==='logs'){
           for(const barrier of [.603,.761,.914]){
             const delta=(barrier-v)*W*1.74,tx=px+delta
             wood(tx,floorY-13*z,94*z,-.29,53*z)
             oval(tx+35*z,floorY-21*z,22*z,24*z,cream)
             const lift=max(0,1-(delta/(W*.113))**2)
             y-=94*z*lift;lean-=lift*14
           }
         }
       }
       if(!front){
         const frozen=stopped||type==='tie'&&t>=5
         const run=frozen?0:end?1-ease(.25,1.3,v):1
         const foot=y-abs(sin(time*10+j))*7*run
         if(!bridge){
           oval(px,y,58*z,10*z,'#3b122c55')
           for(let i=0;i<9;i++){
             const p=(time*2.7+i*.173)%1
             oval(px-z*p*142,y-28*z*sin(PI*p),14*z*(1-p),8*z*(1-p),'#ffecc67a')
           }
         }
         stand(row.id,px,foot,size,run,lean*run,false)
         oval(px,(bridge?foot:floorY)+3,size*.2,6*z,colors[j])
         if(!end)flag(W*.089,floorY, .53*z,colors[j])
       }
     }
     if(front&&end){
       const cut=phase(11,11.8)
       if(stopped){
         box(0,0,W,900,'#eeddab22')
         line(lineX,305,lineX,851,red,4)
         sign(x,308,z*.79,'CÉLFOTÓ',cream)
         for(let j=0;j<36;j++)line(j*W/35,838,j*W/35,j%5?846:857,cream,3)

       }else{
         for(const side of [-1,1]){
           const py=682+side*148
           line(lineX,py,lineX+cut*135*z,py-side*148*(1-cut),red,14*z)
           line(lineX-6*z,py,lineX+cut*135*z-6*z,py-side*148*(1-cut),cream,3*z)
         }
       }
     }
     return
   }
   if(type==='night'){
     if(!front){
       sand(true)
       for(let j=0;j<10;j++)wood(W*.117,477+j*12,W*(.114+.02*j),-.05,15)
       for(const side of [-1,1])wood(W*(.12+side*.088),541,101,PI/2,17)
       glow(W*.207,493,67*z*(1-phase(6,12)),gold)
       const fade=1-phase(6,15)
       c.save()
       c.translate(x,814);c.scale(fade,fade);c.translate(-x,-814)
       fire();c.restore()
       wood(x,816,z*227,.11,32);wood(x,816,z*220,-.17,30)
       glow(x,799,141*fade,gold)
       for(let j=0;j<11;j++){
         const u=(t*.21+j*.14)%1
         oval(x+sin(8*j+t)*64*z,790-u*181*z,5*z*fade,7*z*fade,'#ef8358')
       }
       box(0,0,W,900,'rgba(9,12,32,'+(.78*phase(10,16))+')')
     }
     return
   }
   const photo=type==='photo',endCard=type==='end',award=type==='name'
   const rise=award?phase(4,5):1
   const other=winner===a?b:a
   if(!front){
     if(!endCard)ground()
     else box(0,0,W,900,'#120d2794')
     if(rise)sparks(W,z,t)
     if(photo){
       for(let r=0;r<4;r++)wood(x,465+r*42,W*.96,0,45)
       const group=ids.filter(id=>![winner,other,bronze].includes(id))
       group.forEach((id,j)=>{
         const n=j<10?10:9,i=j%10,u=phase(j*.22,j*.22+4)
         stand(id,W*(.5+(i-(n-1)/2)*.089),443+(j>=10?146:0)+88*(1-u),min(W*.169,204),sin(u*PI),sin(t*3+i)*3)
       })
       for(const [j,id] of ['host',other,winner,bronze,'guide'].entries())
         stand(id,W*(.5+(j-2)*.163),779,min(W*.289,264),0,3-j)
     }else if(endCard){
       for(const [j,id] of [ids[1],ids[0],ids[2]].entries()){
         const y=[712,648,744][j],px=W*(.5+(j-1)*.252)
         glow(px,y-145*z,239*z,j===1?gold:mint)
         stand(id,px,y,min(367,W*.39),0,(1-j)*3)
         sign(px,y+28,min(.94,W*.00069),[2,1,3][j]+'. '+name(id),[cream,gold,'#e8945b'][j])
       }
       sign(x,128,1.29*z,'ÉVADZÁRÓ')
     }else{
       gallery(1,436,.303)
       const podium=type==='cheers',step=type==='cup'?phase(0,4):1
       if(!award){
         for(const [j,n] of [2,1,3].entries()){
           const px=W*(.5+(j-1)*.188),y=744-[40,98,2][j]
           box(px-W*.091,y,W*.182,818-y,ink,7)
           box(px-W*.087,y+5,W*.174,807-y,[cream,gold,'#ea8552'][j],5)
           label(n,px,y+54*z,51*z,ink)
         }
       }
       if(award){
         for(const [j,id] of [a,b].entries()){
           const px=W*(j?.716:.284),won=id===winner
           if(won&&rise)glow(px,536,292*z*rise,gold)
           stand(id,px,783-(won?rise*56*abs(sin(t*4)):0),min(W*.342,327),0,won?0:rise*-6)
         }
         stand('host',x-W*.065,705,min(W*.25,296));stand('guide',x+W*.065,705,min(W*.25,296))
       }else{
         stand(winner,x-W*.21*(1-step),646+124*(1-step),min(339,W*.335),sin(step*PI))
         stand(other,x-W*.188,704,min(301,W*.299),0,3)
         if(podium){
           stand(bronze,x+W*.188,742,min(316,W*.309),0,-4)
           if(s.rival!==bronze)stand(s.rival,W*.855,766,min(W*.23,249),0,-5)
         }else{
           stand('host',W*.765,792,min(W*.29,313),0,-4)
           stand('guide',W*.917,782,min(W*.231,283))
         }
       }
     }
   }else{
     if(!endCard&&rise)confetti(W,z,t)
     if(award&&t<4)at(x,686,z,()=>{
       box(-62,-37,124,74,ink,5);box(-57,-32,114,64,cream)
       path('M-54 -29L0 9L54 -29Z',gold,3)
       oval(0,5,14,14,red)
     },-.09)
     if(award&&t>=4)sign(x,746,z*1.2,name(winner))
     if(type==='cup'){
       const u=phase(3,8)
       cup(x+W*(.14-.093*u),661-98*u,z*.88,t)
       if(t>=8)at(x,760,z,()=>{
         box(-205,-42,410,84,ink,7);box(-200,-37,400,74,cream)
         box(-192,-29,15,58,mint);label('100 000 $',-79,13,35,ink)
         line(19,17,179,17,ink,2);label(name(winner),99,9,min(24,240/name(winner).length),ink)
       },-.045)
     }
     if(type==='cheers'||photo)cup(x+.059*W,photo?748:622,z*.78,t)
     if(endCard)cup(x,265,z*.57,t)
     if(photo&&t>=14){
       box(0,0,W,900,'rgba(255,255,255,'+(.89*(1-phase(14,14.55)))+')')
       c.strokeStyle=cream;c.lineWidth=28*z;c.strokeRect(29*z,29*z,W-58*z,900-58*z)
     }
   }
 }
 function hud(s,t,score){
   let text=''
   const type=s.finalCut
   if(type==='split')text=s.rows.map(r=>name(r.id)+' · '+duetTime(r.splits[s.index])).join('  /  ')
   else if(type==='tie'&&t>=5)text='Holtverseny · '+duetTime(s.rows[0].splits[3])
   else if(type==='name'&&t>=4)text='Győztes · '+duetTime(crossing(s))
   else if(type==='end')text='Győztes · '+name(s.winner)+'   ★   100 000 $'
   else if(type==='sides'&&t>=11)text=s.rows.map(r=>name(r.id)+' · '+r.fans.length).join('  /  ')
   else if(s.index!=null&&type!=='tie')text=s.rows.map(r=>name(r.id)).join('  /  ')+'  ·  '+duetTime(floor(raceTime(s,t)))
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index){
   el('journal').innerHTML='<h3>A döntő naplója</h3>'+shots.slice(0,index+1).map((s,i)=>
     '<button data-cut="'+i+'"><span>'+esc(s.chapter||s.label)+'</span><strong>▶</strong></button>').reverse().join('')
 }
 function report(g){
   return '<details class="matchReport finalReport"><summary>Futamidők és szurkolók</summary>'+
     g.rows.slice().sort((x,y)=>x.total-y.total).map((row,j)=>{
       const labels=['Parti futás','Egyensúlypálya','Célegyenes','Ráadás']
       const times=g.tie?[...row.legs,row.extra]:row.legs
       return '<section><h4>'+avatar(catalog.cast[row.id])+(j+1)+'. '+person(row.id)+'</h4>'+
         times.map((n,k)=>'<p>'+labels[k]+'<b>'+duetTime(n)+'</b></p>').join('')+
         '<p>Összidő<b>'+duetTime(row.total)+'</b></p><small>Szurkolók · '+row.fans.length+'</small><div>'+
         row.fans.map(id=>'<span title="'+person(id)+'">'+avatar(catalog.cast[id])+person(id)+'</span>').join('')+'</div></section>'
     }).join('')+'</details>'
 }
 return {backdrop,paint,hud,journal,report}
})()
