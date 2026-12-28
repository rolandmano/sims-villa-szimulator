// A separate draw after the finale. Neither the season RNG nor its relationships
// are advanced by the race or by replaying the teaser.
const specialEpisode={n:27,title:'Az egymilliós hajsza',count:'22 fő · Különkiadás'}
const specialRoutes=[
 {key:'Pine',title:'A lombkorona',color:'#9ee258',goal:'bold',
  intro:'A jelzőzászló a fenyők fölött leng.',action:'A két kötélpálya',
  lines:['A térképen ez egy rövid egyenes volt.','Az is. Csak húsz méterrel a föld felett.','A csigán van egy pici piros kar.','Az a fék. Ezt majd ne felejtsd el a végén!',
   'Indulok! Ha leértem, küldöm a csigát!','A másik dróton is lehet jönni!','Húzd meg a kart!','Megvan a zöld jel! Már látom a torony tetejét.']},
 {key:'Cave',title:'A visszhangbarlang',color:'#ba9bff',goal:'quiet',
  intro:'A barlangban három alagút nyílik. Az egyikből óraketyegés hallatszik.',action:'A ketyegő alagút',
  lines:['Valaki más is jön mögöttünk.','Az a saját visszhangod.','Akkor miért mondta, hogy forduljunk vissza?','Az én voltam. Most meg hallgassatok!',
   'Balról jön a ketyegés!','A falon is felvillan valami.','Két gyors villanás, aztán egy hosszú.','Ott a kijárat! A torony órája pont felettünk jár.']},
 {key:'Mill',title:'A régi vízimalom',color:'#ffbb44',goal:'team',
  intro:'A malom kapuját a kerék emeli fel. A víz útját két retesz zárja el.',action:'Két retesz, egy kapu',
  lines:['Az alsó zsilip száraz.','Persze. A felsőt bezárták.','Én lépek a kék lapra. Ki vállalja a pirosat?','Én. Háromra egyszerre!',
   'Egy, kettő… három!','Elindult a kerék!','A kapu is emelkedik. Most fussatok!','Átértünk! Még a cipőm is megvan.']},
 {key:'Rapids',title:'A vadvízi kerülő',color:'#51e5ff',goal:'awake',
  intro:'A nádas mögött egy tutaj sodródik a vízesés felé.',action:'Szlalom a bóják között',
  lines:['Ezen a tutajon egyszer már elvesztettem valamit.','A türelmedet?','A bal cipőmet. A türelmemet már előtte.','Akkor most álljunk rá mindkét szélére!',
   'Balra dőlni!','A másik balra! Ott a szikla!','Jön az utolsó bója!','Partot értünk. És számolom a cipőket.']},
 {key:'Rail',title:'A bányavasút',color:'#ff8151',goal:'plan',
  intro:'A csille előtt két sínpár fut szét. A rozsdás nyíl a tó felé mutat.',action:'Szikrák a sínen',
  lines:['Ezt a váltót már valaki átállította.','A tavon át tényleg rövidebb.','Úszik ez a csille?','Most inkább a másik sínt választanám.',
   'Húzd át a kart!','Kattanást hallottam!','Le a fejjel, jön az alagút!','A sínek az óratoronyhoz vezetnek. Jegyet kér valaki?']},
 {key:'Light',title:'A világítótorony',color:'#ff85b4',goal:'stage',
  intro:'A fényt három tükörrel kell a távoli óraszámlapra irányítani.',action:'Fény az órán',
  lines:['Ki rakott tükröket egy lakatlan toronyba?','Aki még nálad is többet nézi magát.','Chris. Világos.','Még nem eléggé. Fordítsd el az elsőt!',
   'Egy fénysugár a második tükörre…','Megvan a harmadik is!','Ott világít valami az óra közepén!','Az a táska csatja! Indulás!']}
]
function makeSpecial({seed,cast,bonds,standings}){
 const rng=createRng(seed^0x27ac710),shots=[],all=standings.slice(),[champ,second,third]=all
 const name=i=>cast[i].name
 const cue=(caseCut,chapter,text,people,key,lines,meta={})=>{
   shots.push({kind:'special',caseCut,chapter,label:chapter,headline:chapter,text,people,lines,
     seconds:4*lines.length,music:key?'case'+key:null,offset:0,...meta})
 }
 const pool=rng.shuffle(all)
 const crews=specialRoutes.map((route,k)=>{
   const ids=[pool.pop()]
   while(ids.length<(k<4?4:3)){
     const weights=pool.map(p=>Math.max(1,10+ids.reduce((v,id)=>v+bonds[id][p]+bonds[p][id],0)))
     const pick=rng.weightedPick(pool,weights)
     pool.splice(pool.indexOf(pick),1);ids.push(pick)
   }
   const allies=ids.filter(id=>bonds[ids[0]][id]>0).length
   const fit=ids.filter(id=>pursues(cast[id],route.goal)).length
   const delay=rng.int(950)-fit*140-allies*60
   return {route,ids,delay}
 })
 const sorted=crews.slice().sort((x,y)=>x.delay-y.delay)
 const runners=sorted.flatMap(({ids,delay})=>ids.map(id=>({
   id,time:2400+Math.round(delay*.44)+rng.int(960)-105*Number(pursues(cast[id],'win')||pursues(cast[id],'bold'))
 }))).sort((x,y)=>x.time-y.time)
 const order=runners.map(r=>r.id),invited=order.slice(0,14),missed=order.slice(14)
 const [p,q,r]=sorted.map(g=>g.ids[0]),partner=sorted[0].ids[1]
 const [early,late]=[invited[13],missed[0]]
 const [star,co,extra]=invited
 cue('signal','Adásszünet?','A döntő utáni éjjelen egy reflektor világítja meg a tavat.',[],'Signal',[
   ['guide','Chris. Miért világít még a piros lámpa?'],
   ['host','Mert a stáblista után is maradt valami a szigeten.'],
   ['guide','Remélem, a hajókulcs.']])
 cue('boat','Fordul a komp','Másnap reggel a huszonkét Simet szállító hajó visszafordul.',all,'Boat',[
   [champ,'Ez ugyanaz a szikla. Már másodszor megyünk el mellette!'],
   [second,'És ugyanaz a sirály. Most már köszön is.'],
   [all[21],'Én direkt a kijárat mellé ültem.'],
   ['host','Kedves utasaink! A következő megálló… Wawanakwa!']])
 cue('return','Mind a huszonketten','A győztes, a döntősök és a kiesők újra együtt állnak a stégen.',all,'Return',[
   [third,'Tegnap még elbúcsúztunk egymástól.'],[all[13],'Én egy egész levelet írtam neked!'],
   [third,'Akkor azt most személyesen is átadhatod.'],['guide','Létszám megvan. Táska megvan. Chris, tiéd a terep!']])
 cue('offer','Hét számjegy','Az évad díjai megmaradnak. A lezárt táskában külön egymillió dollár van.',[champ,second,third],'Offer',[
   [champ,'Mielőtt kinyitod, az én csekkem ugye érvényes?'],
   ['host','A százezer a tiéd. Ezt itt mind a huszonketten megszerezhetitek.'],
   ['guide','Egyes. Utána hat nulla.'],[second,'Egymillió dollárért még egyszer végigenném azt a vacsorát.']])
 cue('crane','A sárga kötél','A daru átküldi a táskát az óratoronyba. A cél a stég piros vonala.',[all[4],all[9]],'Crane',[
   ['host','Aki a táskával átlépi ezt a piros vonalat, azé a millió!'],
   ['guide','A fogantyún ott a sárga mentőkötél. Azt ne oldjátok le!'],
   [all[4],'Miért kell egy táskának mentőkötél?'],[all[9],'Nézd, hová viszik!']])
 cue('teams','Hat út a toronyhoz','A Simek régi kapcsolataik alapján társakat választanak. Hat különböző útvonal indul a partról.',all,'Teams',[
   ['host','Hat ösvény, hat kapcsoló. Mind a hatnak világítania kell, hogy a táska leereszkedjen.'],
   [p,'Akkor a többiekre is szükségünk van?'],['guide','A toronyig igen. Visszafelé mindenki magáért fut.'],
   [q,'Jó. Addig te viszed a térképet.']],{crews})
 cue('map','A sziget térképe','A hat jel útja a sziget közepén találkozik.',[],'Map',[
   ['host','Az erdőben a kötélpálya, a barlang és a malom felől lehet bejutni.'],
   ['guide','A túloldalon tutaj, csille és három régi tükör vár rátok.'],
   ['host','Akinek rövidebbnek tűnik az útja, az nézze meg a szintkülönbséget!']],{crews})
 cue('start','Két kürtszó','A hat csapat egyszerre indul a saját útvonalára.',all,'Start',[
   ['guide','Az első kürtnél felkészülni.'],[r,'A másodiknál?'],['guide','Akkor már rég futnod kéne!']],{crews})
 for(const crew of crews){
   const {ids,route}=crew
   for(const stage of [0,1]){
     const lines=route.lines.slice(stage*4,stage*4+4).map((text,j)=>[ids[j%ids.length],text])
     cue('route',stage?route.action:route.title,stage?'A kapcsolóhoz az egész csapatnak át kell érnie.':route.intro,
       ids,route.key,lines,{crew,stage,offset:stage*16})
   }
 }
 cue('meet','Hat zöld jel','Az elsőként érkező csapat már a torony alatt várja a többieket.',all,'Meet',[
   [p,'Mi értünk ide elsőként. Azóta is ezt az órát nézem.'],
   [sorted[5].ids[0],'Próbáltál volna a mi utunkon jönni!'],[q,'Most gyulladt ki az utolsó lámpa!'],
   ['guide','Akkor hátra az órától. Nagyon hátra.']],{crews:sorted})
 cue('lift','Az óra megáll','A számlap szétnyílik. A táska a kifeszített kötélen ereszkedik le.',[p,q,r,partner],'Lift',[
   [partner,'Ha elkapod, jobbra fuss!'],[r,'Arra zsákutca van.'],[partner,'Pont ezért mondtam ilyen hangosan.'],[p,'Jön lefelé!']])
 cue('catch','Az első fogás','A táska végre elérhető magasságba kerül.',[p,partner,q,r],'Catch',[
   [q,'Még egy kicsit…'],[p,'Megvan!'],[partner,'Fuss! A sínek mellett!'],[r,'A sínnek pont a közepén fut!']])
 cue('cart','Fék nélkül','Egy üres csille elkapja a táskát és megindul a lejtőn.',[p,partner,q,r],'Cart',[
   [p,'Beleakadt a kötél!'],[q,'Húzd ki!'],[p,'Már maga után húz!'],[r,'Engedd el, elévágok a váltónál!']])
 cue('fork','A rövidebb út','A váltónál két csapat is a csille elé kerül.',[r,q,p,partner],'Fork',[
   [r,'A felső sín a vízbe vezet!'],[q,'Az alsó meg a stégre.'],
   [r,'Ha átállítom, te kapod el.'],[q,'Ha nem állítod át, egyikünk sem.']])
 cue('pier','Egy méter hiányzik','A csille a kikötő ütközőjénél áll meg. A táska az utolsó méteren kirepül.',[q,r,p,partner],'Pier',[
   [r,'Átváltottam!'],[q,'Itt vagyok!'],[partner,'Az ütköző!'],[p,'Ne a csillét nézd, a táskát!']])
 cue('swing','A daru kampója','A sárga kötél fennakad a darun. A táska a víz fölé lendül.',[q,p,r,third].filter((v,i,a)=>a.indexOf(v)===i),'Swing',[
   [q,'A piros vonal itt van a lábam előtt!'],[p,'A táska meg odakint a víz fölött!'],
   [r,'Jön vissza a kötél vége!'],['guide','Aki eléri, kapaszkodjon!']])
 cue('rope','Az utolsó kapaszkodó','A stégen mindenki a sárga kötélért sprintel. A célkamera rögzíti, ki éri el időben.',all,'Rope',[
   [star,'Itt a vége, fogjátok!'],[co,'Jön a következő sor!'],[late,'Csak még egy lépés…'],
   [early,'Elértem!'],['guide','Szakad a fogantyú!']],{runners})
 cue('sink','Egyre mélyebben','A fogantyú leszakad. A lezárt táska a tó mélyére süllyed.',[],'Sink',[
   ['guide','A kötél itt van. A táska nincs rajta.'],['host','Váltsatok a víz alatti kamerára!'],
   ['guide','Ennyi volt. Már a buborékokat sem látom.'],['host','Senki nem vitte át a táskát a vonalon. A millió a tóban marad.']])
 cue('count','Mit látott a kamera?','A visszajátszás megmutatja, kik értek oda a szakadás előtt.',order,'Count',[
   [late,'Egy lépésen múlt. Most nézhetem újra.'],[early,'Azt hittem, ez csak a táskáról szólt.'],
   ['host','A kötélhez tizennégyen értetek oda. A többiek végre tényleg hazamehetnek.'],
   ['guide','Ti tizennégyen viszont kaptatok egy meghívót.']],{runners})
 for(let j=0;j<2;j++){
   const guests=invited.slice(j*7,j*7+7)
   cue('invites',j?'Még hét belépő':'Az első hét belépő','A meghívottak a stég végéhez lépnek. A belépő hátoldalán egy filmcsapó látszik.',guests,'Invites',[
     ['host',guests.slice(0,4).map(name).join(', ')+'!'],
     ['guide',guests.slice(4).map(name).join(', ')+', ti is jöttök!'],
     [guests[2],j?'Az enyémen az áll, hogy statiszta.':'Mi az a fekete-fehér csíkos izé?'],
     [guests[6],j?'Fordítsd meg. Az az ülésed száma.':'Szerintem most először kapunk forgatókönyvet.']],{offset:16*j,page:j})
 }
 cue('part','Két irányba','Nyolcan hazafelé indulnak. A tizennégy meghívott a másik kikötőbe tart.',order,'Part',[
   [late,'Majd küldj egy képeslapot. A hely nevét is írd rá!'],[early,'Előbb ki kell derítenem, hová visznek.'],
   [missed[7],'Én ráérek. Otthonról foglak nézni.'],['host','Lámpákat le! A következő helyszín még titkos.']])
 cue('gate','A kapu mögött','Éjfélkor kinyílik egy lezárt filmstúdió kapuja.',invited,'Gate',[
   [star,'Ez itt egy egész város!'],[co,'És miért van a házak mögött létra?'],
   ['guide','Mert a házak mögött nincs ház.']])
 cue('west','A poros főutca','Egy vadnyugati díszletben magától kinyílik a szalonajtó.',[star,co,extra],'West',[
   [extra,'Azt mondták, a szigeten hagytuk a veszélyes részt.'],
   [co,'Akkor az ott miért gurul felénk?'],['host','Vágás! Hozzátok a másik bolygót!']])
 cue('orbit','A harmadik hold','A díszlet a magasba emelkedik. Egy űrhajó fénye pásztázza a krátereket.',invited.slice(3,7),'Orbit',[
   [invited[3],'Az előbb még dél volt!'],[invited[5],'És csak egy napunk volt!'],
   ['guide','Aki megtalálta a gravitációkapcsolót, az most tegye vissza!']])
 cue('action','Csapó, egy!','A következő évad előzetese. A reflektorok a stúdió feliratára fordulnak.',[],'Action',[
   ['host','Új helyszín. Tizennégy régi ismerős.'],['guide','Kamera forog!'],['host','Totál Dráma…'],['host','Akció!']])
 cue('end','Totál Dráma Akció','Vége a különkiadásnak. A tizennégy meghívott névsora az Epizódok menüben látható.',invited,null,[['host','Totál Dráma Akció']])
 return {ep:specialEpisode,shots,before:all,after:all,crews,invited,missed,runners}
}
