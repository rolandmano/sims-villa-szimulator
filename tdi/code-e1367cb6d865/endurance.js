// The return draw happens in season.js. Replays consume the same immutable field and standings.
function enduranceEpisode({before,returned,cast,bonds,shows,setup,rng,scores}){
 const shots=[],rows=[]
 const name=id=>cast[id].name,has=(id,...traits)=>cast[id].traits.some(v=>traits.includes(v))
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   return {a,b,title,previous,value,after:bonds[a][b]}
 }
 const table=shows.at(-1).banquet
 const [planner,ally]=[table.planner,table.ally]
 function chat(a,b,location,label,story,line,reply,at,v,music='tagsOff'){
   const where={location,team:Number(a>=11),story,awake:music==='tagsOff'?before:before.concat(returned)}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 const booth=(i,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],8,'booth',take*8,{take})
 chat(planner,ally,'cabin','Faház · 06:35','Még két párna',
   table.pact?'Megbeszéltük, hogy ma szerzünk egy hatodik embert. Akkor miért hozott be a Séf két új párnát?':'Tegnap nemet mondtál. Ma reggelre még két ágyat betoltak. Beszélhetnénk róla még egyszer?',
   table.pact?'Ha azokat az ágyakat is elfoglalják, hat szavazat már kevés lesz.':'Előbb látni akarom, ki fog aludni bennük. Aztán majd eldöntöm.',0,table.pact?2:-2)
 const [a,b]=table.winners
 chat(a,b,'pier','Stég · 07:10','A címke hátoldala',
   'A barna bőrönd sarkán ott az a folt, amit az első héten én csináltam a lekvárral.',
   'Akkor azt is tudod, kié. Miért szorítod úgy a korlátot?',12,2)
 booth(b,'A fürdőben azon nevettünk, hogy tíz ember elől már nehéz elbújni. Most két bőrönd mögé is beférnék.',0)
 const pier=before.slice()
 for(const [index,id] of returned.entries()){
   const exit=shows.find(sh=>sh.out===id)
   const voted=j=>exit.result?.rounds.some(round=>round.some(([v,target])=>v===j&&target===id))
   const rival=before.slice().sort((i,j)=>Number(voted(j))-Number(voted(i))||bonds[i][id]-bonds[j][id])[0]
   const ballot=voted(rival),uneasy=ballot||bonds[rival][id]<0
   const waiting=[rival,...pier.filter(i=>i!==rival)]
   const arrival={waiting,index,guest:id,rival,exit:exit.ep.n}
   add('merge','Visszatérés',name(id),(exit.ep.n===5?'Az ':'A ')+exit.ep.n+'. részben távozott, most újra játékba áll.',[id],8,'homebound',index*20,
     {...arrival,solo:'boat',chapter:index?'A második hajó':'Az első hajó',lines:[
       [id,index?'Értem jött még egy hajó. Remélem, a csomagom is ideért!':'Ugye nem adtátok oda másnak az ágyamat?'],
       [id,index?'Tizenketten vagyunk! A Séf szerint még elférünk.':'Most egészen más érzés erről az oldalról látni a stéget.']]})
   add('merge','Gyülekező','Szemtől szemben',name(rival)+' lép ki először a többiek közül.',[rival,id],12,'homebound',8+index*20,
     {...arrival,solo:'meet',chapter:'Fogadtatás · '+name(id),lines:[
       [rival,index?(ballot?'A múltkor én is rád szavaztam. Most azért jöttél, hogy visszaadd?':uneasy?'Azt mondtad, egyszer még megbánom, hogy elengedtelek. Ma lesz az a nap?':'Ismerem ezt a táskát! Hányszor cipeltem fel neked a faházig!'):ballot?'Azt hiszem, tartozom egy vallomással. Akkor én is a te nevedet írtam fel.':uneasy?'Azt hittem, legalább az utolsó szó az enyém marad.':'Azt a helyet mellettem azóta sem foglalta el senki.'],
       [id,index?(ballot?'Attól függ. Még mindig úgy érzed, hogy nekem kell hazamennem?':uneasy?'Majd este kérdezd meg még egyszer, amikor előkerülnek a szavazólapok.':'Most könnyebb. Csak azt hoztam, ami a döntőig kell.'):ballot?'Köszi, hogy elmondtad. Azt most még nem ígérem meg, hogy el is felejtem.':uneasy?'Ma kezdjük újra. Szeretnél valamit mondani?':'Akkor még ma is odaülhetek? A hajón volt időm gondolkodni.'],
       [rival,index?(uneasy?'Hosszú napunk lesz. Azt hiszem, kezdem azzal, hogy segítek a csomagoddal.':'Akkor irány a faház! Már hiányoztál.'):uneasy?'Jó. De ma este én is ott ülök a tűznél.':'Hozd a székedet! Van mit bepótolnunk.']],
       event:trust(rival,id,'Újra a stégen',uneasy?-3:4)})
   pier.push(id)
 }
 add('merge','Egyéni játék','Két üres szék','A régi csapatszínek összeolvadnak. Mostantól mindenki magáért játszik.',pier.slice(),8,'fused',0,
   {solo:'merge',chapter:'Tizenketten · Egyéni játék'})
 booth(returned[1],'Ketten jöttünk vissza, de csak egyvalaki lesz védett. Nem szeretnék még ma újra becsomagolni.',1)
 const host=(title,text,at,chef=false)=>add('presenter','A harang próbája',title,text,[],8,'twelveRopes',at,
   {role:chef?setup?.guide:setup?.host,location:'pier',chapter:title})
 host('Tizenkét kötél','A zászlók helyén most egyetlen aranyharang lóg. Aki utoljára marad talpon, arra ma este senki sem szavazhat. A visszatérőkre is ez vonatkozik!',0)
 host('Lengőpadok a tavon','Mindkét lábatok a deszkán marad! Aki vizet ér, kiesik a próbából. A kötelek egyre hosszabbak lesznek, a szélről én gondoskodom.',8,true)
 const field=rng.shuffle(pier.slice())
 const energy=cast.map((_,id)=>77+rng.int(19)+6*has(id,'gymrat','versengo')+4*pursues(cast[id],'win'))
 const lines=[
   ['Azt hittem, ez csak akkor mozog, ha én mozgok.','A hegycsúcsot nézd! Az legalább egy helyben marad.'],
   ['Ki küldött ide ekkora hullámot?','A motorcsónak! Még egy jön mögötte!'],
   ['A talpam alatt nyikorog egy csavar.','Az az én térdem volt. Bocsi!'],
   ['Szerintetek hány perce állunk itt?','Már kétszer meguntam a számolást.'],
   ['Most miért lett hirtelen hosszabb a kötél?','A Séf elfordította azt a piros kart!'],
   ['Kezdem visszasírni a hagymás fagyit.','Kérlek, ezt a két szót többé ne mondd ki együtt!'],
   ['Valaki csukja be az ablakot!','Nyílt vízen vagyunk!'],
   ['Akkor most a szél ellen dőljek?','Várj! Épp fordul!'],
   ['A cipőmben már most áll a víz.','Ne nézz le! Én is attól szédülök.'],
   ['Már csak hárman vagyunk. Még érzitek a lábatokat?','Én már a tegnapi vacsorámat is érzem.'],
   ['Ha most leugrasz, holnap én hozom a reggelid.','Ha kibírom, holnap magamnak hozom.']]
 const stageNames=['Hullámverés','Keresztszél','Vihar a tavon']
 let clock=0
 while(field.length>1){
   const j=rows.length,phase=j<4?0:j<8?1:2
   if(j===4)host('Keresztszél','Nyolcan vagytok. Még egy méter kötelet engedek le. Indulnak a szélgépek!',16,true)
   if(j===8)host('Vihar a tavon','A legjobb négy! A szélgépeket leállítottuk. Most már a tó intézi a többit.',24)
   const start=clock
   clock+=195+rng.int(264)+phase*66
   const load=field.map(id=>{
     const steady=has(id,'laza','beketuro','okos')||pursues(cast[id],'bold')
     energy[id]=Math.max(1,energy[id]-5-rng.int(6)+Number(steady)+Number(phase===2&&has(id,'gymrat')))
     return {id,left:energy[id],balance:energy[id]+rng.int(31)-4*has(id,'ugyetlen')}
   })
   const drop=load.reduce((a,b)=>a.balance<=b.balance?a:b).id
   const peer=field.filter(id=>id!==drop).sort((a,b)=>bonds[drop][b]-bonds[drop][a])[0]
   const row={id:drop,rank:field.length,phase,start,clock,load,peer,reason:stageNames[phase]}
   rows.push(row)
   const tense=bonds[drop][peer]<0
   const final=field.length===2
   const reply=final?'Halljátok? Végre megszólalt!':tense?'Egy deszkával kevesebb.':j%3===0?'Jól vagy? Látlak a bójánál!':j%3===1?'Még a víz is felcsapott idáig!':'Kapaszkodj a bójába, jön érted a csónak!'
   add('merge',stageNames[phase],final?'Az utolsó kettő':field.length+' versenyző','Amint már csak egyvalaki marad talpon, megszólal a harang.',field.slice(),12,
     ['rocking','windward','gale'][phase],(j%4)*12,{solo:'balance',run:row,chapter:stageNames[phase]+' · '+field.length+' fő',
     lines:[[drop,lines[j][0]],[peer,lines[j][1]],[peer,reply]],event:trust(peer,drop,'A lengőpadon',tense?-1:2)})
   field.splice(field.indexOf(drop),1)
   if(j===6)booth(drop,'Ahogy földet értem a parton, még a fák is jobbra-balra dőltek. Csak az állt egyenesen, aki még mindig fent volt.',2)
 }
 const champion=field[0]
 rows.push({id:champion,rank:1,clock,reason:'Védettség'})
 const order=rows.slice().reverse()
 for(const row of order)scores[row.id]=.3*scores[row.id]+(13-row.rank)*6
 add('merge','Védettség','Az aranyharang','Chris kiosztja az első egyéni védettséget.',pier.slice(),12,'goldChime',0,
   {solo:'gold',champion,chapter:'Az első védettség',lines:[['host','Egyetlen deszka maradt szárazon. A harang gazdája…'],
    ['host',name(champion)+'! Ma szavazhatsz, de a te nevedet senki sem írhatja fel.'],[champion,'Most először lesz jó érzés leülni a tűz mellé.']]})
 const rival=order[1].id
 const other=returned.find(id=>id!==champion&&id!==rival)??returned.find(id=>id!==champion)
 chat(champion,rival,'pier','Stég · 18:40','Egy utolsó kilengés','Amikor mellettem megcsúsztál, egy pillanatra én is le akartam lépni.',
   'Kár, hogy csak egy pillanatig tartott. Azért szép volt.',0,3,'oneName')
 const anchor=[planner,ally,...before].find(id=>id!==champion)
 chat(anchor,other,'embers','Tábortűz · 20:10','A tizenkettedik szék',
   table.pact?'Tegnap egyetlen társ hiányzott a többséghez. Ma már ketten kelletek. Beszélünk?':'A többiek szerint egyszerűbb lenne megint hazaküldeni téged. Én inkább meghallgatnálak.',
   'Csak akkor, ha előbb elmondod, kinek ígérted már oda ezt a széket.',12,-2,'oneName')
 booth(other,'Ma reggel még azért izgultam, megismernek-e. Most már annak örülnék, ha a fülkében elfelejtenék a nevemet.',3)
 return {shots,order,champion,returned,clock}
}
