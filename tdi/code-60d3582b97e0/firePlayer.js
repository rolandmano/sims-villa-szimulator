const firePlayer=(()=>{
 const {sin,cos,PI}=Math
 const clamp=v=>Math.max(0,Math.min(1,v))
 const ease=v=>clamp(v)**2*(3-2*clamp(v))
 let c
 function gradient(x,y,X,Y,...colors){
   const g=c.createLinearGradient(x,y,X,Y)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   return g
 }


 function box(x,y,w,h,color,r=0){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,w,h,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()
 }
 function poly(color,...p){
   c.fillStyle=color;c.beginPath();c.moveTo(...p[0])
   for(const v of p.slice(1))c.lineTo(...v)
   c.closePath();c.fill()
 }
 function glow(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ff912a00')
   oval(x,y,r,r,g)
 }
 const bronze=w=>gradient(-w,0,w,0,'#7b371f','#ec9943','#fff4ac','#f5a84b','#883f21','#ffcd70')
 function seal(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s)
   oval(0,3,33,33,'#54182b');oval(0,0,33,33,'#f64a28');oval(0,0,28,28,'#a81d29')
   for(let j=0;j<3;j++)poly('#ffca70',[0,-21+j*9],[-10-j*3,-6+j*9],[10+j*3,-6+j*9])
   box(-2,10,4,8,'#ffca70')
   c.restore()
 }
 function ballot(t){
   glow(-14,-117,279,'#ffac5273')
   // Lid, slot, envelope, front lip, then the lock.
   oval(0,179,211,27,'#0e061bd4')
   poly('#4b282a',[-164,-13],[-121,-58],[121,-58],[164,-13])
   poly(bronze(160),[-162,-17],[-119,-57],[119,-57],[162,-17])
   box(-99,-42,198,13,'#160d20',6)
   const f=ease((t-1.82)/.51),fall=ease((t-2.52)/.67)
   c.save();c.beginPath();c.rect(-280,-360,560,326);c.clip()
   c.translate(0,-153+192*fall+4*sin(5*t));c.rotate((-.11+.036*sin(4*t))*(1-fall))
   c.scale(1.05-.31*f,1-.22*f)
   box(-108,-65,216,130,'#763d30',5)
   box(-108,-69,216,130,gradient(0,-70,0,60,'#fffae5','#ebc282'),5)
   if(t<2.15){
     box(-85,-43,170,3,'#b67a46')
     for(let i=0;i<5;i++)box(-83,-30+16*i,166,1,'#b67a4688')
     // The writing stays on the concealed side of the folded ballot.
     const y=-69+f*83
     poly('#d59965',[-108,-64],[108,-64],[0,y+7])
     poly('#fff6d8',[-108,-68],[108,-68],[0,y])
   }else{
     poly('#d59965',[-108,-64],[108,-64],[0,22])
     poly('#fff6d8',[-108,-68],[108,-68],[0,14])
     seal(0,10,.81*ease((t-2.15)/.23))
   }
   if(t<1.93){
     c.save();c.translate(-61+clamp(t/1.76)*131,20+6*sin(26*t));c.rotate(.56)
     box(-6,-127,13,105,'#f2a923',2);box(-5,-130,11,12,'#ff6b5b')
     box(-4,-112,3,88,'#ffed86');poly('#ffd899',[-6,-23],[7,-23],[0,0]);box(-2,-6,4,7,'#33202a');c.restore()
   }
   c.restore()
   box(-153,-17,306,191,'#241324',10)
   for(let j=0;j<7;j++){
     const x=-147+42*j
     box(x,-7,40,164,gradient(x,0,x+40,0,'#54212b','#84392e','#5c212a'),3)
     for(let i=0;i<7;i++)box(x+3+i*5,12+23*sin(i*7+j),1,81+32*cos(j*4+i),'#320d204f')
   }
   for(const x of [-138,108]){
     box(x,-16,30,182,gradient(x,0,x+30,0,'#412337','#e78939','#7e3626'),4)
     for(let j=0;j<5;j++)oval(x+15,13+j*31,4,4,'#ffcc6d')
   }
   for(const h of [-22,149]){
     box(-164,h,328,26,bronze(160),6)
     box(-156,h+4,312,3,'#ffecab')
   }
   box(-40,31,80,85,bronze(40),14)
   oval(0,64,12,12,'#371627');poly('#371627',[0,65],[-10,95],[10,95])
   glow(0,-26,97,'rgba(255,220,108,'+.75*sin(PI*clamp((t-3.04)*2.1))+')')
 }
 function sweet(x,y,a,s=1){
   c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
   oval(1,28,36,10,'#60293260')
   box(-34,-26,68,54,gradient(-34,0,34,0,'#ce8668','#fff3d4','#fffef6','#fbe3c8','#dd8967'),9)
   oval(0,22,34,11,gradient(-34,0,34,0,'#dc9d79','#fff3d4','#f4cba3','#da8664'))
   oval(0,-23,34,12,'#fffdf4')
   oval(-2,-24,26,8,'#ffefd9')
   for(let i=0;i<18;i++)oval(27*sin(i*19),cos(i*13)*22,1,1,'#bc594722')
   c.restore()
 }
 function tray(n){
   glow(0,-60,304,'#f6944385')
   oval(0,26,202,67,'#240f22')
   oval(0,12,233,76,bronze(226))
   oval(0,3,235,66,'#ffeca1')
   oval(0,3,222,60,gradient(0,-55,0,73,'#4c2031','#cd672c','#f89e45'))
   oval(0,3,188,47,'#69322e')
   const pos=[[0,12],[-82,10],[82,9],[-156,-2],[156,-1],[-45,-56],[45,-56],[-115,-63],[119,-64],[0,-120],[71,-121]]
   for(let j=n-1;j>=0;j--){
     const [x,y]=pos[j]
     sweet(x,y,sin(j*6.93)*.32)
   }
 }
 function objects(s,t){
   const fg=el('objects')
   if(!fg)return
   lake.fit(fg);c=fg.getContext('2d')
   const w=fg.width,h=fg.height,small=w/h<1.18
   c.clearRect(0,0,w,h)
   const k=Math.min(w/1600,h/900)
   c.save()
   if(s.ritual==='draw'||s.shortStraw){
     const n=s.shortStraw?1:s.people.length
     const z=k*(s.shortStraw?.8:small?1.32:1.04)*Math.min(1,5/n)
     c.translate(w*(s.shortStraw?.91:.5),h*(s.shortStraw?.27:small?.43:.54))
     c.scale(z,z)
     for(let i=0;i<n;i++){
       c.save()
       c.translate((i-(n-1)/2)*174,11*sin(t*1.6+i))
       c.rotate(.1*sin(i*7+1))
       const open=s.shortStraw?ease((t-.6)/1.4):0
       const a=ease((t-.75-i*.22)/.8)
       c.globalAlpha=reduced.matches?1:a
       if(s.shortStraw){
         glow(0,-71,143,'#ffb64aab')
         box(-6,-56-91*open,12,105,bronze(7),6)
         box(-6,-62-91*open,12,18,'#dd4230',4)
       }
       box(-71,-47,142,95,'#773c32',5)
       box(-71,-52,142,96,gradient(0,-52,0,44,'#fff6d8','#da9354'),5)
       poly('#b6774f',[-70,-46],[70,-46],[0,16])
       poly('#fff0c1',[-70,-51],[70,-51],[0,10])
       seal(0,7,.54);c.restore()
     }
   }else if(s.ritual==='ballot'){
     c.translate(.753*w,h*(small?.41:.426));c.scale(k*(small?1.63:1.04),k*(small?1.63:1.04))
     ballot(t)
   }else if(s.ritual==='pair'){
     const z=k*(small?1.39:1.06)
     c.translate(w*.5,h*.61)
     c.scale(z,z)
     sweet(0,-41+sin(t*2)*4,.16,1.56)
   }
   c.restore()
 }
 function mount(s,stage,portrait){
   const {ritual:r,people:p}=s
   el('mark').hidden=true
   stage.className='cinematic council '+r
   stage.style.setProperty('--tone',s.team==null?'#ffc459':live.teams[s.team].color)
   const master=councilSet.uses(r)
   const roster=['tie','draw'].includes(r)
   const double=r==='pair'
   const speaking=r==='ballot'
   const group=master?councilSet.mount(r,p):roster?'<div class="roll">'+p.map(i=>'<div>'+avatar(catalog.cast[i])+'<b>'+person(i)+'</b>'+'</div>').join('')+'</div>':''
   const actor=double?'<div class="half left">'+portrait(p[0])+'<strong>'+person(p[0])+'</strong></div><div class="half right">'+portrait(p[1])+'<strong>'+person(p[1])+'</strong></div>':speaking?portrait(s.role??p[0]):''
   const caption=r==='tray'?byId.get(live.guide).name+'  ·  Táborvezető':r==='rules'?byId.get(live.host).name+'  ·  Műsorvezető':r==='ballot'?(s.round?'Újraszavazás':'Titkos szavazás')+'   '+pad(s.number)+' / '+s.total:s.award?'Marad a táborban   ·   '+pad(s.award)+' / '+s.capacity:r==='exit'&&s.team==null?(episode===14?'Az első egyéni kieső':'Egyéni kiesés'):r==='exit'?['','Az első kieső','A második kieső','A harmadik kieső','A negyedik kieső','Az ötödik kieső','A hatodik kieső','A hetedik kieső','A nyolcadik kieső','A kilencedik kieső','A tizedik kieső','A tizenegyedik kieső','A tizenkettedik kieső'][episode]:r==='sail'?'A búcsú hajója':r==='empty'?'A nap vége':r==='pair'?'Ketten várnak még':s.chapter
   const award=s.award?'<div class="suspense"><small>'+esc(s.chapter)+'</small><h1>'+(r==='last'?'És aki marad…':'A következő név…')+'</h1></div>':''
   const prop=['ballot','pair','draw'].includes(r)||s.shortStraw
   const label=r==='ballot'?'<small class="sealState"></small>':''
   const spoken=['ballot','rules','tray','sail'].includes(r)||s.award
   const words=esc(s.text)
   const image=r==='sail'?'<img id="passenger" hidden alt="'+esc(s.headline)+'" src="'+catalog.cast[p[0]].src+'">':''
   const farewell=councilSet.farewell(r)
   const speaker=r==='exit'?esc(byId.get(live.host).name):esc(s.headline)
   const line=r==='exit'?esc(s.headline)+', '+words[0].toLowerCase()+words.slice(1):words
   const card=farewell?'<section class="voiceCard"><h1>'+speaker+'</h1><p>'+line+'</p></section>':
     '<div class="credits"><small>'+esc(caption)+'</small><h1>'+esc(s.headline)+'</h1><p class="'+(spoken?'speech':'')+'">'+words+'</p></div>'
   stage.innerHTML='<canvas id="set"></canvas><div class="shade"></div>'+image+group+actor+
     (prop?'<canvas id="objects"></canvas>':'')+label+award+
     card+
     '<div class="iris"></div>'
   if(farewell)pierArrival.mount(stage.querySelector('.farewellRig'),{index:0})
   if(master){
     const images=stage.querySelectorAll('.setCast img')
     Promise.all([...images].map(i=>i.decode())).then(()=>{
       if(images[0].isConnected)progress(s)
     }).catch(()=>{})
   }
   return true
 }
 function draw(s,time){
   const r=s.ritual,stage=el('stage'),canvas=el('set')
   const t=reduced.matches?0:time,progress=t/s.seconds
   const reveal=s.award?time>=1.16:r==='ballot'?time>=3.12:false
   const status=r==='ballot'||s.award
   if(status&&stage.dataset.reveal!==String(reveal))stage.dataset.reveal=String(reveal)
   if(r==='circle'){
     const first=time<2.1&&!reduced.matches
     const heading=stage.querySelector('.credits h1')
     const title=first?s.chapter:s.headline
     if(heading.textContent!==title){
       heading.textContent=title
       stage.querySelector('.credits small').textContent=first?pad(episode+1)+'. epizód   ·   Sötétedés után':s.chapter
     }
     stage.style.setProperty('--roll',reduced.matches?1:ease((t-2.1)/.61))
   }
   if(r==='ballot'){
     const state=stage.querySelector('.sealState')
     const text=reveal?'✓ Szavazat leadva':time>=1.95?'Lezárva':'A fülkében'
     if(state.textContent!==text)state.textContent=text
   }
   if(status&&el('journal').dataset.live!==String(reveal))campPlayer.chapters(season.shows[episode].shots,cut,reveal)
   lake.fit(canvas)
   const push=ease(progress)
   if(councilSet.uses(r)){
     c=canvas.getContext('2d')
     councilSet.draw(c,s,time,sweet,tray)
   }else if(r==='sail'){
     stage.style.setProperty('--wave',1-ease((t-3.1)/1.1))
     const small=canvas.width<canvas.height
     const u=ease((t-1.6)/8.86)
     const zoom=1+(small?.75:1.75)*(1-ease(t/8.1))
     const ship=.476+.539*u
     lake.draw(canvas,t,{style:2,focus:(small?802:854)+242*sin(u*PI),zoom,lift:157*(1-push),ship,
       passengers:[{image:el('passenger'),member:catalog.cast[s.people[0]]}],farewell:true,lantern:s.lantern&&!reduced.matches})
   }else if(r==='empty'){
     campArt.draw(canvas,{kind:'camp',location:'cabin'},t)
   }else if(r==='ballot'){
     campArt.draw(canvas,{kind:'camp',location:'vote'},t)
   }else{
     lake.draw(canvas,t,{style:2,jetty:false,focus:925,zoom:1.01+.095*push})
     campArt.embers(canvas,t,true)
   }
   objects(s,reduced.matches?(reveal||s.shortStraw?3.5:0):t)
   stage.style.setProperty('--push',1+.057*push)
   stage.style.setProperty('--appear',s.award&&!reduced.matches?ease((time-1.16)/.43):1)
   stage.style.setProperty('--fade',reduced.matches?0:Math.max((r==='circle'||r==='empty')?.8*(1-ease(time/1.1)):0,r==='empty'?ease((time-4.8)/1.2):0))
 }
 function journal(current,shots,prev){
   const {hide,duet,voters:team}=season.shows[episode]
   const done=prev.filter(s=>s.award),names=done.map(s=>s.people[0])
   const sealed=prev.filter(s=>s.ritual==='ballot'&&s.round===(current.round||0))
   const voters=sealed.map(s=>s.people[0])
   const voting=current.ritual==='ballot'
   const waitingOut=current.round?prev.find(s=>s.ritual==='tie').people:[]
   const departed=prev.find(s=>s.ritual==='exit')|| (current.ritual==='exit'?current:null)
   const line=voting?'Lezárt szavazatok · '+sealed.length+' / '+current.total:
     departed?'A tábortűz után':'Kiosztott mályvacukrok · '+done.length+' / '+current.capacity
   const card=(id)=>{
     const j=names.indexOf(id),v=voters.indexOf(id),out=departed?.people[0]===id
     const scene=voting?sealed[v]:out?departed:done[j]
     const protectedNow=(duet||hide)?.safe.includes(id)&&!voting&&j<0
     const state=protectedNow?'Védett':voting?v>=0?'Leadta':waitingOut.includes(id)?'Nem szavaz':'Várakozik':out?'Búcsúzik':j>=0?pad(j+1)+' · Marad':'Várakozik'
     return '<button '+(scene?'data-cut="'+shots.indexOf(scene)+'"':'disabled')+' class="'+(out?'leaving':scene||protectedNow?'given':'')+'">'+avatar(catalog.cast[id])+'<span><b>'+person(id)+'</b><br>'+state+'</span></button>'
   }
   return '<h3>'+line+'</h3><div class="rollCall">'+team.map(card).join('')+'</div>'
 }
 return {mount,draw,journal}
})()
