// Inline artwork so the hinged and moving parts can be animated independently.
const menuArt=(()=>{
 const ink='#192328',paper='#fff2c7',white='#fffcf0',gold='#ffbd36',lemon='#ffeb78',orange='#f08031',red='#f34e48',berry='#a02d43',mint='#62e3c9',pine='#198a88',sky='#86daf8',blue='#3c77a1',lilac='#c2abff',violet='#845fa7',wood='#b5683c'
 const path=(d,fill=paper,width=3.3,stroke=ink)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
 const paint=(d,c)=>path(d,c,0)
 const line=(d,c=ink,w=3.2)=>path(d,'none',w,c)
 const dot=(x,y,r,c,w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+w+'"/>'
 const group=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>'
 const move=(kind,body)=>'<g class="campMotion" data-motion="'+kind+'">'+body+'</g>'
 const spark=(x,y,s=1)=>group('translate('+x+' '+y+') scale('+s+')',move('glint',path('M0 -10 L2 -3 9 0 2 2 0 10 -2 2 -9 0 -2 -2Z',white,1.8)))
 const heart=(c,shadow)=>path('M31 55C23 47 4 36 5 21C6 8 21 4 31 16C41 2 58 9 58 22Q58 35 31 55Z',c,4)+paint('M10 28Q29 47 54 22Q53 33 31 52Q16 39 10 28',shadow)+line('M13 21Q14 15 21 16',white,4)
 const star=path('M32 4L41 21 60 24 46 38 49 58 31 49 13 58 17 38 3 24 23 21Z',gold,4)+paint('M32 9L32 32 9 26 25 23Z M32 32L45 53 31 46 16 54Z',lemon)+paint('M32 32L54 26 44 37 46 53Z M32 32L16 53 19 37Z',orange)+line('M26 26L31 16M14 28L20 27',white,3)
 const bolt=path('M31 4H52L37 25 51 24 17 60 26 35 12 36Z',gold,4)+paint('M33 6L46 6 31 26 17 32Z',lemon)+paint('M33 30L42 28 24 50Z',orange)
 const pineTree=paint('M0 0L-7 12 -4 12 -10 20 -3 20 -3 24 3 24 3 20 10 20 4 12 7 12Z',ink)
 const flag=(base,shade)=>line('M31 57L31 8',ink,7)+line('M31 55L31 9',paper,2.5)+move('wave',path('M32 10Q44 5 58 13L51 21 58 31Q43 24 32 30Z',base)+paint('M34 22Q41 18 51 23L54 28Q45 24 34 27Z',shade)+line('M36 13L45 12',white,2.6))+dot(31,7,3.8,gold,2.4)
 const paddle=path('M29 66L29 24 24 17 24 1Q33 -5 40 1L40 17 35 24 35 66Z',orange)+paint('M26 3Q31 -1 36 2L31 19 26 15Z',gold)+line('M26 9L38 9M32 50V64',paper)
 const cup=path('M23 18L5 14Q4 36 25 36M42 18L59 14Q60 36 39 36',gold)+path('M22 22L11 21Q13 30 23 30M42 22L53 21Q51 30 41 30',ink,0)+path('M28 34H36V47L46 51H18L28 47Z',gold)+path('M14 9H50Q48 40 32 41Q16 39 14 9Z',gold)+paint('M17 11L31 12 30 38Q21 35 17 11',lemon)+paint('M46 11Q46 30 35 38L39 14Z',orange)+path('M12 7L52 7 51 14 13 14Z',lemon)+path('M17 50H47L50 58H14Z',wood)+line('M23 54H40',lemon,3)+paint('M32 16L35 23 42 23 36 28 38 35 32 31 26 35 28 28 22 23 29 23Z',wood)
 const legs='M21 27L13 14 6 23M21 34L11 29 4 38M20 39L9 43 8 53M44 27L51 14 58 23M43 34L53 29 60 38M44 39L55 43 57 53'
 const icons={
  live:line('M14 5L28 17 40 4',ink,6)+line('M14 5L28 17 40 4',paper,2.4)+
    path('M7 16Q32 12 58 16L60 52 6 55 3 20Z',orange,4)+paint('M6 20L56 17 57 23 7 27Z',gold)+
    path('M10 23Q29 19 45 22L44 46 11 48Q8 38 10 23Z',pine)+paint('M12 25L43 24 42 31 12 42Z',mint)+
    paint('M22 26L37 34 22 43Z',white)+move('record',dot(52,26,4,red,2.2)+dot(51,25,1.4,white))+
    line('M50 38H55M50 43H55M14 55L12 59M49 54L51 58',ink,3.6),
  episodes:group('rotate(-6 32 32)',
    path('M6 24H58V56H7Z',pine,4)+paint('M8 30H56V38L9 48Z',mint)+
    path('M6 21H58V30H6Z',paper,3)+paint('M9 22H17L12 29H5ZM26 22H34L29 29H21ZM43 22H51L46 29H38Z',ink)+
    path('M26 34L42 42 26 51Z',gold,2.7)+
    move('clap',path('M6 12L57 12 58 21H6Z',paper,3.3)+paint('M8 13H16L21 20H13ZM25 13H33L38 20H30ZM42 13H50L55 20H47Z',ink))+
    dot(10,21,4.4,orange,2.5)),
  profiles:group('rotate(8 32 32)',path('M9 13H55V58H9Z',paper,4)+paint('M11 39L52 30V56H11Z',gold)+path('M16 20L47 20 47 47 16 47Z',mint,2.8)+
    paint('M17 46Q18 38 27 37C15 24 42 17 37 33L34 37Q43 38 44 46Z',ink)+line('M21 52H41',wood,2.6)+
    path('M24 5H39V17H24Z',red,3)+line('M29 10H34',paper,2.5))+spark(49,44,1.05),
  memories:group('rotate(12 32 32)',path('M13 9H54V54H13Z',orange,3.5))+
    group('rotate(-10 32 32)',path('M7 10H49V57H7Z',paper,3.6)+path('M13 16H43V44H13Z',sky,2.5)+
    move('sunrise',dot(34,25,6,lemon))+paint('M14 38L28 24 35 34 42 30 42 43H14Z',pine)+paint('M22 30L28 24 32 30 28 29 26 31Z',white)+group('translate(19 24) scale(.8)',pineTree)+line('M19 50H34',wood,2.7))+spark(52,14),
  teams:group('rotate(22 31 44)',flag(orange,red))+group('translate(62 0) scale(-1 1) rotate(22 31 44)',flag(mint,pine))+dot(31,44,4,gold,2.4),
  bonds:group('translate(16 1) scale(.78)',heart(lilac,violet))+move('beat',group('translate(0 14) scale(.82)',heart(red,berry)))+spark(51,46,.78),
  ranks:cup+spark(47,12,1.12),
  trials:group('rotate(43 32 32)',paddle)+group('rotate(-43 32 32)',paddle)+path('M14 23L32 15 50 23 47 43 32 57 17 43Z',pine,3.6)+paint('M17 25L32 18V52L20 41Z',mint)+move('charge',group('translate(11 14) scale(.66)',bolt)),
  votes:move('ballot',group('rotate(12 32 24)',path('M17 5H46V34H17Z',paper,3.5)+line('M23 17L29 23 40 11',pine,5)))+
    path('M5 36L12 25H52L59 36V57H5Z',wood,3.8)+paint('M8 38H56V44L8 52Z',orange)+path('M5 36L12 25H52L59 36Z',gold,3.2)+line('M20 30H44',ink,4)+
    path('M24 41H40V52H24Z',paper,2.4)+line('M28 46L31 49 36 44',pine,2.2),
  popular:group('rotate(8 32 32)',star)+spark(53,13,.86)+spark(10,44,.65),
  chapters:group('rotate(-6 32 32)',path('M5 14L22 7 41 14 59 7 58 50 42 57 23 50 5 56Z',paper,3.8)+paint('M23 10L40 16 41 54 23 48Z','#edae61')+
    paint('M7 42L19 34 29 39 32 51 23 48 7 53Z',mint)+group('translate(15 14) scale(.74)',pineTree)+
    '<path d="M14 45Q30 48 30 31T48 30" fill="none" stroke="'+wood+'" stroke-width="3" stroke-dasharray="4 5"/>'+move('beat',line('M40 23L52 36M40 36L52 23',red,4.5))),
  cabin:path('M11 27H53V56H11Z',wood)+line('M13 34H51M13 43H51M13 51H51',orange,3)+path('M3 29L32 5 61 29 56 35 32 16 8 35Z',red)+path('M24 55V34H40V55Z',ink)+move('record',dot(32,26,4,lemon,2)),
  marshmallow:line('M9 58L54 8',ink,8)+line('M9 58L54 8',wood,3)+group('rotate(38 32 32)',path('M15 15Q32 5 49 15V46Q32 55 15 46Z',paper,4)+paint('M18 37L26 42 39 36 47 39V45Q32 52 18 45Z',gold)+line('M17 16Q32 24 48 16',wood,2.7))+spark(14,13,.83),
  dive:path('M5 10H30L26 21 19 24 15 51H5Z',wood)+paint('M7 13L27 12 23 17H7Z',orange)+
    path('M7 45L17 49 28 44 38 49 49 44 59 47 56 56H8Z',mint)+move('splash',path('M33 39Q26 26 33 23L41 34Q47 15 57 23L47 39Z',sky,3)+dot(42,14,4,sky,2)),
  night:path('M43 7C15 9 22 47 53 39C43 66 6 57 6 31Q8 6 43 7Z',gold,4)+paint('M23 14Q13 37 40 49Q17 53 12 34Q10 22 23 14',lemon)+spark(46,21,1.14),
  dodge:move('roll',dot(32,32,25,red,4)+paint('M10 31Q28 59 54 28Q57 49 33 55Q13 55 10 31Z',berry)+line('M10 23Q28 28 28 56M36 8Q34 32 55 42M16 49L50 16',ink,3.2)+line('M16 19L22 15',paper,4)),
  mic:group('rotate(36 32 32)',path('M22 25L29 62 37 62 42 25Z',pine,3.6)+dot(32,18,16,sky,3.6)+line('M18 17H46M21 25H43M28 5V31M37 5V31',blue,2.6)+path('M21 30H43V37H21Z',gold,3)+line('M31 42V48',paper,2))+spark(14,15,.8),
  spider:move('sway',line(legs,ink,6)+line(legs,lilac,2.7)+dot(32,25,16,violet,3.6)+dot(32,40,13,lilac,3.4)+dot(27,39,3,ink)+dot(37,39,3,ink)+line('M29 17L35 23M35 17L29 23',paper,3)),
  duet:move('sway',line('M9 49Q-1 35 25 21T38 38Q21 60 14 42 M55 15Q64 29 39 43T26 26Q43 4 50 22',ink,13)+line('M9 49Q-1 35 25 21T38 38Q21 60 14 42',gold,7)+line('M55 15Q64 29 39 43T26 26Q43 4 50 22',mint,7)+dot(8,50,5,gold,3)+dot(55,15,5,mint,3))+spark(52,51,.88),
  wild:move('sway',path('M11 45Q10 37 23 30Q31 20 40 30Q57 38 53 48Q50 56 41 53Q32 49 23 54Q12 56 11 45Z',gold,4)+dot(10,26,6,mint,3)+dot(24,14,7,sky,3)+dot(41,14,7,sky,3)+dot(54,27,6,mint,3)+line('M20 42L29 35',white,3))+spark(55,51,.88),
  horror:move('sway',path('M4 20H45V50H4Z',pine,4)+path('M45 29L60 20V50L45 42Z',gold,4)+dot(15,14,10,sky,4)+dot(35,14,9,sky,4)+dot(15,14,4,ink)+dot(35,14,4,ink)+line('M11 40L16 40L20 30L25 44L30 35H38',mint,3))+spark(55,11,.88),
  bike:move('sway',dot(15,41,12,pine,4)+dot(49,41,12,pine,4)+dot(15,41,7,sky)+dot(49,41,7,sky)+line('M15 41L23 22L33 41H15M33 41L43 21L23 22M49 41L40 12H48M22 22L20 16H15',ink,7)+line('M15 41L23 22L33 41H15M33 41L43 21L23 22M49 41L40 12H48M22 22L20 16H15',gold,3)+dot(33,41,4,red,2))+spark(52,12,.73),
  sneak:move('sway',path('M4 35L14 12H25L28 21H36L39 12H50L60 35Z',mint,4)+dot(17,39,14,pine,4)+dot(47,39,14,pine,4)+dot(17,39,9,sky)+dot(47,39,9,sky)+line('M13 38L17 34M43 38L47 34',paper,3))+spark(52,12,.73),
  keyQuest:move('sway',group('rotate(-38 32 32)',path('M18 27H60V44H52V36H46V45H39V37H18Z',gold,3.8)+dot(17,32,14,gold,3.8)+dot(17,32,6,pine,2.4)+line('M32 30H54',paper,2)))+spark(49,43,.86),
  endurance:move('sway',dot(32,10,6,gold,3)+dot(32,51,7,orange,3)+path('M8 45Q14 39 15 26C18 3 46 3 49 26Q50 39 56 45L55 50H9Z',gold,4)+line('M23 32Q23 22 29 20',paper,4)+line('M15 42H49',orange,3))+spark(54,13,.83),
  banquet:path('M4 42H60L50 53H14Z',mint,4)+move('sway',dot(32,11,5,gold,3)+path('M8 39Q11 14 32 14Q54 14 56 39Z',gold,4)+line('M16 31Q19 22 28 21',paper,4))+spark(54,13,.83),
  extreme:move('sway',line('M7 29L30 53 24 28M57 29L34 53 40 28',ink,4)+path('M4 31C7 -2 57 -3 60 31Q51 24 43 31Q31 24 21 31Q12 25 4 31Z',orange,3)+path('M20 30Q22 6 32 6Q42 7 44 31Q32 26 20 30',lemon,2)+path('M24 49H40L37 60H27Z',mint,3))+spark(55,10,.7),
  drill:move('sway',path('M6 9L32 16 58 9 54 43 32 59 10 43Z',pine,4)+path('M12 18L32 26 52 18 51 27 32 36 13 27Z',lemon,2)+path('M14 33L32 41 50 33 49 41 32 51 15 41Z',gold,2))+spark(33,12),
  links:move('sway',path('M5 18Q6 10 16 11L48 7Q56 6 57 16L60 43Q60 52 50 53L16 57Q8 58 7 50Z',orange,4)+path('M10 18L51 13 54 44 14 49Z',pine,3)+line('M16 31L21 30 25 24 31 39 36 20 42 32 48 30',lemon,4)+line('M18 10L10 2',ink,4))+spark(53,12,.95),
  kitchen:move('sway',path('M15 38C-4 30 6 8 20 15C24 0 43 2 45 14C62 9 67 34 49 38L49 55H15Z',paper,4)+paint('M18 37L24 40 22 26 30 40H38L44 25 42 39 47 37V51H18Z',sky)+path('M14 44H50V56H14Z',orange,3)+line('M20 49H39',gold,3))+spark(51,11,.8),
  support:heart(mint,pine)+line('M21 28L28 35 41 21',ink,5),
  rival:heart(red,berry)+line('M34 14L27 26 38 30 29 45',ink,4),
  neutral:line('M9 24H55M9 39H55',paper,8)
 }
 const medal=(color,shade,n)=>path('M9 5H23L37 29 23 35Z',red)+path('M41 5H55L41 35H25Z',mint)+dot(32,39,20,color,3.8)+dot(32,39,15,shade)+dot(32,38,13,color)+line(['M28 34L33 30V47M28 47H38','M26 34C27 26 42 29 37 37L26 47H39','M26 31Q43 27 33 38Q44 44 27 48'][n-1],ink,4)+spark(47,25,.75)
 icons.gold=medal(gold,orange,1)
 icons.silver=medal('#e0edf3','#899dba',2)
 icons.bronze=medal('#ff9c5e',wood,3)

 // Small pictograms for the contestant cards and the opening credits.
 const eye=path('M4 32Q32 -2 60 32Q32 66 4 32Z',white,4)+dot(32,32,13,mint,3)+dot(32,32,7,ink)+dot(36,28,3,white)
 const crown=path('M11 49L5 16 22 29 32 8 43 29 59 16 52 49Z',gold,4)+line('M13 42H51',wood)+dot(32,32,5,red,2)+spark(51,15,.8)
 const flame=path('M32 58C3 55 7 28 15 18Q16 30 23 29Q33 16 27 4Q43 10 45 30L52 20Q64 51 32 58Z',red,4)+move('beat',paint('M32 54Q14 51 25 34L30 40 37 26Q52 48 32 54Z',lemon))
 const bubble=path('M6 9H58V43H32L17 56V43H6Z',paper,4)
 const faces=(eyes,mouth,color=gold)=>dot(32,32,26,color,4)+eyes+mouth
 const dots=dot(23,28,3,ink)+dot(41,28,3,ink)
 const smile=line('M23 39Q32 49 41 39',ink,3.5)
 const compass=dot(32,32,26,gold,4)+dot(32,32,20,paper,3)+move('sway',path('M45 15L37 37 18 49 26 27Z',red,3)+paint('M20 46L27 29 35 36Z',pine))
 const traitsArt={
  laza:faces(paint('M8 21H56L52 34 39 36 32 27 26 36 12 34Z',ink)+line('M15 29L19 25M42 29L46 25',sky,2),smile),
  gymrat:group('rotate(-27 32 32)',line('M5 32H59',ink,11)+line('M6 32H58',paper,4)+path('M10 17H21V47H10ZM43 17H54V47H43Z',mint,4)),
  flortos:faces(dot(21,27,3,ink)+line('M35 30L42 25 47 29',ink,4),line('M28 37L35 41 28 46',ink,3))+group('translate(33 30) scale(.54)',icons.bonds),
  gondoskodo:path('M32 4L56 13 52 41 32 59 12 41 8 13Z',mint,4)+group('translate(13 12) scale(.61)',heart(red,berry)),
  onzetlen:path('M10 20H54V55H10Z',red,4)+path('M5 17H59V29H5Z',orange)+path('M26 18H38V55H26Z',gold,2.7)+path('M32 16Q10 21 15 7Q24 1 32 16Q46 -2 50 10Q51 19 32 16Z',gold,3),
  cuki:faces(line('M15 28Q22 18 28 28M36 28Q42 18 49 28',ink,4),smile+dot(16,35,4,red)+dot(48,35,4,red),paper),
  karizmatikus:icons.popular,felteken:eye,diva:crown,
  bohoc:faces(dots,smile+dot(32,34,8,red,2.5),white)+dot(7,22,6,red,2)+dot(57,22,6,red,2),
  kiserteties:path('M9 56V27C9 -1 55 -1 55 27V56L43 48 32 57 20 48Z',paper,4)+dot(23,29,4,ink)+dot(41,29,4,ink)+dot(32,40,4,ink),
  manipulativ:line('M14 13L22 48M32 10V36M50 13L42 48',paper,3)+dot(32,42,12,lilac,3)+line('M9 10H55',ink,10)+line('M9 10H55',orange,5)+dot(28,42,2,ink)+dot(36,42,2,ink),
  pletykas:bubble+dot(19,26,4,pine)+dot(32,26,4,pine)+dot(45,26,4,pine),
  ordogi:faces(line('M16 22L26 29M38 29L48 22',ink,5),smile,red)+path('M9 21L6 4 21 11M55 21L58 4 43 11',berry),
  introvertalt:path('M12 25H52V56H12Z',gold,4)+line('M21 24V16C21 2 43 2 43 16V24',ink,8)+line('M21 24V16C21 2 43 2 43 16V24',sky,3)+dot(32,37,5,ink)+line('M32 38V47',ink,5),
  strategiaz:path('M13 55H54V47H47V23L38 17V13H53V5H26V20L14 27 22 34 33 28V37L20 42Z',mint,4)+dot(28,24,2,ink)+line('M16 48H49',ink),
  okos:path('M23 43C-13 -2 76 -3 41 43L39 53H25Z',lemon,4)+line('M23 45H41M27 58H37M32 43V31L26 24M32 31L38 24',ink,4)+spark(51,12,.8),
  bosszuallo:dot(32,32,26,red,4)+dot(32,32,18,paper)+dot(32,32,10,red)+line('M32 32L55 9',ink,5)+path('M43 22V10L56 3V12H62L53 22Z',gold,2),
  forrofeju:flame,versengo:cup,hiperaktiv:bolt,
  ugyetlen:group('rotate(-45 32 32)',path('M13 20H51Q60 20 60 32Q60 44 51 44H13Q4 44 4 32Q4 20 13 20Z',gold,4)+path('M22 20H42V44H22Z',paper,2.5)+line('M32 26V38M26 32H38',red,4)),
  huseges:icons.support,buta:faces(dots,dot(32,42,5,ink)),
  dramai:path('M6 10Q32 21 58 10Q54 51 32 58Q10 50 6 10Z',lilac,4)+line('M16 25L25 29M39 29L48 25M23 44Q32 33 41 44',ink,4),
  naiv:faces(dot(22,29,7,white,2)+dot(42,29,7,white,2)+dots,smile)+path('M5 9Q32 -2 59 9Q32 20 5 9Z',lemon,3),
  kalandvagyo:compass,beketuro:group('rotate(-18 32 32)',path('M11 49Q3 14 56 7Q54 60 11 49Z',mint,4)+line('M6 56L42 21M23 39V26M32 31H45',pine,4)),
  letargikus:icons.night,cringe:faces(line('M17 24L24 28 17 32M47 24L40 28 47 32',ink,3),line('M20 44L26 39 33 44 40 39 45 44',ink,3)),
  orult:faces(dot(22,27,8,white,2)+dot(23,24,4,ink)+line('M37 23L47 32M37 32L47 23',ink,3),paint('M18 41L44 36Q39 55 18 41Z',ink)),
  partyanimal:path('M6 57L19 16 48 45Z',orange,4)+line('M16 30L32 46M11 43L19 51',lemon,5)+spark(45,13)+spark(54,30,.68)+line('M28 18L32 6M44 33L57 24',mint,4)
 }
 for(const [key,shape] of Object.entries(traitsArt))icons['trait-'+key]=shape
 return key=>{
   const name=Object.hasOwn(icons,key)?key:'popular'
   return '<svg class="pageIcon campIcon" data-art="'+name+'" viewBox="0 0 64 64" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><g class="campDrawing">'+icons[name]+'</g></svg>'
 }
})()
