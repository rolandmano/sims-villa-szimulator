// The bay and the return race share the same 900-unit camera and Sim rigs.
const wayFilm=(()=>{
 const {bind,at,path,line,box,oval,label,glow,grad,pine}=filmBrush()
 const {min,max,sin,cos,abs,PI}=Math
 const {mix,ease}=pierArrival
 const ink='#21192c',ivory='#fff1bf',orange='#ff6943',colors=['#ffad38','#56f6cf']
 const name=i=>catalog.cast[i].name
 function badge(x,y,z,j,caption){
   at(x,y,z,()=>{
     path('M-159 -33H168L152 0L168 34H-159L-145 0Z',colors[j],7)
     label(caption,4,10,min(32,400/caption.length),ink)
   },j?.033:-.033)
 }
 function disc(x,y,r,col){
   oval(x,y,r,r,ink);oval(x,y,r*.84,r*.84,col);oval(x,y,r*.57,r*.57,ink)
 }
 function gear(x,y,r,turn){
   at(x,y,r,()=>{
     disc(0,0,139,'#b96538')
     for(let i=0;i<12;i++){
       cSpoke(i*PI/6)
     }
     function cSpoke(a){
       at(0,0,1,()=>{
         box(-9,-113,18,115,'#78382b')
         box(-20,-147,40,28,ink,4)
         box(-18,-144,36,19,'#ffb354',3)
         oval(0,-123,5,5,ivory)
       },a)
     }
     disc(0,0,35,ivory)
   },turn)
 }
 function paint(s,front,scene){
   const {c,W,z,t,small,still,sky,sand,arch,shelter,stand,dock,wood,fire,phase}=scene
   bind(c,W)
   const {wayCut:type,people:ids,r,run}=s
   const x=W/2,col=r?colors[r.j]:ivory
   const night=type==='night'||type==='farewell'
   const flag=(x,y,j)=>{
     at(x,y,z,()=>{
       box(-6,-242,12,242,ink)
       path('M3 -240Q80 -215 157 '+(-215+sin(t*6)*14)+'L3 -158Z',colors[j],5)
       label(j?'T':'B',36,-191,32,ink)
     })
   }
   function woods(speed,evening=false){
     sky(false,evening)
     for(let m=0;m<2;m++)for(let j=0;j<20;j++){
       const span=W+428
       const px=((j*span/20-t*speed*(m+1))%span+span)%span-214
       pine(px,518+m*66,.54+.35*m+.32*cos(3*j),m?'#113637':'#2b6356')
     }
     sand(false)
     for(let j=0;j<41;j++){
       const px=((j*233-t*speed*4)%(W+185)+W+185)%(W+185)-90
       box(px,601+j*47%290,35+j%4*18,5,j%2?'#ffde884d':'#4e202d40',3)
     }
   }
   function group(hosts=[],cheer=false){
     hosts.forEach((id,j)=>{
       stand(id,W*(.5+(j-(hosts.length-1)/2)*(small?.19:.132)),647,min(338,W*.32),0,j?-3:3)
     })
     ids.forEach((id,j)=>{
       const pos=ids.length===2?[.29,.71]:ids.length===3?[.21,.5,.79]:hosts.length?[.087,.242,.758,.913]:[.135,.327,.673,.865]
       const u=cheer?phase(4,4.52):0
       const won=cheer&&s.win.pair.includes(id)
       const h=min(hosts.length?348:405,W*(hosts.length?.31:.417))
       const up=won?abs(sin(t*4.6+j))*u*62*z:0
       const px=W*pos[j],py=775+sin(j*3.8)*22
       const side=j<ids.length/2?1:-1
       if(won)oval(px,py,h*.22,14*z,'#26163075')
       stand(id,px,py-up,h,up*.007,(won?sin(t*6+j)*6:side*(2+u*9)),!won)
     })
   }
   function dirt(px,y,amount){
     for(let j=0;j<19;j++){
       const u=(t*1.63+j*.381)%1
       oval(px-z*u*(125+j*7),y-58*z*sin(PI*u)*abs(cos(j)),(1-u)*16*z*amount,9*(1-u)*amount,ivory+'6b')
     }
   }
   if(night){
     if(!front){dock();group()}
     else if(type==='night'){
       for(const cue of [1,2.1,5,9,13]){
         const k=still?.3:max(0,1-abs(t-cue)*1.61)
         if(!k)continue
         const px=cue<4?.76*W:W*(cue===5?.5:cue===9?.79:.21)
         const py=cue<4?368:612
         glow(px,py,167*k*z,ivory);oval(px,py,19*k*z,19*k*z,ivory)
         for(let j=1;j<10;j++)box(px-35*k*z+8*sin(j+t),py+j*11,68*k*z,3,'#fffada8c')
       }
     }
     return
   }
   if(['camp','breakfast','pack','pact','part','draw','rules','start'].includes(type)){
     const late=type==='part',start=type==='start',hosts=['draw','rules','pack'].includes(type)
     if(!front){
       if(!late){sky(false);arch(x,533,.65,false)}
       sand(late)
       for(let j=0;j<10;j++)pine(j%2?W-32*j*z:32*j*z,611,(1.56-.11*j)*min(1,z+.13),late?'#191c32':j%3?'#1e453d':'#395746')
       if(['camp','breakfast','pact'].includes(type))shelter()
       if(start){
         flag(x-136*z,670,0);flag(x+136*z,670,1)
         const u=phase(4,11)
         stand('guide',x,621,min(W*.27,255))
         ids.forEach((id,j)=>{
           const dx=[.14,.29,.71,.86][j]
           const px=W*mix(dx,.5+(dx-.5)*1.2,u),y=675+j%2*37+124*u
           stand(id,px,y,min(337,W*.32)*(1+.29*u),u?.98:0,dx<.5?-6:6)
           if(u)dirt(px,y,u)
         })
       }else group(hosts?['guide']:[])
     }else if(type==='breakfast'){
       at(x,768,z,()=>{
         wood(0,0,461,.02,57)
         box(-73,-119,113,102,ivory,14);oval(-16,-117,56,15,'#cb7340')
         oval(53,-74,26,32,ivory);oval(55,-74,13,16,ink)
         for(let j=0;j<12;j++)oval(-22+32*sin(j*4+t),-127-(t*32+j*13)%109,7,13,'#fff8df48')
         box(102,-111,69,87,'#a32a48',13);box(96,-119,82,17,'#ecaf51',4)
         label('★',138,-48,32,ivory)
       })
     }else if(type==='camp'){
       at(x,760,z,()=>{wood(0,0,366,.13,93);label('TÁBOR   ➜',0,12,44,ivory)},-.21+sin(t*3)*.035)
     }else if(late){
       fire()
       const split=phase(5,8)
       for(const a of [-1,1])box(x+a*(70+55*split)*z-67*z,671,132*z,24*z,col,7)
     }else if(type==='pack'){
       for(const j of [0,1])at(x+(j-.5)*184*z,730,z,()=>{
         box(-74,-103,148,160,ink,26);box(-68,-98,136,149,'#70443a',24)
         box(-58,-31,116,72,colors[j],14);box(-12,-63,24,57,ink,4);oval(0,-18,6,6,ivory)
       })
     }else if(type==='draw'||type==='rules'){
       for(const j of [0,1])if(type==='rules'||t>=4+4*j)badge(W*(j?.83:.17),780,min(.99,W/1230),j,wayTeams[j])
     }
     return
   }
   if(type==='trace'||type==='map'){
     if(front)return
     woods(0)
     at(x,554,min(1.38,W/1080),()=>{
       box(-492,-209,984,418,ink,22);box(-481,-201,962,400,'#f3d288',19)
       for(let j=0;j<14;j++)box(-451+68*j,-192,2,383,'#b3815244')
       path('M-166 -200Q-182 -40 -88 0T-91 199H-7Q13 78 -52 -3T-102 -200Z','#3897aa')
       for(let j=0;j<19;j++)pine(-410+46*j,j%2?-125:156,.16,'#548452')
       for(let j=0;j<2;j++){
         const side=j?1:-1,p=phase(1,11)
         const yy=u=>side*(39+75*sin(u*PI)+20*sin(11*u))
         for(let k=0;k<=36;k++)oval(-406+k*22,yy(k/36),7,7,k/36<p?ink:'#a96a43')
         disc(-406+792*p,yy(p),29,colors[j]);oval(-406+792*p,yy(p),13,13,colors[j])
       }
       box(-176,-28,342,58,ink,12)
       label(type==='trace'?'FÜGGŐHÍD':'BÁNYAVASÚT',0,11,33,ivory)
       gear(406,0,.33,t)
     },-.025)
     return
   }
   if(type==='fork'||type==='hill'){
     const fork=type==='fork'
     const turn=fork&&!r.direct?sin(PI*phase(6,14)):0
     if(!front){
       if(fork)woods(72)
       else{
         sand(false)
         for(let j=0;j<7;j++)pine(((j*377-318*t)%(W+380)+W+380)%(W+380)-190,577,1.3-j*.14,'#173332')
       }
       if(fork){
         at(W*(.56+.04*sin(t)),658,z,()=>{
           wood(0,-153,360,PI*.5,36)
           for(let j=0;j<2;j++)at(0,-265+j*97,1,()=>{
             path('M-159 -33H103V-52L177 0L103 52V33H-159Z',j?ivory:col,7)
             at(0,0,1,()=>label(j?'TÓ':'HÍD',0,9,38,ink),(j?PI:0)+(r.direct?0:PI*(1-phase(6,10))))
           },(j?-.15:.12)+(j?PI:0)+(r.direct?0:PI*(1-phase(6,10))))
         })
       }
       ids.forEach((id,j)=>{
         const px=W*(.155+.42*j+.19*phase(0,15)-.13*turn),y=737+j*57
         dirt(px,y,1)
         stand(id,px,y,min(W*.46,421),1,turn?6:-7)
       })
     }else{
       for(let j=0;j<4;j++)pine(((j*733-t*551)%(W+733)+W+733)%(W+733)-365,1195,1.07,'#10232b')
     }
     return
   }
   if(type==='bridge'){
     const delay=run.slip?.155:0
     const p=phase(.7,12)-delay*(phase(7,8)-phase(9,11.9))
     const y=u=>629+(122+21*sin(t*4.4))*sin(u*PI)
     const px=W*(.084+.716*p)
     const gap=sin(PI*phase(6.6,8.48))
     const py=y(px/W)-(run.slip?3:80)*gap*z
     if(!front){
       sky()
       for(let j=0;j<18;j++){
         const a=j<9?j:17-j
         pine(W*(j/17),934,.49+1.54*(1-a/9),'#194452')
       }
       for(const side of [-1,1])at(side<0?0:W,615,min(1,W/1390),()=>{
         c.scale(-side,1)
         path('M0 0H212L174 96L142 119L177 265L98 342L0 414Z','#743e41',6)
         path('M0 8H182L99 72L103 144L22 194Z','#b4674a')
         box(0,-13,222,31,'#92ba5a',6)
       })
       for(let j=0;j<22;j++){
         const a=j/22,b=(j+1)/22,h=y(a),k=y(b)
         line(W*a,h-139*z,W*b,k-139*z,'#522b28',9*z)
         if(j%2===0)line(W*a,h-139*z,W*a,h+12*z,ink,7*z)
         if(j!==12)wood(W*(a+b)/2,(h+k)/2+9,W/22-4,Math.atan2(k-h,W/22),43*z)
       }
       flag(.91*W,y(.91),r.j)
       stand(ids[1],W*.926,y(.926)-12*z,min(W*.25,259),0,-5)
       stand(ids[0],px,py-7*z,min(355,W*.35),.97*(1-phase(11,12)),run.slip?21*gap-4:-7)
     }else{
       for(let j=0;j<22;j++){
         const a=j/22,b=(j+1)/22
         line(W*a,y(a)-61*z,W*b,y(b)-61*z,ink,10*z)
         line(W*a,y(a)-64*z,W*b,y(b)-64*z,'#edac54',4*z)
         if(!(j%3))line(W*a,y(a)-69*z,W*a,y(a)+32*z,ink,9*z)
       }
       if(run.slip&&t>7&&t<9)wood(.57*W,740+198*(t-7)**2,W/22,t*3,29*z)
     }
     return
   }
   if(type==='mill'){
     const a=phase(4.5,6.6),b=r.sync?a:phase(7,8.2)
     const retry=r.sync?0:phase(7,8)*(1-phase(9,10))
     const lift=phase(r.sync?6.6:10,12.1),walk=phase(12,15.9)
     if(!front){
       sky()
       for(let i=0;i<34;i++){
         const px=W*(i+.5)/34
         box(px,524+(t*159+82*i)%370,14,73,'#bef9ec9c',6)
       }
       at(x,671,min(1,W/850),()=>{
         box(-226,-377,452,418,ink,10)
         box(-193,-346,386,356,'#122c34')
         for(let j=0;j<8;j++){
           const y=-338+j*44-lift*323
           if(y>=-340)wood(0,y,384,0,45)
         }
         path('M-284 -350L-214 -448H214L284 -350Z','#af4336',8)
         for(let i=0;i<2;i++){
           const on=i?b>.9:a-retry>.9
           const px=i?116:-116
           oval(px,-391,28,28,ink);oval(px,-391,20,20,on?colors[1]:orange)
           if(on)glow(px,-391,73,colors[1])
         }
         gear(-227,-129,.87,t*.42+lift*2)
         gear(227,-129,.87,-t*.42-lift*2)
       })
       wood(x,762,W+12,0,59)
       ids.forEach((id,j)=>{
         const pos=W*(j?.79:.21),hit=j?b:a-retry
         box(pos-84*z,702+hit*24,168*z,52-24*hit,hit>.9?colors[1]:orange,8)
         const u=j?b:a
         stand(id,mix(pos,W*(j?.56:.44),walk),702+hit*24-56*sin(PI*u)-76*walk,min(W*.45,382)*(1-walk*.39),sin(walk*PI),sin(PI*u)*9)
       })
     }else for(let j=0;j<62;j++)oval(W*(j*.618%1),814+19*sin(j+t*5),27,4,'#e1ffed99')
     return
   }
   if(type==='rail'){
     const p=phase(.4,12)-(run.brake?.09:0)*(phase(7,9)-phase(10,12))
     const px=W*(.18+.48*p),py=644+85*p+14*sin(p*13)
     const size=min(1.13,W/820),shift=p*3620
     const y=dx=>py+.048*dx+12*(sin(p*13+dx*.004)-sin(p*13))
     if(!front){
       sky(false,true)
       for(let i=0;i<12;i++){
         const a=((i*451-shift*.31)%(W+502)+W+502)%(W+502)-251
         pine(a,632,1.1+.4*sin(i),'#48283b')
       }
       const dark=phase(2,4)*(1-phase(8,10))
       box(0,0,W,901,'rgba(24,16,36,'+dark*.94+')')
       for(let i=0;i<14;i++){
         const a=((i*377-shift)%(W+386)+W+386)%(W+386)-193
         const h=y(a-px)
         wood(a,h+170,371,PI*.5,39)
         if(dark>.2){
           wood(a,h-345,728,PI*.5,42);wood(a+81,h-483,275,.64,42)
           glow(a+58,h-336,108,colors[0]);box(a+47,h-357,23,41,ivory,6)
         }
       }
       for(let j=0;j<37;j++){
         const a=W*j/37,b=W*(j+1)/37
         line(a,y(a-px),b,y(b-px),ink,24)
         line(a,y(a-px)-9,b,y(b-px)-9,'#dda582',5)
       }
       const sign=phase(4.5,9)
       if(sign>0&&sign<1)at(W*(1.15-1.3*sign),py-68*z,z,()=>{
         wood(0,0,254,1.57,18)
         path('M0 -220L66 -159L0 -98L-66 -159Z',run.brake?orange:'#ff9d39',6)
         label('!',0,-140,58,ink)
       })
       const wait=phase(9,11)
       if(wait){
         const station=W*(1.12-.24*wait)
         const top=y(station-px)
         wood(station,top+102*z,200*z,1.57,43*z)
         wood(station,top+12*z,192*z,0,34*z)
         box(station-102*z,top-5*z,204*z,6*z,col)
       }
       if(wait)stand(ids[1],W*(1.12-.24*wait),y(W*(1.12-.24*wait)-px),min(W*.26,261),0,-5)
       stand(ids[0],px,py-11*size,389*size,0,(run.brake?13:4)*sin(p*10))
     }else at(px,py,size,()=>{
       for(const a of [-104,104]){
         disc(a,-39,38,ivory)
         at(a,-39,.85,()=>line(-31,0,31,0,col,9),shift*.025)
       }
       path('M-161 -190H163L129 -64H-129Z','#5d3d4c',8)
       box(-173,-198,346,28,col,7);box(-120,-97,240,12,'#ca8866',3)
       for(let j=-1;j<=1;j+=2)oval(j*117,-142,8,8,ivory)
       label(wayTeams[r.j],0,-117,32,ivory)
       if(run.brake&&t>7.5&&t<10)for(let i=0;i<23;i++){
         const a=(t*2+i*.27)%1
         line(-130-114*a,-13-a*(i*4),-144-114*a,-13-a*(i*4)-7,colors[0],4)
       }
     },.044+.024*sin(t*15))
     return
   }
   if(type==='finish'){
     const lineX=W*.73
     if(!front){
       sand(false)
       box(0,535,W,317,'#b3633c')
       for(let j=0;j<3;j++)box(0,542+j*151,W,5,ivory)
       box(lineX,536,17,312,ivory)
       wood(lineX,432,531,PI*.5,22)
       at(lineX,356,z,()=>{
         box(-167,-43,334,88,ink,9)
         for(let j=0;j<4;j++)for(let m=0;m<14;m++)if((j+m)%2===0)box(m*22-154,j*19-38,22,19,ivory)
         box(-73,-39,146,78,orange);label('CÉL',0,16,42,ivory)
       })
       for(const team of s.rows){
         const end=finishAt(s,team)
         const u=min(1,(t+.05)/(end+.05))
         for(let j=0;j<2;j++){
           const px=W*(.065+.665*u+(j===0?.139:0)+.078*phase(end,end+1.6))
           const py=639+team.j*145+j*24
           const h=min(W*.245,252)*(1+.12*team.j)
           dirt(px,py,z*(1-phase(end,end+.6)))
           oval(px,py,h*.21,11*z,colors[team.j])
           stand(team.pair[j],px,py,h,.97*(1-phase(end,end+.8)),-9+9*phase(end,end+.7))
         }
       }
     }else{
       for(const r of s.rows){
         const u=phase(finishAt(s,r),finishAt(s,r)+.73)
         const y=610+144*r.j
         line(lineX,y-91*z,lineX+u*100*z,y-10*z-68*u*z,colors[r.j],12*z)
         line(lineX,y+61*z,lineX+u*60*z,y-10*z+56*u*z,colors[r.j],12*z)
       }
     }
     return
   }
   if(!front){
     dock()
     if(type==='winners')group(['host'],true)
     else group(type==='clock'?['guide']:['guide','host'])
   }else if(type==='winners'&&t>=4){
     const u=phase(4,5)
     const px=W*(s.win.j?.83:.17)
     badge(px,773,min(1,W/1080)*u,s.win.j,'ELŐDÖNTŐ')
     for(let j=0;j<82;j++){
       const p=(j*.383+(t-4)*.43)%1
       at(px+W*.15*cos(j*33+p),151+659*p,z,()=>box(-6,-11,12,22,j%3?colors[s.win.j]:ivory),j+t*5)
     }
   }else if(type==='clock'||type==='result'){
     for(const [j,row] of r.runs.entries()){
       const px=W*(j?.71:.29)
       const caption=type==='clock'?(t<8?'Híd  '+duetTime(row.bridge):'Csille  '+duetTime(row.rail)):
          t<4?'…':duetTime(row.total)
       badge(px,768,min(1.15,W/868),type==='clock'||t<4?r.j:Number(row.id===s.third.id),caption)
     }
   }
 }
 function finishAt(s,r){return r===s.win?12:12+Math.min(3.75,s.gap/100)}
 function hud(s,t,score){
   const {wayCut:type,r,run}=s
   let text=''
   if(run){
     if(!s.broll&&el('journal').dataset.live!==String(t>=12))campPlayer.chapters(season.shows[episode].shots,cut,t>=12)
     const cs=Math.min(run[type],Math.floor(run[type]*t/12))
     text=wayTeams[r.j]+' · '+duetTime(cs)+(type==='bridge'&&run.help?' (−0,50 mp)':'')+'   /   Páros · '+duetTime(s.from+cs)
   }else if(type==='finish'){
     text=s.rows.map(row=>{
       const end=finishAt(s,row)
       return wayTeams[row.j]+' '+(t>=end?duetTime(row.total):'…')
     }).join('   /   ')
   }else if(type==='winners'&&t>=4)text=wayTeams[s.win.j]+' · '+duetTime(s.win.total)
   else if(type==='mill'&&t>=12)text='Zsilip · '+duetTime(r.mill)+'   /   Páros · '+duetTime(r.afterMill)
   else if(type==='fork'&&t>=12)text='Ösvény · '+duetTime(r.fork)
   else if(type==='hill')text=wayTeams[r.j]+' · A futás előtt '+duetTime(r.base)
   else if(type==='result'&&t>=4)text='Elődöntős · '+name(s.third.id)+'   /   4. hely · '+name(s.out)
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index,time){
   const rows=[]
   for(const [i,s] of shots.entries()){
     if(!s.wayCut||i>index)continue
     const value=s.run&&(i<index||time>=12)?duetTime(s.run[s.wayCut]):'▶'
     rows.unshift('<button data-cut="'+i+'">'+(s.run?avatar(catalog.cast[s.run.id]):'')+'<span>'+esc(s.chapter)+'</span><strong>'+value+'</strong></button>')
   }
   el('journal').innerHTML='<h3>A visszaút naplója</h3>'+rows.join('')
 }
 function report(g){
   function table(title,head,rows){
     const th=head.map(v=>'<th scope="col">'+v+'</th>').join('')
     const body=rows.map(([j,label,...data])=>'<tr><th scope="row" style="color:'+colors[j]+'">'+label+'</th>'+
       data.map((v,i)=>'<td data-field="'+head[i+1]+'">'+(typeof v==='number'?duetTime(v):v)+'</td>').join('')+'</tr>').join('')
     return '<details class="matchReport wayReport"><summary>'+title+'</summary><table><thead><tr>'+th+'</tr></thead><tbody>'+body+'</tbody></table></details>'
   }
   const order=[g.win,g.lose]
   return table('Páros összidők',['Páros','Ösvény','Híd','Zsilip','Csille','Futás','Összesen'],order.map(r=>[
     r.j,wayTeams[r.j]+' · '+r.pair.map(person).join(' és '),r.fork,r.afterBridge-r.fork,r.mill,r.base-r.afterMill,r.sprint,r.total]))+
     table('Egyéni részidők · a híd ideje már tartalmazza a jóváírást',['Versenyző','Híd','Jóváírás','Csille','Összesen','Eredmény'],
       order.flatMap(r=>r.runs.map(row=>[r.j,person(row.id),row.bridge,row.help?'−0,50 mp':'–',row.rail,row.total,
         row.id===g.out?'4. hely':r===g.win?'Páros győzelem':'Továbbjutott'])))
 }
 return {paint,hud,journal,report}
})()
