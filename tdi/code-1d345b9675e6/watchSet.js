const watchSet=(()=>{
 const {sin,cos,PI}=Math
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 let c
 function box(x,y,w,h,fill,r=0){
   c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,w,h,fill){
   c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=fill;c.fill()
 }
 function poly(color,...p){
   c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   c.fill()
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g
 }
 function local(x,y,z,f){c.save();c.translate(x,y);c.scale(z,z);f();c.restore()}
 function shine(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffb03d00')
   oval(x,y,r,r,g)
 }
 const format=m=>pad(Math.floor(m/60)%24)+':'+pad(Math.floor(m)%60)
 function landscape(W,H,p,t){
   const y=H*.365,dawn=ease((p-.77)/.22),dusk=1-ease(p/.22)
   box(0,0,W,H,grad(0,y,'#070d2a','#20245f','#7267b1'))
   for(let j=0;j<151;j++){
     const a=((j*317)%997)/997*W,b=(j*173)%Math.floor(y*.84)
     c.globalAlpha=.6+.37*sin(j+t*2)
     oval(a,b,1.8,1.8,'#fff9cf')
   }
   c.globalAlpha=1
   if(!dusk&&!dawn){
     const u=(t%15)/1.14
     if(u<1){
       const sx=W*(.23+u*.36),sy=y*(.05+.43*u)
       c.globalAlpha=sin(u*PI)
       const tail=c.createLinearGradient(sx-W*.081,sy-y*.099,sx,sy)
       tail.addColorStop(0,'#98c2ff00');tail.addColorStop(1,'#fffae9')
       poly(tail,sx-W*.081,sy-y*.099,sx,sy-2,sx,sy+2)
       shine(sx,sy,19,'#fff5b4aa');oval(sx,sy,3,3,'#fffbe6')
       c.globalAlpha=1
     }
   }
   const x=W*(.06+p*.87),v=y*(.95-.64*sin(PI*p))
   shine(x,v,201,'#f3c7ff77');oval(x,v,45,45,'#fffce1')
   oval(x-16,v-8,43,43,'#444172')
   if(dawn||dusk){
     c.globalAlpha=dusk||dawn
     box(0,0,W,H,grad(0,y,dusk?'#482652':'#4185ab',dusk?'#d85e59':'#ffa387','#ffe190'))
     const X=W*(dusk?.23:.78),Y=y*(1-.46*(dusk||dawn))
     shine(X,Y,222,'#ffdd62d0');oval(X,Y,59,59,'#fffbd1')
     c.globalAlpha=1
   }
   if(dawn>.25){
     c.globalAlpha=ease((dawn-.25)/.55)
     c.lineWidth=3;c.strokeStyle='#25213e'
     for(let j=0;j<5;j++){
       const bx=W*(.68+((t%8)/8)*.16)+30*j,by=y*(.53+.05*Math.abs(j-2))+sin(t+j)*5
       const flap=7*sin(t*4+j*.83)
       c.beginPath();c.moveTo(bx-12,by-flap);c.quadraticCurveTo(bx-4,by-6,bx,by)
       c.quadraticCurveTo(bx+4,by-6,bx+12,by-flap);c.stroke()
     }
     c.globalAlpha=1
   }
   for(let j=0;j<3;j++){
     const ink=['#524070','#302e55','#162841'][j]
     for(let i=0;i<17;i++){
       const a=i*W/15,b=y-(.3-j*.07)*y*(1+.47*sin(i*31+j))
       poly(ink,a-310,y,a-41,b+28,a,b,a+12,b+14,a+227,y)
       poly('#fda67f19',a-213,y,a-41,b+28,a,b,a-56,b+81)
     }
   }
   box(0,y,W,H-y,grad(y,H,'#50659a','#153449','#0c182c'))
   for(let j=0;j<100;j++)box((j*471+t*11)%W,y+j%86,10+19*sin(j)**2,2,'#ffecb63f')
   for(let j=0;j<87;j++){
     const a=W*j/86,b=y+66,z=(.46+Math.abs(a/W-.5)**2*4)*(.64+.36*sin(j*91))
     local(a,b,z,()=>{
       box(-6,-152,12,175,'#11192f')
       for(let i=0;i<5;i++){
         const v=-220+i*38,w=26+9*i
         poly('#0b2031',0,v,-w,v+95,0,v+71,w,v+95)
         poly('#304153',0,v,-w,v+95,-8,v+54)
       }
     })
   }
   for(const side of [-1,1]){
     const X=(side<0?.035:.965)*W
     box(X-8,51,16,y+137,'#42242b')
     for(let j=0;j<21;j++){
       const u=j/20,a=X-side*W*.465*u,b=61+sin(PI*u)*.27*y
       if(j){
         c.beginPath();c.moveTo(a+side*W*.465/20,61+sin(PI*(u-.05))*.27*y);c.lineTo(a,b)
         c.lineWidth=3;c.strokeStyle='#1d1928';c.stroke()
       }
       if(j%2){
         box(a-3,b,6,14,'#291825')
         oval(a,b+14,6,8,'#ffe095');shine(a,b+15,29,'#ff9b32aa')
       }
     }
   }
   box(0,y+60,W,H,grad(y+60,H,'#42242f','#211629','#0a1326'))
   for(let j=0;j<18;j++){
     const a=j*W/17
     poly('#e59a671c',a,y+60,a+3,y+60,W/2+(a-W/2)*1.48+4,H,W/2+(a-W/2)*1.48,H)
   }
   for(let j=0;j<41;j++){
     const a=((j*347)%1500)/1500*W+20*sin(t+j),b=y+53*cos(t+j)-sin(j*439)*117
     oval(a,b,2,2,'#f5ffb3');shine(a,b,14,'#ece36066')
   }
 }
 function actor(img,id,size,t){
   if(!img?.naturalWidth)return
   const a=catalog.cast[id].avatarCrop,w=size*a.zoom
   c.save()
   c.translate(0,103);c.rotate(.022*sin(t*1.93+id))
   c.translate(0,-103+sin(t*2.7+id)*2)
   c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   c.restore()
 }
 // The head is anchored at the same avatar crop as the Sim portrait.
 // Slide down the pillow and draw the quilt over the shoulders on landing.
 function bed(img,id,x,y,z,t,color,rest,tilt,active,large,side){
   local(x,y,z,()=>{
     const breathing=sin(2.4*t+id)*1.6
     const edge=93-33*rest+breathing,glow=active?'#ffde87':color
     oval(0,200,111,21,'#06081977')
     if(active)shine(0,24,184,'#ffd77c9c')
     box(-88,-31,176,232,'#180f2c',38)
     box(-84,-27,168,224,grad(-27,198,glow,'#311f37'),35)
     box(-78,-22,156,210,'#17243c',32)
     box(-74,-20,148,121,grad(-20,101,'#fff2c7','#c58a75'),33)
     box(-66,-15,132,90,grad(-15,75,'#fff7dd','#e5bba4'),27)
     for(const sign of [-1,1])poly('#8b53563d',sign*71,16,sign*46,41,sign*70,33)
     if(img?.naturalWidth){
       const a=catalog.cast[id].avatarCrop,size=large?132:115,w=size*a.zoom
       c.save()
       c.beginPath();c.moveTo(-143,-156);c.lineTo(143,-156);c.lineTo(103,12)
       c.lineTo(76,72);c.lineTo(70,118);c.lineTo(-70,118);c.lineTo(-76,72);c.lineTo(-103,12);c.clip()
       c.translate(0,99);c.rotate(tilt*(1-rest))
       c.translate(0,-99+rest*42+breathing);c.rotate(side*rest*.36)
       c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
       if(rest){
         c.globalAlpha=ease(rest*2.7)
         c.translate(0,-24-26*(1-ease(rest*1.52)))
         c.scale(size/100,size/100)
         box(-26,-6,52,10,'#311f3e',4)
         box(-21,-10,42,19,color,8)
         box(-20,-9,40,17,'#201e42',8)
         for(const d of [-1,1]){
           c.strokeStyle='#ffdda0';c.lineWidth=1.6;c.beginPath();c.arc(d*9,-2,5,.3,PI-.3);c.stroke()
         }
       }
       c.restore()
     }
     box(-85,edge,170,198-edge,'#08132a',24)
     box(-81,edge,162,194-edge,grad(edge,194,color,'#233c59','#101831'),22)
     for(let i=0;i<4;i++){
       const v=mix(edge,183,(i+1)/5)
       box(-77,v,154,4,'#060d264a',2)
       box(-76,v+4,152,1,'#fffae045')
     }
     for(const d of [-1,1]){
       box(d*67-3,edge+8,6,164-edge,'#12203a48',3)
       box(d*67-2,edge+9,2,163-edge,'#fff5b930')
     }
     box(-5,edge+4,10,186-edge,'#141b30',3)
     box(-1,edge+5,2,182-edge,'#f8deb087',2)
     box(-84,edge-8,168,21,'#18273c',11)
     box(-82,edge-10,164,18,color,9)
     box(-73,edge-8,146,3,'#ffffff6b',2)
     box(-7,edge-3,14,21,'#fff0ab',4);box(-3,edge+8,6,6,'#603631',2)
     if(large){
       // A little embroidered pine patch on the sleeping bag.
       oval(39,edge+34,16,16,'#ffe7a9')
       oval(39,edge+34,14,14,'#18363f')
       poly(color,39,edge+22,32,edge+34,36,edge+34,30,edge+41,48,edge+41,42,edge+34,46,edge+34)
     }
     if(rest){
       c.globalAlpha=rest
       for(let j=0;j<(large?3:1);j++){
         const q=(j/3+.33*t+id*.43)%1
         c.font='bold '+(19+16*q)+'px Sim';c.fillStyle='#cef7ff'
         c.globalAlpha=rest*(1-q*q)
         c.fillText('z',side*(48+sin(q*4)*13)-8,5-84*q)
       }
       c.globalAlpha=1
     }
   })
 }
 function brazier(x,y,z,t){
   local(x,y,z,()=>{
     oval(0,9,147,32,'#100d2090')
     shine(0,-35,273,'#ff542881')
     for(let i=0;i<14;i++){
       const a=i*PI/7,X=113*sin(a),Y=21*cos(a)
       poly(grad(Y-16,Y+20,'#fdac65','#6e414b','#362134'),X-26,Y,X-19,Y-14,X+10,Y-18,X+24,Y+4,X+7,Y+14,X-21,Y+14)
     }
     for(const d of [-1,1]){
       c.save();c.rotate(.17*d)
       box(-93,-16,186,27,grad(-16,11,'#cc5e2e','#451e29'),11)
       oval(85*d,-2,10,12,'#fcaf5c');oval(85*d,-2,5,7,'#8e3f36')
       c.restore()
     }
     for(let j=0;j<16;j++){
       const X=sin(j*3.7)*65,F=(j<9?130:78)-Math.abs(X)*.78+18*sin(5*t+j*4)
       c.beginPath();c.moveTo(X-25,0)
       c.bezierCurveTo(X-33,-35,X+22,-F*.8,X+17*sin(t*4+j),-F)
       c.quadraticCurveTo(X+41,-46,X+21,0)
       c.fillStyle=j<9?grad(-F,0,'#ff5222','#ffb42c'):grad(-F,0,'#ffb537','#fffab7')
       c.fill()
     }
     shine(0,-28,125,'#ffce5fa3')
     for(let i=0;i<34;i++){
       const f=(t*.47+i*.37)%1
       oval(sin(i)*58+22*f*sin(3*t+i),-30-200*f,2*(1-f),4*(1-f),'#ffdf80')
     }
   })
 }
 function lantern(x,y,z,t){
   local(x,y,z,()=>{
     oval(0,4,36,9,'#0c0b1c92')
     c.strokeStyle='#271630';c.lineWidth=5;c.beginPath();c.arc(0,-60,18,0,PI*2);c.stroke()
     box(-25,-57,50,59,'#27172a',9)
     box(-18,-52,36,46,grad(-52,-6,'#ff852a','#fff3ae'),5)
     box(-26,-5,52,7,'#7f4143',3)
     poly('#af5441',-30,-55,-16,-69,16,-69,30,-55)
     shine(0,-29,90+5*sin(5*t),'#ffb739a6')
     box(-4,-39,8,27,'#fffecc',4)
   })
 }
 const mix=(a,b,q)=>a+(b-a)*q
 // Each beat is derived from the playback clock so a scrub can undo a nod.
 function sway(id,time,dawn,side){
   const u=time+(id%5)*.11+.18*dawn
   const first=ease((u-1.6)/.83)*(1-ease((u-2.44)/.28))
   const second=ease((u-3.6)/.68)*(1-ease((u-4.3)/.28))
   const startle=ease((u-2.44)/.3)*(1-ease((u-2.75)/.48))
   switch(id%3){
     case 0: // Droop towards the neighbour, then nod off the other way.
       return [-side*(first*.22-second*.26),first*11+second*16]
     case 1: // Sit bolt upright, shake it off, sink into the pillow.
       return [side*(first*.17+startle*.1*sin(u*22)),first*19-startle*12+second*22]
     default:
       return [side*(first*.25+second*.15-startle*.09),first*9+second*14-startle*6]
   }
 }
 function callOut(x,y,z,side,q){
   if(q<=0||q>=1)return
   local(x,y,z*ease(q*5),()=>{
     c.globalAlpha=1-ease((q-.54)/.46)
     c.scale(side,1)
     for(let j=-1;j<=1;j++){
       c.save();c.rotate(j*.53-.41)
       poly('#381c35',0,0,29,-9,29,6)
       poly('#ffdc78',6,0,27,-6,27,4)
       c.restore()
     }
   })
 }
 function vigil(s,m,imgs,stage,canvas,time,still){
   const W=canvas.width,H=canvas.height,portrait=W/H<1.12
   const closeup=m.champion!=null&&time>=2.55
   const swap=m.groups[m.team]?.includes(m.partner)?m.index%2:m.team
   const duet=closeup?[m.champion]:m.pact||(m.id!=null?(swap?[m.partner,m.id]:[m.id,m.partner]):null)
   const fallen=m.id!=null&&time>=6
   const rest=still?Number(fallen):ease((time-5.17)/1.17)
   const minute=mix(m.from,m.to,still?Number(fallen):ease(time/6))
   const t=still?0:time+8*m.slept.length
   const dawn=minute/m.finish
   const dial=stage.querySelector('.dial'),clock=dial.querySelector('time')
   const stamp=format(m.start+minute)
   if(clock.textContent!==stamp)clock.textContent=stamp
   dial.style.setProperty('--hand',(m.start+minute)*6+'deg')
   dial.style.setProperty('--hour',(m.start+minute)*.5+'deg')
   m.counts.forEach((v,i)=>{
     const n=v-Number(fallen&&i===m.team)
     if(el('awake'+i).textContent!==n+' / '+m.groups[i].length)el('awake'+i).textContent=n+' / '+m.groups[i].length
   })
   const speaker=closeup?m.champion:m.pact?s.people[0]:time<2.9?m.id:m.partner
   const speakerSide=duet?.indexOf(speaker)
   const key=fallen?'asleep':duet?'talk'+speaker:'wide'
   const cap=stage.querySelector('.nightCaption')
   if(cap.dataset.key!==key){
     cap.dataset.key=key
     const team=Number(m.groups[1].includes(fallen?m.id:speaker))
     const bubble=duet&&!fallen
     stage.style.setProperty('--tone',live.teams[team].color)
     cap.className='nightCaption '+(bubble?'talking':fallen?'dozed':'watchWide')
     cap.querySelector('h1').textContent=duet?catalog.cast[fallen?m.id:speaker].name:s.headline
     cap.querySelector('small').textContent=fallen?'Elaludt · '+format(m.start+m.to):s.label
     cap.querySelector('p').textContent=fallen?(m.final?'A csapat utolsó ébren maradt tagja is elaludt.':''):speaker===m.partner&&m.id!=null?m.reply:closeup?m.reaction:s.text
     cap.querySelector('p').classList.toggle('speech',!!bubble)
     stage.dataset.asleep=String(fallen)
     stage.dataset.speaker=bubble?speaker:''
   }
   if(!s.broll&&m.id!=null&&el('journal').dataset.live!==String(fallen))campPlayer.chapters(season.shows[episode].shots,cut,fallen)
   if(m.pact&&s.event)stage.querySelector('.pactBond').hidden=time<3.3
   c=canvas.getContext('2d');c.save();c.resetTransform()
   const unit=H/(portrait?1390:900)
   c.scale(unit,unit)
   landscape(W/unit,H/unit,dawn,t)
   c.resetTransform()
   const zFire=Math.min(H/850,W/1380)
   const fireY=duet?portrait?.339:.735:portrait?.61:.723
   const push=still?0:ease(time/5.9)*(1-.58*ease((time-6.1)/1.9))
   const fireX=closeup&&!portrait?.684:.5
   brazier(W*fireX,H*fireY,zFire*(duet?.91:1.04)*(1-.32*dawn)*(1+.05*push),t)
   const color=id=>live.teams[Number(m.groups[1].includes(id))].color
   const roster=m.groups.flat(),img=id=>imgs[roster.indexOf(id)]
   const sleep=id=>m.slept.includes(id)?1:0
   function drowsy(id){
     const phase=(t*.53+id*.683)%1
     const nod=ease((phase-.34)*4.4)*(1-ease((phase-.75)*9))
     return still?0:(id%2?1:-1)*(.034*sin(t*1.95+id)+(.044+.11*dawn)*nod)
   }
   // The rest of the camp stays in frame. No duplicate of the featured pair.
   const byTeam=m.groups.map(group=>group.filter(id=>!duet?.includes(id)))
   byTeam.forEach((g,k)=>{
     const rows=portrait&&duet?3:duet?4:portrait?4:3
     const span=duet&&!portrait?.211:.414
     const dx=W*span/Math.ceil(11/rows)
     const dy=H*(duet?portrait?.075:.125:portrait?.134:.174)
     const center=W*(k?1-span*.5-.025:span*.5+.025)
     const y0=H*(duet?portrait?.232:.384:portrait?.343:.392)
     let start=0
     for(let r=0;r<rows;r++){
       const n=Math.ceil((g.length-start)/(rows-r))
       const size=Math.min(dx/192,dy/264)*(.91+.041*r)
       for(let j=0;j<n;j++){
         const id=g[start++],awake=m.leaders?.includes(id)
         const X=center+(j-(n-1)/2)*dx
         const Y=y0+dy*(r+.09*cos(j*2.7+r))
         bed(img(id),id,X,Y,size,t,color(id),sleep(id),drowsy(id),awake,false,k?1:-1)
       }
     }
   })
   if(duet){
     const span=portrait?.23:Math.min(.194,.34*H/W)
     const scale=Math.min(W*span/114,H/(portrait?672:496))*(1+.07*push)*(closeup?1.26:1)
     const focus=still||portrait||m.id==null?0:ease((time-3.65)/2.45)*(1-ease((time-6.55)/1.45))*(m.final?.19:.035+.02*(m.index%4))
     const pan=still||closeup?0:(m.pact?(speakerSide?1:-1):((swap?-1:1)*(2*ease((time-2.55)/.76)-1)))*.008
     const level=H*(portrait?.704:closeup?.556:.509)
     for(const [j,id] of duet.entries()){
       const side=j?1:-1,fall=id===m.id
       const x=closeup?W*.5:W*(.5+side*span-pan)
       const speaking=speaker===id&&!fallen
       const [roll,drop]=fall&&!still?sway(id,time,dawn,side):[0,0]
       const reach=still?0:ease((time-2.35)/.8)*(1-ease((time-5.2)/1.5))
       const tilt=fall?drowsy(id)+roll-side*.18*rest:drowsy(id)*.52-side*.16*reach
       const surprise=closeup&&!still?ease((time-2.65)/.25)*(1-ease((time-3)/.58)):0
       const y=level+scale*(fall?drop:speaking?3*sin(5*t)-14*surprise:0)
       const zoom=fall?1+focus:1-focus*.32
       bed(img(id),id,x,y+(zoom-1)*scale*35,scale*zoom,t,color(id),fall?rest:0,tilt,speaking,true,side)
       if(!still&&!fall&&m.id!=null){
         callOut(x-side*scale*53,y-scale*30,scale,-side,(time-2.91)/.74)
         if(m.final)callOut(x-side*scale*53,y-scale*30,scale,-side,(time-5.22)/.68)
       }
       if((fallen&&fall)||speaking)cap.style.setProperty('--anchor',x/W*100+'%')
     }
   }
   for(const side of [-1,1]){
     const x=duet?(portrait?.41:.262):.46
     lantern(W*(.5+side*x),H*(portrait?.933:.911),zFire*1.13,t)
   }
   c.restore()
 }
 function breakfast(s,imgs,W,H,small,t){
   const scale=small?.9:1.04
   const people=s.people.slice(1);people.splice(2,0,null)
   people.splice(small?8:5,0,s.people[0])
   let index=0
   const rows=small?[4,4,3]:[5,6]
   rows.forEach((count,row)=>{
     const y=H*(small?.215+row*.224:.29+row*.32)
     const span=Math.min(W*.92/count,219)
     for(let j=0;j<count;j++){
       const x=W/2+span*(j-(count-1)/2),id=people[index++]
       local(x,y,scale,()=>{
         box(-66,11,132,172,'#59292b',9)
         for(let l=0;l<3;l++)box(-61,15+l*31,122,24,'#ae5836',5)
         if(id!=null){
           c.save();c.beginPath();c.rect(-108,-125,216,267);c.clip()
           actor(imgs[s.people.indexOf(id)],id,123,t);c.restore()
         }else{
           box(-51,34,102,71,'#336269',4)
           box(-51,86,102,8,'#a4e5cf')
         }
       })
     }
     box(0,y+116*scale,W,116*scale,grad(y+116*scale,y+228*scale,'#ce703d','#ffbf65','#733526','#341e27'))
     for(let j=0;j<count;j++)local(W/2+span*(j-(count-1)/2),y+138*scale,scale,()=>{
       oval(-23,13,66,14,'#6a2829');oval(-23,8,66,14,'#fff6c1')
       if(row!==0||j!==2){
         for(let i=0;i<3;i++)oval(-22,3-i*6,39,9,i%2?'#b15528':'#f89931')
         box(-34,-21,23,11,'#ffeb6f',4)
       }
       oval(76,0,19,19,'#ecddba');oval(76,0,12,12,'#722c22')
       box(30,-29,46,57,row===0&&j===2?'#bd3729':'#165966',7)
       oval(53,-29,23,6,'#fff5cf');oval(53,-29,19,4,'#532729')
       for(let k=0;k<4;k++){
         const u=(t*.63+k/4)%1
         oval(52+6*sin(8*u),-34-u*43,4+5*u,7,'rgba(255,244,198,'+(.34*(1-u))+')')
       }
     })
   })
 }
 function mount(s,stage){
   const b=s.kind==='breakfast',m=s.watch
   el('mark').hidden=true
   stage.className=m?'cinematic nightFilm':'cinematic watchSet '+s.kind
   const team=m?.won??m?.team??s.team??0
   stage.style.setProperty('--tone',live.teams[team].color)
   const imgs=(m?m.groups.flat():s.people).map(i=>'<img alt="'+person(i)+'" src="'+esc(catalog.cast[i].src)+'">').join('')
   const tally=m?'<div class="nightScore">'+live.teams.map((g,i)=>'<div style="--team:'+g.color+'">'+emblem(g)+'<span>'+esc(g.name)+'</span><b id="awake'+i+'"></b></div>').join('')+'</div><div class="dial"><i></i><time></time></div>':''
   const speaking=b||m?.id!=null
   const subtitle=b?person(s.people[0]):esc(s.headline)
   const cap='<div class="nightCaption"><small>'+esc(s.label)+'</small><h1>'+subtitle+'</h1><p class="'+(speaking?'speech':'')+'">'+esc(s.text)+'</p></div>'
   stage.innerHTML='<canvas id="set"></canvas><div hidden>'+imgs+'</div><div class="shade"></div>'+tally+cap+(m?.pact&&s.event?'<div class="pactBond" hidden>Bizalom +'+s.event.value+'</div>':'')
   const photos=stage.querySelectorAll('img')
   Promise.all([...photos].map(i=>i.decode())).then(()=>{
     if(photos[0]?.isConnected)progress(s)
   }).catch(()=>{})
   return true
 }
 function draw(s,time){
   const canvas=el('set'),stage=el('stage'),m=s.watch
   lake.fit(canvas)
   const still=reduced.matches,t=still?0:time,imgs=stage.querySelectorAll('img')
   if(s.kind==='daybreak'){
     lake.draw(canvas,t,{style:0,focus:733+53*t,zoom:1.55-t*.07,jetty:true})
     return
   }
   const w=canvas.width,h=canvas.height,small=w/h<1.17,W=small?1060:1600,H=small?1360:900
   if(!m){
     campArt.draw(canvas,{location:'mess'},t)
     c=canvas.getContext('2d');c.save()
     const k=Math.min(w/W,h/H)
     c.setTransform(k,0,0,k,(w-W*k)/2,(h-H*k)/2)
     breakfast(s,imgs,W,H,small,t)
     c.restore();return
   }
   vigil(s,m,imgs,stage,canvas,time,still)
 }
 function journal(current,shots,prev,tag){
   const rows=prev.filter(s=>s.watch?.id!=null)
   if(!current.watch&&!rows.length)return ''
   const groups=shots.find(s=>s.watch).watch.groups
   const time=rows.at(-1)?.watch.to||0
   return '<h3>Éjjeli őrség · '+format(1140+time)+'</h3><div class="scoreJournal">'+groups.map((g,i)=>{
     const n=rows.filter(s=>s.watch.team===i).length
     return '<div>'+tag(i)+'<p>'+n+' alvó</p><b>'+ (g.length-n)+' fő ébren</b></div>'
   }).join('')+'</div><div class="jumpHistory">'+rows.reverse().map(s=>'<button data-cut="'+shots.indexOf(s)+'">'+avatar(catalog.cast[s.watch.id])+'<span><b>'+person(s.watch.id)+'</b><br>Elaludt</span><strong>'+format(1140+s.watch.to)+'</strong></button>').join('')+'</div>'
 }
 return {mount,draw,journal}
})()
