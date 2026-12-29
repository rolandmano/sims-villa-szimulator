// Each film holds its own brush. Bind it to the scenery or overlay canvas before painting.
function filmBrush(){
 const {sin,PI}=Math
 const ink='#25182b',paper='#fff1c8'
 let c,W
 function bind(ctx,width){c=ctx;W=width}
 function at(x,y,k,f,a=0){
   c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);f();c.restore()
 }
 function path(d,col,width=0){
   const p=new Path2D(d)
   if(col){c.fillStyle=col;c.fill(p)}
   if(width){c.strokeStyle=ink;c.lineWidth=width;c.stroke(p)}
 }
 function line(x,y,X,Y,col,w=4){
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function box(x,y,w,h,col,r=0){
   c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,a,b,col){
   c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fillStyle=col;c.fill()
 }
 function label(str,x,y,size,color){
   c.textAlign='center';c.font=size+'px Sim';c.fillStyle=color;c.fillText(str,x,y)
 }
 function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'bb');g.addColorStop(1,col+'00')
   oval(x,y,r,r,g)
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v))
   return g
 }
 function pine(x,y,k,col){
   at(x,y,k,()=>path('M0 -360L-57 -201L-31 -221L-95 -93L-54 -122L-126 0L-10 -23V31H10V-27L122 1L56 -119L88 -102L25 -223L51 -211Z',col))
 }
 function dock(){
   box(0,572,W,340,grad(572,900,'#e3a34f','#6c3241'))
   for(let j=0;j<9;j++){
     const y=572+j*27+j*j*1.35
     box(0,y,W,6,ink);box(0,y+6,W,3,'#ffcb7a')
     for(let i=0;i<11;i++)oval(W*(i+.33)/11,y+15,4,3,ink)
   }
   for(let i=0;i<24;i++){
     const x=W*(i+.5)/24,y=120+72*sin(PI*x/W)
     line(x-W/24,120+72*sin(PI*(x/W-1/24)),x,y,ink,5)
     glow(x,y+9,43,'#ffae46');oval(x,y+9,7,10,paper)
   }
 }
 return {bind,at,path,line,box,oval,label,glow,grad,pine,dock}
}
