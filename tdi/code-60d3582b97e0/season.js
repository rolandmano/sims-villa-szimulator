

// A complete season is generated once. Playback reads immutable scene snapshots.
function simulate(seed, setup) {
  const rng = createRng(seed)
  const {cast, episodes} = catalog
  const names = ids => ids.map(i => cast[i].name).join(', ')
  const name = i => cast[i].name
  const slots = cast.map((_, i) => i)
  const original = setup ? slots : rng.shuffle(slots)
  const teams = setup ? setup.teams.map(t=>t.name) : ['Borzok', 'Vidrák']
  const team = id => Number(original.indexOf(id) >= 11)
  const startingTeams=teams.map((_,t)=>original.filter(i=>team(i)===t))
  const bonds = cast.map(() => cast.map(() => rng.int(5) - 2))
  for (const {a,b,value} of setup?.encounters ?? []) {
    bonds[a][b] += value
    bonds[b][a] += value
  }
  const firstBonds = bonds.map(row=>row.slice())
  const skill = cast.map(person => (person.traits.includes('versengo') ? 8 : rng.int(7))+3*pursues(person,'win'))
  const opening=premiere({rng,cast,groups:startingTeams,teams,bonds,setup})
  const eliminated = []
  let active = original.slice()
  const shows = []


  const vote = (voters, options, scores, n, campaign, pact, partners=[]) => {
    const first = new Set(options.filter(id=>!shows.some(sh=>sh.voters.includes(id))))
    const rounds = []
    let tied = options
    for (let round = 0; round < 2; round++) {
      const ballots = []
      const counts = new Map(tied.map(id => [id, 0]))
      for (const voter of voters) {
        if (round && tied.includes(voter)) continue
        const inBloc=!round&&pact?.bloc.includes(voter)
        const refuses=inBloc&&pact.defects&&voter===pact.bloc[2]
        const promised=!round&&partners.includes(voter)
        const candidates = tied.filter(id => id !== voter&&(!refuses||id!==pact.nominee)&&(!promised||!partners.includes(id)))
        if (!candidates.length) continue
        const choice = rng.weightedPick(candidates, candidates.map(id => {
          const risk = n === 22 ? 0 : (n < 14 ? 50 - scores[id] : scores[id] - 50) / 15
          const grievance=n===22&&sentHome(shows,voter,id)?1.8:1
          return grievance*goalVoteWeight(cast[voter],cast[id],bonds[voter][id],risk,first.has(id)&&n!==22,n<14)
        }))
        const target = inBloc&&!refuses ? pact.nominee : campaign && !round ? drillDecision(campaign,voter,choice) : choice
        ballots.push([voter, target])
        counts.set(target, counts.get(target) + 1)
      }
      if (!ballots.length) break
      rounds.push(ballots)
      const high = Math.max(...counts.values())
      tied = tied.filter(id => counts.get(id) === high)
      if (tied.length === 1) return {out:tied[0], rounds, duel:[]}
    }
    return {out:rng.pick(tied), rounds, duel:tied}
  }
  for (const ep of episodes) {
    const {n} = ep
    const before = active.slice()
    const shots = []
    const shot = (kind, label, headline, text, people = []) => shots.push({kind,label,headline,text,people})
    const previous = shows.at(-1)
    if(previous)shots.push({kind:'recap',label:'Az előző részben',headline:previous.ep.title,
      text:'Chris McLean visszatekint a korábbi eseményekre · '+previous.ep.title,people:[],seconds:25,music:'recap',offset:2.08})
    else shot('intro','Évadnyitó  /  Wawanakwa','Totál Dráma Sziget',setup?.title || 'Huszonkét Sim. Két faház. Egyetlen hajó hazafelé.')
    let returned = [], safe = [], voters = [], options = [], out, result, summary, lastLine, lastCast
    const groups = teams.map((_, t) => active.filter(i => team(i) === t))
    if (n === 1) {
      groups.forEach((g,t) => shot('camp','Csapatbemutató',teams[t],names(g),g))
      shots.push(...opening.camp)
      summary = 'Az első este a faházakban'
      lastLine = 'Mind a huszonketten maradnak. Az első próbát reggel ismerteti Chris.'
      lastCast = opening.camp.at(-1).people
    }
    if (n === 15) {
      returned = rng.shuffle(eliminated).slice(0,2)
      for (const i of returned) {
        active.push(i)
        eliminated.splice(eliminated.indexOf(i),1)
      }
    }

    const scores = n===2 ? opening.match.performance : cast.map((_, i) => rng.int(95) + skill[i] + rng.next())
    if(n===24)for(const id of active)scores[id]+=previous.bay.help[id]
    const watch=n===3?nightWatch({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const dodge=n===4?dodgeEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const talent=n===5?talentEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const forest=n===6?forestEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const courage=n===7?courageEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const canoe=n===8?canoeEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const paint=n===9?paintEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const kitchen=n===10?kitchenEpisode({groups,cast,teams,setup,bonds,previous, canoe:shows[7].canoe,rng,scores}):null
    const trust=n===11?trustEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const drill=n===12?drillEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const extreme=n===13?extremeEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}):null
    const challenge=extreme||drill||watch||dodge||talent||forest||courage||canoe||paint||kitchen||trust
    if(challenge){
      shots.push(...challenge.shots)
      if(canoe)out=canoe.out
      else voters=challenge.voters??groups[challenge.loser]
    }


    if (n===2) {
      shots.push(...opening.trial)
      voters=groups[opening.match.loser]
    }
    const banquet=n===14?banquetEpisode({active,cast,setup,bonds,previous,rng}):null
    if(banquet){
      shots.push(...banquet.shots)
      summary = 'Öten pihenni indulnak'
      lastLine = 'Ma mindenki marad. A stégen viszont két gazdátlan csomag vár.'
      lastCast = banquet.winners
    }
    const endurance=n===15?enduranceEpisode({before,returned,cast,bonds,shows,setup,rng,scores}):null
    if(endurance){
      shots.push(...endurance.shots)
      safe=[endurance.champion]
      voters=active.slice()
    }
    const keys=n===16?keyEpisode({before,cast,bonds,previous,setup,rng,scores}):null
    if(keys){
      shots.push(...keys.shots)
      safe=[keys.champion]
      voters=active.slice()
    }
    const hide=n===17?hideEpisode({before,cast,bonds,previous,setup,rng,scores}):null
    if(hide){
      shots.push(...hide.shots)
      safe=hide.safe
      voters=active.slice()
    }
    const wild=n===20?wildEpisode({before,cast,bonds,previous,setup,rng,scores}):null
    if(wild){
      shots.push(...wild.shots)
      voters=active.slice()
    }
    const duet=n===21?duetEpisode({before,cast,bonds,previous,setup,rng,scores}):null
    if(duet){
      shots.push(...duet.shots)
      safe=duet.safe
      voters=active.slice()
    }
    let hotel=null
    if(n===22)voters=rng.shuffle(eliminated)
    if(voters.length){
      options=(n===22?active:voters).filter(id=>!safe.includes(id))
      result=vote(voters,options,scores,n,drill?.campaign,keys||hide,duet?.partners)
      out=result.out
      if(n===22){
        hotel=hotelEpisode({shows,before,voters,result,cast,bonds,rng})
        shots.push(...hotel.shots)
      }else{
        const remaining=rng.shuffle(options.filter(i=>i!==out))
        const saved=remaining.pop()
        const pair=rng.shuffle([out,saved])
        shots.push(...campCeremony({result,voters,cast,match:opening.match,teams,bonds,watch,dodge,talent,forest,courage,paint,kitchen,trust,drill,extreme,endurance,keys,hide,wild,duet,
          order:[...safe,...remaining,saved],reverse:pair[0]===saved,host:setup?.host}))
      }
    }
    const bike=n===18?bikeEpisode({before,cast,bonds,previous,setup,rng}):null
    if(bike){
      shots.push(...bike.shots)
      out=bike.out
    }
    const horror=n===19?horrorEpisode({before,cast,bonds,previous,courage:shows[6].courage,setup,rng}):null
    if(horror){
      shots.push(...horror.shots)
      out=horror.out
    }
    const way=n===24?wayEpisode({before,cast,bonds,previous,rng,scores}):null
    if(way){
      shots.push(...way.shots)
      out=way.out
    }
    const dare=n===25?dareEpisode({before,cast,bonds,previous,eliminated,rng}):null
    if(dare){
      shots.push(...dare.shots)
      out=dare.out
    }
    const bay=n===23?bayEpisode({before,cast,bonds,shows,rng}):null
    if(bay){
      shots.push(...bay.shots)
      summary = 'A vihar után'
      lastLine = 'Ma csak egy kókuszdiót búcsúztatunk. Mind a négyen indulhatnak a visszaúton.'
      lastCast = active.slice()

    }
    const finale=n===26?finaleEpisode({before,eliminated,cast,bonds,shows,skill,rng,setup}):null
    if(finale){
      shots.push(...finale.shots)
      out=finale.out
    }
    if (out !== undefined) {
      active = active.filter(i => i !== out)
      eliminated.push(out)
      summary = name(out)+' búcsúzik'
      lastCast = [out]
      lastLine = n===8 ? 'A távozás után elmaradt a szavazás.' : n===22 ? 'A túlpart döntött.' : voters.length ? 'Az esti szavazás után '+active.length+' Sim maradt.' : 'Ezúttal a próbán dőlt el a továbbjutás.'
    }
    if (n===26) {
      summary = name(active[0])
      lastLine = 'Második helyezett · '+name(out)
      lastCast = active.slice()

    } else if(n>2&&!challenge&&!banquet&&!endurance&&!keys&&!hide&&!bike&&!horror&&!wild&&!duet&&!hotel&&!bay&&!way&&!dare) shot(out===undefined?'camp':'dock',out===undefined?'Adászárás':'Búcsú a stégen',summary,lastLine,lastCast)
    shows.push({ep,watch,dodge,talent,forest,courage,canoe,paint,kitchen,trust,drill,extreme,banquet,endurance,keys,hide,bike,horror,wild,duet,hotel,bay,way,dare,finale,before,returned,after:active.slice(),safe,voters,options,result,out,shots,summary,lastLine,lastCast})
  }
  const standings=[...active,...eliminated.reverse()]
  const special=makeSpecial({seed,cast,bonds,standings})
  return {shows,opening,firstBonds,standings,special,get program(){return [...shows,special]}}
}
