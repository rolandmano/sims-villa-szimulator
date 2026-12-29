// Original landscape. Static scenery is drawn once per light setting.
// The camera, ripples, reflections, wakes and foreground move on separate planes.
const lake = (() => {
  const tau=Math.PI*2, sin=Math.sin, cos=Math.cos
  const buffer=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
  let c,rnd
  function grad(y,Y,...colors){
    const g=c.createLinearGradient(0,y,0,Y)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  function glow(x,y,r,center,edge){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,center);g.addColorStop(1,edge)
    ellipse(x,y,r,r,g)
  }
  function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function poly(color,...p){
    c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    c.closePath();c.fill()
  }
  function line(color,w,...p){
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    c.stroke()
  }
  function ellipse(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
  function local(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
  function pine(x,y,h,color,light){
    local(x,y,h/100,()=>{
      box(-1.6,-95,3.2,96,color)
      for(let j=0;j<7;j++){
        const w=4+j*2.15, v=-103+j*10.6
        poly(color,0,v,-w,v+25,-w*.49,v+22,-w*.66,v+26,1,v+23,w,v+26,w*.75,v+20,w*.87,v+22)
        if(light)poly(light,0,v,-w,v+25,-w*.53,v+21,-w*.6,v+24,0,v+15,-w*.22,v+16)
      }
    })
  }
  function house(x,y,s){
    local(x,y,s,()=>{
      box(-86,-103,182,105,'#472e30')
      box(-72,-98,108,98,'#a24e2d')
      for(let a=-88;a<0;a+=10){
        box(-72,a,166,2,'#321d2780')
        box(-70,a+2,104,1,'#ffb464')
      }
      box(47,-155,20,61,'#53393d');box(45,-157,24,7,'#ad6842')
      poly('#322338',-97,-83,-20,-180,68,-168,121,-85)
      poly('#683537',-19,-173,67,-164,118,-91,50,-91)
      for(let a=-10;a<70;a+=10)line('#db654339',3,a,-168+(a+10)*.085,a+62,-92)
      poly('#ca6635',-81,-88,-20,-164,42,-88)
      poly('#733627',-73,-88,-20,-152,31,-88)
      line('#ffd583',6,-98,-81,-20,-178,57,-86,120,-86)
      line('#522a27',5,-20,-151,-20,-91)
      for(let a of [-56,7,67]){
        box(a-13,-74,26,38,'#281f29')
        box(a-10,-71,20,31,'#ffb440')
        box(a-9,-69,17,13,'#fff6b8')
        box(a-1,-71,3,33,'#713727');box(a-10,-57,20,3,'#713727')
        glow(a,-55,44,'#ffa33270','#ffa33200')
      }
      box(-36,-68,31,68,'#341d21')
      box(-32,-64,23,61,'#754230')
      box(-28,-60,15,21,'#ffd164')
      line('#ed9c4b',2,-80,-86,42,-86)
      for(let a=-84;a<=101;a+=14)box(a,-28,4,30,'#311d27')
      for(let a of [-82,38,95])box(a,-83,6,89,'#482429')
      box(-86,-31,192,6,'#5f3829');box(-86,-31,192,2,'#ffae46')
      box(-90,-4,204,10,'#311e25')
      for(let j=0;j<4;j++)box(-42-j*2,j*5,42+j*4,4,'#bc7343')
      ellipse(-20,-111,10,10,'#43242d');ellipse(-20,-111,7,7,'#ffe58f')
    })
  }
  const sets=new Map()
  function paint(style){
    if(sets.has(style))return sets.get(style)
    const night=style===2,day=style===1
    rnd=createRng(4831).next
    const bg=buffer(1800,920);c=bg.getContext('2d')
    const sky=night?['#0a133f','#35346c','#ba5777','#fea264']:day?['#086099','#27b8d5','#96e0db','#ffefb8']:['#303063','#bd5460','#ff9359','#ffdc7f']
    box(0,0,1800,920,grad(0,556,...sky))
    if(night)for(let i=0;i<320;i++)ellipse(rnd()*1800,rnd()*380,rnd()*1.7,1.3,'#fffde6c0')
    const sx=946,sy=night?219:day?240:380
    glow(sx,sy,450,night?'#febddb88':'#fff79dda','#fff5a500')
    ellipse(sx,sy,night?55:102,night?55:102,night?'#fff9e4':'#fff5b4')
    if(night)ellipse(sx-19,sy-13,51,51,'#54497d')
    for(let i=0;i<30;i++){
      const x=rnd()*1800,y=70+rnd()*332,w=40+rnd()*320
      const color=night?'#ff8b9633':day?'#fff9ed75':'#ffe3a775'
      poly(color,x,y,x+w*.22,y-6,x+w*.27,y-16,x+w*.39,y-21,x+w*.5,y-37,x+w*.61,y-32,x+w*.68,y-14,x+w,y-4)
      box(x-35,y+7,w*.53,3,color)
    }
    for(let layer=0;layer<3;layer++){
      const y=520+layer*16
      const shades=night?['#774567','#463759','#242945']:day?['#689ea5','#3f858c','#24656e']:['#c86a5c','#98525d','#584258']
      let last=400
      for(let x=-100;x<1900;x+=62){
        const top=395+layer*37-71*cos(x*.007+layer*.52)-rnd()*(108-layer*33)+114*Math.exp(-((x-920)**2)/56000)
        poly(shades[layer],x-1,last,x+63,top,x+63,y,x-1,y)
        poly('#ffe89a23',x,last,x+62,top,x+25,top+69,x+30,top+29)
        last=top
      }
    }
    for(let x=0;x<=1800;x+=5){
      const size=32+Math.abs(x-920)*.087
      pine(x,567,size*(.4+rnd()*.59),night?'#212442':day?'#1e5b65':'#3e3a51')
    }
    glow(sx,487,317,night?'#ff926830':'#ffc76197','#ffcc5200')
    for(const [center,width] of [[225,485],[1470,531]]){
      for(let l=0;l<3;l++){
        const shades=night?['#31304b','#19273d','#101e30']:day?['#297471','#085058','#073a47']:['#37505a','#183943','#102b38']
        for(let x=center-width;x<center+width;x+=9+l*6){
          const amount=1-Math.abs(center-x)/width
          const h=32+(50+178*amount)*(rnd()+.18)+sin(x/94)*25
          pine(x,564-l*3,h,shades[l],l===2?'#ffbd641c':null)
        }
      }
      ellipse(center,562,width+50,29,'#142d37')
    }
    poly('#17242e',930,572,1070,513,1310,500,1650,490,1800,561,1800,610,1420,594)
    poly('#974f36',970,566,1120,520,1480,505,1620,549,1350,562)
    for(let j=0;j<140;j++){
      const x=970+rnd()*700,y=554+(x-970)*.038+rnd()*15,w=rnd()*31
      poly('#332c37',x-w,y,x-5,y-w*.5,x+w*.6,y-w*.41,x+w,y+5)
      poly('#e3a552',x-w,y,x-5,y-w*.5,x+w*.6,y-w*.41,x-3,y-w*.34)
    }
    house(1510,513,.65);house(1128,525,.67);house(1310,529,1.18)
    pine(1454,555,284,'#123239','#286064');pine(1224,543,135,'#11282e','#295059')
    for(let x=1000;x<1580;x+=21){
      const y=474+sin((x-1000)/63)*18
      line('#241e2a',2,x,y,x+21,474+sin((x-979)/63)*18)
      ellipse(x,y+5,3,5,'#fff69c');glow(x,y+5,14,'#ffc540a9','#ffdd7300')
    }
    const water=night?['#885477','#302e57','#0a1a39']:day?['#67c6c5','#12889a','#074051']:['#bd7273','#386074','#052c43']
    box(0,590,1800,330,grad(566,905,...water))
    c.save();c.translate(0,1150);c.scale(1,-1);c.globalAlpha=.44;c.drawImage(bg,0,230,1800,345,0,230,1800,345);c.restore()
    for(let i=0;i<1350;i++){
      const x=rnd()*1800,y=583+335*rnd()
      box(x,y,3+rnd()*(y-500)*.15,rnd()*2+.5,rnd()<.48?'#fef4bd29':'#08142b42')
    }
    for(let i=0;i<400;i++){
      const y=579+rnd()*310
      const x=944+(rnd()+rnd()-1)*(y-458)*.56
      box(x,y,rnd()*37,1+rnd()*3,night?'#ffbdaf51':'#ffce746e')
    }
    const fg=buffer(1800,920);c=fg.getContext('2d')
    for(let x=0;x<450;x+=33)pine(x,840,935-x*1.6+rnd()*151,'#0a2130','#12303a')
    for(let x=1560;x<1830;x+=36)pine(x,870,220+(x-1560)*2.65+rnd()*180,'#091f2c','#13323c')
    for(let i=0;i<90;i++){
      const x=rnd()*1800,h=10+Math.abs(x-900)*.12+rnd()*33
      poly('#0b202b',x,920,x-22,920-h,x+34,920)
    }
    sets.set(style,{bg,fg});return {bg,fg}
  }
  function boat(x,y,s,t,passengers,farewell){
    local(x,y,s,()=>{
      c.rotate(.018*sin(t*4))
      ellipse(-28,17,196,10,'#071f31ab')
      for(let j=0;j<38;j++){
        const u=(j/38+t*.89)%1
        box(-113-u*470,7+sin(j*3.1)*(6+u*23),76*(1-u),2+u*2,'#ffeabe95')
      }
      poly('#291e29',-128,-18,-175,-24,-166,12,-134,12)
      if(farewell){
        glow(-98,-100,124,'#ffb45fad','#ff771500')
        glow(120,12,87,'#ffb6259e','#ffc42000')
      }
      if(passengers?.length){
        // The hull occludes the bottom of the passengers' portraits.
        c.save();c.beginPath();c.rect(-158,-210,350,170);c.clip()
        passengers.forEach(({image,member},i)=>{
          if(!image.complete||!image.naturalWidth)return
          const a=member.avatarCrop, unit=farewell?78:53,w=a.zoom*unit
          c.drawImage(image,[-112,-69,76][i]-w*.5+a.offsetX*unit/100,(farewell?-108:-87)-w*.5+a.offsetY*unit/100,w,w)
        })
        c.restore()
      }
      poly('#d7482d',-143,-32,45,-37,171,-59,108,11,-119,14)
      poly('#ffae52',-127,-14,149,-44,131,-28,-122,0)
      poly('#fff2c7',-151,-41,58,-49,173,-64,166,-52,-148,-27)
      poly('#123241',-49,-48,-36,-102,36,-102,75,-49)
      poly('#67c4c6',-42,-53,-31,-95,28,-95,52,-55)
      line('#f1e4b7',5,4,-98,8,-49)
      box(-62,-108,113,9,'#ffefcc');box(-18,-144,5,39,'#252432')
      poly('#ea5130',-14,-143,-67,-137,-14,-122)
      for(let j=0;j<27;j++){
        const u=(j/27+t*1.6)%1
        ellipse(114-217*u,8-87*u*(1-u)+sin(j*59)*9,6*(1-u)+1,3,'#fff6cecb')
      }
    })
  }
  function dock(){
    for(let i=0;i<16;i++){
      const z=1/(1-i*.054),y=545+61*z,w=74*z
      poly('#2d2028',910-w,y,910+w,y,915+w*1.17,y+14*z,906-w*1.17,y+14*z)
      poly(i%2?'#88462e':'#995337',910-w,y,910+w,y,914+w*1.17,y+13*z,906-w*1.17,y+13*z)
      line('#f4ab5c',2,910-w,y,910+w,y)
      line('#552d29',1.8,910-w*.84,y+4,910+w*.18,y+4)
      if(i%4===1)for(let side of [-1,1]){
        const x=910+side*w
        box(x-10*z,y-59*z,20*z,70*z,grad(y-59*z,y,'#995334','#412526'))
        ellipse(x,y-59*z,10*z,4*z,'#ffb963')
        for(let j=0;j<3;j++)box(x-11*z,y-(42-j*4)*z,22*z,2.7*z,'#efaa5e')
      }
    }
  }
  function draw(canvas,t,settings={}){
    const {style=0,zoom=1,focus=900,lift=0,jetty=false,ship=0,hero=false,passengers}=settings
    const {bg,fg}=paint(style)
    const w=canvas.width,h=canvas.height
    c=canvas.getContext('2d')
    const scale=Math.max(w/1700,h/900)*zoom
    const dx=Math.max(w-1800*scale,Math.min(0,w/2-focus*scale))
    const dy=Math.max(h-916*scale,Math.min(0,h/2-(hero?456:465+lift)*scale))
    c.setTransform(scale,0,0,scale,dx,dy)
    c.drawImage(bg,0,0)
    if(settings.lightsOut!=null){
      const t=settings.lightsOut
      for(const [x,y,size,delay] of [[1510,513,.65,.3],[1128,525,.67,3.8],[1310,529,1.18,7.35]]){
        local(x,y,size,()=>{
          for(const [j,a] of [-56,7,67].entries()){
            if(t<delay+j*.23)continue
            box(a-10,-71,20,31,'#151931')
            box(a-1,-71,3,33,'#281f29');box(a-10,-57,20,3,'#281f29')
          }
          if(t>delay+.61){
            box(-28,-60,15,21,'#151931')
            ellipse(-20,-111,7,7,'#151931')
          }
        })
      }
    }
    for(let j=0;j<185;j++){
      const p=(j*19.89)%313
      box(925+sin(j*631)*(.2*p+53)*cos(t*.6+j),585+p,9+12*(1+sin(t*3+j)),1.9,style===2?'#fff0c860':'#fff6baae')
    }
    for(let i=0;i<12;i++){
      const u=(i/12+t*.094)%1
      ellipse(1377+u*112+sin(7*u)*14,348-u*230,7+u*27,9+u*27,'rgba(255,232,198,'+(.17*(1-u))+')')
    }
    for(let i=0;i<7;i++){
      const x=550+(t*29+i*62)%810,y=286+sin(i*1.23)*41+sin(t*1.3+i)*8
      const wing=sin(t*5+i)*7
      line('#382c39',2.8,x-13,y-wing,x-5,y-3,x,y+2,x+7,y-3,x+14,y-wing)
    }
    if(ship)boat(-220+2180*ship,683+2*sin(t*4),passengers?1.12:.84,t,passengers,settings.farewell)
    if(settings.lantern){
      // Two short signals from the passenger, then the promised answer from camp.
      const pulse=start=>Math.max(0,1-Math.abs(t-start)/.42)**2
      for(const [x,y,intensity] of [[-316+2180*ship,603,pulse(4.6)+pulse(5.7)],[1128,525,pulse(7)+pulse(8.1)]]){
        if(intensity<=0)continue
        c.save()
        c.globalAlpha=intensity
        glow(x,y,95,'#fffed6','#ffab2100')
        ellipse(x,y,9,9,'#fffdeb')
        line('#fffed4',2.4,x-26,y,x+26,y)
        line('#fffed4',2.4,x,y-19,x,y+19)
        c.restore()
      }
    }
    if(jetty)dock()
    if(!settings.farewell)c.drawImage(fg,(900-focus)*.21,0)
    c.resetTransform()
  }
  // A low camera looking back from the landing, with extra water below the horizon.
  function shore(canvas,t,style,horizon,pan){
    const {bg}=paint(style),w=canvas.width,h=canvas.height
    c=canvas.getContext('2d')
    const width=Math.min(1800,Math.max(790,w/h*930)),top=Math.max(0,590-width*horizon/w*1.25)
    const left=Math.max(0,Math.min(1800-width,945-width*.5+pan))
    c.resetTransform()
    c.drawImage(bg,left,top,width,590-top,0,0,w,horizon+1)
    c.drawImage(bg,left,590,width,322,0,horizon,w,h-horizon)
    for(let i=0;i<120;i++){
      const v=(i*17.53%121)/121,x=(i*83%127)/127
      box(w*x+12*sin(t+i),horizon+(h-horizon)*v,w*(.005+.023*v)*(1+.5*sin(t*3+i)),1+v*1.6,'#fffada58')
    }
    for(let i=0;i<6;i++){
      const x=w*((t*.021+i*.058)%1),y=horizon*(.39+.12*sin(2*i+t*.61))
      const size=Math.min(w/104,h/61),wing=sin(5*t+i)*size*.6
      line('#302839',size*.18,x-size,y-wing,x-size*.3,y,x,y+size*.3,x+size*.3,y,x+size,y-wing)
    }
  }
  function fit(canvas){
    const ratio=Math.min(1.7,devicePixelRatio,1920/Math.max(1,canvas.clientWidth))
    const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
    if(w && h && (canvas.width!==w||canvas.height!==h)){canvas.width=w;canvas.height=h}
  }
  return {draw,fit,shore}
})()
