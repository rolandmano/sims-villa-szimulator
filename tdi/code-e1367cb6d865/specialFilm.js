// All motion is a function of the scene clock. The same prop crosses the six sets.
const specialFilm=(()=>{
 const {bind,at,path,line,box,oval,label,glow,grad,pine}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const {mix,ease}=pierArrival
 const ink='#1c162b',paper='#fff0c1',gold='#ffc044',red='#f54a39',mint='#55f6d5'
 const name=id=>catalog.cast[id].name
 const trailer=['gate','west','orbit','action']
 function section(sh,i){
   const key=sh.shots[i].caseCut
   if(trailer.includes(key))return {first:sh.shots.findIndex(s=>s.caseCut==='gate'),last:sh.shots.length-2,name:'Totál Dráma Akció · Előzetes',icon:'film'}
   const first=sh.shots.findIndex(s=>s.caseCut==='crane'),last=sh.shots.findIndex(s=>s.caseCut==='part')
   if(i>=first&&i<=last)return {first,last,icon:'film',name:sh.ep.title}
 }
 const shore=['signal','return','offer','crane','teams','pier','swing','rope','count','invites','part']
 function backdrop(s,cv,t){
   if(shore.includes(s.caseCut))lake.shore(cv,t,s.caseCut==='signal'||s.caseCut==='part'?2:s.caseCut==='return'?0:1,cv.height*.45,sin(t*.4)*36)
 }
 function bag(x,y,k,angle=0,open=0){
   at(x,y,k,()=>{
     glow(0,-12,162,gold)
     box(-39,-104,78,40,ink,11);box(-27,-94,54,23,gold,5)
     box(-128,-77,256,156,ink,17)
     box(-121,-70,242,141,grad(-70,71,'#a9c5cb','#4f6181','#25364b'),13)
     box(-108,-56,216,112,'#243043',9)
     for(const side of [-1,1]){
       box(side*91-7,-69,14,140,gold,2)
       box(side*58-13,-74,26,22,gold,4)
     }
     label('$',0,30,83,gold)
     if(open){
       box(-115,-63,230,126,ink,9)
       for(let j=0;j<3;j++)for(let i=0;i<4;i++){
         box(-106+54*i,-54+j*37,49,32,mint,4)
         box(-88+54*i,-54+j*37,12,32,paper)
       }
       box(-121,-68-111*open,242,111*open,ink,7)
       if(open>.7)label('1 000 000 $',0,-93,35,paper)
     }
   },angle)
 }
 function badge(x,y,k,text,color=gold){
   at(x,y,k,()=>{
     path('M-174 -30H174L156 0L174 33H-174L-156 0Z',color,6)
     label(text,0,11,min(32,454/text.length),ink)
   },-.023)
 }
 function paint(s,front,scene){
   const {c,W,z,t,still,sky,sand,stand,dock,wood,phase}=scene
   bind(c,W)
   const {caseCut:key,people:ids,crew}=s
   const x=W/2,sz=min(383,W*.374)
   function lineUp(group,y,height=sz,width=.65,walk=0,mid=.5){
     const n=group.length
     group.forEach((id,j)=>{
       const q=n===1?0:j/(n-1)-.5
       stand(id,W*(mid+width*q),y-abs(q)*30,height,walk,-q*8)
     })
   }
   function crowd(group,y,scale=1){
     const cols=Math.ceil(group.length/2)
     group.forEach((id,i)=>{
       const j=i%cols,row=floor(i/cols)
       stand(id,W*(.5+(j-(cols-1)/2+(row?.13:-.13))*.88/cols),y+row*131,min(W*1.72/cols,217)*scale,0,3*sin(t+i))
     })
   }
   function wheel(px,py,k,a){
     at(px,py,k,()=>{
       oval(0,0,144,144,ink);oval(0,0,133,133,'#a5552e');oval(0,0,114,114,'#493241')
       for(let j=0;j<10;j++)at(0,0,1,()=>{
         wood(0,-72,134,PI/2,19);box(-22,-152,44,23,gold,4)
       },j*PI/5)
       oval(0,0,29,29,ink);oval(0,0,19,19,gold)
     },a)
   }
   function trolley(px,py,k,a){
     at(px,py,k,()=>{
       for(const side of [-1,1])wheel(side*68,0,.19,a)
       path('M-132 -128H132L101 -12H-101Z',grad(-128,-12,'#8ba6a9','#34465b'),7)
       box(-145,-141,290,24,ink,5);box(-138,-137,276,12,gold,3)
       for(let i=-1;i<2;i++)path('M'+(i*51-17)+' -98l28 30 -28 30h22l28 -30 -28 -30Z',gold)
     })
   }
   function rail(y){
     for(let i=0;i<32;i++)wood(W*((i/32+t*.083)%1),y+19,79*z,-.82,21*z)
     box(0,y,W,10,ink);box(0,y+3,W,4,paper)
   }
   if(key==='signal'){
     if(!front){
       const px=x+W*.29*sin(t*.74)
       path('M0 0L'+(px-169*z)+' 680H'+(px+169*z)+'Z','#fff2ab44')
       glow(px,652,233*z,gold);oval(px,665,132*z,22*z,'#ffec9659')
       bag(px,633+6*sin(3*t),.59*z,.08*sin(t*2))
     }else badge(x,371,z*1.33,'KÜLÖNKIADÁS')
     return
   }
   if(key==='boat'){
     const scale=min(1.17,W/1120),cx=x+W*.13*(1-phase(0,9)),y=715+7*sin(t*2.7)
     if(!front){
       sky(false,true)
       at(cx,y,scale,()=>{
         box(-435,-332,870,341,'#294259',18)
         box(-446,-152,892,33,paper,8)
         path('M-475 -314L-407 -367H411L473 -314Z',red,6)
         for(let j=0;j<17;j++)oval(-397+j*49,-335,7,7,paper)
       })
       ids.forEach((id,i)=>stand(id,cx+((i%11)-5+(i<11?-.11:.11))*78*scale,
         y+(i<11?-148:-5)*scale,185*scale,0,4*sin(i+t*2),false))
     }else at(cx,y,scale,()=>{
       path('M-503 -34H431L500 -77L440 47Q412 93 305 93H-404Z',paper,7)
       box(-433,9,859,22,red)
       for(let j=0;j<32;j++)oval(-384+j*26,86+sin(j+4*t)*10,22,8,'#cffafad9')
       for(const side of [-1,1]){oval(side*295,17,45,45,red);oval(side*295,17,23,23,paper)}
       badge(0,17,.92,'WAWANAKWA')
     })
     return
   }
   if(key==='return'||key==='teams'||key==='start'){
     if(front)return
     if(key==='start'){sky();sand(false)}else dock()
     if(key==='return'){
       crowd(ids,575)
       stand('guide',x,811,min(244,W*.31))
     }else{
       for(const [j,g] of s.crews.entries()){
         const col=j%3,row=floor(j/3),px=W*(.17+.33*col),py=500+row*226
         const move=key==='teams'?phase(j*1.1,j*1.1+4):phase(8,12)
         g.ids.forEach((id,i)=>{
           const target=px+(i-(g.ids.length-1)/2)*min(93,W*.068),start=ids.indexOf(id)
           const tx=key==='teams'?mix(W*(.1+.08*(start%11)),target,move):target
           const ty=key==='teams'?mix(564+133*floor(start/11),py,move):py+209*move
           stand(id,tx,ty,min(193,W*.142)*(1+(key==='start'?.62*move:0)),sin(move*PI),sin(t*3+i)*3)
         })
         badge(px,py+27,min(.82,W/1250),g.route.title,g.route.color)
       }
       if(key==='start'&&t>=5)badge(x,286,z,t>=8?'RAJT!':String(8-floor(t)))
     }
     return
   }
   if(key==='offer'||key==='crane'){
     if(!front){
       dock()
       stand('host',W*.365,706,sz,0,5);stand('guide',W*.635,706,sz,0,-5)
       ids.forEach((id,i)=>stand(id,W*[.115,.885,.52][i],i===2?579:735,min(282,W*.26)))
       line(W*.08,781,W*.92,781,red,13*z)
     }else if(key==='offer'){
       wood(x,771,672*z,0,53*z)
       bag(x,692,z*.91,0,phase(4.5,7.6))
     }else{
       const u=phase(1,14),px=x+W*.46*u,py=675-339*sin(u*PI/2)
       line(0,258,W,144,ink,7)
       line(px,201-52*u,px,py-55*z,gold,6*z)
       wheel(px,201-52*u,z*.185,t)
       bag(px,py,z*(.66-.34*u),sin(t*2)*.13)
     }
     return
   }
   if(key==='map'){
     if(front)return
     box(0,0,W,900,grad(0,900,'#152c41','#257677','#113445'))
     for(let i=0;i<25;i++)line(W*i/24,0,W*i/24,900,'#ffffff15',2)
     for(let i=0;i<14;i++)line(0,i*68,W,i*68,'#ffffff15',2)
     at(x,525,z,()=>{
       path('M-445 -61L-358 -199L-164 -212L-81 -157L112 -208L328 -187L449 -74L373 97L226 210L-43 186L-222 226L-419 101Z','#cfa773',9)
       path('M-384 -50L-324 -172L-159 -179L-63 -131L132 -172L301 -141L401 -54L326 76L193 171L-44 152L-212 181L-386 80Z','#56835b')
       for(let i=0;i<30;i++)pine(sin(i*13)*319,cos(i*9)*121,.134,'#254439')
       s.crews.forEach(({route},j)=>{
         const px=j<3?-330:330,py=((j%3)-1)*134
         c.setLineDash([12,10]);line(px,py,0,0,ink,9);c.setLineDash([])
         const u=phase(j*.85,7+j*.85)
         line(px,py,px*(1-u),py*(1-u),route.color,7)
         oval(px*(1-u),py*(1-u),12,12,paper)
         badge(px,py,.79,route.title,route.color)
       })
       bag(0,0,.52)
     })
     return
   }
   if(crew){
     const {route,ids}=crew,loc=route.key,go=s.stage
     const turn=t+16*go
     const u=go?(loc==='Mill'?phase(6,14):phase(1,13)):0
     const px=W*(.252+.487*u),y=737,scale=min(.94,W/928)
     if(!front){
       sky(false,loc==='Light')
       if(loc!=='Rapids')sand(false)
       if(loc==='Pine'){
         for(let j=0;j<15;j++)pine(W*j/14,610,.5+.68*abs(sin(j)),j%2?'#20383c':'#326156')
         for(let i=0;i<2;i++){
           line(0,282+i*82,W,441+i*82,ink,7)
           line(0,279+i*82,W,438+i*82,paper,2)
         }
       }
       if(loc==='Cave'){
         box(0,0,W,900,grad(0,900,'#0e1229','#533766','#171726'))
         for(let j=0;j<3;j++){
           const tx=W*(.175+j*.325)
           at(tx,590,min(1,W/1070),()=>{
             path('M-169 0V-174L-95 -300L36 -341L161 -243V0Z','#201831',9)
             path('M-119 0V-149L-66 -231L37 -258L116 -182V0Z',j===0?'#266477':'#0e1020')
             if(!j)glow(0,-135,146+51*sin(t*4),mint)
             for(let i=0;i<4;i++)path('M'+(-120+i*73)+' -287l22 86 25 -90Z','#614878')
           })
         }
         for(let j=0;j<44;j++)oval(W*(j*.618%1),335+(j*97)%295,3,5,j%2?mint:route.color)
       }
       if(loc==='Mill'){
         path('M'+W*.5+' 318L'+W*.69+' 161L'+W*.89+' 318Z','#a5382c',9)
         box(W*.533,316,W*.325,337,'#783f36',8)
         for(let j=0;j<10;j++)wood(W*.695,316+j*34,W*.33,0,36)
         box(W*.637,399,W*.19,253,ink)
         for(let j=0;j<7;j++)wood(W*.732,413+j*34-199*ease(20,25,turn),W*.19,0,36)
         if(turn>=19){
           const tail=phase(3,5)
           box(W*.444,333,56*z,342*tail,'#67d6d3')
           for(let j=0;j<20;j++){
             const px=W*.444+(j%8)*7*z
             line(px,333,px,333+tail*(313+35*sin(t*3+j)),j%2?mint:'#3e9dba',6*z)
             oval(px,664,30*z,tail*(19+8*sin(j+t*4)),paper)
           }
         }
         wheel(W*.505,506,z,max(0,turn-19)*.89)
         for(let j=0;j<2;j++)box(W*(.155+.178*j),742,W*.137,22,j?red:mint,9)
       }
       if(loc==='Rapids'){
         for(let j=0;j<46;j++){
           const tx=W*(1-(j*.618+turn*.22)%1),ty=492+j*79%379
           line(tx,ty,tx+44*z,ty,'#cbfcef8c',5)
         }
         for(let j=0;j<3;j++){
           const tx=W*(.41+j*.16),ty=660+86*cos(j*PI)
           oval(tx,ty,29*z,35*z,red);oval(tx,ty-7*z,30*z,9*z,paper)
         }
       }
       if(loc==='Rail'){
         rail(766);rail(590)
         line(W*.46,768,W*.82,590,ink,12)
         at(W*.69,563,z,()=>{wood(0,-61,124,PI/2,17);oval(0,-123,21,21,red)},mix(-.58,.65,ease(17,21,turn)))
       }
       if(loc==='Light'){
         at(W*.85,323,z,()=>{
           path('M-29 0H29L62 341H-62Z',paper,6)
           for(let i=0;i<3;i++)path('M-'+(36+i*9)+' '+(72+i*88)+'h'+(72+i*18)+'l4 45h-'+(80+i*18)+'Z',red)
           box(-53,-46,106,82,ink)
           box(-41,-37,82,60,gold)
           path('M-66 -46L0 -107L66 -46Z',red,6)
           glow(0,0,165,paper)
         })
         at(W*.09,332,z,()=>{
           box(-61,0,122,282,ink)
           oval(0,0,78,78,ink);oval(0,0,66,66,paper)
           line(0,0,0,-53,ink,8);line(0,0,41,12,ink,8)
         })
         const pts=[[.85,323],[.69,535],[.44,320],[.29,565],[.09,332]]
         for(let j=1;j<=4;j++){
           const [a,b]=pts[j-1],[d,e]=pts[j],v=ease(13+2.5*j,15+2.5*j,turn)
           if(j<4)wood(W*d,(e+629)/2,629-e,PI/2,13*z)
           if(j<4)at(W*d,e,z,()=>{
             box(-58,-9,116,19,ink);box(-53,-8,106,11,mint)
           },.92*(1-v)+j*.17)
           line(W*a,b,mix(W*a,W*d,v),mix(b,e,v),paper,8*z)
           if(v)glow(W*d,e,79*z,gold)
         }
       }
     }
     const raft=loc==='Rapids',car=loc==='Rail'
     const deck=raft?704+45*sin(4*PI*u)+7*sin(t*3):car?747:y
     if(!front)ids.forEach((id,i)=>{
       const width=min(132,W*.107),off=(i-(ids.length-1)/2)*width
       let tx=loc==='Cave'?W-px+off:px+off,ty=deck,h=min(291,W*.21),lean=sin(t*3+i)*3
       if(loc==='Pine'){
         const f=go?phase(1+.26*i,11+.26*i):0
         tx=W*(.075+i*.106+.528*f)
         const top=282+159*tx/W+82*(i%2)
         wheel(tx,top,.122*z,turn*4)
         line(tx,top,tx,top+55*z,ink,7*z)
         line(tx,top,tx+23*z,top+17*z,red,8*z)
         h=min(h,245)
         ty=top+49*z+h
         lean=-sin(f*PI)*17
       }else if(raft)lean=9*sin(4*PI*u)
       else if(car)ty-=32*z
       else ty-=49*abs(sin(i+u*10))*sin(PI*u)
       stand(id,tx,ty,h,raft||car||loc==='Pine'?0:sin(PI*u),lean,!raft&&!car&&loc!=='Pine')
     })
     if(front){
       if(raft){
         for(let i=0;i<3;i++)wood(px,deck+13+i*14,483*scale,0,24*scale)
         for(let j=0;j<22;j++)oval(px+231*scale*sin(j),deck+45+10*cos(t*5+j),19*z,7*z,paper)
       }
       if(car){
         trolley(px,deck,scale*1.65,u*42)
         if(go){
           for(let j=0;j<24;j++){
             const f=(t*2+j*.712)%1
             line(px-(123+130*f)*scale,deck-51*scale*abs(sin(PI*f+j)),px-(106+130*f)*scale,deck-39*scale*abs(sin(PI*f+j)),gold,4*z)
           }
           const left=W*mix(1.4,-.78,phase(7,12))
           at(left,0,z,()=>{
             path('M0 0H660V900H586V504Q330 298 74 504V900H0Z','#282033',8)
             for(let j=0;j<6;j++)box(9+j*114,336,72,29,'#604252',4)
           })
         }
       }
       if(go&&t>=12)badge(x,771,z,'JEL BEKAPCSOLVA',route.color)
     }
     return
   }

   if(['meet','lift','catch'].includes(key)){
     const meet=key==='meet',take=key==='catch'
     const open=meet?0:take?1:phase(1,6)
     const run=take?phase(7,16):0
     const bx=x+W*.32*run,by=take?565+36*run+6*sin(9*t):340+225*phase(6,15)
     if(!front){
       sky(false,true);sand(false)
       for(let j=0;j<20;j++)pine(W*j/19,604,.38+.43*abs(sin(j*63)),'#173139')
       at(x,377,z,()=>{
         path('M-159 304L-121 -128H121L159 304Z','#523037',7)
         for(let j=0;j<13;j++)wood(0,-96+j*31,258+4*j,0,29)
         path('M-192 -110L0 -310L192 -110Z','#ac3722',9)
         path('M-194 -116L0 -319L194 -116','transparent',12)
         oval(0,0,119,119,ink)
         for(const d of [-1,1])at(d*125*open,0,1,()=>{
           c.save();c.beginPath();c.rect(d<0?-112:0,-112,112,224);c.clip()
           oval(0,0,112,112,gold);oval(0,0,102,102,paper)
           for(let j=0;j<12;j++)at(0,0,1,()=>box(-4,-99,8,15,ink),j*PI/6)
           line(0,0,53,-23,ink,9);line(0,0,77*sin(t),-77*cos(t),red,6);c.restore()
         })
         for(let j=0;j<6;j++){
           const px=(j-2.5)*43,on=!meet||t>1.55*j
           oval(px,142,21,21,ink);oval(px,142,15,15,on?mint:'#702d36')
           if(on)glow(px,142,42,mint)
         }
       })
       if(meet){
         s.crews.forEach(({ids},j)=>ids.forEach((id,i)=>{
           const f=phase(1.55*j-2,1.55*j)
           const lane=i*.089
           stand(id,W*mix(j%2?-1:2,.5+(j%2?1:-1)*(.096+(floor(j/2)*4+i)*.033),f),
             639+65*floor(j/2)+lane*34,min(178,W*.097),sin(PI*f))
         }))
       }else ids.forEach((id,j)=>{
         const px=[.16,.33,.67,.84][j]
         stand(id,W*mix(px,j===0?.465+.3*run:px+.09*run,take?phase(0,4):0),697+26*(j%2),min(335,W*.24),take?sin(PI*phase(0,5))+.8*run:0)
       })
     }else if(!meet&&open>.6){
       if(!take||t<4)line(x,327,x,by-32*z,gold,6*z)
       bag(bx,by,.52*z,.12*sin(t*4))
     }
     return
   }
   if(['cart','fork','pier'].includes(key)){
     const fork=key==='fork',jetty=key==='pier',go=phase(0,jetty?10:16)
     const px=W*(jetty?mix(.01,.63,1-(1-go)**2):fork?mix(-.12,.98,go):.22+.7*go),hit=jetty?phase(10,15):0
     const y=fork?596+146*phase(9,14):733
     if(!front){
       if(jetty)dock()
       else{
         sky(false,true);sand(false)
         for(let j=0;j<32;j++)pine(W*((j/32-t*.072+2)%1),607,.42+.57*abs(sin(j*7)),'#132f36')
       }
       if(fork){
         box(0,615,W,13,ink)
         line(x,615,W*.78,760,gold,16)
         box(W*.78,753,W*.22,14,ink)
         const a=mix(-.47,.53,phase(8,10))
         wood(x+sin(a)*66*z,613-66*z*cos(a),132*z,a-PI/2,16*z)
         oval(x+sin(a)*132*z,613-132*z*cos(a),27*z,27*z,red)
       }else rail(y+17*z)
       if(jetty){
         box(W*.72,544,33*z,222,ink);box(W*.72-12*z,567,53*z,129,red)
       }
       ids.forEach((id,j)=>{
         const stride=jetty?1-go:.94
         const tx=jetty?[.81,.92,.4,.21][j]:fork?[.42,.78,.18,.28][j]+go*.045:.09+j*.154+go*.25
         stand(id,tx*W,634+23*(j%2),min(306,W*.283),stride,6*stride)
       })
     }else{
       const f=key==='cart'?phase(0,9):1
       const bx=px+W*.24*hit,by=y-183*z-312*sin(hit*PI*.72)
       if(f<1)line(W*(.09+.25*go),555,px,by,gold,6*z)
       bag(bx,by,.51*z,hit*PI*2)
       trolley(px,y,z,go*36)
       for(let j=0;j<19;j++){
         const f=(t*2+j*.71)%1
         oval(px-z*(70+f*131),y+z*(4-58*sin(f*PI)*sin(j)),4*z,3*z,j%2?gold:paper)
       }
     }
     return
   }
   if(key==='swing'){
     const anchor=W*.66,theta=sin(1.1*t)*.79,px=anchor+sin(theta)*W*.277,py=236+411*cos(theta)
     if(!front){
       wood(W*.24,734,W*.53,0,79)
       box(W*.27,707,19*z,33,red)
       wood(W*.39,428,550,-PI/2,47*z);wood(W*.48,209,W*.45,0,48*z)
       wheel(anchor,210,.32*z,theta)
       line(anchor,222,px,py,gold,7*z)
       line(anchor,222,W*(.33+.36*(1-phase(6,12))),676,gold,7*z)
       lineUp(ids,702,min(298,W*.226),.335,0,.24)
       bag(px,py,z*.63,-theta)
     }
     return
   }
   if(key==='rope'||key==='count'){
     const replay=key==='count',snap=replay?phase(6.7,8):phase(16,16.75)
     if(!front){
       dock()
       for(let j=0;j<7;j++)wood(x,398+27*j,W+12,0,29)
       s.runners.forEach(({id},j)=>{
         const end=j<14?4+10*j/13:16.5+(j-14)*.34
         const u=replay?phase(.1,6):phase(end-7,end)
         const miss=j>=14,py=miss?811:482+163*floor(j/7)
         const tx=.097+.124*(j%7)+(j>=7?.047:0)
         stand(id,W*(miss?.106+.112*(j-14):tx),py+(1-u)*(miss?212:345),min(miss?162:181,W*.199),
           u<1?1:0,u<1?7:miss?-7:0)
       })
     }else{
       for(let row=0;row<2;row++){
         const y=482+163*row-min(181,W*.199)*.44
         line(W*.08,y,W*.918,y,gold,8*z)
         line(W*.918,y,W*.944,509,gold,8*z)
       }
       const y=509+417*snap
       if(!snap)line(W*.944,509,W*.944,y+51*z,gold,8*z)
       if(!replay)bag(W*.933,y+77*z,.34*z,snap*PI)
       if(snap)badge(x,310,z,replay?'14 / 22':'ELSZAKADT!')
     }
     return
   }
   if(key==='sink'){
     if(front)return
     box(0,0,W,900,grad(0,900,'#359f99','#0d4867','#030f24'))
     for(let j=0;j<16;j++){
       const px=W*(j/15+.06*sin(j+t*.34))
       path('M'+px+' 0l44 0 -231 869Z','#bbffff0c')
       oval(px,4,91,9+4*sin(t*2+j),'#95fafa85')
     }
     for(let j=0;j<68;j++){
       const v=(j*.172+t*.083)%1,px=x+W*.246*sin(j*15)+23*cos(t+j)
       oval(px,900*(1-v),8*z,10*z,'#b3fff73e');oval(px-2*z,900*(1-v)-4*z,2*z,2*z,paper)
     }
     const f=phase(0,15)
     bag(x+sin(t*.72)*W*.11,178+771*f,z*(1.22-f),t*.48)
     for(let j=0;j<60;j++){
       const px=j/59*W,high=(.2+abs(sin(j*11)))*156
       path('M'+px+' 911q-14 -52 '+(sin(t+j)*24)+' -'+high+'l22 '+high+'Z','#061625')
     }
     box(0,0,W,900,'rgba(0,7,24,'+.84*phase(10,16)+')')
     return
   }
   if(key==='invites'||key==='part'){
     if(!front){
       dock()
       if(key==='part')ids.forEach((id,i)=>{
         const home=i>=14,f=phase(6,17),px=home?.675+(i%4)*.078:.068+(i%7)*.078
         stand(id,W*(px+f*(home?.33:-.2)),580+(home?floor((i-14)/4):floor(i/7))*145-90*f,
           min(W*.155,251)*(1-f*.47),f>0?1:0)
       })
       else ids.forEach((id,i)=>stand(id,W*(.107+.131*i),700-102*(1-phase(i<4?0:4,i<4?3:7)),
         min(W*.229,316),sin(phase(i<4?0:4,i<4?3:7)*PI)))
     }else if(key==='invites')ids.forEach((id,i)=>{
       const f=phase(i<4?.62*i:4+.65*(i-4),i<4?.62*i+.56:4.56+.65*(i-4))
       if(f)at(W*(.107+.131*i),726,min(1,W/1420)*f,()=>{
         box(-87,-35,174,70,ink,9);box(-82,-30,164,60,gold,6)
         label('★ '+(i+1+s.page*7)+' ★',0,-7,19,'#9b361c')
         label(name(id),0,20,min(24,222/name(id).length),ink)
       },-.044)
     })
     return
   }

   if(front){
     if(!still&&trailer.includes(key)){
       // Studio reel edges and a diagonal shutter keyed to the cut, even after seeking.
       for(const y of [0,866]){
         box(0,y,W,34,'#0e1020')
         for(let j=0;j<W/60+1;j++)box(j*60-(t*88%60),y+9,26,15,'#51424e',3)
       }
       if(t<.5){
         const q=W*(1-phase(0,.5))
         path('M0 0H'+(q+116)+'L'+(q-126)+' 900H0Z','#0e1020')
         line(q+116,0,q-126,900,gold,11*z)
       }
     }
     return
   }
   if(key==='west'){
     sky(false,true)
     box(0,566,W,345,grad(566,910,'#ffc460','#c44e2e','#5d283d'))
     for(let j=0;j<3;j++)at(x+(j-1)*W*.39,597,min(W/1120,1.35),()=>{
       const color=['#a65338','#954128','#33797b'][j]
       box(-204,-301,408,316,ink)
       for(let i=0;i<16;i++)box(-198,-298+i*19,396,17,color)
       box(-221,-331,442,44,ink);box(-219,-326,438,21,'#ffd57c')
       box(-178,-367,356,72,ink,8)
       label(['HOTEL','★ SALOON ★','BANK'][j],0,-315,46,paper)
       box(-73,-202,146,209,ink)
       for(const side of [-1,1]){
         box(134*side-43,-175,86,121,ink)
         for(let i=0;i<4;i++)box(134*side-34+37*(i%2),-167+55*floor(i/2),30,48,'#ffc153')
         const f=1-.92*phase(1,3)+.77*sin(t*4)*phase(3,5)*.49
         box(side*73,-147,-side*68*f,115,'#b66936')
         for(let i=0;i<6;i++)box(side*73,-139+i*17,-side*68*f,6,'#80422c')
       }
       wood(0,15,444,0,29)
     })
     ids.forEach((id,j)=>stand(id,W*(.29+j*.21),739-63*sin(phase(5+j*.4,6.6+j*.4)*PI),sz*.85,0,-6*sin(t)))
     at(W*(1.12-1.3*phase(2,10)),769-53*abs(sin(t*4)),z*.83,()=>{
       for(let i=0;i<24;i++)at(0,0,1,()=>path('M-80 17Q-5 -107 65 -9L87 -18L50 3Q12 -93 -80 17','#582a23'),i*2.39)
     },-t*3)
     return
   }
   box(0,0,W,900,grad(0,900,'#070d28','#392963','#e36a4c','#261e3e'))
   for(let j=0;j<160;j++)oval(j*117.79%W,13+(j*73%564),1+j%3,1+j%3,'#fffada99')
   if(key==='orbit'){
     for(let j=0;j<3;j++){
       const px=W*(.14+j*.32),py=293+47*sin(j+t*.36),k=z*(1.35-.41*j)
       glow(px,py,126*k,mint)
       oval(px,py,72*k,72*k,grad(py-72*k,py+72*k,paper,mint,'#18316e'))
       oval(px+20*k,py-26*k,16*k,13*k,'#51839d70')
     }
     oval(x,928,W*.87,360,'#a070ad')
     for(let j=0;j<26;j++){
       const px=W*(j*.61%1),py=658+14*j
       oval(px,py,71*z,17*z,'#dab0d6');oval(px,py-5,66*z,15*z,'#613f76')
     }
     const u=phase(1,8),px=W*(.15+.65*u)
     path('M'+px+' 302l'+206*z+' 468h-'+412*z+'Z','#98fff65e')
     at(px,313+sin(t*3)*11,z,()=>{
       glow(0,20,137,mint);oval(0,0,82,62,mint)
       oval(0,6,171,45,ink);oval(0,0,164,39,'#7983b4')
       for(let j=-3;j<=3;j++)oval(41*j,8,11,10,(floor(6*t)+j)%3?mint:gold)
     })
     ids.forEach((id,i)=>{
       const f=phase(1+i,5+i)
       stand(id,W*(.18+i*.21),760-f*(115+64*sin(t+i)),sz*.78,0,23*f*sin(t+i),false)
     })
     return
   }
   for(const side of [-1,1]){
     const px=x+side*W*.41
     path('M'+px+' 706L'+(x+W*.43*sin(t*.71+side))+' 0h'+side*W*.15+'Z','#fff2bc42')
     glow(px,653,182,gold)
   }
   for(let j=0;j<29;j++){
     const y=441+136*sin(j*314.15+1.6*j)
     box(j*W/28,y,W/24,383,'#17152a')
     for(let i=0;i<9;i++)if((i+j)%3)box(j*W/28+6,y+i*27+13,W/45,9,'#fe976e90')
   }
   box(0,613,W,300,grad(613,913,'#361d3b','#100f23'))
   if(key==='gate'){
     const f=phase(2,10)
     for(const side of [-1,1]){
       const px=x+side*W*.38
       wood(px,460,440,PI/2,58*z)
       at(x+side*W*.385*f,298,1,()=>{
         box(0,9,side*W*.38,329,'#141829ae')
         for(let i=0;i<14;i++)box(side*i*W*.027,10,9*z,331,ink)
         for(let j=0;j<3;j++)box(0,42+j*139,side*W*.38,9,ink)
       })
       glow(px,263,112,gold);oval(px,263,19*z,19*z,paper)
     }
     badge(x,277,z*1.35,'STÚDIÓ  01')
     ids.forEach((id,j)=>stand(id,W*(.5+(j%7-3)*(.118-.039*f)),754+103*floor(j/7)-f*158,
       min(221,W*.164)*(1-.26*f),sin(PI*f)))
     return
   }
   const end=key==='end'
   if(!end&&t<8){
     at(x,532,z*(.82+.25*phase(0,6)),()=>{
       box(-264,-149,528,314,ink,14)
       box(-256,-74,512,232,'#182230',6)
       label('27   /   01',0,39,85,paper);label('WAWANAKWA',0,105,38,gold)
       for(let j=0;j<2;j++)at(-257,-141,1,()=>{
         box(0,-62,514,62,ink)
         for(let i=0;i<6;i++)path('M'+(i*85+5)+' -55h39l35 49h-39Z',paper)
       },j?-.33*(1-phase(4.83,5.08)):0)
     },-.08)
     box(0,0,W,900,'rgba(255,244,213,'+max(0,1-abs(t-5.08)*3)+')')
     return
   }
   const f=end?1:phase(12,12.48)
   if(f)for(let i=0;i<88;i++){
     const a=i*2.4,r=(end?i/88:((t-12)*.54+i*.085)%1)
     at(x+W*.57*r*sin(a),488+525*r*cos(a),z,()=>box(-6,-12,12,24,i%3?gold:red),a+t*4)
   }
   at(x,end?250:488,min(1.43,W/934)*(end?1:.8+.2*phase(8,9)),()=>{
     c.font='99px Sim';c.textAlign='center';c.lineWidth=19;c.strokeStyle=ink
     c.strokeText('TOTÁL DRÁMA',0,0);label('TOTÁL DRÁMA',0,0,99,paper)
     if(f)at(0,89,f*(1+.12*sin(PI*f)),()=>{
       path('M-342 -67H342L302 8L342 88H-342L-302 8Z','#e93821',10)
       label('AKCIÓ',0,61,144,ink);label('AKCIÓ',0,51,144,'#ffec92')
       for(const side of [-1,1])glow(303*side,-53,60,gold)
     })
   },-.065)
   if(end)crowd(ids,688,.79)
 }
 function hud(s,t,score){
   let text=''
   if(s.caseCut==='boat')text='22 / 22  •  ÚJRA A SZIGETEN'
   if(s.crew)text=s.crew.route.title+'  •  '+s.crew.ids.map(name).join(' · ')
   if(s.caseCut==='meet')text=min(6,1+floor(t/1.55))+' / 6  •  KAPCSOLÓ'
   if(s.caseCut==='invites')text='MEGHÍVÓK  •  '+(s.page*7+1)+'–'+(s.page*7+7)
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index){
   el('journal').innerHTML='<h3>A hajsza naplója</h3>'+shots.slice(0,index+1).map((s,i)=>
     '<button data-cut="'+i+'"><span>'+esc(s.chapter)+'</span><strong>▶</strong></button>').reverse().join('')
 }
 function digest(sh,limit,jump){
   const seen=sh.shots.slice(0,limit+1)
   const guests=seen.flatMap((s,i)=>s.caseCut==='invites'?s.people.slice(0,i===limit&&elapsed<4?4:7):[])
   const meet=seen.find(s=>s.caseCut==='meet')
   const finish=seen.some(s=>s.caseCut==='invites')
   const results=meet&&finish?'<div class="paper digest">'+menuArt('trials')+'<div><small>Az egymilliós hajsza</small>Elsőként ért az óratoronyhoz <b>'+meet.crews[0].ids.map(person).join(' · ')+'</b>. A táska a tóba esett, a milliót senki sem vitte haza. Az évad győztese továbbra is <b>'+person(sh.before[0])+'</b>.</div></div>':''
   const roster=guests.length?'<div class="paper caseList"><h3>Meghívottak a következő évadra</h3><div>'+guests.map(id=>
     '<span>'+avatar(catalog.cast[id])+person(id)+'</span>').join('')+'</div></div>':''
   return results+roster+'<div class="paper caseList"><h3>A hajsza pillanatai</h3>'+seen.map((s,i)=>
     '<div class="moment"><div><b>'+esc(s.chapter)+'</b><p>'+esc(s.text)+'</p></div>'+jump(26,i,'Megnézem')+'</div>').reverse().join('')+'</div>'
 }
 return {section,backdrop,paint,hud,journal,digest}
})()
