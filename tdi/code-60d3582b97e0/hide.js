// Episode 17. Only caught players may hunt. A replay reads snapshots of each search.
function hideEpisode({before,cast,bonds,previous,setup,rng,scores}){
 const {shots,name,add,trust,talk,booth,host}=campScenes({before,cast,bonds,setup},'quietCamp','hideRules','Bújj, ha tudsz!')
 const has=(id,...traits)=>cast[id].traits.some(v=>traits.includes(v))
 const sort=(ids,value)=>rng.shuffle(ids.slice()).sort((a,b)=>value(b)-value(a))
 const old=previous.keys
 const [a,b]=old.bloc.filter(id=>before.includes(id))
 const spare=old.nominee===previous.out
 talk(a,b,'mess','Ebédlő · 06:40','A harmadik csésze',
   old.bloc.includes(previous.out)?'Tegnap még hárman ültünk itt. Ki rakta ki megint a harmadik csészét?':
   old.defects?'Három csészét tettem ki tegnap, de csak ketten tartottuk az alkut.':'Azt hittem, ha hárman ugyanazt írjuk, ma már könnyebb lesz egymás szemébe nézni.',
   spare?'Azt kaptuk, amit akartunk. Akkor miért nem eszik senki?':
   name(previous.out)+' ment el, pedig másban egyeztünk meg. Valaki más is számolja a szavazatokat.',0,old.defects?-3:1)
 const c=before.find(i=>i!==a&&i!==b&&i!==old.champion)
 talk(old.champion,c,'cabin','Faház · 07:25','A párna alatt',
   'Tegnap este a párnám alá dugtam a pajzsot. Ma reggel egy síp volt a helyén.',
   'A Séf az összes függönyt elvitte. Ha ma is keresni kell valamit, én először a konyháját nézem át.',12,2)
 const scout=sort(before.filter(i=>i!==a&&i!==b),i=>bonds[a][i])[0]
 talk(scout,a,'pier','Stég · 08:15','A deszka titka',
   'Látod azt a laza deszkát? Aki odalép, azt a faházból is hallani.',
   'Én azt figyelem, ki tud így végigsétálni az egész táboron, hogy észre sem vesszük. Az ilyenek jutnak a döntőbe.',24,2)
 booth(a,'Tegnap a kulcsot kerestük. Ma inkább azt keresem, kivel tudnék még együtt szavazni.',0)
 host('Aki bújt, aki nem…','Tíz percetek van eltűnni. A Séf keres először. Akit megtalálnak, azonnal átáll a keresőkhöz!',0)
 host('Két hely a tűznél','Az utolsó rejtőző és a legtöbb társat megtaláló kereső védett. Egyezésnél az nyer, aki előbb érte el a pontszámot.',8)
 host('Indul a visszaszámlálás','Tíz perc múlva sípolok. A faházak, a part és az erdő a tiétek. A hűtőm ajtajához senki ne nyúljon!',16,true)
 const spots=[
   ['Kockás takarók','Ha ugyanúgy lógok, mint a lepedő, észre sem vesz.','Légyszi, most ne fújj!','A többi lepedő alatt nincs cipő.','Mondtam én, hogy mezítláb kellett volna jönnöm.'],
   ['A fáskamra','Pont akkora rés van a farakás mögött, mint én.','Ha ez a hasáb legurul, végem.','Az a fahasáb most gurult le magától?','És még azt hittem, jól kitámasztottam.'],
   ['Hordósor','Tökéletes. Kivéve azt a nagyon erős uborkaszagot.','Még egy perc és én is savanyú leszek.','A középső hordó tüsszentett!','Bors is volt benne. Rengeteg bors.'],
   ['A büfé ablaka','Ha behúzom a redőnyt, olyan, mintha zárva lennénk.','Csak a kanál ne essen le!','Zárva a büfé, mégis csörög az evőeszköz.','Ma már csak engem lehet elvitelre kérni.'],
   ['A piros kenu','A pirosat sosem viszi el senki. Lyukas.','Ezen a lyukon pont kilátok.','Valaki visszanézett rám a kenu oldalából.','Jó, ezt tényleg nem gondoltam végig.'],
   ['A nádas széle','A békák elnyomják a lépteimet.','Miért hallgattatok el mind egyszerre?','Ahol elcsendesedtek a békák, ott lesz valaki.','Azt hittem, egy csapat vagyunk, srácok.'],
   ['Halászhálók','Ha belegabalyodom, legalább nem esem a tóba.','Ez a csomó egyre szorosabb.','A háló mozog, pedig a víz tükörsima.','Kibogoznál, mielőtt továbbmész?'],
   ['Az öreg luc','A legalsó ágak pont a földig érnek.','Kezd zsibbadni a térdem.','Most potyogtak le a tobozok, pedig szél sincs.','Egyet pont a nyakamba kaptam.'],
   ['A vadles','Innen mindent látok. Vajon lentről is így van?','Csak ne nézz fel!','A les ablakában megmozdult az árnyék.','Pedig még pislogni is elfelejtettem.'],
   ['A mohos sziklák','Két kő között egy egész kis szoba van!','Csak a visszhang ne áruljon el.','Azt hiszem, ez a szikla éppen suttog.','Hallottad? Én is azt hittem, van itt még valaki.']
 ]
 const zones=['Faházak','Csónakház','Fenyves']
 const field=rng.shuffle(before.slice()).map((id,i)=>{
   const [spot,hide,whisper,hint,answer]=spots[i]
   const stealth=30+rng.int(65)+10*has(id,'laza','introvertalt','beketuro')+7*pursues(cast[id],'quiet')-6*has(id,'hiperaktiv','ugyetlen')
   return {id,i,spot,hide,whisper,hint,answer,zone:i<4?0:i<7?1:2,stealth,hits:0}
 })
 const cue=(mode,title,people,music,offset,lines,extra={})=>add('hide',title,title,'Bújócska a táborban',people,lines.length*4,music,offset,
    {hideCut:mode,chapter:title,lines,...extra})
 cue('scatter','Tíz perc előny',field.map(r=>r.id),'hideMap',0,
   [['guide','Indul az óra!'],[field[4].id,'Én a tó felé megyek!'],[field[7].id,'Akkor enyém az erdő.']])
 for(const row of field){
   const {i,id,zone}=row
   cue('shelter',row.spot+' · '+name(id),[id],['hideWood','hideWater','hidePine'][zone],(i-[0,4,7][zone])*8,[[id,row.hide],[id,row.whisper]],{row,area:zones[zone]})
 }
 const remaining=field.slice(),found=[]
 let seconds=0
 const mask=()=>remaining.map(r=>r.i)
 const choose=(pool,score)=>pool.map(row=>({row,value:score(row)})).sort((a,b)=>b.value-a.value)[0].row
 const first=[...mask()]
 cue('radar','A Séf sípja',[],'hideMap',12,[['guide','Aki bújt, aki nem, jövök!'],['host','Minden kialvó fény egy új keresőt jelent.']],{points:first})
 for(let j=0;j<9;j++){
   const row=choose(remaining,r=>rng.int(39)-r.stealth)
   const finder=j?choose(found,r=>rng.int(52)+9*has(r.id,'okos','strategiaz','gymrat')+6*pursues(cast[r.id],'win')+7*(r.zone===row.zone)-Math.min(8,bonds[r.id][row.id])):null
   const hunter=finder?.id??'guide',id=row.id
   const start=seconds
   seconds+=44+rng.int(103)+Math.floor(row.stealth/2)
   const points=mask()
   if(j===8){
     const close=remaining.find(r=>r!==row)
     cue('near','Szárnycsapás',[close.id,hunter],'wingBeat',0,[
       [hunter,'Várjatok! Ott mozdult valami. Egy pillanatra kapcsoljátok le a lámpákat!'],
       [close.id,'Ne most, kérlek. Csak még pár másodpercig maradj csöndben…'],
       [hunter,'Egy madár! Gyerünk, még ketten vannak odakint.']
     ],{row:close,area:zones[close.zone],points,hunter})
   }
   if(finder){finder.hits++;finder.last=j}
   const tense=finder&&bonds[id][hunter]>4
   Object.assign(row,{caught:j+1,hunter,seconds})
   cue('catch','Keresés · '+(j+1),finder?[id,hunter]:[id],['firstTrail','longShadows','lastBeam'][Math.floor(j/3)],(j%3)*12,
     [[hunter,['Először itt nézek körül.','Egy pillanat. Hallottátok?','Ezek a nyomok még frissek.','Óvatosan. Csak egy kicsit közelebb…','Mintha ott láttam volna valamit.','Eddig mindenki elsétált mellette.','Most már minden apró nesz számít.','Még hárman vannak. Nem megyek messzire.','Ha most találok valakit, vége a játéknak.'][j]],
      [hunter,row.hint],[id,tense?'Pont te találtál meg? Ezt még megbeszéljük.':row.answer]],
     {row,area:zones[row.zone],points,start,hunter,hits:finder?.hits??0,event:finder?trust(id,hunter,'Nyomra bukkant · '+row.spot,tense?-3:1):null})
   found.push(row)
   remaining.splice(remaining.indexOf(row),1)
   if(j===0)booth(id,'Én lettem az első kereső a Séf után. Ha gyors vagyok, még jobban is járhatok így.',1)
   if(j===5)cue('radar','Négy égő pont',[id],'hideMap',20,[['host','Hat rejtőzőből lett kereső. Négyen még mindig lapulnak.'],[id,'Most először örülök, hogy végre kinyújthatom a lábam.']],{points:mask()})
 }
 const survivor=remaining[0],leaders=found.slice().sort((x,y)=>y.hits-x.hits||x.last-y.last)
 const best=leaders[0],tie=best.hits===leaders[1].hits
 const safe=[survivor.id,best.id]
 survivor.seconds=seconds
 for(const r of field)scores[r.id]=Math.round(30+(r.caught??10)*4+r.hits*8)
 cue('signal','Az utolsó rejtekhely',[survivor.id],'allClear',0,[['guide','Vége! Aki még bújik, most már előjöhet!'],[survivor.id,'Ez biztosan a végét jelenti? Nem dőlök be egy trükknek.'],['guide','Gyere már elő! Kihűl a vacsora.']],{row:survivor,points:mask(),area:zones[survivor.zone]})
 cue('honors','Két védett játékos',before,'twoBadges',0,[['host',name(safe[0])+' maradt legtovább rejtve. Tiéd az első jelvény!'],
   ['host',name(safe[1])+', te találtál meg '+best.hits+' embert.'+(tie?' Te érted el előbb ezt a számot!':' Tiéd a második jelvény!')],
   [safe[1],'És még azt hittem, mindennek vége, amikor lebuktam.'],[safe[0],'Legközelebb inkább melléd bújok.']],{safe,hits:best.hits})
 booth(safe[0],'Minden szavukat hallottam, amikor a közelemben jártak. Majdnem felnevettem, amikor azt hitték, már rég elkaptak.',2)
 // A fresh voting bloc compares the remaining threats. No one can target a protected player.
 const available=before.filter(id=>!safe.includes(id))
 const organizer=sort(available,id=>Number(pursues(cast[id],'plan'))*6-bonds[id][previous.out])[0]
 const partner=sort(available.filter(i=>i!==organizer),i=>bonds[organizer][i]+bonds[i][organizer])[0]
 const nominee=sort(available.filter(i=>i!==organizer&&i!==partner),i=>scores[i]/3-bonds[organizer][i]-bonds[partner][i])[0]
 const invite=best.id,bloc=[organizer,partner,invite]
 const defects=bonds[invite][nominee]>bonds[invite][organizer]+1
 talk(organizer,partner,'pier','Stég · 19:10','Aki túl sokat lát',
   'Ketten már biztonságban vannak. A többiek közül szerinted ki a legveszélyesebb?',
   name(nominee)+'. Figyeld meg, minden társaságban van valaki, aki odahúzódik hozzá. Ma rá szavazok.',0,3,'pineVote')
 talk(organizer,invite,'embers','Tábortűz · 20:30','Egy szabad szavazat',
   'Mi ketten ma erre a névre szavazunk. '+name(nominee)+'. Te már biztonságban vagy. Csatlakozol?',
   defects?'Védett vagyok, de holnap is itt kell élnem. Ezt a barátságot nem adom fel.':'Rendben, hárman leszünk. De ha kiderül, ne mondd, hogy az én ötletem volt!',12,defects?-3:3,'pineVote')
 booth(invite,defects?'Ma nem követem őket. A jelvényem reggelig tart, egy barát ennél többet ér.':'A rejtekhelyeket könnyebb volt megtalálni, mint azt, hogy kiben bízhatok. Most választottam.',3)
 return {shots,field,found,leaders,survivor,best,safe,tie,seconds,bloc,nominee,defects}
}
