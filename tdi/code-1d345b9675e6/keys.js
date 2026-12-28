// The race decides who picks first. A sealed draw determines what is inside.
function keyEpisode({before,cast,bonds,previous,setup,rng,scores}){
 const {shots,name,add,trust,talk,booth,host}=campScenes({before,cast,bonds,setup},'spare','keyRules','A tizenegy zár')
 const sorted=(ids,score)=>rng.shuffle(ids.slice()).sort((a,b)=>score(b)-score(a))
 const old=previous.endurance.champion,guest=previous.returned.find(i=>before.includes(i))
 const companion=before.find(i=>i!==guest&&i===old)??before.find(i=>i!==guest)
 const planner=sorted(before,i=>cast[i].traits.includes('okos')*3+Number(pursues(cast[i],'win'))+bonds[i][previous.out]*.3)[0]
 const partner=sorted(before.filter(i=>i!==planner),i=>bonds[planner][i]+bonds[i][planner])[0]
 const third=sorted(before.filter(i=>i!==planner&&i!==partner),i=>bonds[partner][i]+bonds[i][partner])[0]
 const allies=[partner,third]
 const bloc=[planner,...allies]
 const [target,backup]=sorted(before.filter(i=>!bloc.includes(i)),i=>
   (old===i?6:0)-bloc.reduce((n,j)=>n+bonds[j][i],0)+Number(previous.result.rounds[0].some(([v,to])=>v===i&&to===previous.out))*3)
 talk(guest,companion,'cabin','Faház · 06:20','A kiürült ágy',
   previous.returned.includes(previous.out)?'Tegnap még együtt vártuk a két hajót. Most meg itt maradt nekem mindkét párna.':
   'Az éjjel folyton azt hittem, hogy '+name(previous.out)+' még visszajön a pulcsijáért.',
   companion===old?'Én meg hajnalig markoltam a harangot. Ma már csak egy darab réz.':'Tedd el a párnát. Estére lehet, hogy megint költözik valaki.',0,3)
 talk(planner,allies[0],'mess','Ebédlő · 07:10','Három csésze',
   'Három csészét tettem félre. A harmadik '+name(allies[1])+' helyét jelöli. Ma este szerintem '+name(target)+' menjen.',
   'És ha pont ő szerzi meg a védettséget? Ne a tűznél kelljen kitalálnunk, mi legyen!',12,2)
 talk(allies[1],planner,'pier','Stég · 07:45','A második név',
   'Hallottam a reggeli tervet. Ha '+name(target)+' nem kaphat szavazatot, kit írunk?',
   'Akkor '+name(backup)+' lesz az. De ezt a két nevet csak mi hárman ismerjük.',24,3)
 booth(planner,'Három szavazat még kevés. Ha szétszóródnak a többiek voksai, talán épp elég lesz.',0)
 host('Kulcs a játékhoz','Tizenegy kulcsot rejtettünk el a szigeten. Aki hamarabb ér vissza, előbb választhat ládát. Az egyikben védettség lapul!',0)
 host('A Séf térképe','Mindenkinek más rejtekhely jut. Egy kulcs elég. Aki a másét is elhozza, este velem mosogat!',8,true)
 const zones=['Mohás erdő','Nádas öböl','Régi bánya']
 const clues=[
   ['Odvas tölgy','okos','Az odúban megcsillant valami.','Kopogj be! Hátha lakik ott valaki.','Egy makk, még egy makk… és itt a kulcs!'],
   ['Vadméhek fája','laza','A zümmögés is rajta volt a térképen?','Lassan! A fa másik oldalán van.','Megvan! Most már futhatunk?'],
   ['Pókselyem','beketuro','A kulcs mögött van egy második árnyék.','A pók nagyobb, mint a lakatom!','Remélem, nem hiányzik majd neki.'],
   ['Szarkafészek','gymrat','Mit keres egy kanál az ágak között?','A szarka a fényes dolgokra bukik!','Kulcs megvan. A kanalat meghagyom neki.'],
   ['Sodródó bója','versengo','A bója minden hullámmal távolabb kerül.','Várd meg, amíg visszalendül!','Na végre! Már a cipőm is tele van vízzel.'],
   ['Tavirózsák','okos','Egyik levél sem olyan, mint a rajzon.','Nézd a virágot, amelyik nem nyílt ki!','A szirmok alatt volt!'],
   ['Rákcsapda','gymrat','Ez a kosár húz visszafelé.','Azt hiszem, a vacsora tiltakozik.','A kulcs az enyém, a csalit megtarthatod!'],
   ['Palackposta','beketuro','Üzenet helyett valami csörög benne.','Fordítsd fejre, a dugó már kiesett!','A kulccsal együtt kijött fél kiló homok.'],
   ['Bányalámpás','laza','Az összes lámpa kialudt. Ez miért világít?','A kulcs veri vissza a fényt!','És én még elemet is hoztam.'],
   ['Csörlő','versengo','A nyíl lefelé mutat, de ott csak kő van.','Ereszd le a kampót!','Megvan! Ezt a nyikorgást még este is hallani fogom.'],
   ['Elszabadult csille','gymrat','Hé! A rejtekhelyem elgurul!','A sín végén visszafordul!','Legközelebb egy helyben álló kulcsot kérek.']
 ]
 const refusals=[
   'Ha én keresném, biztos nem nyúlnék bele.',
   'Én a helyedben inkább elkezdenék futni.',
   'A hálót rád bízom. Nekem egy pók is sok.',
   'A kanál a tied lehet. Én megyek tovább.',
   'Sok sikert! Nekem bőven elég a szárazföld.',
   'Mire megszámolod őket, én már a ládámnál leszek.',
   'Ha kiszabadul, nem én fogom visszatenni.',
   'Ha nem jön ki, hagyd benne! Majd megoldom én.',
   'Nekem is kell a fény. Egy percet sem várok tovább.',
   'Én biztosan nem nyúlok ehhez a rozsdás vashoz.',
   'Hát, akkor fuss utána!'
 ]
 const team=rng.shuffle(before.slice()),runs=[]
 add('keys','Útvonal','A kincsestérkép','Három útvonal, tizenegy rejtekhely.',team,12,'keyMap',0,
   {keyCut:'map',chapter:'A térkép',zones,lines:[[team[0],'A fáknál négy jel van. Ki indul velem?'],[team[4],'Mi az öböl felől kerülünk. A stégnél találkozunk!'],[team[8],'A bányához csak egy lámpát kaptunk. Maradjunk együtt!']]})
 for(const [index,[spot,trait,prompt,answer,found]] of clues.entries()){
   const zone=index<4?0:index<8?1:2,base=zone*4,crew=team.slice(base,base+4)
   const id=team[index],peer=crew[(index-base+1)%crew.length]
   const help=bonds[peer][id]>=0||pursues(cast[peer],'friend')
   const time=215+rng.int(110)-Number(cast[id].traits.includes(trait))*28-Number(help)*16-Number(pursues(cast[id],'win'))*8
   const row={index,zone,spot,id,peer,time,help,area:zones[zone]}
   runs.push(row)
   add('keys',row.area,spot,name(id)+' nyomot keres a térkép alapján.',crew,12,['keyPine','keyReed','keyOre'][zone],(index-base)*12,
     {keyCut:'seek',keyRow:row,chapter:spot+' · '+name(id),lines:[[id,prompt],[peer,help?answer:refusals[index]],[id,found]],
      event:trust(id,peer,spot,help?3:-2)})
   if(index===3)booth(id,'A fészekben volt egy óra is. Kétszer néztem meg, mennyi időm ment el azzal, hogy nézem.',1)
 }
 const order=runs.slice().sort((a,b)=>a.time-b.time||a.index-b.index)
 const numbers=rng.shuffle(before.map((_,j)=>j+1))
 const prizes=['Védettség','Egy pár zokni','Ébresztőóra','Zseblámpa','Halkonzerv','Alma','Egy bögre','Iránytű','Fakanál','Papírhajó','Egy szelet torta']
 const reactions=['Ez az! Ma este senki sem írhatja fel a nevemet!','Végre valami száraz!','A Séf mellé még egy ébresztő?','Hol voltál, amikor a térképet olvastam?','Még a hal is csalódottnak tűnik.','Elfért volna egy egész kosár is.','A holnapi kakaóhoz. Ha maradok.','Legalább a faházhoz visszatalálok.','A Séf szerint ez előléptetés.','Ezzel biztosan nem jutok haza.','Erre most nagyobb szükségem volt, mint hittem.']
 const loot=rng.shuffle(prizes.slice())
 let opened=false
 host('A ládasor','Mindenki visszaért. Az időtök adja a sorrendet. Válasszatok egy zárt ládát! A kulcs csak az első fordításig működik.',16)
 for(const [j,row] of order.entries()){
   const {id}=row,number=numbers[j],prize=loot[number-1],kind=prizes.indexOf(prize)
   Object.assign(row,{number,prize,kind,place:j+1})
   scores[id]=.5*scores[id]+(11-j)*4
   const witness=id===planner?allies[0]:planner
   const aside=opened?['A pajzs már elkelt. Hátha ez finomabb!','Én azért a helyedben belenéznék.','Ha ehető, felezünk?','A tied vajon miért ilyen nehéz?'][j%4]:id===target?'Csak ebben ne legyen a pajzs.':id===planner?'Ha ő védett, nekünk kell több szavazatot szereznünk.':
     ['Egy kattanás. Miért nem nyílik már?','Innen semmit nem látok.','Még a levegőt is visszatartom.','Ha van benne valami, jól rejtegeti.'][j%4]
   if(kind===0)opened=true
   add('keys','Ládanyitás',number+'. láda',name(id)+' választ.',before,8,'keyLock',j*8,
     {keyCut:'open',keyRow:row,witness,chapter:(j+1)+'. nyitás · '+name(id),lines:[[id,([1,5].includes(number)?'Az ':'A ')+number+'. ládát választom.'],[witness,aside],[id,reactions[kind]]]})
 }
 const winner=order.find(r=>r.kind===0),champion=winner.id
 const switched=champion===target,nominee=switched?backup:target
 add('keys','Védettség','Az aranypajzs','Az este egyetlen védett játékosa.',before,12,'keyShield',0,
   {keyCut:'shield',champion,chapter:'A pajzs átadása',lines:[['host',([1,5].includes(winner.number)?'Az ':'A ')+winner.number+'. ládában volt az egyetlen aranypajzs!'],['host',name(champion)+', ma csak te dőlhetsz hátra a tábortűznél.'],[champion,'Furcsa, hogy egy ilyen kis kulcstól mennyivel könnyebb lett a hátizsákom.']]})
 booth(champion,'Azt hittem, a pajzsot fogom nézni. Ehelyett azt figyeltem, ki hagyta abba a tapsolást.',2)
 const dissenter=allies[1]
 const helped=runs.some(r=>r.id===dissenter&&r.peer===nominee&&r.help)
 const defects=helped||bonds[dissenter][nominee]>bonds[dissenter][planner]+2
 talk(planner,allies[0],'pier','Stég · 18:25','A zár kattanása',switched?
   name(target)+' nyakában ott a pajzs. Mondd, hogy emlékszel a második névre!':
   'A reggeli terv marad. Azt írd, akiről az első csésze mellett beszéltünk.',
   name(nominee)+'. Emlékszem. Már csak az a kérdés, hogy a harmadik társunk mit ír.',0,2,'keyPlan')
 talk(dissenter,planner,'embers','Tábortűz · 20:05','A harmadik szavazat',
   helped?'Nélküle még mindig a kulcsomat keresném. Nem tudom felírni a nevét.':defects?'Régebb óta számíthatok rá, mint rád. Nem fogom felírni a nevét.':'Azt hittem, meggondolom magam. De hárman beszéltük meg, és én tartom a szavam.',
   defects?'Ezt jobb lett volna még reggel tudni.':'Jó. Akkor a tűznél már ne nézzünk egymásra.',12,defects?-5:3,'keyPlan')
 booth(dissenter,defects?'Felrúgtam az alkut. Ha holnap is itt leszek, a reggelimet inkább máshol eszem.':'Mindig azt hittem, hogy a legnehezebb kimondani egy nevet. Leírni sokkal nehezebb.',3)
 return {shots,order,champion,planner,bloc,target,backup,nominee,switched,defects,helped}
}
