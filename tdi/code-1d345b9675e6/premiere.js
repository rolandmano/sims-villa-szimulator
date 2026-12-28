// The first two episodes share one timeline of relationships and trial results.
// No presentation code draws random numbers from the season generator.
function premiere({rng,cast,groups,teams,bonds,setup}) {
  const camp=[],trial=[],events=[],jumps=[]
  const name=i=>cast[i].name
  const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
  const host=setup?.host,guide=setup?.guide
  const scene=(kind,label,headline,text,people,seconds,music,offset,more={})=>
    ({kind,label,headline,text,people,seconds,music,offset,...more})
  const talk=(who,headline,text,seconds,music,offset,location,more={})=>
    scene('presenter',who===guide&&guide?'Táborvezető':'Műsorvezető',headline,text,[],seconds,music,offset,{role:who,location,...more})
  const booth=(i,text,take,more={})=>scene('confession','Vallomásfülke',name(i),text,[i],8,'booth',take%4*8,{take,...more})
  const pairs=groups.map(g=>rng.shuffle(g))
  const stories=[
    ['Faház','Kié a felső ágy?','cabin',
      'Mire felértem a létrán, már ott volt a táskád. Ugye nem gondolod komolyan, hogy annak is külön ágy jár?',
      'A táskám legalább nem horkol. Megbeszéltük, hogy aki előbb felér, azé a hely.',
      b=>'Azt hittem, '+b+' csak viccel. Most már tudom, hogy a csapatban még az ágyért is verseny van.',-3],
    ['Faház','A nyikorgó létra','cabin',
      'Fogd meg a másik végét! Ha ezt most együtt megszereljük, éjjel senki nem ébred fel ránk.',
      'Kész. Ha holnap is ilyen gyorsan megértjük egymást, még a próbát is behúzhatjuk.',
      b=>'Egy csavar az egész, de csak '+b+' állt fel segíteni. Ezt fejben tartom a szavazásig.',3],
    ['Ebédlő','Az utolsó adag','mess',
      'Tudom, hogy miattam maradtál le a vacsoráról. Kettéosztottam az enyémet. Kérsz a ropogós széléből?',
      'Ez a széle? Azt hittem, a tányér. Köszönöm. Reggel én állok be helyetted a sorba.',
      b=>'Amíg mindenki más a desszertért lökdösődött, '+b+' megvárt. Most először éreztem magam otthon.',2],
    ['Ebédlő','Mosogatási rend','mess',
      'Miért az én nevem van három helyen a beosztásban? A sajátodat bezzeg egyszer sem látom.',
      'Én írtam a listát. Az is munka. Ha akarod, cserélhetünk. Jövő héten.',
      b=>'Holnap '+b+' nyugodtan kérhet tőlem szívességet. Majd felírom egy listára.',-2],
    ['Stég','Egy titkos ígéret','pier',
      'Ha egyszer ott ülünk a tűznél, én rád biztosan nem szavazok. Megígéred ugyanezt?',
      'Igen. De a többieknek egyelőre ne szóljunk. Már így is túl sokan figyelik, kivel beszélgetünk.',
      b=>'A víz fölött minden áthallatszik. Remélem, '+b+' is észrevette a két horgászt a túlparton.',4],
    ['Tábortűz','Ki hoz még fát?','embers',
      'A Séf szerint én vállaltam, hogy hozok még fát az erdőből. Te mondtad neki?',
      'Azt mondtad, nem félsz a sötétben. Jó, na… hozom a zseblámpát, megyek veled.',
      b=>'Legközelebb '+b+' kérdezzen meg, mielőtt beoszt éjszakai favágónak. Két percig egy mókussal néztem farkasszemet.',-3]
  ]
  camp.push(talk(guide,'Irány a faházak!','Tizenegy ágy, tíz használható párna. Aki az utolsót kapja, ne rázza meg. Még mozog.',6,'cabins',0,'pier'))
  const beds=[]
  const flip=rng.int(2)
  stories.forEach(([place,title,location,first,reply,thought,value],i)=>{
    const t=(i+flip)%2
    // Let an existing first impression carry over from the ferry if possible.
    const pair=setup?.encounters?.find(e=>Math.sign(e.value)===Math.sign(value)&&pairs[t].includes(e.a)&&pairs[t].includes(e.b))
    const a=pair?.a??pairs[t][0]
    pairs[t].splice(pairs[t].indexOf(a),1)
    const b=pair?.b??pairs[t].slice().sort((x,y)=>Math.sign(value)*(bonds[a][y]-bonds[a][x]))[0]
    pairs[t].splice(pairs[t].indexOf(b),1)
    value=conversationValue(cast,a,b,value)
    const previous=bonds[a][b]
    bonds[a][b]+=value
    bonds[b][a]+=value
    const event={a,b,team:t,title,place,value,previous,after:bonds[a][b],met:!!pair}
    events.push(event)
    const cue=i<4?'cabins':'nightCamp',base=i<4?(6+i*12)%48:(i-4)*12
    const time=['18:10','18:25','19:00','19:35','20:14','21:20'][i]
    const common={location,time,team:t,story:title}
    if(i<2){
      // Upper/lower pairs and a last single bed. Keep the existing season RNG intact.
      const rest=groups[t].filter(id=>id!==a&&id!==b)
      rest.sort((l,r)=>(setup?.arrivals?.indexOf(l)??l)-(setup?.arrivals?.indexOf(r)??r))
      beds[t]=[b,a,...rest]
      const chapter=teams[t]+' · Ágyfoglalás'
      const lines=i===0?[
        [b,'Felső ágy, ablak mellett. Már repül is a táskám!'],
        [rest[1],'Akkor én alul alszom. Innen legalább nem esem akkorát.'],
        [a,'Várj csak! Az előbb az a felső még üres volt!'],
        [rest[8],'Srácok… a párnám az előbb megfordult.']
      ]:[
        [a,'Befoglalom az alsót. Valaki kipróbálná a létrát?'],
        [b,'Ezt a nyikorgást szerintem a túlparton is hallják.'],
        [rest[3],'Ha éjjel lemész vízért, hozz nekem is!'],
        [rest[8],'Ide pont beférek. A bőröndöm meg alhat az ágy alatt.']
      ]
      camp.push(scene('settle','Faház · '+(i?'18:17':'18:02'),chapter,
        i?'Az egyik létra már az első mászásnál megadja magát.':'Az ablak melletti felső ágyra ketten is szemet vetettek.',
        beds[t],22,'moveIn',16+i*22,{team:t,chapter,lines,room:i}))
    }
    camp.push(scene('dialogue',place+' · '+time,name(a),first,[a,b],6,cue,base,common))
    camp.push(scene('dialogue',place+' · '+time,name(b),reply,[b,a],6,cue,(base+6)%(i<4?48:24),{...common,reverse:true,event}))
    const comment=pair?(value>0?'Már a stégen is értettük egymást. ':'A stégen kezdődött az egész. '):''
    camp.push(booth(a,comment+thought(name(b)),i,{subject:b,story:title}))
  })
  camp.splice(1,0,scene('walkIn','Erdei ösvény · 17:55','A két faház',
    'A csapatok a stégtől az erdei ösvényen át a saját faházukhoz indulnak.',groups.flat(),16,'moveIn',0,
    {chapter:'A két faház',lines:[
      [beds[0][0],'Ugye az a miénk? A teraszon még egy hintaszék is van!'],
      [beds[1][0],'Én inkább azt nézem, melyiknek van még teteje.'],
      [beds[0][1],'Aki elsőnek ér fel, az választhat ágyat!'],
      [beds[1][1],'Hé, a táskákat ki fogja felhozni?']
    ]}))
  camp.push(talk(host,'Takarodó!','Ma mind a huszonketten itt alszotok. Reggel jön az első próba. Séf, a párnákat is megszámoltad?',7,'nightCamp',0,'embers'))
  const room=camp.find(s=>s.kind==='settle')
  const voices=[room.lines[3][0],room.lines[0][0]]
  camp.push(scene('lightsOut','Faházak · 22:00','Lámpaoltás','Elcsendesedik a tábor. Aztán az egyik faházban megmozdul egy párna.',voices,12,'nightCamp',7,{
    chapter:'Lámpaoltás',team:room.team,whispers:['Srácok… a párnám most mászott le az ágyról.','Én inkább a táskámon alszom. Az legalább nem harap.']
  }))
  const starts=groups.map(g=>rng.shuffle(g))
  const bonus=[0,0],accepted=[0,0],targets=[0,0]
  const performance=Array(cast.length).fill(0)
  const momentum=groups.map(g=>g.map(a=>g.reduce((n,b)=>n+(a===b?0:bonds[a][b]),0)))
  trial.push(talk(host,'Az első ugrás','A szikláról a tóba ugrotok, felváltva! Egy ugrás két másodperc előny, a bóják közé még egy. Visszalépsz? Nulla.',8,'height',6,'cliff'))
  trial.push(talk(guide,'A második szakasz','A parton két medencét kell összeraknotok. Az előnyt levonjuk az építési időből. A gyorsabb csapat ma este biztonságban lesz.',8,'height',14,'pier'))
  const opening=rng.int(2)
  const queue=Array.from({length:22},(_,i)=>starts[(i+opening)%2][i>>1])
  trial.push(scene('ascent','Sziklaösvény','Fel a sziklára!','A két csapat felkapaszkodik a kilátóhoz.',queue,16,'ascent',0,{
    chapter:'Fel a sziklára!',calls:[
      [queue[2],'Ki mondta, hogy ez egy rövid séta?'],
      [queue[5],'Én. A térképen két centi volt.'],
      [queue[1],'Onnan fentről a bóják akkorák, mint két meggy!'],
      [queue[0],'Jó, hogy én jövök először. Nincs erőm félni.']
    ]
  }))
  const cheers=[
    'A két sárga zászlót nézd!', 'Mutasd meg nekik!', 'Végig itt vagyunk!', 'Most jön a nagy csobbanás!',
    'Ne nézz le! Ja… mégis nézz!', 'Hajrá, te jössz!', 'A közepét célozd!', 'Vegyél egy nagy levegőt!',
    'Én már innen is szédülök.', 'Még egy lépés!', 'Veled vagyunk!', 'A bóják közé, jó?',
    'A túlparton is hallani fognak!', 'Hú, ez innen is magas!', 'Gyerünk, meglesz!', 'Hajrá, látlak!',
    'Várd meg, amíg eláll a szél!', 'Mindent bele!', 'Két zászló, egy ugrás!', 'Tiéd a pálya!',
    'Már csak ketten vagytok!', 'Az utolsó ugrás a tiéd!'
  ]
  const responses=[
    ['A lépcsőn is le lehet jönni.','Semmi baj. A parton segítesz!','Fentről tényleg ijesztő.','Gyere, adok egy törölközőt!','Majd az építésnél behozzuk.','Várunk lent a lépcsőnél!'],
    ['Még a cipőm is vizes!','Azért ez is két másodperc!','A bóját is megijesztetted!','Látom a fejed! Jól vagy?','Nekem is jutott a vízből!','Ilyen hullámot még nem láttam!'],
    ['A két bója között!','Mindhárom másodperc a miénk!','Ez az! Megvan a bónusz!','Láttátok? Telitalálat!','Ezt hogy csináltad?!','Három! Mutatom, három!']
  ]
  const reactionIndex=[0,0,0]
  for(let turn=0;turn<22;turn++){
    const t=(turn+opening)%2,g=groups[t],id=queue[turn]
    const fear=setup?.profiles?.[cast[id].id]?.fear||''
    const afraid=/magass|mély|víz|szikl|zuhan/i.test(fear)
    const helper=g.filter(b=>b!==id).sort((a,b)=>bonds[id][b]-bonds[id][a])[0]
    const supported=bonds[id][helper]>=3
    const brave=has(id,'versengo','gymrat','kalandvagyo','hiperaktiv')
    const confidence=Math.max(.22,Math.min(.97,.77+.09*pursues(cast[id],'bold')+.13*brave+.09*supported-.39*afraid-.09*has(id,'ugyetlen','letargikus')))
    const jump=rng.chance(confidence)
    const offset=rng.next()*2-1
    const error=offset*(has(id,'ugyetlen')?1.38:brave?.85:1)
    const bull=jump&&Math.abs(error)<=.54
    const earned=jump?(bull?3:2):0
    const before=bonus.slice()
    bonus[t]+=earned
    accepted[t]+=Number(jump)
    targets[t]+=Number(bull)
    const style=rng.int(3)
    const row={turn,team:t,id,helper:supported?helper:null,afraid,fear,jump,bull,earned,before,after:bonus.slice(),error,style}
    jumps.push(row)
    performance[id]=earned*22+12
    const detail=afraid?'Amitől tart – '+fear+'.':supported?name(helper)+' biztatja.':brave?'Már a rajtjel előtt a peremen áll.':'Egy pillantás a bójákra.'
    const peers=g.filter(i=>i!==id)
    const caller=supported?helper:peers[(turn+style)%peers.length]
    const others=peers.filter(i=>i!==caller)
    const witness=others[(turn+3*style)%others.length]
    const result=!jump?0:bull?2:1
    const comment=responses[result][reactionIndex[result]++%responses[result].length]
    const reply=turn===21?(bonus[t]===bonus[1-t]?'Döntetlen! Az építésen múlik minden.':'Ennyi volt! Irány a medencék!'):
      jump&&before[t]<=before[1-t]&&bonus[t]>bonus[1-t]&&turn>0?'Most mi vezetünk!':comment
    const shout=afraid&&supported?'Ne a mélységet nézd, figyelj rám!':cheers[turn]
    trial.push(scene('dive','Sziklaugrás',name(id),detail,[id],6,'freefall',turn*6,
      {row,calls:[[caller,shout],[witness,reply]]}))
    if([5,11,17].includes(turn)){
      const gap=bonus[t]-bonus[1-t]
      const partner=helper
      const phrase=turn===5?
        (jump?bull?'Először azt hittem, túl messzire ugrottam. Aztán megláttam kétoldalt a bójákat. Mind a kettőt!':'Azt a sárga zászlót még a víz alatt is láttam. A másikat sajnos csak jóval odébb.':
          'Visszafordultam. Most végig kell mennem mindenki előtt ezen a hosszú lépcsőn. Ez a legrosszabb az egészben.'):
        turn===11?(gap===0?'Hat-hat ember, ugyanannyi idő. Még azok is elkezdtek számolni, akik a reggelinél a tányérjukat se találták.':
          gap>0?'Most '+gap+' másodperccel vezetünk. Ennyi idő alatt én egy szöget sem tudok beverni. Kell még pár jó ugrás.':
          'Már '+(-gap)+' másodperccel tartunk mögöttük. Remélem, valaki tudja, hogy kell összerakni egy medencét.'):
        (supported?'Amikor kiálltam a szélére, '+name(partner)+' még mindig a nevemet kiabálta. Holnap én állok oda mellé.':
          'Már csak négyen vannak fent. Itt lent a parton most mindenki egyszerre lett edző és könyvelő.')
      trial.push(booth(id,phrase,9+(turn-5)/6,{story:'Két ugrás között'}))
    }
  }
  const builders=groups.map((g,t)=>{
    let work=0
    const crew=g.map((i,j)=>{
      const quality=6+rng.int(11)+Number(has(i,'okos','gymrat','gondoskodo','strategiaz'))*3+2*pursues(cast[i],'team')
      work+=quality
      performance[i]+=quality
      return {id:i,quality}
    }).sort((a,b)=>b.quality-a.quality)
    const trust=momentum[t].reduce((a,b)=>a+b,0)
    const construction=Math.round(1540-2.6*work-trust*1.6+rng.int(95))
    return {raw:construction,bonus:bonus[t],total:construction-10*bonus[t],crew}
  })
  const tie=builders[0].total===builders[1].total
  // A timed last-peg race resolves exact ties, timed in hundredths.
  const extra=tie?builders.map(b=>1200-20*b.crew[0].quality+rng.int(240)):null
  if(tie)while(extra[0]===extra[1])extra[1]=1200-20*builders[1].crew[0].quality+rng.int(240)
  const winner=tie?Number(extra[1]<extra[0]):Number(builders[1].total<builders[0].total)
  const loser=1-winner
  const sec=value=>(value/10).toFixed(1).replace('.',',')+' mp'
  const first=jumps.find(r=>!r.jump)||jumps.find(r=>r.bull)||jumps[0]
  const other=jumps.filter(r=>r.team!==first.team).sort((a,b)=>b.earned-a.earned)[0]
  const reaction=r=>!r.jump?'Nem ugrottam. Tudom, mit ír a tábla. A parton kétszer annyit kell dolgoznom, hogy ezt visszahozzam.':
    r.bull?'Pont a két bója között! Amikor feljöttem a víz alól, még a másik csapatot is hallottam kiabálni.':
    'A víz alatt azt hittem, középen vagyok. Aztán megláttam mindkét bóját ugyanazon az oldalon.'
  trial.push(booth(first.id,reaction(first),6,{story:'A parton'}))
  trial.push(booth(other.id,other.helper?name(other.helper)+' végig kiabált lentről. Azt hiszem, az ő hangját hallottam utoljára a csobbanás előtt.':other.jump?'A víz melegebb volt, mint az a leves tegnap este. Remélem, az építéshez legalább kapunk szerszámot.':'Lentről mindenki olyan bátornak tűnt. Ott fent csak a saját szívverésemet hallottam.',7,{story:'A parton'}))
  const match={builders,accepted,targets,bonus,jumps,winner,loser,tie,extra,performance}
  // Cast from actual contributions, without consuming another season roll.
  const slow=Number(builders[1].raw>builders[0].raw),fast=1-slow
  const crew=builders.map(b=>b.crew.map(c=>c.id))
  let part=0
  const build=(title,focus,lines)=>{
    const calls=lines.map(([t,index,line])=>[crew[t][index],line,t])
    trial.push(scene('build','Medenceépítés',title,'A sziklaugrásért járó időt a végén vonjuk le.',
      [...new Set(calls.map(c=>c[0]))],8,part<2?'carpentry':'waterworks',part<2?part*8:(part-2)*8,
      {match,part,focus,calls,chapter:'Medenceépítés · '+title}))
    part++
  }
  build('Két csapat, két készlet',null,[
    [0,0,'Körbe a lécekkel! Aki már megszáradt, az hozza a tömlőt!'],
    [1,0,'Nálunk ki tud tervrajzot olvasni? Én eddig csak a hátulját néztem.']
  ])
  build('Hová kerül a létra?',0,[
    [0,10,'Ide jön a létra. Tartsd a mérőszalag végét!'],
    [0,0,'Pont a lefolyóra?! Húzd már arrébb!'],
    [0,2,'Állj! Ott a jel. Ezt a helyet hagyjuk ki!']
  ])
  build('Fordítva áll!',1,[
    [1,1,'Miért marad ekkora rés a két léc között?'],
    [1,9,'Mert fejjel lefelé adtad ide!'],
    [1,0,'Fordítsuk meg együtt. Egy, kettő… most!']
  ])
  build('Az utolsó abroncs',fast,[
    [fast,2,'Szorítsd már meg! Mindjárt elengedem!'],
    [fast,0,'Ha most elengeded, én is repülök vele!'],
    [fast,10,'Tartom! Még két ütés… megvan!']
  ])
  build('Szökik a víz!',slow,[
    [slow,10,'Hé! Miért a cipőm telik meg először?'],
    [slow,2,'Ki húzta ki a dugót?!'],
    [slow,slow===0?6:7,'Ott van a lábadnál! Nyomd vissza, én fogom a tömlőt!']
  ])
  build('A vízpróba',null,[
    [fast,1,'A piros csíkig kell érnie. Onnan látod már?'],
    [slow,0,builders[0].raw===builders[1].raw?'Egyszerre érünk oda!':'Nézzétek a vizet! Még egy ujjnyi kell!'],
    [slow,2,'Elzárhatod! Most már csak az ugrásokon múlik.']
  ])
  trial.push(scene('times','Időjóváírás','A végeredmény',tie?'Holtverseny! Az utolsó léc rögzítése dönt.':'A rövidebb korrigált idő nyer.',[],8,'carpentry',16,{match}))
  const difference=Math.abs(builders[0].total-builders[1].total)
  trial.push(scene('victory','Az első védett csapat',teams[winner],tie?'A ráadás ideje '+[extra[winner],extra[loser]].map(x=>(x/100).toFixed(2).replace('.',',')+' mp').join(' és ')+'.':
    sec(difference)+' előny. A vesztes csapat ma este szavaz.',builders[winner].crew.slice(0,3).map(c=>c.id),8,'carpentry',24,{team:winner,location:'pier'}))
  const anchor=builders[loser].crew[0].id
  const rival=groups[loser].filter(i=>i!==anchor).sort((a,b)=>performance[a]-performance[b])[0]
  const failed=jumps.find(j=>j.id===rival)
  const protectedByFriend=bonds[anchor][rival]>=2
  trial.push(booth(anchor,protectedByFriend?'Mindenki a pontokat számolja. '+name(rival)+' mellettem állt, amikor kellett. Én ezt is beleszámolom.':
    !failed.jump?name(rival)+' visszalépett. Nem akarok egyetlen ugrás alapján dönteni, de valakinek ma haza kell mennie.':
      'A parton én fogtam össze a csapatot. Most mindenki tőlem várja az első nevet. Ez már kevésbé tetszik.',8,{story:'Szavazás előtt'}))
  return {camp,events,trial,match,beds}
}
