// The resort is built in stage coordinates so the camera can move the set,
// live Sim rig and foreground props together. Every cue is seekable.
const hotelFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const ink='#23192d',cream='#fff0c4',teal='#087d7e',mint='#78ffdf',coral='#f35042',gold='#ffbc4c'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let W,k,c,t,small,stage,speaker,source
 function stand(id,x,y,h,walk=0,tilt=0,shade=true){
   const el=stage.cast.get(id)
   el.hidden=false
   const active=id===speaker
   if(active)source=x
   el.classList.toggle('speaks',active)
   el.style.zIndex=Math.round(y)
   place(el,k*x,k*y,k*h,tilt+1.6*sin(t*2.7+x*.012),walk*14)
   stride(el,t*10+x*.002,walk,0,(active?.87:.42)*sin(t*3+x))
   if(shade)oval(x,y,h*.226,h*.037,'#2d173774')
 }
 function lantern(x,y,z,on=true){
   at(x,y,z,()=>{
     box(-23,-62,46,61,ink,8)
     box(-16,-54,32,48,on?gold:'#293740',5)
     path('M-29 -58L0 -80L29 -58Z',teal,4)
     if(on){glow(0,-29,68,'#ffa024');oval(0,-28,8,18+sin(t*5+x)*3,cream)}
   })
 }
 function bistro(y){
   for(let j=0;j<23;j++){
     const x=W*j/22,a=y+90*sin(j/22*PI)
     if(j<22)line(x,a,x+W/22,y+90*sin((j+1)/22*PI),ink,5)
     line(x,a,x,a+14,ink,6)
     glow(x,a+20,36,'#ffb635');oval(x,a+22,7,10,cream)
   }
 }
 function parasol(x,y,z){
   at(x,y,z,()=>{
     box(-7,-285,14,285,'#502f38')
     box(-5,-285,4,284,'#ffd7a0')
     oval(0,-311,10,12,gold)
     for(let j=0;j<6;j++){
       const a=-189+63*j
       path('M0 -309 Q'+a*.64+' -299 '+a+' -228 q31 26 63 0Q'+(a+63)*.64+' -299 0 -309',j%2?cream:coral,3)
     }
   },-.08+.023*sin(t*1.6))
 }
 function lodge(x,y,z,night){
   at(x,y,z,()=>{
     const glass=night?'#ffd27a':'#64c3c0'
     box(-620,-297,1240,301,ink,8)
     box(-611,-292,1222,290,night?'#92505a':'#ee975d')
     for(let i=-6;i<=6;i++){
       const x=94*i
       for(const y of [-260,-124]){
         box(x-35,y,70,102,ink,15)
         box(x-28,y+6,56,85,glass,11)
         box(x-3,y+6,6,92,ink);box(x-30,y+39,60,6,ink)
         if(night)glow(x,y+47,63,gold)
         else path('M'+(x-28)+' '+(y+76)+'l56 -56v14l-56 56Z','#fcffdf66')
       }
     }
     box(-640,-154,1280,17,ink)
     for(let j=-33;j<=33;j++)box(j*19,-193,6,43,cream)
     box(-638,-200,1276,9,cream)
     path('M-675 -285L-556 -360H556L675 -285Z','#106767',9)
     box(-666,-285,1332,12,gold)
     for(const side of [-1,1]){
       box(side*148-10,-311,20,311,ink)
       box(side*148-5,-297,10,285,cream)
     }
     path('M-185 -278L0 -440L185 -278Z','#0a4b4e',11)
     path('M-144 -290L0 -411L144 -290Z','#117d79')
     label('★',0,-326,62,gold)
     box(-214,-277,428,66,ink,15);box(-208,-271,416,54,teal,10)
     label('HOTEL    LAGÚNA',0,-228,39,cream)
     box(-116,-180,232,180,ink,28)
     for(const side of [-1,1]){
       box(side*52-48,-167,96,162,glass,9)
       lantern(side*133,-78,.84)
     }
     for(let j=0;j<14;j++){
       const col=j%2?cream:coral
       box(-132+j*19,-191,20,45,col,5)
       oval(-122+j*19,-149,10,9,col)
     }
   })
 }
 function water(y){
   box(0,y,W,910-y,grad(y,920,'#70eddb','#087ea6'))
   for(let j=0;j<65;j++)box((j*193%W)+18*sin(t*1.6+j),y+9+((j*37)%(902-y)),12+j%7*9,3,'#ecffff70',3)
 }
 function deck(y){
   box(0,y,W,910-y,grad(y,920,'#e6a962','#78384a'))
   for(let j=0;j<10;j++){
     const a=y+j*26+j*j*2
     box(0,a,W,5,'#5e3032');box(0,a+5,W,2,'#ffdb93')
     for(let i=0;i<8;i++)oval((i+.4)*W/8,a+11,3,3,'#763f37')
   }
 }
 function shore(s){
   if(s.hotelCut==='bar'||s.hotelCut==='game')return interior(s.hotelCut==='game')
   const night=s.hotelCut==='welcome',evening=night||['group','screen','tie','lot'].includes(s.hotelCut)
   for(let j=0;j<14;j++)pine(j*W/13,505,.5+.36*sin(1+j*9),evening?'#172938':'#174644')
   lodge(W*.5,511,min(.95,W/1310),night)
   deck(502)
   parasol(W*.106,565,min(1.43,W/690))
   parasol(W*.898,551,min(1.04,W/850))
   if(evening)bistro(44)
 }
 function launch(s,front){
   const night=s.hotelCut==='welcome',z=min(1,W/1000)
   const slide=ease(.05,3.8,t),arrive=ease(4,7,t)
   const x=mix(-175*z,W*.23,slide),y=722+6*sin(3*t)
   if(!front){
     shore(s)
     water(594)
     deck(743)
     for(let j=0;j<4;j++)lantern(j*W*.31+W*.033,753,.86,night)
     stand(s.people[0],mix(x,W*.36,arrive),mix(y+18,804,arrive)-sin(PI*arrive)*83,min(413,W*.41)*(.82+.18*arrive),sin(PI*arrive))
     stand(s.people[1],W*.64,782,min(399,W*.4))
     stand(s.people[2],W*.84,763,min(362,W*.39))
     return
   }
   if(t>11)return
   at(x-(x+270*z)*ease(5.6,10.8,t),y,z,()=>{
     for(let i=1;i<=6;i++)box(-170-i*25,33+sin(i+t*6)*8,37,5,cream,3)
     path('M-207 -64L224 -85L150 30Q90 62 -152 41Z',cream,8)
     path('M-197 -47L205 -67L193 -48L-190 -23Z',coral)
     path('M-171 10L160 -2L148 29Q54 54 -150 36Z',teal)
     for(const j of [-1,1]){oval(j*117,-21,34,34,ink);oval(j*117,-21,27,27,coral);oval(j*117,-21,14,14,cream)}
     label('LAGÚNA',0,-3,26,ink)
   })
 }
 function interior(game){
   const z=min(1,W/1050)
   box(0,0,W,100,ink)
   for(let j=0;j<20;j++){
     const x=j*W/20
     box(x,0,W/20-3,93,game?'#543043':'#96412d')
     if(j%2===0)path('M'+x+' 80l'+W/40+' 56l'+W/40+' -56Z',j%4?gold:coral,3)
   }
   for(const side of [-1,1]){
     const x=side<0?0:W*.735
     box(x,89,W*.265,530,ink)
     box(x+5,95,W*.265-10,514,game?'#284260':'#2e8b89')
     box(x+11,102,W*.265-22,492,game?'#192439':'#154950')
     for(let j=0;j<4;j++){
       const y=197+j*105
       box(x,y,W*.265,12,'#bb6441')
       box(x,y,W*.265,4,gold)
       for(let i=1;i<=5;i++){
         const a=x+i*W*.044
         at(a,y,min(z,W/1690),()=>{
           if(game){
             if(i===2||i===4){
               oval(0,-38,37,37,cream)
               for(let m=0;m<5;m++)at(0,-38,1,()=>path('M-7 -26L0 -35L7 -26L4 -17H-4Z',ink),m*PI*.4)
               oval(0,-38,11,11,ink)
             }else{
               box(-21,-13,42,13,'#78483f');box(-6,-46,12,35,gold)
               for(const a of [-1,1]){oval(a*26,-58,11,16,gold);oval(a*26,-58,7,10,ink)}
               path('M-24 -78H24Q22 -30 0 -29Q-22 -30 -24 -78Z',gold)
               box(-19,-76,5,21,cream)
             }
           }else{
             const col=[coral,gold,'#a2db4b'][j%3]
             box(-21,-54,42,54,col,8);box(-22,-61,44,12,cream,3)
             box(-17,-42,34,32,cream,6);oval(0,-25,9,10,col)
             line(-2,-33,6,-39,teal,4)
           }
         })
       }
     }
   }
   for(let i=1;i<=3;i++)box(W*(.26+i*.12),95,13,425,'#542b25')
   box(W*.26,313,W*.48,15,'#703432')
   if(game){
     monitor(W*.5,474,min(420,W*.36),257*z)
     if(t>19.65){
       const face=stage.querySelector('.hotelGuest')
       if(face?.naturalWidth){
         const h=227*z
         c.drawImage(face,W*.5-h*.5,457-h,h,h)
       }
       if(t<20.35)for(let j=0;j<60;j++)box(W*.5-min(190,W*.16),461-4*j*z,min(380,W*.32),3*z,sin(j*t)>0?'#394054':'#a7c6c6')
     }else label('★   1   :   1   ★',W*.5,480-110*z,47*z,mint)
   }else{
     for(let j=0;j<17;j++){
       box(W*(.255+j*.029),91,W*.03,78,j%2?coral:cream)
       oval(W*(.27+j*.029),167,W*.015,21,j%2?coral:cream)
     }
   }
   deck(516)
   for(const side of [-1,1]){
     const x=W*(.5+side*.169)
     line(x,87,x,190,ink,7)
     glow(x,216,118,gold)
     oval(x,209,22,22,cream)
     path('M'+(x-51)+' 211l31 -49h40l31 49Z',game?coral:teal,5)
   }
 }
 function gameTable(){
   const z=min(1,W/1140)
   at(W/2,840,z,()=>{
     for(const x of [-333,333])box(x,-92,25,120,ink)
     box(-412,-186,824,133,ink,12)
     box(-400,-180,800,102,'#23926c')
     box(-413,-82,826,53,'#9b4332',9)
     for(let i=0;i<10;i++){
       const x=(i-4.5)*75
       line(x,-199,x,-64,cream,5)
       for(let j=0;j<3;j++)box(x-9,-179+j*30+sin(i+t*4)*10,18,26,i%2?coral:gold,5)
     }
     oval(223*sin(t*2.7),-130+25*cos(9*t),12,12,cream)
     label('LAGÚNA   ★   KLUB',0,-41,29,cream)
   })
 }
 function buffet(){
   at(W*.5,865,min(1.3,W/1030),()=>{
     box(-395,-105,790,145,ink,12);box(-389,-97,778,134,teal,8)
     box(-413,-113,826,22,cream,9)
     for(let j=-4;j<=4;j++){
       const x=j*86
       if(j%2){
         path('M'+(x-21)+' -174l8 60h26l8 -60Z',j===1?coral:gold,4)
         line(x,-139,x+12,-196,cream,4);oval(x-14,-174,14,14,'#aedf53')
       }else{
         for(let m=-1;m<=1;m++)oval(x+m*26,-132,18,18,m?coral:gold)
         oval(x,-161,16,16,'#b1ce43')
         box(x-43,-120,86,11,cream,5)
       }
     }
   })
 }
 function gathering(s,front){
   const all=s.hotelCut==='group',pool=s.hotelCut==='pool'
   if(front){
     if(pool){
       water(756)
       at(W*(.27+.045*sin(t*.71)),805,1,()=>{
         oval(0,0,89,29,coral);oval(0,0,49,12,'#288eb0')
         line(-24,-21,18,-98,ink,10);oval(19,-96,12,19,ink)
       },sin(t)*.12)
     }
     if(s.hotelCut==='bar')buffet()
     if(s.hotelCut==='game')gameTable()
     return
   }
   shore(s)
   const z=small?.74:1
   if(all){
     stand('host',W*.415,585,283*z)
     stand('guide',W*.585,585,284*z)
   }
   s.people.forEach((id,j)=>{
     if(all){
       const back=j<9,index=back?j:j-9
       const step=ease(j*.09,2+j*.09,t)
       stand(id,W*((index+.5)/(back?9:8)),mix(570,back?684:817,step),min(back?189:235,W*(back?.235:.27)),sin(PI*step))
     }else{
       const u=(j+.5)/s.people.length
       const come=ease(.08*j,1.9+.08*j,t)
       const h=min(415,W*.37)*(1+.072*Number(speaker===id))
       stand(id,W*(u+.045*(u-.5)*(1-come)),mix(603,(pool?725:754)+24*sin(PI*u),come),h*(.76+.24*come),sin(PI*come),id===speaker?-3:1)
     }
   })
 }
 function monitor(x,y,w,h){
   box(x-w/2-9,y-h-8,w+18,h+18,ink,23)
   box(x-w/2,y-h,w,h,teal,18)
   box(x-w/2+13,y-h+13,w-26,h-26,grad(y-h,y,'#2c5358','#0e1931'),12)
   for(let j=0;j<h-30;j+=9)box(x-w/2+15,y-h+15+j,w-30,2,'#acfff536')
   oval(x+w/2-27,y-27,6,6,coral)
 }
 function broadcast(s,front){
   const archive=s.hotelCut==='tape',z=small?.7:1
   const x=W*.5,w=min(W*.47,620)
   if(!front){
     if(archive){
       if(t>=4&&t<8){
         source=W*.46
         const id=s.people[0],member=sim(id),image=stage.cast.get(id).querySelector('img')
         const ship=.45+.036*(t-4)
         lake.draw(el('set'),t,{style:2,focus:2180*ship-285,lift:115,zoom:small?1.32:1.85,ship,
           passengers:[{image,member}],farewell:true})
         return
       }
       dock()
       if(t>=4){
         for(let j=0;j<20;j++)box(0,44*j,W,2,'#e5e9bb33')
         stand(s.people[0],W*.33,775,412*z)
         stand(s.people[1],W*.68,711,360*z)
       }else{
         stand('host',W*.33,799,461*z)
         stand(s.people[0],W*.67,799,424*z)
       }
     }else{
       shore(s)
       monitor(x,730,w,457*z)
       stand(s.people[2],x,715,409*z,0,1,false)
       stand(s.people[0],W*.14,791,min(398,W*.48))
       stand(s.people[1],W*.86,791,min(398,W*.48))
     }
   }else if(!archive){
     box(x-w/2,682,w,52,ink,9)
     label(sim(s.people[2]).name,x,721,min(38,w/9),mint)
   }else if(t>=4){
     for(const side of [-1,1]){
       const p=x+side*W*.455
       line(p,110,p,780,cream,4)
       for(const y of [110,780])line(p,y,p-side*58,y,cream)
     }
     if(!reduced.matches)box(0,900*((t-4)*.69%1),W,15,'#ffffe64f')
   }
 }
 function ballot(s,front){
   const u=reduced.matches?(t/s.seconds>=.84?1:.5):t/s.seconds,x=W*(small?.694:.659),z=min(1.13,W/870)
   if(!front){
     box(0,0,W,902,grad(0,900,'#28182f','#8f3839','#341e27'))
     for(let j=-1;j<31;j++){
       const x=j*W/30
       box(x,0,W/31,800,j%2?'#ffffff08':'#18062235')
       box(x,0,5,800,'#1c102746')
     }
     for(const side of [-1,1]){
       const x=W*(.5+side*.453)
       box(x-11,0,22,777,ink)
       lantern(x,477,small?.78:1.75)
     }
     at(x,403,z,()=>{
       glow(0,-54,242,'#ffb937')
       oval(0,0,149,149,ink);oval(0,0,139,139,gold);oval(0,0,128,128,teal)
       path('M0 -113L-59 -43H-33L-83 13H-48L-91 70H-12V98H12V70H91L48 13H83L33 -43H59Z',cream,5)
     })
     stand(s.people[0],W*(.266-.13*(1-ease(0,.15,u))),small?953:1104,small?min(605,W*.94):808,1-ease(0,.16,u),3+sin(PI*u)*4,false)
     return
   }
   box(0,738,W,168,grad(738,900,'#da8344','#502333'))
   box(0,743,W,9,cream)
   at(x,746,z,()=>{
     box(-199,-141,398,197,ink,11)
     box(-190,-134,380,180,teal,10)
     for(let i=0;i<5;i++)box(-182+i*74,-125,68,162,i%2?'#116269':'#126e6b')
     box(-211,-155,422,34,ink,10)
     box(-204,-151,408,13,gold,6)
     box(-153,-143,306,25,ink,9)
     const seal=ease(.24,.45,u),drop=ease(.57,.84,u)
     c.save();c.beginPath();c.rect(-230,-651,460,522);c.clip()
     at(0,-252+235*drop,1,()=>{
       box(-130,-76,260,152,ink,7)
       box(-124,-71,248,142,cream,6)
       path('M-122 71L0 -18L122 71Z','#ffc772')
       const y=-185+212*seal
       path('M-124 -71L0 '+y+'L124 -71Z','#ffc66a',4)
       if(seal>.92){oval(0,18,27,27,'#932232');oval(0,15,22,22,coral);label('★',0,26,27,cream)}
     },(1-drop)*-.098)
     c.restore()
     box(-126,-98,252,117,ink,12)
     label('SZAVAZAT',0,-55,31,gold)
     label(pad(s.number-Number(drop<.91))+' / 17',0,1,46,cream)
     if(drop>.9)glow(0,-129,60,mint)
   })
 }
 function returns(s,front){
   const reveal=s.hotelCut==='lot'&&t>=8
   if(!front){
     shore(s)
     stand('host',W*.35,579,min(282,W*.46))
     stand('guide',W*.65,579,min(282,W*.46))
     s.people.forEach((id,j)=>{
       const x=W*((j+.5)/s.people.length)
       const h=min(234,W*.32)
       monitor(x,813,min(W*.89/s.people.length,262),h+30)
       stand(id,x,793,h,0,reveal&&id===s.out?7:-1,false)
     })
   }else if(reveal){
     const x=W*(s.people.indexOf(s.out)+.5)/s.people.length
     at(x,544,small?.6:1,()=>{
       glow(0,0,93,gold)
       oval(-41,0,29,29,ink);oval(-41,0,23,23,gold);oval(-41,0,11,11,ink)
       box(-24,-8,91,16,gold);box(36,0,13,22,gold);box(55,0,12,17,gold)
     },-.3+sin(t*3)*.06)
   }
 }
 function camp(s,front){
   const photo=s.hotelCut==='photo',announce=s.hotelCut==='announce',link=s.hotelCut==='link'
   const z=small?.72:1
   if(!front){
     dock()
     if(!photo){
       monitor(W/2,558,458*z,284*z)
       stand('host',W*.49,552,256*z,0,-1,false)
     }
     s.people.forEach((id,j)=>{
       const gather=photo?ease(.25,4.3,t):0
       const x=photo?mix(W*(s.spots[j]+.5)/5,W*.5+[0,-1,1,-2,2][j]*min(W*.178,204),gather):W*(j+.5)/5
       const step=announce&&id===s.out?ease(4,6,t):0
       const h=min(348,W*.415)*(1+.23*gather+.21*step)
       stand(id,x,737+step*71+(photo?(j===0?62:20)*gather:0),h,sin(PI*(step+gather)),photo?4*(x>W/2?-1:1):step*-4)
       if(!photo)lantern(x,791,z*(.84+.25*step),step<.8)
     })
   }else if(photo){
     if(t<7.7)label(String(max(1,Math.ceil(7.7-t))),W*.5,318,64,cream)
     if(!reduced.matches&&t>7.7&&t<8.18){c.globalAlpha=1-ease(7.7,8.18,t);box(0,0,W,900,cream);c.globalAlpha=1}
     if(t>7.7)for(const y of [25,875])box(22,y,W-44,7,cream)
     if(t>8.3){
       const slide=ease(8.3,9.3,t)
       at(W*.80,692+(1-slide)*363,small?.54:.9,()=>{
         box(-164,-115,328,256,ink,7)
         box(-157,-108,314,242,cream,5)
         box(-143,-94,286,186,grad(-94,92,'#412f69','#fc9d61','#263944'))
         c.save();c.beginPath();c.rect(-143,-94,286,186);c.clip()
         for(const [j,id] of s.people.entries()){
           const img=stage.cast.get(id).querySelector('img')
           if(!img.naturalWidth)continue
           const {zoom,offsetX,offsetY}=sim(id).avatarCrop
           const unit=67,w=unit*zoom
           c.drawImage(img,[-50,50,-90,0,90][j]-w*.5+offsetX*unit/100,(j<2?-42:23)-w*.5+offsetY*unit/100,w,w)
         }
         c.restore()
         label('Wawanakwa  ★  05',0,124,23,ink)
       },.102)
     }
   }else if(link&&t<2)for(let j=0;j<82;j++)box(W/2-202*z,558-260*z+3*j*z,404*z,3*z,sin(j*t)>0?'#394054':'#a7c6c6')
 }
 function mount(s,root){
   stage=root
   const ids=new Set(s.people)
   for(const [id] of s.lines)ids.add(id)
   if(s.hotelCut==='count')ids.add('guide')
   stage.className='cinematic enduranceScene hotelScene hotel-'+s.hotelCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt(s.hotelCut==='ballot'?'votes':'episodes')+'<b>'+esc(s.headline)+'</b></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   if(s.hotelCut==='game')stage.insertAdjacentHTML('beforeend','<img class="hotelGuest" hidden src="'+sim('host').src+'" alt="">')
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   if(s.hotelCut==='count')stage.querySelector('.lifeTalk').outerHTML='<section class="voteBoard"><h1></h1>'+
     s.people.map(id=>'<div>'+avatar(sim(id))+'<b>'+person(id)+'</b><i></i><strong>0</strong></div>').join('')+'</section>'
   return true
 }
 // One freshly opened envelope per two-second bar, including consecutive
 // votes for the same camper. The paper stays anonymous until the credits.
 function openEnvelope(s,time){
   if(s.broll)return
   const j=min(s.order.length-1,floor(time/2))
   const local=time-2*j,progress=reduced.matches?(local>=.5?1:0):ease(.08,.58,local)
   const z=small?min(.57,W/685):min(1.05,W/1250)
   const x=small?W/2:W*.18
   const center=small?808:744
   at(x,center,z,()=>{
     const top=-63-96*progress
     path('M-159 -65L0 '+top+'L159 -65V65H-159Z',gold,7)
     if(local>=.5){
       at(0,-123+67*(1-progress),1,()=>{
         box(-146,-54,292,116,ink,8)
         box(-140,-48,280,104,cream,6)
         const text=sim(s.order[j]).name
         label(text,0,9,min(40,350/text.length),ink)
       },-.045)
     }
     path('M-159 -65L0 6L159 -65V65H-159Z','#efab60',6)
     path('M-159 65L0 -16L159 65Z',cream,4)
     oval(0,3,33,33,'#9b2436');oval(0,0,27,27,coral)
     label(pad(j+1),0,11,30,cream)
   },reduced.matches?0:.14*(1-progress))
 }
 function count(s,time){
   const n=min(s.order.length,floor((time+1.5)/2))
   const board=stage.querySelector('.voteBoard')
   if(board.dataset.n===String(n))return
   board.dataset.n=n
   board.firstChild.textContent=n?pad(n)+' / 17    ·    '+sim(s.order[n-1]).name:'17 lezárt boríték'
   ;[...board.querySelectorAll(':scope>div')].forEach((el,j)=>{
     const id=s.people[j],v=s.order.slice(0,n).filter(x=>x===id).length
     el.classList.toggle('picked',s.order[n-1]===id)
     el.querySelector('i').style.setProperty('--score',v/17*100+'%')
     el.querySelector('strong').textContent=v
   })
 }
 function draw(s,time){
   stage=el('stage')
   const cv=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(cv)
   const unit=cv.height/900,type=s.hotelCut
   W=cv.width/unit;k=stage.clientWidth/W;small=W<1110
   const part=min(s.lines.length-1,floor(time/4))
   const [id,speech]=s.lines[part]||[]
   t=reduced.matches?(type==='ballot'?time:part*4+3):time
   speaker=id;source=W/2
   const night=['welcome','announce','photo','link','tape','lot','tie','count'].includes(type)
   if(type!=='ballot')lake.shore(cv,t,night?2:['screen','group'].includes(type)?0:1,cv.height*.48,44*sin(t*.4))
   if(fx.width!==cv.width||fx.height!==cv.height){fx.width=cv.width;fx.height=cv.height}
   for(const el of stage.cast.values())el.hidden=true
   for(const layer of [cv,fx]){
     c=layer.getContext('2d');bind(c,W)
     c.save();c.setTransform(unit,0,0,unit,0,0);c.lineCap='round';c.lineJoin='round'
     const front=layer===fx
     if(front)c.clearRect(0,0,W+1,901)
     if(type==='landing'||type==='welcome')launch(s,front)
     else if(type==='screen'||type==='tape')broadcast(s,front)
     else if(type==='ballot')ballot(s,front)
     else if(type==='tie'||type==='lot')returns(s,front)
     else if(type==='count'){
       if(!front){dock();if(!small)stand('guide',W*.18,801,min(596,W*.56))}
       else openEnvelope(s,time)
     }
     else if(['link','announce','photo'].includes(type))camp(s,front)
     else gathering(s,front)
     c.restore()
   }
   const pan=['bar','game','pool'].includes(type)
   const focus=type==='announce'?ease(4,6.6,t)*(1-ease(10,12,t)):0
   const zoom=reduced.matches?1:focus?1+.24*focus:pan?1+.13*ease(.08,2,t):type==='ballot'?1+.044*ease(0,5,t):1+.028*ease(1,7,t)
   const center=focus?W*((s.people.indexOf(s.out)+.5)/5):pan?W*(.5+.425*sin((t/24-.5)*PI)):W*.5
   for(const layer of [cv,lens,fx]){
     layer.style.transformOrigin=(center/W*100)+'% 64%'
     layer.style.transform=s.broll?'translateY(-13%) scale(1.04)':'scale('+zoom+')'
   }
   if(type==='count'){count(s,time);return}
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof id==='string'?gold:mint)
   bubble.style.setProperty('--source',(100*(center+zoom*(source-center))/W)+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(id).name
     bubble.querySelector('p').textContent=speech
   }
   const score=stage.querySelector('.soloScore')
   const text=type==='ballot'?(time/s.seconds>=.84?'Szavazat leadva':s.history):
     type==='screen'?sim(s.people[2]).name+' · '+s.record:
     type==='tape'&&time>=4?s.history:
     type==='announce'&&time>=4?sim(s.out).name+' · 5. hely · '+(s.lot?'Sorshúzás':s.total+' szavazat'):
     type==='group'?'17 szavazó · 5 versenyző':
     type==='welcome'?'A túlpart · Négyen maradtak a versenyben':''
   if(score.textContent!==text)score.textContent=text
 }
 function journal(shots,index){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index||!s.hotelCut)continue
     const voter=s.hotelCut==='ballot'
     if(voter&&i===index)continue
     log.unshift('<button data-cut="'+i+'">'+(voter?avatar(sim(s.people[0])):'')+'<span>'+esc(s.chapter)+'</span><strong>'+(voter?person(s.people[0]):'▶')+'</strong></button>')
   }
   el('journal').innerHTML='<h3>A túlpart naplója</h3>'+log.join('')
 }
 return {mount,draw,journal}
})()
