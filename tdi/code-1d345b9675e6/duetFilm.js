// Episode 21. Camera, belt anchors and obstacles share a 900-unit stage clock.
const duetFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {bind,at,path,line,box,oval,label,glow,grad,pine,dock}=filmBrush()
 const {min,max,sin,cos,abs,PI,floor}=Math
 const ink='#20192a',cream='#fff0c9',gold='#ffbc4c',mint='#71ffbf',red='#ff593f'
 const colors=['#ffc452','#49efd5','#ff6791']
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let stage,W,c,k,t,small,speaker,source
 function pose(id,x,y,h,lean=0,steps=0,jump=0,phase=t*10){
   const el=stage.cast.get(id)
   place(el,x*k,y*k,h*k,lean,lean*1.3)
   stride(el,phase,steps,jump,.55*sin(t*3+x*.01))
   el.style.zIndex=Math.round(y)
   el.classList.toggle('speaks',speaker===id)
   if(speaker===id)source=x
   const angle=lean*PI/180
   return {x:x+h*.484*sin(angle),y:y-h*.484*cos(angle),angle,h}
 }
 function tether([a,b],col,taut=0){
   const width=min(a.h,b.h)/392
   const ax=a.x+a.h*.079,bx=b.x-b.h*.079
   const sag=min(112,(bx-ax)*.34)*(1-.91*taut)
   const u=(ax+bx)/2,v=(a.y+b.y)/2+sag*1.82
   c.beginPath();c.moveTo(ax,a.y);c.quadraticCurveTo(u,v,bx,b.y)
   for(const [w,color] of [[15,ink],[10,'#b67332'],[6,cream]]){
     c.strokeStyle=color;c.lineWidth=max(2,w*width);c.stroke()
   }
   c.setLineDash([2*width,9*width]);c.strokeStyle='#7d4227';c.lineWidth=7*width;c.stroke();c.setLineDash([])
   for(const [i,p] of [a,b].entries())at(p.x,p.y,p.h/390,()=>{
     box(-39,-10,78,20,ink,6);box(-39,-6,78,11,col,4)
     box(-12,-13,24,26,ink,4);box(-8,-9,16,18,cream,3);box(-5,-5,10,10,col)
     const dx=i?-34:34
     oval(dx,0,9,10,ink);oval(dx,0,6,7,gold)
     if(taut>.8)glow(dx,0,35,red)
   },p.angle)
 }
 function flag(x,y,z,color,reverse=false){
   at(x,y,z,()=>{
     if(reverse)c.scale(-1,1)
     line(0,0,0,-184,ink,10);line(-2,-4,-2,-184,cream,3)
     oval(0,-187,8,8,gold)
     const tip=-143+sin(t*5+x)*12
     path('M4 -180 Q40 -164 106 '+tip+' L4 -106Z',color,4)
     path('M12 -167L62 -145L12 -128Z',cream)
   })
 }
 function shield(x,y,z,col){
   at(x,y,z,()=>{
     glow(0,0,85,col)
     path('M-42 -37L0 -54L42 -37Q51 19 0 52Q-51 19-42 -37Z',gold,6)
     path('M-30 -30L0 -41L30 -30Q34 13 0 39Q-34 13-30 -30Z',ink)
     path('M0 -29L6 -8H23L10 3L15 22L0 11L-15 22L-10 3L-23 -8H-6Z',col)
   })
 }
 function river(top,speed){
   box(0,top,W,905-top,grad(top,914,'#77cbbb','#298997','#164655'))
   for(let j=0;j<82;j++){
     const x=((j*317+W*20-speed*(.6+j%6*.1))%(W+160))-80
     const y=top+(905-top)*(j*83%127)/127
     box(x,y,10+j%7*14,2+j%3,j%3?'#acfff45a':'#ffe6b86f',3)
   }
 }
 function spray(x,y,z,seed){
   for(let j=0;j<17;j++){
     const p=(t*1.88+j*.316+seed)%1
     c.globalAlpha=1-p
     oval(x+z*(j-8)*18*p,y-z*(65+j%5*25)*sin(PI*p),z*6,z*(11-6*p),j%3?cream:'#b7fffd')
   }
   c.globalAlpha=1
 }
 function finish(x,y,w,col,lit){
   for(const side of [-1,1]){
     const px=x+side*w/2
     box(px-11,y,22,510,ink,6)
     box(px-6,y,10,510,col)
     glow(px,y+20,61,lit?mint:gold)
     oval(px,y+20,14,14,lit?mint:gold)
   }
   box(x-w/2,y,w,42,ink)
   for(let j=0;j<20;j++)box(x-w/2+j*w/20,y+(j%2)*21,w/20+.6,21,cream)
 }
 function drums(s,front){
   const {row:r}=s,col=colors[r.j],h=min(382,W*.44)
   const pitch=min(W*.29,417),radius=min(101,pitch*.386)
   const progress=ease(.3,11.86,t)
   const slide=8*progress-1
   const fault=r.slip?ease(4.01,5.25,t)*(1-ease(r.rescue?6.25:7.3,8.6,t)):0
   const scroll=slide-.52*fault
   const px=j=>W*.5+pitch*(j-.5-scroll)
   if(!front){
     for(let j=-1;j<16;j++)pine(W*j/14-61*progress,555,.49+.37*cos(8*j)+abs(j-7)*.077,j%2?'#203d3d':'#27604a')
     river(526,t*148)
     for(let j=0;j<=7;j++){
       const x=px(j)
       if(x<-pitch||x>W+pitch)continue
       if(j===0||j===7){
         const left=x-radius-(j===0?pitch:0),width=pitch+radius*2
         flag(j===7?left+width:left,742,.85,j===7?mint:col,j===7)
         box(left,735,width,176,ink,8)
         for(let m=0;m<4;m++)box(left+4,739+m*39,width-8,34,m%2?'#b76831':'#904729',4)
         label(j?'CÉL':'RAJT',left+width/2,767,min(29,radius*.42),cream)
         continue
       }
       const y=738+radius+7*sin(t*3+j*3)
       oval(x,y+14,radius*1.31,radius*.46,'#83ecdb')
       at(x,y,radius/100,()=>{
         oval(0,-4,105,106,ink);oval(0,-5,100,100,'#79422e');oval(0,-5,86,86,'#da8844')
         oval(0,-5,76,76,'#61332c');oval(0,-5,70,70,'#e5a159')
         for(let m=0;m<8;m++)at(0,-5,1,()=>{
           box(-13,-99,26,19,m%2?col:'#582e2c',5)
           line(0,-64,0,-42,'#a15934',5)
         },m*PI/4+scroll*.95+t*.2)
         oval(0,0,34,34,ink);oval(0,0,28,28,col)
         label(String(j),0,11,30,ink)
       })
     }
     return
   }
   const belts=r.pair.map((id,i)=>{
     const p=max(-1,slide-fault*(i?.68:.33))
     const takeoff=floor(p),u=p-takeoff
     const jump=sin(PI*u)*(i?1-.91*fault:1-.23*fault)
     const x=px(takeoff+i)+pitch*ease(.08,.92,u)
     const y=734+7*sin(t*3+(takeoff+i)*3)-jump*min(94,pitch*.46)+(i?94*fault:0)
     return pose(id,x,y,h,4+cos(t*3)*4+(i?18:-12)*fault,.85*jump,jump,PI*p*2)
   })
   tether(belts,col,max(fault,.15*sin(t*4)))
   if(fault>.11)spray(belts[1].x,804,fault,2)
   for(let j=0;j<2;j++)spray(px(floor(scroll)+j),841,.36,j)
 }
 function cliff(s,front){
   const {row:r}=s,col=colors[r.j],h=min(334,W*.46),gap=min(.32*W,485)
   const p=ease(.4,11.98,t),fall=r.slip?ease(4,5.2,t)*(1-ease(r.rescue?6:7,9,t)):0
   const rise=1210*p-82*fall,span=gap*.5+min(205,W*.168)
   const waistY=724-69*p
   if(!front){
     const x=W/2-span,w=2*span
     for(const side of [-1,1]){
       for(let j=0;j<5;j++)pine(W/2+side*(span+16+j*108),720+310*p,1.7+.3*sin(j),'#1c4946')
     }
     at(x,waistY+rise,1,()=>{
       box(0,-1276,w,2100,grad(-1276,500,'#db8656','#794641','#442f42'))
       for(let j=-8;j<7;j++){
         const y=j*156
         for(let u=-1;u<4;u++){
           const a=max(0,(u+(j%2===0?.5:0))*w/3),b=min(w,(u+1+(j%2===0?.5:0))*w/3)
           if(b<=a)continue
           box(a+1,y,b-a-2,151,(u+j)%2?'#aa6044':'#c47b58',14)
           box(a+8,y+6,b-a-16,9,'#ffb66c80',4)
           path('M'+a+' '+(y+142)+'l'+(b-a)*.49+' -35L'+b+' '+(y+147)+'Z','#512e393b')
         }
       }
       box(-20,-1275,w+40,40,ink,7);box(-16,-1275,w+32,21,'#89ae45',6)
       flag(17,-1275,1,col);flag(w-17,-1275,1,col,true)
       for(const side of [-1,1]){
         const lane=span+side*gap/2
         for(let j=-11;j<=3;j++){
           box(lane-gap*.232,j*110-12,.464*gap,36,ink,8)
           box(lane-gap*.23,j*110-10,.46*gap,14,j%3?gold:col,7)
         }
         box(lane-50,-1288,100,28,ink,8)
         const lit=t>=11.4+(side+1)*.27
         box(lane-42,-1282,84,15,lit?mint:red,5)
         if(lit)glow(lane,-1285,66,mint)
       }
       flag(w+15,-685,.96,red)
     })
     for(let j=0;j<24;j++){
       const x=(W+140)*((j*.097+t*.38)%1)-70
       const y=180+j*127%617+sin(t*3+j)*46
       line(x,y,x+62,y-8,'#fffada60',3)
       if(j%3===0)at(x,y,1,()=>oval(0,0,16,5,'#c7ce62'),j+t*6)
     }
     return
   }
   const anchors=r.pair.map((id,i)=>{
     const distance=(1210*p-fall*(i===1?173:68))/110
     const step=ease(.1,.86,distance-floor(distance))
     const x=W/2+(i-.5)*gap+13*sin(PI*distance)+fall*26
     const y=waistY+rise-(floor(distance)+step)*110
     return pose(id,x,y,h,(i?-5:5)+fall*(i?8:-16),sin(step*PI),sin(PI*step),PI*distance)
   })
   for(const p of anchors){
     const x=p.x+(p.x<W/2?-1:1)*p.h*.145
     line(x,0,x,p.y,ink,9);line(x,0,x,p.y,gold,5)
     oval(x,p.y,12,16,ink);oval(x,p.y,7,9,cream)
   }
   tether(anchors,col,fall)
 }
 function raft(s,front){
   const {row:r}=s,col=colors[r.j],z=min(1,W/980)
   const miss=r.slip?ease(4.65,5.7,t)*(1-ease(r.rescue?6.2:7.02,8.35,t)):0
   const travel=3.54*ease(.24,11.94,t)-.48*miss
   const aim=-cos(PI*(travel-.58)),sway=sin(PI*(travel-.58))
   const x=W*(.5+.114*aim+.098*miss),y=722+9*sin(t*4)
   const tilt=.095*sway-.17*miss
   if(!front){
     river(404,0)
     for(let j=0;j<52;j++){
       const q=(j*.227+travel*.41)%1
       const a=W/2+W*sin(j*14.3)*q*.73,b=406+q*q*548
       line(a,b,a+(a-W/2)*.07,b+65*q,'#cffff655',1+5*q)
     }
     if(travel>=2.41)finish(W/2,375-150*ease(2.41,3.54,travel),min(W*.84,1130),col,t>=12)
     at(x,y,z,()=>{
       const w=301
       for(let j=-5;j<=5;j++){
         const a=j*55
         path('M'+(a*.71-23)+' -98l46 0 L'+(a+30)+' 22h-60Z','#c27b3e',4)
         oval(a,21,30,31,ink);oval(a,21,26,26,'#f8b05e');oval(a,21,16,16,'#a95930')
       }
       for(const dx of [-226,218])for(let i=0;i<4;i++)line(dx*.75+i*5,-88,dx+i*5,40,'#563220',4)
       box(-w,-12,w*2,29,ink,8);box(-w+4,-8,w*2-8,20,col,6)
       flag(-258,-42,.65,col)
     },tilt)
     for(const side of [-1,1])spray(x+side*264*z,y+34,z*.88,side)
   }
   for(let j=0;j<3;j++){
     const delta=travel-(.58+j),q=1+delta*.64
     if(q<.02||q>1.46||(delta>.02)!==front)continue
     const cy=410+315*q*q
     const cx=W*(.5+(j===1?.114:-.114)*q)
     for(const side of [-1,1]){
       const hit=j===1&&side===1&&miss>.5
       const bx=cx+side*min(W*.342,387)*q
       at(bx,cy,z*q,()=>{
         oval(0,0,90,16,'#9bedea')
         path('M-51 -7L-29 -108Q0 -148 29 -108L51 -7Z',hit?red:j%2?gold:'#f14929',6)
         box(-38,-81,76,28,cream,6);label(String(j+1),0,-56,27,ink)
         if(hit)glow(0,-95,103,red)
       },sin(t*3+j)*.11+miss*(hit?.54:0))
     }
   }
   if(!front)return
   const anchors=r.pair.map((id,i)=>{
     const offset=(i-.5)*291*z
     return pose(id,x+offset,y-8*z+offset*tilt,393*z,tilt*124+(i?1:-1)*miss*18,.18,0,t*4)
   })
   tether(anchors,col,.2+.78*miss)
   if(miss)spray(x+260*z,722,miss*z,1)
 }
 function shot(s,front){
   if(s.row.leg===0)drums(s,front)
   else if(s.row.leg===1)cliff(s,front)
   else raft(s,front)
 }
 function interview(s,front){
   const col=colors[s.j],after=s.duetCut==='after'
   if(!front){
     for(let j=0;j<2;j++){
       const x=W*(.25+j*.5),active=s.people[j]===speaker
       at(x,0,1,()=>{
         for(let m=0;m<13;m++){
           const y=m*72
           box(-W*.25,y,W*.5,72,ink)
           box(-W*.25,y+4,W*.5,63,m%2?'#9a4935':'#773730',6)
           for(let u=0;u<4;u++)box(-W*.24+W*.32*abs(sin(m+u)),y+10+u*14,W*.1,5,'#4d1f2e65',3)
         }
         box(-W*.244,211,W*.488,45,'#60342b')
         box(-W*.244,227,W*.488,13,col)
         for(let u=0;u<4;u++)oval(W*(u*.15-.224),232,6,6,ink)
         glow(0,395,362,after?'#ff8b38':'#ffce87')
       })
       const h=min(W*1.28,1050)+(active?32:0)
       const actor=s.people[j]
       pose(actor,x,h+(small?308:285)+6*sin(t+j),h,j?2:-2)
       stage.cast.get(actor).style.filter=active?'':'brightness(.61)'
     }
   }else{
     line(W*.495,0,W*.505,900,ink,15);line(W*.495,0,W*.505,900,col,5)
     for(const side of [-1,1]){
       const x=W/2+side*(W/2-39)
       line(x,730,x,790,cream,6);line(x,790,x-49*side,790,cream,6)
     }
   }
 }
 function lineup(s,front){
   const rules=s.duetCut==='rules',board=s.duetCut==='board',prize=s.duetCut==='result'
   const shown=t>=4
   if(!front){
     dock()
     for(let j=0;j<6;j++)pine(W*(j<3?j*.044:1-(j-3)*.044),577,(small?.92:1.55)-j%3*.24,j%2?'#235541':'#143934')
     const hostY=592,hostH=min(small?218:292,W*.32)
     for(const x of [W*.365,W*.635])oval(x,hostY,hostH*.22,9,'#33192577')
     pose('host',W*.365,hostY,hostH,3+sin(t*3))
     pose('guide',W*.635,hostY,hostH,-3)
     return
   }
   const z=min(1,W/1320)
   for(const [j,pair] of s.pairs.entries()){
     const cx=W*((j+.5)/3),col=colors[j]
     const winning=shown&&(board&&s.round.best.j===j||prize&&s.safe.includes(pair[0]))
     const lift=winning?ease(4,5.4,t):0
     const gather=s.duetCut==='draw'?ease(.25+j*.75,2.4+j*.75,t):1
     const h=min(board||prize?196:231,W*.288)
     const anchors=pair.map((id,i)=>{
       const dx=(i-.5)*min(176,W*.151)
       const jump=lift*abs(sin(t*4+i))*32
       const y=mix(610,small?728:735,gather)-jump
       return pose(id,cx+dx*(1.6-.6*gather),y,h*(.65+.35*gather)+lift*22,prize&&!winning&&shown?(i?5:-5):2*sin(t*3+i),sin(PI*gather),jump/38)
     })
     if(!prize&&gather>.94)tether(anchors,col,.12)
     at(cx,792,max(.38,z),()=>{
       box(-176,-43,352,85,ink,13);box(-173,-40,346,7,col,4)
       const stats=board&&shown?s.round.points:prize&&shown?s.points:null
       const pts=stats?'  ·  '+stats[j]+' p':''
       label(duetNames[j]+pts,0,board&&shown?-2:15,small?38:34,col)
       if(board&&shown)label(duetTime(s.round.rows[j].cs),0,32,small?34:27,cream)
     })
     if(prize&&winning)for(const side of [-1,1])shield(cx+side*min(92,W*.076),716,z*.68,col)
     if(winning)for(let i=0;i<38;i++){
       at(cx+sin(i*88+j+t*.04)*W*.14,280+((t-4)*144+i*81)%466,max(z,.56),()=>box(-5,-10,10,20,i%2?col:gold),t*4+i)
     }
   }
   if(rules&&s.leg<3)for(const side of [-1,1])flag(W*(.5+side*.44),522,min(1.34,W/880),colors[s.leg],side===1)
 }
 function mount(s,root){
   stage=root
   const ids=new Set([...s.people,...s.lines.map(([id])=>id)])
   if(s.pairs){ids.add('host');ids.add('guide')}
   stage.className='cinematic enduranceScene duetScene duet-'+s.duetCut
   el('mark').hidden=true
   stage.innerHTML='<canvas id="set"></canvas><section class="balanceCast"><div class="jettyCast">'+
     [...ids].map(id=>actor(sim(id))).join('')+'</div></section><canvas class="windFx"></canvas><div class="suspensionShade"></div>'+
     '<div class="pendant">'+menuArt('duet')+'<b>'+esc(s.headline)+'</b></div><div class="pairTimer"></div>'+
     '<div class="lifeTalk"><h1></h1><p class="speech"></p></div><div class="soloScore"></div>'
   const lens=stage.querySelector('.balanceCast')
   pierArrival.mount(lens,{index:0})
   stage.cast=new Map([...ids].map((id,j)=>[id,lens.firstElementChild.children[j]]))
   return true
 }
 function boardText(s,time){
   const r=s.row
   switch(s.duetCut){
     case 'race':
       if(time>=12)return 'Célidő · '+duetTime(r.cs)+(r.delay?' · Ebből várakozás '+duetTime(r.delay):'')
       if(time>=4&&r.slip)return time<8?r.fault:r.rescue?'Bevárták egymást':'Megfeszült a kötél'
       return [time<6?'Rönkátkelés':'Egy ütemre',time<6?'Emelkedés':'A felső szakasz',time<6?'Az első kanyar':'A célegyenes felé'][r.leg]
     case 'draw':return '3 pár · 3 állomás · 2 győzelem a védettséghez'
     case 'before':return 'Páros vallomás · A rajt előtt'
     case 'after':return 'Páros vallomás · A cél után'
     case 'rules':return (s.leg+1)+'. állomás · '+duetStages[s.leg]
     case 'board':return time<4?'Részidők':'Egy pont · '+duetNames[s.round.best.j]
     case 'result':return time<4?'Védettség':s.safe.length?'Védett · '+s.safe.map(id=>sim(id).name).join(' és '):'Hármas döntetlen · Nincs védettség'
   }
 }
 function draw(s,time){
   stage=el('stage')
   const cv=el('set'),fx=stage.querySelector('.windFx'),lens=stage.querySelector('.balanceCast')
   lake.fit(cv)
   const unit=cv.height/900,r=s.row
   W=cv.width/unit;k=stage.clientWidth/W;small=W<1100
   const part=min(s.lines.length-1,floor(time/4))
   const [id,speech]=s.lines[part],still=reduced.matches
   t=still?part*4+2:time
   speaker=id;source=W/2
   const booth=s.duetCut==='before'||s.duetCut==='after'
   if(!booth)lake.shore(cv,t,s.duetCut==='result'||r?.leg===2?0:1,cv.height*.49,43*sin(t*.4))
   if(fx.width!==cv.width||fx.height!==cv.height){fx.width=cv.width;fx.height=cv.height}
   for(const layer of [cv,fx]){
     c=layer.getContext('2d');bind(c,W)
     c.save();c.scale(unit,unit);c.lineCap='round';c.lineJoin='round'
     if(layer===fx)c.clearRect(0,0,W+1,901)
     if(r)shot(s,layer===fx)
     else if(booth)interview(s,layer===fx)
     else lineup(s,layer===fx)
     c.restore()
   }
   const zoom=still?1:r?1+.11*ease(2,5,t)*(1-ease(7,11,t)):1+.026*ease(0,7,t)
   for(const layer of [cv,lens,fx]){
     layer.style.transformOrigin='50% 64%'
     layer.style.transform=s.broll?'translateY(-13%) scale(1.04)':'scale('+zoom+')'
   }
   if(s.broll)return
   const clock=stage.querySelector('.pairTimer')
   if(r){
     const cs=time>=12?r.cs:r.base*time/12+r.delay*ease(4,8,time)
     clock.textContent=duetTime(floor(cs))
     clock.classList.toggle('locked',time>=12)
     stage.classList.toggle('slip',r.slip&&time>=4.5&&time<7)
   }
   const bubble=stage.querySelector('.lifeTalk')
   bubble.style.setProperty('--speaker',typeof id==='string'?gold:colors[r?.j??s.j]||mint)
   bubble.style.setProperty('--source',(50+zoom*(100*source/W-50))+'cqw')
   if(bubble.dataset.line!==speech){
     bubble.dataset.line=speech
     bubble.querySelector('h1').textContent=sim(id).name
     bubble.querySelector('p').textContent=speech
   }
   const score=stage.querySelector('.soloScore'),text=boardText(s,time)
   if(score.textContent!==text){
     score.textContent=text
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const log=[]
   for(const [i,s] of shots.entries()){
     if(i>index||s.duetCut!=='race'||i===index&&time<12)continue
     const r=s.row
     log.unshift('<button data-cut="'+i+'">'+avatar(sim(r.pair[0]))+avatar(sim(r.pair[1]))+'<span>'+duetNames[r.j]+' · '+duetStages[r.leg]+'</span><strong>'+duetTime(r.cs)+'</strong></button>')
   }
   el('journal').innerHTML='<h3>Páros futamok · '+log.length+' / 9</h3>'+log.join('')
 }
 function report(g){
   return '<details class="matchReport duetReport"><summary>Három állomás · 9 futam</summary><table><thead><tr><th>Páros</th>'+duetStages.map(title=>'<th>'+title+'</th>').join('')+'<th>Pont</th><th>Védettség</th></tr></thead><tbody>'+
    g.pairs.map((pair,j)=>'<tr><th style="color:'+colors[j]+'">'+duetNames[j]+'<br>'+pair.map(person).join(' és ')+'</th>'+
      g.rounds.map(round=>{
        const r=round.rows[j]
        return '<td>'+duetTime(r.cs)+'<br><small>'+(r.slip?r.fault+' +'+duetTime(r.delay):'Hibátlan')+(round.best.j===j?' · +1 pont':'')+'</small></td>'
      }).join('')+'<td>'+g.points[j]+'</td><td>'+(g.safe.includes(pair[0])?'Védett':'–')+'</td></tr>').join('')+'</tbody></table></details>'
 }
 return {mount,draw,journal,report}
})()
