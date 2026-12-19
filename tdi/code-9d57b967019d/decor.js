// The same drifting outline treatment as SeasonBackdrop, drawn for the camp.
;(()=>{
 const shapes={
   campfire:'M46 69C20 65 21 41 33 32Q32 46 40 47Q35 24 54 7Q52 21 63 31L68 22Q88 59 59 69M47 68Q35 56 50 42Q52 51 60 54Q64 64 54 69M14 69L83 88L87 77L20 58ZM15 78L34 73M15 78L19 89L52 79M68 69L82 64L79 55L53 64M23 27L18 21M71 8L74 2M84 33L90 30',
   marshmallow:'M12 89L55 46M16 93L59 50M38 31L63 8Q68 3 82 17T92 35L69 59Q63 65 48 50T38 31ZM63 8Q56 16 72 29T92 35M32 75L47 76L57 85M78 52L80 60M91 46L98 49M40 11L43 17',
   canoe:'M5 46Q50 62 95 46Q90 62 76 67H24Q9 60 5 46ZM15 52Q48 69 85 52M19 48L42 25L54 33L66 18L86 46M65 19L65 3M43 32L19 5L8 16L35 40L42 39L73 76M10 79Q20 73 30 79T50 79T70 79T90 79M22 89Q32 83 42 89T62 89',
   cabin:'M6 48L39 16H76L96 48H59L39 27L16 49ZM15 49V82H87V48M58 48V82M28 82V56H44V82M67 56H79V68H67ZM73 56V68M67 62H79M37 39H40V45H37ZM70 16V4H61V16M60 75H87M18 53H55M6 86H94M6 92H51',
   pine:'M49 4L24 36L35 34L14 56L30 53L8 78L44 72V95H56V72L92 78L69 53L86 56L64 34L76 36ZM49 21V71M37 45L49 51L63 44M30 61L49 68L69 61',
   compass:'M50 4L59 41L96 50L59 59L50 96L41 59L4 50L41 41ZM50 4V96M4 50H96M28 28L41 41M59 59L72 72M72 28L59 41M28 72L41 59M50 14A36 36 0 1 1 49.99 14',
   tent:'M5 77L37 19L69 77ZM37 19L73 23L96 73L69 77M36 22L30 12M36 22L43 9M24 77L37 35L53 77M37 35V77M9 85H89M70 18L80 9M83 47L95 61M14 27L5 19M55 8V3',
   mountains:'M4 75L34 23L44 42L61 10L95 75ZM29 75L44 42M20 46L30 44L35 52L39 47M48 34L60 42L67 30L80 47M60 42L50 75M11 84Q20 78 29 84T47 84T65 84T83 84M72 14Q80 12 82 19Q86 13 95 15'
 }
 const positions=[
   ['pine',3,20,15,-18],['campfire',23,4,8,-11],['canoe',42,3,12,8],['marshmallow',64,4,10,19],
   ['compass',89,2,14,-13],['cabin',98,28,12,12],['marshmallow',3,50,12,-5],['pine',99,63,12,10],
   ['tent',6,86,14,9],['canoe',29,98,11,18],['mountains',55,97,11,-8],['campfire',96,94,15,12]
 ]
 const decor=document.createElement('div')
 decor.id='campDecor'
 decor.setAttribute('aria-hidden','true')
 const motif=([key,x,y,w,a],i)=>'<svg class="print" viewBox="0 0 100 100" style="left:'+x+'%;top:'+y+'%;--size:'+w+'vmax;--angle:'+a+'deg;animation-delay:-'+i*3+'s;animation-duration:'+(17+i%4*3)+'s"><path d="'+shapes[key]+'"/></svg>'
 const grove=Array.from({length:86},(_,i)=>{
   const x=i*19,h=24+Math.sin(i*42)*21+Math.cos(i*13)*12+(1-Math.sin(i/86*Math.PI))*68
   return '<path transform="translate('+x+' 211) scale('+(h/95)+')" d="M0 -95L-12 -60H-7L-19 -34L-12 -37L-26 -7L-3 -11V1H3V-11L21 -6L11 -36L18 -32L6 -62L12 -59Z"/>'
 }).join('')
 decor.innerHTML=positions.map(motif).join('')+
   '<svg class="lakeLine" viewBox="0 0 1600 300" preserveAspectRatio="none">'+
   '<path fill="#336052" d="M0 73L80 105L222 42L334 139L489 110L645 166L890 111L960 132L1250 9L1337 88L1374 49L1510 126L1600 71V220H0Z"/>'+
   '<path fill="#254f41" d="M0 114L222 42L180 87L216 101L132 169L491 110L688 185L950 148L1250 9L1119 142L1302 129L1374 49L1360 103L1599 110V220H0Z"/>'+
   '<g fill="#071510">'+grove+'</g><path fill="#225449" d="M0 210H1600V300H0Z"/>'+
   '<path class="ripples" stroke="#70967e" stroke-width="2" d="M8 218h128m82 19h58m32 -14h170m-395 38h150m888 -38h95m137 17h102m80 -17h140M191 289h65M1170 274h244M1512 259h65"/></svg>'+
   Array.from({length:23},(_,i)=>'<i class="fly" style="left:'+(i*37%100)+'%;top:'+(i*73%100)+'%;animation-delay:-'+(i*.89)+'s"></i>').join('')
 document.body.prepend(decor)
})()
