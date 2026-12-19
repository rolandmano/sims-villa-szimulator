// Episode 3. All decisions are made once, before the first frame.
function nightWatch({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],people=groups.flat(),events=[]
 const team=i=>Number(groups[1].includes(i))
 const name=i=>cast[i].name
 const has=(i,...keys)=>keys.some(k=>cast[i].traits.includes(k))
 function scene(kind,label,headline,text,ids,seconds,music,offset,data={}){
   shots.push({kind,label,headline,text,people:ids,seconds,music,offset,...data})
 }
 function change(a,b,value,title){
   value=conversationValue(cast,a,b,value)
   const previous=bonds[a][b]
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,value,previous,after:bonds[a][b],title}
   events.push(e)
   return e
 }
 function talk(place,story,location,a,b,first,answer,offset,value){
   const info={story,location,team:team(a)}
   scene('dialogue',place,name(a),first,[a,b],6,'morning',offset,info)
   scene('dialogue',place,name(b),answer,[b,a],6,'morning',offset+6,
     {...info,reverse:true,event:change(a,b,value,story)})
 }
 function confide(i,subject,text,take){
   scene('confession','Vallomásfülke',name(i),text,[i],7,'booth',take%4*8,{take,subject,team:team(i)})
 }
 const missing=previous.out, home=previous.voters.filter(i=>i!==missing)
 const friend=previous.shots.find(s=>s.ritual==='friend').people[0]
 const stayed=previous.shots.find(s=>s.ritual==='last').people[0]
 const roomie=friend!==stayed?stayed:home.find(i=>i!==friend)
 const opposed=previous.result.rounds[0].some(([a,b])=>a===roomie&&b===missing)
 const [owner,accused,witness]=rng.shuffle(groups[1-team(friend)])
 scene('daybreak','03   /   Wawanakwa','Még ébren vagy?',name(missing)+' hajója már a túlparton jár.',[],6,'morning',0,{chapter:'Hajnal a tavon'})
 talk('Faház · 06:12','Az üres ágy','cabin',friend,roomie,
   'Az előbb majdnem felkiabáltam, hogy „'+name(missing)+', kelj már fel!” Aztán megláttam az üres ágyat.',
   opposed?'Ne haragudj. Én is rá írtam a nevét. Azt hittem, rajtam kívül úgysem fogja senki.':'Hagyjuk még ott a takarót. Ma reggel valahogy nem megy, hogy elpakoljam.',6,opposed?-3:3)
 scene('breakfast','Ebédlő · 07:05','Egy terítékkel több','Tizenegy bögrét tettem ki. Valaki elviszi a fölösleget?',[friend,...home.filter(i=>i!==friend)],7,'morning',18,{chapter:'Az első reggeli',team:team(friend)})
 talk('Stég · 08:40','A piros ébresztőóra','pier',owner,accused,
   'A piros órám itt volt a táskámon. Te jöttél ki utoljára a házból. Hová tetted?',
   'Meg sem fogtam! Mielőtt az egész tábor előtt nekem esel, nézz be a saját ágyad alá.',25,-4)
 confide(witness,owner,'Én láttam, hogy egy szarka valami pirosat hurcol a stég felé. Csak hát… most elég rosszkor szólnék közbe.',1)
 talk('Ebédlő · 17:50','A második tányér','mess',accused,witness,
   'Három kör a tó körül, utána ekkora vacsora. Ha most kapok egy párnát, két napig nem láttok.',
   'Inkább ezt nézd. Az órát a stég alól halásztam ki. Egy egész fészekre való kanál volt mellette.',37,3)
 talk('Stég · 18:20','Egy bocsánatkérés','pier',owner,accused,
   'Visszakaptam az órát. Sajnálom, hogy rád fogtam. Most az egész tábor előtt is elmondom, hogy tévedtem.',
   'Jó. De ha ez a vacak holnap ötkor megszólal, én dobom vissza a tóba.',49,2)
 scene('presenter','Műsorvezető','A nap utolsó próbája','Vacsora után jár egy puha hálózsák. Elalszol? Kiestél! Az utolsó ébren maradó védettséget nyer a csapatának. Szép álmokat!',[],9,'twilight',0,{role:setup?.host,location:'embers',chapter:'Az ébrenmaradás szabályai'})
 scene('presenter','Táborvezető','Semmi ébresztő!','Az órákat kérem a kosárba! Igen, azt a pirosat is. Még mindig van rajta egy toll.',[],6,'twilight',9,{role:setup?.guide,location:'embers'})
 // Endurance includes fatigue, individual traits and actual social support.
 const order=people.map(id=>{
   const allies=groups[team(id)].filter(j=>id!==j&&bonds[id][j]>=3)
   const energy=scores[id]+12*pursues(cast[id],'awake')+(has(id,'hiperaktiv','partyanimal')?17:0)+(has(id,'versengo','gymrat')?8:0)
     -(has(id,'letargikus','laza')?15:0)+Math.min(3,allies.length)*5
   return {id,team:team(id),energy,allies}
 }).sort((a,b)=>a.energy-b.energy||a.id-b.id)
 order.forEach((v,i)=>{scores[v.id]=5+i*4.5})
 const winner=order.at(-1).team,loser=1-winner
 const end=order.findLastIndex(v=>v.team===loser)
 const finish=645+rng.int(69),start=19*60
 const slept=[],counts=groups.map(g=>g.length),rows=[]
 const info={groups,start,finish}
 const line=[
   'Még csak kipróbálom, melyik oldala puhább…','Valaki szóljon, ha már elkezdődött a próba.',
   'Csak egy pillanatra nézek befelé.','Én hallom, amit mondtok. Még a színek is beszélnek.',
   'Az a felhő pont olyan, mint az otthoni párnám.','Tizenkét bárány, tizenhárom… Hoppá.',
   'Azt álmodtam, hogy ébren vagyok. Vagy fordítva?','Ha horkolnék, azt én is hallanám, ugye?',
   'A tücskök egész jól tartják az ütemet.','Egyre távolabbról hallom a többieket.',
   'Megvan! Felállok, és… majd mindjárt.','A csillagokat számoltam. Kettőnél tartok.',
   'A tó másik partja közelebb jött, vagy csak én dőlök?','Most az egyszer imádnám azt a nyikorgó létrát.',
   'Már a harmadik mókusnak adtam nevet.','Szerintem a bagoly is ásított.',
   'A reggelit azért tegyétek félre nekem.','Az első madárig kibírom. Biztosan.',
   'Már látom a napot. Csak olyan lassan jön fel…','Még egy perc. Egyetlen perc…'
 ]
 const replies=[
   'A másik. De ne fordulj meg, akkor véged!',
   'Elkezdődött! Még a vacsora is meleg volt.',
   'Nézz inkább rám! Hány ujjamat mutatom?',
   'És a kék mit mond? Hé, maradj velem!',
   'Az a Séf sapkája. A felhő arrébb van.',
   'Visszafelé számold! Azt nehezebb.',
   'Csípj meg! Most már én sem tudom.',
   'Te nem. A tó túlpartján viszont igen.',
   'Dobj rá egy szólót! Én adom a basszust.',
   'Itt vagyok melletted. Hallasz még?',
   'Háromra felkelünk. Egy… kettő…',
   'Kettő? Azok a bagoly szemei!',
   'Te dőlsz. Mindjárt az ölembe érsz.',
   'El tudom utánozni. Nyííík… Na?',
   'A harmadikat hogy hívják? Mesélj!',
   'Most meg én is! Ez ragályos!',
   'Két pirítóst? Vagy legyen inkább három?',
   'Hallod? Ott fütyül a fán! Hallod még?',
   'Nézd a vizet! Már aranyszínű.',
   'Egy perc is sok. Csak tízig számolj!'
 ]
 // Only somebody still awake can answer. Prefer allies and vary the voices.
 const turns=new Map()
 let minute=0
 const snapshot=()=>({...info,from:minute,to:minute,slept:slept.slice(),counts:counts.slice()})
 const board=(label,headline,text,seconds,music,offset,data={})=>scene('watch',label,headline,text,people,seconds,music,offset,
   {watch:{...snapshot(),...data},chapter:label})
 board('A tisztás','Az álomhatár','Két csapat, egy hosszú éjszaka.',6,'twilight',15,{wide:true})
 const lastLoser=order[end].id,champion=order.at(-1).id
 for(let j=0;j<=end;j++){
   const {id,team:t}=order[j]
   const to=Math.round(finish*((j+1)/(end+1))**1.25)
   const final=j===end
   if(j===4||j===end-4){
     const later=j!==4
     board(later?'Pirkadat előtt':'Az első álom',later?'Már a tűz is álmos':'Egyre halkabb a tábor',
       counts.map((n,i)=>teams[i]+' · '+n+' fő ébren').join('   /   '),5,'twilight',later?38:33,{wide:true})
   }
   if(j===Math.floor(end*.45)){
     const awake=order.slice(j).map(p=>p.id)
     const pair=groups.map(g=>g.filter(i=>awake.includes(i))).sort((a,b)=>b.length-a.length)[0]
     const a=pair[0],b=pair[1]
     const story='Az éjjeli egyezség'
     const common={story,location:'embers',team:team(a),awake,watch:{...snapshot(),pact:[a,b]}}
     scene('dialogue','Éjjeli őrség',name(a),'Ha megint lebillen a fejem, szólj rám. Cserébe ha szavazunk, rám számíthatsz.',[a,b],6,'twilight',21,common)
     scene('dialogue','Éjjeli őrség',name(b),'Áll az alku. Kezdésnek mondd el visszafelé a csapatunk névsorát.',[b,a],6,'twilight',27,{...common,reverse:true,event:change(a,b,4,story)})
   }
   if(j===end-1)board('Hajnali hajrá','Még pislákol a tűz','A csendet már csak a madarak törik meg.',5,'sunrise',0,{wide:true})
   const others=order.slice(j+1).map(o=>o.id)
   const priority=i=>bonds[id][i]+bonds[i][id]-(turns.get(i)||0)*5
   const friend=others.filter(i=>team(i)===t).sort((a,b)=>priority(b)-priority(a))[0]
   const partner=friend??others[0]
   turns.set(partner,(turns.get(partner)||0)+1)
   const reply=final?'Hallod? Elcsendesedett a tó. Hé… még itt vagy?':replies[j]
   const row={id,team:t,from:minute,to,final,index:j,partner,reply}
   rows.push(row)
   board('Őrség · '+String(j+1).padStart(2,'0'),name(id),final?'Csak hallgatom egy kicsit a vizet…':line[j],8,
     'longNight',j*8,row)
   slept.push(id);counts[t]--;minute=to
 }
 board('Napkelte','A próba vége','Az egyik oldalon már mindenki alszik.',7,'sunrise',15,
   {won:winner,leaders:order.slice(end+1).map(v=>v.id),wide:true,champion,
     reaction:counts[winner]===1?'Hé… mindenki alszik? Akkor… megnyertük?!':'Nézzetek át a túloldalra! Mind alszanak. Megcsináltuk!'})
 confide(champion,lastLoser,'Amikor meghallottam az első madarat, azt hittem, az a piros óra csörög. Aztán észrevettem, hogy a túloldalon mindenki alszik.',2)
 confide(lastLoser,champion,'Emlékszem az utolsó pillanatra. Azon gondolkodtam, vajon meddig bírom még. A következő már az volt, hogy mindenki engem néz.',3)
 scene('victory','A második védett csapat',teams[winner],'A mai tábortűzhöz ők mennek · '+teams[loser]+'.',order.filter(p=>p.team===winner).slice(-3).reverse().map(p=>p.id),7,'sunrise',22,{team:winner,location:'pier',chapter:'Védettség'})
 return {shots,events,rows,winner,loser,champion,counts,finish,missing,owner,accused,witness}
}
