// Private cast. Never appended to catalog.roster, the shared shop or collection.
const islandOriginals=(()=>{
 const entries=[
  ['Beth','naiv','huseges'],['Cody','flortos','ugyetlen'],['Gwen','introvertalt','kiserteties'],['Heather','manipulativ','strategiaz'],
  ['Izzy','orult','kalandvagyo'],['Justin','karizmatikus','diva'],['Leshawna','gondoskodo','forrofeju'],
  ['Lindsay','diva','naiv'],['Noah','okos','letargikus'],['Owen','bohoc','partyanimal'],['Trent','laza','huseges'],
  ['Bridgette','beketuro','gymrat'],['Courtney','versengo','strategiaz'],['DJ','gondoskodo','onzetlen'],
  ['Duncan','ordogi','kalandvagyo'],['Eva','gymrat','forrofeju'],['Ezekiel','introvertalt','naiv'],
  ['Geoff','partyanimal','laza'],['Harold','okos','ugyetlen'],['Katie','cuki','huseges'],['Sadie','huseges','pletykas'],['Tyler','gymrat','ugyetlen']
 ]
 // Canvas close-ups use the same head framing as the standalone portraits.
 const framing={
 "courtney": [2.605,-1.5,80.24],
 "heather": [2.605,0.15,80.24],
 "gwen": [2.605,-0.9,80.24],
 "leshawna": [2.605,-1.05,80.24],
 "lindsay": [2.605,-5.54,80.24],
 "bridgette": [2.605,1.8,80.24],
 "beth": [2.605,-1.95,80.24],
 "eva": [2.605,5.09,80.24],
 "dj": [2.605,0.45,80.24],
 "duncan": [2.605,-0.9,80.24],
 "justin": [2.605,-1.35,80.24],
 "harold": [2.605,-0.75,80.24],
 "tyler": [2.605,-1.5,80.24],
 "geoff": [2.605,-1.35,80.24],
 "noah": [2.824,0.8,91.2],
 "owen": [2.824,-1.6,91.2],
 "ezekiel": [2.824,2,91.2],
 "cody": [2.824,-8.2,91.2],
 "izzy": [2.605,-3.89,80.24],
 "katie": [2.605,2.69,80.24],
 "trent": [2.605,-0.3,80.24],
 "sadie": [2.605,5.99,80.24]
}
 const members=entries.map(([name,...traits])=>{
   const key=name.toLowerCase(),path='originals/'+key
   const [zoom,offsetX,offsetY]=framing[key]
   return {id:'island-only-'+key,name,traits,src:path+'.webp',portrait:path+'-avatar.webp',headshot:path+'hd.webp',
    avatarCrop:{zoom,offsetX,offsetY},tags:['Wawanakwa'],createdBy:'Totál Dráma Sziget',
    gender:['Beth','Gwen','Heather','Izzy','Leshawna','Lindsay','Bridgette','Courtney','Eva','Katie','Sadie'].includes(name)?'female':'male'}
 })
 const teams=[{name:'Vijjogó Hörcsögök',symbol:6,color:'#97d34b'},{name:'Gyilkos Sügérek',symbol:7,color:'#ff8a30'}]
 function crest(t){
   const animal=t.symbol===6?
    '<path d="M37 50H12Q18 43 15 38Q8 31 16 21Q10 10 23 14Q32 9 39 22L47 24L43 28H33L40 34L43 31L46 36L40 41L32 36Z"/><path fill="'+t.color+'" d="M26 19L34 21L31 24ZM25 29L36 38L29 37L24 42Z"/><path fill="#fff3ca" d="M38 27H43V31H38Z"/><path d="M42 20L47 14L49 17Z"/>':
    '<path d="M7 20L16 25L19 17L22 20L23 14L28 18L32 13L34 19Q42 18 49 26L37 29L49 33Q41 44 31 41L25 46V40L18 37L7 43L10 31Z"/><path fill="'+t.color+'" d="M33 21L42 25L37 27ZM15 31L27 25L23 31L26 35Z"/><path fill="#fff3ca" d="M42 28L45 27L44 31ZM41 32L43 34H39Z"/>'
   return '<svg class="crest" viewBox="0 0 56 60" aria-hidden="true" fill="#141d20"><circle cx="28" cy="30" r="26" fill="'+t.color+'"/><circle cx="28" cy="30" r="22.5" stroke="#141d20" stroke-width="2" fill="none" stroke-dasharray="21 2"/>'+animal+'</svg>'
 }
 return {members,teams,crest}
})()
