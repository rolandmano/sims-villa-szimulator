// Shared individual-game dialogue and relationship cues.
function campScenes({before,cast,bonds,setup},musicName,rulesMusic,banner){
 const shots=[],name=id=>cast[id].name
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   return {a,b,title,previous,value,after:bonds[a][b]}
 }
 function talk(a,b,location,label,story,line,reply,at,v,music=musicName){
   const where={location,team:Number(a>=11),story,awake:before,chapter:story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,where)
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 const booth=(i,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],8,'booth',take*8,{take})
 const host=(title,text,at,chef=false)=>add('presenter',banner,title,text,[],8,rulesMusic,at,
   {role:chef?setup?.guide:setup?.host,location:'pier',chapter:title})
 return {shots,name,add,trust,talk,booth,host}
}
