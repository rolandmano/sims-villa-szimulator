// The same scene clock drives the physical props, the Sim rigs and the replay.
const dareFilm=(()=>{
 const {bind,at,path,line,box,oval,label,glow,grad}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const {mix,ease}=pierArrival
 const ink='#20162c',cream='#fff0c1',gold='#ffb342',red='#ff554c',mint='#56f6cf',pink='#ff79aa'
 const colors=[gold,mint,pink],name=id=>catalog.cast[id].name
 const lakeCuts=['shore','quiet','parcel','fire','bye','title']
 function backdrop(s,cv,t){
   const type=s.dareCut
   if(type==='wake'||type==='toast')campArt.draw(cv,{location:type==='wake'?'cabin':'mess',kind:'camp'},t)
   if(lakeCuts.includes(type))lake.shore(cv,t,['fire','bye','title'].includes(type)?2:0,cv.height*.48,44*sin(t*.4))
 }
 function star(x,y,r,col,a=0){
   at(x,y,r/50,()=>path('M0 -50L13 -16L50 -15L21 8L31 44L0 24L-31 44L-21 8L-50 -15L-13 -16Z',col,4),a)
 }
 function ticket(x,y,k,punched=false){
   at(x,y,k,()=>{
     path('M-97 -40H97V-14Q68 0 97 14V40H-97V14Q-68 0 -97 -14Z',gold,6)
     box(-67,-30,134,60,ink,8)
     label('MENTŐJEGY',0,7,21,cream)
     if(punched)oval(0,0,21,21,'#920f39')
   },-.09)
 }
 function cassette(x,y,k,t){
   at(x,y,k,()=>{
     box(-137,-82,274,164,ink,13);box(-129,-75,258,139,'#3b3756',8)
     box(-113,-58,226,98,cream,6);box(-113,-57,226,13,red)
     box(-93,-32,186,63,ink,30)
     for(const side of [-1,1])at(side*61,0,1,()=>{
       oval(0,0,24,24,cream);oval(0,0,17,17,ink)
       for(let j=0;j<6;j++)at(0,0,1,()=>box(-3,-18,6,9,cream),j*PI/3)
     },t*3)
     box(-22,-7,44,14,'#79708c')
     path('M-99 78L-83 48H83L99 78Z','#494260',4)
   },-.09)
 }
 function confetti(W,t,z){
   for(let j=0;j<108;j++){
     const v=(j*.731+t*(.15+.04*cos(j)))%1
     at(W*((j*.618)%1)+30*sin(j+t*3),v*990-50,z,()=>box(-6,-12,12,23,colors[j%3]),t*4+j)
   }
 }
 function paint(s,front,scene){
   const {c,W,z,t,stand,dock,wood,fire,phase}=scene
   bind(c,W)
   const {dareCut:type,people:ids,entry:r}=s
   const x=W/2,[a,b,d]=ids
   const trio=(y,h,spread)=>ids.forEach((id,j)=>stand(id,x+(j-1)*W*spread,y-(j%2)*44,min(h,W*.49),0,(1-j)*3))
   if(type==='wake'||type==='toast'){
     if(!front){
       if(type==='wake'){
         for(let j=0;j<7;j++)wood(x,668+j*41,W+50,0,45)
         const u=phase(1,7)
         ids.forEach((id,j)=>stand(id,x+(j-1)*W*(.31-.092*u),704+83*u+(j===2?26:0),min(418,W*.456),sin(u*PI),j===2?-6:(1-j)*5))
       }else trio(805,466,.265)
       return
     }
     if(type==='wake'){
       at(x,830,z,()=>{
         box(-233,-51,466,102,ink,19);box(-226,-45,452,78,'#b06944',14)
         box(-212,-33,424,50,'#f9d99b',14)
         path('M-174 -23L-85 -20Q10 10 69 -21L130 -5L68 6Q22 38 -101 1L-181 6Z',s.ribbon?mint:gold,4)
         for(const side of [-1,1])at(14,-4,side,()=>path('M0 0Q82 -57 66 -10Q48 20 0 0Z',s.ribbon?mint:gold,4))
         glow(16,-12,55+sin(t*3)*11,gold)
       })
     }else{
       for(let i=0;i<5;i++)wood(x,773+i*37,W+50,0,40)
       const split=phase(12,15)
       at(x,780,z,()=>{
         oval(0,0,208,42,ink);oval(0,-7,203,40,cream);oval(0,-7,175,29,'#cac5ad')
         for(let j=-1;j<2;j++)at(j*(55+35*split),-19,1,()=>{
           box(-28,-26,56,53,'#863823',10);box(-26,-27,52,45,'#ffb246',10);box(-21,-24,42,38,'#ffe097',9)
           box(-16,-19,32,28,'#b82244',8);oval(-6,-11,6,3,'#ff9b86')
         },j*split*.19)
         box(238,-118,109,124,ink,15);box(243,-110,99,110,'#ab2440',10);box(237,-119,111,24,gold,5)
         box(244,-77,98,55,cream);label('EPER',293,-41,24,ink)
       })
     }
     return
   }
   if(lakeCuts.includes(type)){
     if(!front){
       if(type!=='fire')dock()
       else{
         box(0,562,W,350,grad(562,900,'#683a41','#211928'))
         for(let j=0;j<56;j++){
           const px=W*((j*.618)%1),py=573+((j*71)%316)
           oval(px,py,22*z,5*z,j%2?'#31173259':'#ee926c22')
         }
         for(const side of [-1,1])at(x+side*W*.36,697,z,()=>{
           wood(0,-95,310,PI/2,20)
           box(-24,-270,48,75,ink,8);box(-16,-262,32,55,gold,6)
           glow(0,-229,128+9*sin(t*4),gold)
           path('M-42 -267L0 -310L42 -267Z','#a45a39',5)
         })
         for(let j=0;j<19;j++)oval(x+175*z*cos(j*.33),823+z*38*sin(j*.33),25*z,14*z,j%2?'#89645a':'#5d4351')
       }
       if(type==='quiet'){
         stand(a,W*.35,785,min(W*.58,434),0,4)
         stand(b,W*.65,785,min(W*.58,434),0,-5)
       }else if(type==='parcel'){
         ;[a,b,d,'guide'].forEach((id,j)=>stand(id,W*[.11,.287,.711,.89][j],738,min(364,W*.38),0,j<2?5:-5))
       }else if(type==='fire'){
         ids.forEach((id,j)=>{
           const u=phase(1+2*j,5+2*j),px=x+(j-1)*W*(.269-.088*u)
           stand(id,px,677+95*u-50*(j%2),min(W*.43,368),sin(PI*u),(1-j)*(3+u*4))
         })
       }
       else if(type==='title'){
         glow(x,502,456*z,gold)
         for(let j=0;j<2;j++)stand(ids[j],W*(j?.735:.265),809,min(W*.56,479),0,j?-4:4)
       }else ids.forEach((id,j)=>{
         const bye=type==='bye',walk=bye?phase(j===1?7:2,j===1?15:6):phase(.2+j*.4,11+j*.5)
         stand(id,W*(.5+(j-1)*(.18+.05*walk)),mix(bye?638:581,bye&&j===1?862:751,walk),min(W*.432,399)*(.72+.28*walk),sin(walk*PI),j===1?0:(1-j)*4)
       })
     }else if(type==='parcel'){
       at(x,688,z,()=>{
         box(-161,-268,322,211,ink,28);box(-151,-259,302,191,'#90563e',19)
         box(-140,-249,230,167,grad(-249,-80,'#364261','#1a1b33'),14)
         for(let j=0;j<2;j++)oval(119,-205+j*52,19,19,ink)
         if(t>9)label('▶ PLAY',-24,-152,42,mint)
         for(let i=0;i<22;i++)box(-132,-243+i*7,199,2,'#ffffff2a')
         for(let j=0;j<5;j++)wood(0,-49+31*j,380,0,35)
         for(let j=0;j<3;j++)cassette(-114+110*j,-40,.39,0)
         label('19 → 3',0,49,42,cream)
       })
     }else if(type==='fire'){
       fire()
       const u=phase(3,7),v=phase(12,15)
       for(let j=-1;j<2;j++)at(x-W*.23*(1-u)+j*(19+v*W*.146),641-44*sin(u*PI)-71*sin(v*PI),z,()=>{
         line(0,0,0,122,ink,8)
         line(0,0,0,122,'#e39755',4)
         box(-11,-25,22,47,ink,5);box(-9,-23,18,42,cream,4);box(-9,6,18,11,'#ebaa65')
       },(-j*v-.2)*.5)
     }else if(type==='title'){
       if(t>=8)confetti(W,t-8,z)
       at(x,531,z*(.86+.14*phase(0,2)),()=>{
         star(0,-50,125,gold,.12*sin(t))
         path('M-196 -36H196L171 7L196 55H-196L-171 7Z',red,9)
         label('DÖNTŐ',0,32,71,cream)
       },-.05)
     }
     return
   }

   // A mechanical wheel behind the contestants, with chasing bulbs and moving follow spots.
   if(!front){
     box(0,0,W,900,grad(0,900,'#0e1229','#392144','#892850','#26173a'))
     const radius=min(W*.405,393)
     at(x,520,radius/360,()=>{
       oval(0,0,355,355,ink);oval(0,0,344,344,gold);oval(0,0,334,334,ink)
       for(let j=0;j<18;j++){
         at(0,0,1,()=>path('M0 0L-54 -302Q0 -316 54 -302Z',j%2?'#3e2a56':'#17505a',4),j*PI/9+t*.12)
         const a=j*PI/9
         oval(322*cos(a),322*sin(a),8,8,(j+floor(t*5))%3?cream:red)
       }
       star(0,0,151,'#b34847',t*.12)
     })
     for(const side of [-1,1]){
       c.save()
       if(side===1){c.translate(W,0);c.scale(-1,1)}
       at(0,0,z,()=>{
         path('M0 0H401Q317 240 90 393L159 696H0Z','#7e193b',7)
         path('M0 0H319Q219 220 9 398L82 698H0Z','#b52b46')
         path('M0 0H219Q167 197 0 315Z','#e05451')
         box(-12,377,117,28,gold,11)
       })
       const end=W*(.25+.15*sin(t*.81+side))
       path('M'+W*.13+' 0L'+(end-135*z)+' 748H'+(end+135*z)+'Z',side===1?'#ffe9a729':'#6cffe624')
       glow(W*.13,50,154*z,side===1?gold:mint)
       c.restore()
     }
     box(0,618,W,300,grad(618,895,'#512341','#172038','#0d1729'))
     for(let j=-10;j<=10;j++)line(x+j*W*.032,618,x+j*W*.105,920,'#a97b964a',3)
     for(let j=0;j<6;j++)line(0,618+11*j*j,W,618+11*j*j,'#c286a63d',3)
     for(let j=0;j<36;j++){
       const px=W*(j+.5)/36
       oval(px,619,6*z,6*z,cream)
       if((j+floor(t*6))%4===0)glow(px,619,44*z,gold)
     }
   }
   function pad(px,y,width,col,angle=0){
     at(px,y,width/120,()=>{
       oval(0,17,120,28,ink);oval(0,10,119,26,col);oval(0,0,119,26,ink);oval(0,0,107,21,'#563255')
       oval(0,0,87,14,col+'88')
     },angle)
   }
   if(type==='video'){
     const cx=W*.356,h=min(W*.655,629),k=h/629
     if(!front){
       stand(b,W*.813,757,min(W*.48,436),0,-5)
       box(cx-300*k,521-215*k,600*k,436*k,ink,32*k)
       box(cx-288*k,521-203*k,576*k,411*k,'#af5c3a',23*k)
       box(cx-271*k,521-188*k,542*k,379*k,grad(320,715,'#235762','#12152b'),17*k)
       if(t>=4)stand(a,cx,521+463*k,h,0,0,false)
       else cassette(cx,517,k*(1+phase(0,3)*.51),t)
     }else at(cx,521,k,()=>{
       for(let i=0;i<60;i++)box(-262,-183+i*6,524,1.4,'#c2fffe35')
       box(-276,-184+(t*110)%355,552,6,'#bbffff28')
       box(-273,-182,139,49,ink,10);oval(-245,-158,11,11,sin(t*6)>0?red:cream)
       label(t<4?'VHS':'REC',-190,-148,28,cream)
       label('0'+(r.i+1)+' / 09',183,-148,28,cream)
       box(-312,172,624,65,ink,14);box(-298,179,596,45,'#69334c',9)
       const txt=t<4?'BEVÁLLALOD?':r.card.title
       label(txt.toUpperCase(),0,214,min(35,760/txt.length),cream)
     })
     return
   }
   if(type!=='attempt'&&type!=='warm'){
     const spin=type==='spin',duo=type==='duo',bronze=type==='result'&&t>=4
     if(front){
       if(duo)confetti(W,t,z)
       if(type==='rules')ticket(x,756,z*1.35)
       if(type==='break')ids.forEach((id,j)=>{
         const px=W*(.5+(j-1)*.243)
         if(s.counts[id])ticket(px,747,z)
         else label('0',px,763,44*z,cream)
       })
       if(bronze)at(x,722,z,()=>{
         glow(0,0,85,gold);oval(0,0,51,51,ink);oval(0,0,45,45,'#d57b49');label('3.',0,18,55,cream)
       })
       return
     }
     if(!spin)for(const [id,f] of [['host',.094],['guide',.906]]){
       if(el('stage').cast.has(id))stand(id,W*f,683,min(W*.306,316),0,f<.5?4:-4)
     }
     ids.forEach((id,j)=>{
       const q=j-(ids.length-1)/2,px=x+W*q*(spin?.306:duo?.319:.243)
       const slip=spin&&id===s.out?phase(10.9,11.86):0
       const cycle=t*(2+.28*t)+2*j,tilt=spin?.18*sin(cycle):0
       const y=spin?714+18*cos(cycle):735
       const enter=type==='stage'?phase(.3+j,2+j):1
       const color=bronze?(id===s.out?'#e79258':'#725565'):duo?gold:colors[j]
       if(enter)glow(px,558,min(255,W*.19)*enter,color)
       pad(px,y,min(124,W*.105),color,tilt)
       stand(id,px+(j===2?-1:1)*min(144,W*.126)*slip,y+75*slip-(duo?42*abs(sin(t*4+j))*(1-phase(0,5)):0),
         min(W*(spin?.48:.418),duo?448:398)*(.79+.21*enter),sin(enter*PI),-tilt*81*(1-slip)+9*slip)
     })
     return
   }
   const warm=type==='warm',key=warm?'Step':r.card.key,miss=r?.state==='miss'
   const h=min(key==='Roll'||key==='Sweep'?334:key==='Foam'?367:409,W*.485),sideH=min(318,W*.315)
   const Y=733,dx=min(W*.164,234),fail=miss?phase(10.68,11.78):0
   if(!front){
     stand(b,W*.096,683,sideH,0,4)
     stand(d,W*.904,683,sideH,0,-4)
     pad(x,Y,z*142,mint)
   }
   if(!warm&&(r.state==='pass'||r.state==='refuse')){
     const pass=r.state==='pass',u=phase(1,4),v=phase(6,7.3)
     if(!front){
       stand(a,x+dx*(pass?-.52*u:phase(7,11)),Y,h,.81*sin(PI*(pass?u:phase(7,11))),pass?5:-5)
       if(!pass)stand('host',x-dx,692,sideH,0,5)
     }else if(pass){
       at(x+dx*.53,Y,z,()=>{
         box(-90,-235,180,244,ink,15);box(-79,-222,158,218,'#863245',9)
         box(-62,-173,124,39,ink,8);label('PASSZ',0,-49,34,cream)
         oval(0,-195,10,10,t<6?red:mint)
         if(t<7.3)ticket(-dx*.32*(1-u),-306+140*u+v*250,1-v,t>=6)
         if(t>=6&&t<7.3)glow(0,-159,115*(1-v),gold)
       })
     }
     return
   }
   let px=x,py=Y,walk=0,tilt=0
   const beats=warm?[4.5,6.2,7.9]:key==='Sweep'?[4.1,8.05,10.96]:[4,7.4,10.95]
   const positions=warm?[-1,1,0]:key==='Step'?[-1,0,1]:[-1,1,0]
   const drop=key==='Drop',tiles=key==='Step',boot=key==='Boot'
   const jump=(moment,half)=>sin(PI*phase(moment-half,moment+half))
   function splash(cx,cy,start,col){
     const u=phase(start,start+1.4)
     if(!u||u===1)return
     for(let j=0;j<23;j++){
       const v=z*(.57+j%5*.15)
       oval(cx+sin(j*3.93)*201*v*u,cy+v*(u*u*450-u*(265+j%4*72)),10*v*(1-u),15*v*(1-u),j%3?col:cream)
     }
   }
   if(tiles||boot||key==='Sweep'){
     let last=0
     for(const [j,moment] of beats.entries()){
       const dest=positions[j],wrong=j===2&&(miss||s.hits===2)
       const step=wrong?(dest===0?-1:0):dest
       const u=phase(moment-.74,moment)
       if(key!=='Sweep'){
         px+=dx*(step-last)*u;last=step
         py-=z*68*sin(u*PI)
         walk+=sin(PI*u)
       }
       if(boot){
         const popped=t>=moment&&!wrong
         const bx=x+dx*dest+(j===2?dx*.25*sin(t*4)*(1-phase(10,11)):0)
         if(!front){
           if(!popped)at(bx,Y-29*z,z,()=>{
             oval(0,0,49,41,ink);oval(0,0,45,37,[red,pink,mint][j]);oval(-18,-16,11,6,cream)
           })
           else oval(bx,Y,77*z,17*z,[red,pink,mint][j])
         }else if(popped)splash(bx,Y,moment,[red,pink,mint][j])
       }else if(tiles&&!front){
         const lit=t>=moment-1.13&&t<moment+.44,tx=x+dest*dx
         if(lit)glow(tx,Y-14,142*z,colors[j])
         pad(tx,Y,dx*.46,lit?colors[j]:t>=moment&&!wrong?mint:'#805576')
         if(lit)star(tx,Y-41*z,32*z,cream)
       }else if(key==='Sweep'){
         const u=phase(moment-1,moment+1)
         if(!wrong)py-=110*z*jump(moment,.82)
         else tilt=19*jump(moment+.16,.5)
         if(front&&u>0&&u<1)at(x+dx*(u*4-2),Y-31*z,z,()=>{
           line(-258,0,0,0,ink,23);line(-257,0,0,0,gold,13)
           path('M-16 -21L81 -42L92 39L-16 21Z','#e69744',5)
           for(let n=-2;n<=2;n++)line(4,n*7,81,n*14,cream,4)
           box(-24,-29,26,58,red,4)
         },.04)
       }
     }
   }else if(key==='Roll'){
     const u=phase(1,11.6),bx=x+(2*u-1)*dx
     px=bx-dx*.65*fail;py-=z*128*(1-fail);walk=.38*sin(PI*u);tilt=5*sin(t*4)+13*fail
     if(!front){
       for(const side of [-1,1])at(x+dx*side,Y,z,()=>{
         line(0,0,0,-211,cream,7);path('M0 -209L93 -179L0 -152Z',side===1?mint:red,4)
       })
       at(bx,Y-68*z,z,()=>{
         oval(0,0,73,73,ink);oval(0,0,68,68,gold);oval(0,0,59,59,'#974930')
         for(let j=-2;j<=2;j++)line(22*j,-55+6*j*j,22*j,55-6*j*j,ink,4)
         star(0,0,38,mint)
       },u*2*dx/(68*z))
     }
   }else if(drop){
     const v=phase(10.8,11.35)
     px+=dx*(miss?-1:1)*phase(7.7,10.46);walk=sin(phase(7.7,10.46)*PI)
     py+=miss?v*(h+99):0
     if(!front)for(let j=-1;j<2;j++)at(x+dx*j,Y,dx/195,()=>{
       const f=j===1?1:1-v
       box(-93,-27,186,63,'#090921',8);box(-90,-24,180,55*f,'#d16b39',6)
       if(j===1&&((t>3&&t<4.4)||t>=10.8))star(0,0,35,cream)
     })
     if(front&&miss&&v)box(x-dx*1.5,Y+29*dx/195,dx,200,grad(Y,900,'#251935','#0d1729'))
   }else if(key==='Wind'){
     const gust=beats.reduce((v,m)=>v+jump(m,1.56),0)
     tilt=-11*gust+12*fail;px+=dx*(.19*gust+.85*fail)
     if(!front)at(x,Y,z,()=>path('M-125 -20L31 -37L123 -17L108 35L-45 43L-119 25Z','#83e5fa',5))
     else for(let j=0;j<132;j++){
       const fx=((t*(.33+.51*gust)+j*.391)%1)*W,fy=300+(j*97)%437+28*sin(j+t*4)
       line(fx,fy,fx+(8+67*gust)*z,fy+8,'#dcffffbb',3*z)
     }
   }else if(key==='Pie'){
     const u=phase(8,10.9),v=phase(10.9,12.7),face=Y-h*.883
     px+=dx*.71*fail;tilt=fail*9-6*jump(11,.49)
     if(!front)at(x-dx*1.35,Y-65*z,z,()=>{
       oval(0,0,57,57,ink);oval(0,0,43,43,red);star(0,0,31,gold)
       box(-39,-144,126,69,'#753953',8);box(55,-153,44,87,gold,9)
     },-.37)
     else if(t>7.5){
       at(mix(x-dx*1.1,x,u),mix(Y-176*z,face,u)-58*z*sin(PI*u)+(miss?v*560:v*36*z),h/410,()=>{
         box(-66,-27,132,52,'#d79147',7);box(-78,14,156,15,cream,7)
         for(let j=-2;j<=2;j++)oval(26*j,-27+j*j*2,22,25,cream)
         oval(0,-56,13,13,red)
       },-.44+u*.44+v*(miss?3:.1))
       splash(x,face,10.9,cream)
     }
   }else if(key==='Web'){
     px-=fail*dx;walk=sin(fail*PI)
     if(front)for(let j=-1;j<=1;j++){
       const v=phase(2+j,7+j)-phase(10.86,12)
       at(x+dx*.68*j+sin(t*3+j)*12*z,mix(-70,Y-h*(j?.59:.96),v),z,()=>{
         line(0,0,0,-940,cream,3)
         for(const side of [-1,1])for(let n=0;n<4;n++){
           line(0,0,side*(36+n*6),n*14-36,ink,6)
           line(side*(36+n*6),n*14-36,side*(45+n*7),n*14-16+sin(t*8+n)*7,ink,6)
         }
         oval(0,0,35,32,ink)
         for(const side of [-1,1]){oval(side*12,-6,9,10,cream);oval(side*12,-3,5,6,ink)}
         if(!j){box(14,17,50,24,gold,4);label('2 $',39,35,17,ink)}
       })
     }
   }else if(key==='Foam'){
     px+=dx*fail;walk=sin(fail*PI)
     if(!front)star(x,Y,97*z,gold)
     else{
       const top=Y-h-51*z,pour=phase(2,4)-phase(10.96,12)
       at(x,top,z,()=>{
         path('M-85 -65H85L64 32H-64Z','#439889',6);box(-92,-73,184,19,mint,4);star(0,-12,28,cream)
       },PI*phase(1,3))
       if(pour)for(let j=0;j<54;j++){
         const v=(j*.731+t*1.36)%1
         oval(x+sin(j*53)*z*(54+46*v),top+(Y-top)*v,(4+j%6)*z*pour,(14+j%15)*z*pour,j%2?'#a7f739':'#4eb52e')
       }
       oval(x,Y,144*z*phase(2,8),17*z,'#8fe034d6')
     }
   }
   if(!front&&py<Y+h+60){
     if(py<Y&&key!=='Roll')oval(px,Y,64*z,13*z,'#11091c96')
     stand(a,px,py,h,walk,tilt,false)
   }
   if(front&&t>=s.seconds-4){
     const ok=warm?s.hits===3:!miss
     if(ok){
       ticket(x,744,z)
       for(let j=0;j<12;j++){
         const v=(t*.68+j*.197)%1
         star(x+z*(j%2?-1:1)*(91+53*v),735-z*v*(83+j*4),z*14*(1-v),cream,j+v*4)
       }
     }
     else for(const side of [-1,1])line(x-42*z,Y+side*42*z,x+42*z,Y-side*42*z,red,17*z)
   }
 }
 function status(r){
   return {pass:'Passz · jegy beváltva',refuse:'Visszautasította',miss:'Sikertelen',clear:r.held?'Siker · jegy megtartva':'Siker · +1 jegy'}[r.state]
 }
 function hud(s,t,score){
   const {dareCut:type,entry:r}=s
   let text=''
   if(type==='attempt'){
     if(el('journal').dataset.live!==String(t>=12))campPlayer.chapters(season.shows[episode].shots,cut,t>=12)
     text=r.card.title+'  /  '+(t>=12?status(r):'Mentőjegy · '+r.held)
   }else if(type==='warm')text=t<8?'Fénypróba  /  '+name(s.people[0]):s.hits+' / 3  ·  '+(s.hits===3?'Mentőjegy':'Nincs jegy')
   else if(type==='video')text='Kazetta 0'+(r.i+1)+' / 09  ·  '+name(r.id)
   else if(type==='result'&&t>=4)text='3. hely  ·  '+name(s.out)
   else if(type==='duo'||type==='title')text=s.people.map(name).join('   ★   ')
   else if(type==='stage')text='BEVÁLLALOD?   /   ELŐDÖNTŐ'
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index,time){
   const rows=[]
   for(const [i,s] of shots.entries()){
     if(!s.dareCut||i>index)continue
     const value=s.dareCut==='attempt'&&(i<index||time>=12)?status(s.entry):'▶'
     rows.unshift('<button data-cut="'+i+'">'+avatar(catalog.cast[s.people[0]])+'<span>'+esc(s.chapter)+'</span><strong>'+value+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Az elődöntő naplója</h3>'+rows.join('')
 }
 function report(g){
   function row(id,title,value){
     return '<div>'+avatar(catalog.cast[id])+'<span><b>'+esc(name(id))+'</b><br>'+esc(title)+'</span><strong>'+esc(value)+'</strong></div>'
   }
   return '<details class="matchReport dareReport"><summary>Fénypróba és kazetták · '+g.rows.length+' / 9</summary>'+
     g.warm.map(({id,hits})=>row(id,'Fénypróba',hits+' / 3 · '+(hits===3?'Mentőjegy':'Nincs jegy'))).join('')+
     g.rows.map(r=>row(r.id,(r.i+1)+'. '+r.card.title+' · '+name(r.sender)+' üzenete',status(r))).join('')+
     row(g.out,g.sudden?'Ráadás · Forgókorong':'Kiesés','3. hely · '+g.reason)+'</details>'
 }
 return {backdrop,paint,hud,journal,status,report}
})()
