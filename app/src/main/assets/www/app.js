
"use strict";
/* ============ ДАННЫЕ ============
   формат строки: эмодзи|слово|слоги|транскрипция|перевод|пример|перевод примера */
const RAW = {
2:[
 ["Животные","🐾",`🐱|cat|cat|kæt|кошка|The cat is on the bed.|Кошка на кровати.
🐶|dog|dog|dɒɡ|собака|I have a dog.|У меня есть собака.
🐦|bird|bird|bɜːd|птица|The bird can fly.|Птица умеет летать.
🐟|fish|fish|fɪʃ|рыба|The fish is in the water.|Рыба в воде.
🐰|rabbit|rab·bit|ˈræbɪt|кролик|The rabbit is white.|Кролик белый.
🐴|horse|horse|hɔːs|лошадь|The horse is big.|Лошадь большая.
🐮|cow|cow|kaʊ|корова|The cow says moo.|Корова говорит «му».
🐸|frog|frog|frɒɡ|лягушка|The frog can jump.|Лягушка умеет прыгать.`],
 ["Цвета","🎨",`🔴|red|red|red|красный|I like the red ball.|Мне нравится красный мяч.
🔵|blue|blue|bluː|синий|The sky is blue.|Небо синее.
🟢|green|green|ɡriːn|зелёный|The grass is green.|Трава зелёная.
🟡|yellow|yel·low|ˈjeləʊ|жёлтый|The sun is yellow.|Солнце жёлтое.
⚫|black|black|blæk|чёрный|My cat is black.|Моя кошка чёрная.
⚪|white|white|waɪt|белый|Snow is white.|Снег белый.
🟠|orange|or·ange|ˈɒrɪndʒ|оранжевый|I see an orange fish.|Я вижу оранжевую рыбку.
🩷|pink|pink|pɪŋk|розовый|She has a pink bag.|У неё розовая сумка.`],
 ["Числа","🔢",`1️⃣|one|one|wʌn|один|I have one nose.|У меня один нос.
2️⃣|two|two|tuː|два|I have two eyes.|У меня два глаза.
3️⃣|three|three|θriː|три|Three little pigs.|Три поросёнка.
4️⃣|four|four|fɔː|четыре|A dog has four legs.|У собаки четыре лапы.
5️⃣|five|five|faɪv|пять|I have five fingers.|У меня пять пальцев.
6️⃣|six|six|sɪks|шесть|Six birds are here.|Здесь шесть птиц.
7️⃣|seven|sev·en|ˈsevn|семь|Seven days in a week.|Семь дней в неделе.
8️⃣|eight|eight|eɪt|восемь|An octopus has eight arms.|У осьминога восемь щупалец.
9️⃣|nine|nine|naɪn|девять|I can count to nine.|Я умею считать до девяти.
🔟|ten|ten|ten|десять|I am ten.|Мне десять лет.`],
 ["Семья","👨‍👩‍👧",`👩|mother|moth·er|ˈmʌðə|мама|My mother is kind.|Моя мама добрая.
👨|father|fa·ther|ˈfɑːðə|папа|My father is tall.|Мой папа высокий.
👧|sister|sis·ter|ˈsɪstə|сестра|My sister is small.|Моя сестра маленькая.
👦|brother|broth·er|ˈbrʌðə|брат|My brother can run.|Мой брат умеет бегать.
👵|grandma|grand·ma|ˈɡrænmɑː|бабушка|I love my grandma.|Я люблю бабушку.
👴|grandpa|grand·pa|ˈɡrænpɑː|дедушка|Grandpa has a hat.|У дедушки есть шляпа.
👶|baby|ba·by|ˈbeɪbi|малыш|The baby is happy.|Малыш счастлив.
🧑‍🤝‍🧑|friend|friend|frend|друг|He is my friend.|Он мой друг.`],
 ["Школа","🎒",`📖|book|book|bʊk|книга|Open your book.|Открой свою книгу.
🖊️|pen|pen|pen|ручка|I have a blue pen.|У меня синяя ручка.
✏️|pencil|pen·cil|ˈpensl|карандаш|Take a pencil.|Возьми карандаш.
🎒|bag|bag|bæɡ|сумка, рюкзак|My bag is red.|Мой рюкзак красный.
🪑|desk|desk|desk|парта|Sit at your desk.|Сиди за партой.
🧑‍🏫|teacher|teach·er|ˈtiːtʃə|учитель|The teacher is nice.|Учитель милый.
📏|ruler|ru·ler|ˈruːlə|линейка|I need a ruler.|Мне нужна линейка.
🏫|school|school|skuːl|школа|I go to school.|Я хожу в школу.`],
 ["Еда","🍎",`🍎|apple|ap·ple|ˈæpl|яблоко|I eat an apple.|Я ем яблоко.
🍌|banana|ba·na·na|bəˈnɑːnə|банан|A banana is yellow.|Банан жёлтый.
🥛|milk|milk|mɪlk|молоко|I like milk.|Я люблю молоко.
🍞|bread|bread|bred|хлеб|Bread and butter.|Хлеб с маслом.
🧀|cheese|cheese|tʃiːz|сыр|Mice love cheese.|Мыши любят сыр.
🥚|egg|egg|eɡ|яйцо|I have an egg.|У меня есть яйцо.
💧|water|wa·ter|ˈwɔːtə|вода|Drink water.|Пей воду.
🍰|cake|cake|keɪk|торт|The cake is sweet.|Торт сладкий.`],
 ["Тело","🧍",`🙂|head|head|hed|голова|Touch your head.|Дотронься до головы.
✋|hand|hand|hænd|рука, кисть|Wash your hands.|Мой руки.
👁️|eye|eye|aɪ|глаз|I have two eyes.|У меня два глаза.
👃|nose|nose|nəʊz|нос|This is my nose.|Это мой нос.
👂|ear|ear|ɪə|ухо|The rabbit has long ears.|У кролика длинные уши.
👄|mouth|mouth|maʊθ|рот|Open your mouth.|Открой рот.
🦵|leg|leg|leɡ|нога|My leg hurts.|У меня болит нога.
🦶|foot|foot|fʊt|ступня|This is my foot.|Это моя ступня.`]
],
3:[
 ["Дом","🏠",`🏠|house|house|haʊs|дом|We live in a big house.|Мы живём в большом доме.
🛋️|room|room|ruːm|комната|My room is clean.|Моя комната чистая.
🍳|kitchen|kitch·en|ˈkɪtʃɪn|кухня|Mum is in the kitchen.|Мама на кухне.
🪟|window|win·dow|ˈwɪndəʊ|окно|Open the window.|Открой окно.
🚪|door|door|dɔː|дверь|Close the door.|Закрой дверь.
🍽️|table|ta·ble|ˈteɪbl|стол|The book is on the table.|Книга на столе.
💺|chair|chair|tʃeə|стул|Sit on the chair.|Сядь на стул.
🛏️|bed|bed|bed|кровать|I go to bed at nine.|Я ложусь спать в девять.`],
 ["Одежда","👕",`👒|hat|hat|hæt|шляпа|He wears a hat.|Он носит шляпу.
👕|shirt|shirt|ʃɜːt|рубашка|I like this shirt.|Мне нравится эта рубашка.
👗|dress|dress|dres|платье|She has a new dress.|У неё новое платье.
👟|shoes|shoes|ʃuːz|туфли, обувь|Put on your shoes.|Надень обувь.
🧦|socks|socks|sɒks|носки|My socks are warm.|Мои носки тёплые.
🧥|jacket|jack·et|ˈdʒækɪt|куртка|Take your jacket.|Возьми куртку.
👖|jeans|jeans|dʒiːnz|джинсы|I wear blue jeans.|Я ношу синие джинсы.
🧣|scarf|scarf|skɑːf|шарф|The scarf is long.|Шарф длинный.`],
 ["Погода","⛅",`☀️|sunny|sun·ny|ˈsʌni|солнечно|It is sunny today.|Сегодня солнечно.
🌧️|rainy|rain·y|ˈreɪni|дождливо|It is a rainy day.|Дождливый день.
☁️|cloudy|cloud·y|ˈklaʊdi|облачно|It is cloudy.|Облачно.
💨|windy|wind·y|ˈwɪndi|ветрено|It is windy.|Ветрено.
❄️|snow|snow|snəʊ|снег|I like snow.|Я люблю снег.
🥶|cold|cold|kəʊld|холодно|It is cold in winter.|Зимой холодно.
🥵|hot|hot|hɒt|жарко|It is hot in summer.|Летом жарко.
⛈️|storm|storm|stɔːm|гроза, буря|I hear the storm.|Я слышу грозу.`],
 ["Дни недели","📅",`📅|Monday|Mon·day|ˈmʌndeɪ|понедельник|I go to school on Monday.|В понедельник я иду в школу.
📅|Tuesday|Tues·day|ˈtjuːzdeɪ|вторник|Tuesday is my swim day.|Вторник — день плавания.
📅|Wednesday|Wednes·day|ˈwenzdeɪ|среда|Wednesday is in the middle.|Среда посередине.
📅|Thursday|Thurs·day|ˈθɜːzdeɪ|четверг|We have art on Thursday.|В четверг у нас рисование.
📅|Friday|Fri·day|ˈfraɪdeɪ|пятница|Friday is fun.|Пятница — это весело.
🎉|Saturday|Sat·ur·day|ˈsætədeɪ|суббота|I play on Saturday.|В субботу я играю.
🎉|Sunday|Sun·day|ˈsʌndeɪ|воскресенье|Sunday is a day off.|Воскресенье — выходной.
🗓️|week|week|wiːk|неделя|There are seven days in a week.|В неделе семь дней.`],
 ["Занятия","⚽",`🏊|swim|swim|swɪm|плавать|I can swim.|Я умею плавать.
🏃|run|run|rʌn|бегать|Run to me!|Беги ко мне!
🤸|jump|jump|dʒʌmp|прыгать|Jump high!|Прыгай высоко!
💃|dance|dance|dɑːns|танцевать|She likes to dance.|Она любит танцевать.
🎤|sing|sing|sɪŋ|петь|Let us sing.|Давай споём.
🎨|draw|draw|drɔː|рисовать|I draw a house.|Я рисую дом.
📚|read|read|riːd|читать|I read a book.|Я читаю книгу.
⚽|play|play|pleɪ|играть|We play football.|Мы играем в футбол.`],
 ["Город","🏙️",`🏪|shop|shop|ʃɒp|магазин|The shop is open.|Магазин открыт.
🌳|park|park|pɑːk|парк|We walk in the park.|Мы гуляем в парке.
🛣️|street|street|striːt|улица|The street is long.|Улица длинная.
🚌|bus|bus|bʌs|автобус|I go by bus.|Я еду на автобусе.
🚗|car|car|kɑː|машина|The car is fast.|Машина быстрая.
🌉|bridge|bridge|brɪdʒ|мост|The bridge is old.|Мост старый.
🎬|cinema|ci·ne·ma|ˈsɪnəmə|кинотеатр|Let us go to the cinema.|Пойдём в кино.
🏥|hospital|hos·pi·tal|ˈhɒspɪtl|больница|The doctor is in the hospital.|Врач в больнице.`]
],
4:[
 ["Путешествие","✈️",`🚆|train|train|treɪn|поезд|The train is late.|Поезд опаздывает.
✈️|plane|plane|pleɪn|самолёт|The plane is in the sky.|Самолёт в небе.
🎫|ticket|tick·et|ˈtɪkɪt|билет|I have a ticket.|У меня есть билет.
🛫|airport|air·port|ˈeəpɔːt|аэропорт|We are at the airport.|Мы в аэропорту.
🚉|station|sta·tion|ˈsteɪʃn|станция, вокзал|The station is near.|Вокзал рядом.
🚢|ship|ship|ʃɪp|корабль|The ship is big.|Корабль большой.
🧳|suitcase|suit·case|ˈsuːtkeɪs|чемодан|My suitcase is heavy.|Мой чемодан тяжёлый.
🗺️|map|map|mæp|карта|Look at the map.|Посмотри на карту.`],
 ["Природа","🌲",`🌲|forest|for·est|ˈfɒrɪst|лес|Bears live in the forest.|Медведи живут в лесу.
🏞️|river|riv·er|ˈrɪvə|река|The river is wide.|Река широкая.
⛰️|mountain|moun·tain|ˈmaʊntɪn|гора|The mountain is high.|Гора высокая.
🌸|flower|flow·er|ˈflaʊə|цветок|This flower is pink.|Этот цветок розовый.
🌳|tree|tree|triː|дерево|The tree is tall.|Дерево высокое.
🌊|sea|sea|siː|море|I swim in the sea.|Я плаваю в море.
🌤️|sky|sky|skaɪ|небо|The sky is blue.|Небо голубое.
🏝️|island|is·land|ˈaɪlənd|остров|The island is small.|Остров маленький.`],
 ["Профессии","👩‍⚕️",`🧑‍⚕️|doctor|doc·tor|ˈdɒktə|врач|The doctor helps people.|Врач помогает людям.
🧑‍🏫|teacher|teach·er|ˈtiːtʃə|учитель|My teacher is kind.|Мой учитель добрый.
🚖|driver|dri·ver|ˈdraɪvə|водитель|The driver stops the bus.|Водитель останавливает автобус.
🧑‍✈️|pilot|pi·lot|ˈpaɪlət|пилот|The pilot flies a plane.|Пилот управляет самолётом.
🧑‍🍳|cook|cook|kʊk|повар|The cook makes soup.|Повар готовит суп.
🧑‍🌾|farmer|farm·er|ˈfɑːmə|фермер|The farmer has a cow.|У фермера есть корова.
🧑‍🎨|artist|art·ist|ˈɑːtɪst|художник|The artist draws a tree.|Художник рисует дерево.
🧑‍🎤|singer|sing·er|ˈsɪŋə|певец|The singer has a nice voice.|У певца приятный голос.`],
 ["Чувства","😊",`😊|happy|hap·py|ˈhæpi|счастливый|I am happy today.|Сегодня я счастлив.
😢|sad|sad|sæd|грустный|Why are you sad?|Почему ты грустишь?
😠|angry|an·gry|ˈæŋɡri|сердитый|The dog is angry.|Собака сердитая.
😴|tired|tired|ˈtaɪəd|уставший|I am tired.|Я устал.
🍽️|hungry|hun·gry|ˈhʌŋɡri|голодный|I am very hungry.|Я очень голоден.
😨|scared|scared|skeəd|напуганный|The kitten is scared.|Котёнок напуган.
😲|surprised|sur·prised|səˈpraɪzd|удивлённый|She is surprised.|Она удивлена.
🥹|proud|proud|praʊd|гордый|I am proud of you.|Я горжусь тобой.`],
 ["Глаголы","🏃",`🚶|walk|walk|wɔːk|идти, гулять|We walk to school.|Мы идём в школу пешком.
✍️|write|write|raɪt|писать|Write your name.|Напиши своё имя.
👂|listen|lis·ten|ˈlɪsn|слушать|Listen to the song.|Послушай песню.
🗣️|speak|speak|spiːk|говорить|I speak English.|Я говорю по-английски.
🔓|open|o·pen|ˈəʊpən|открывать|Open the door.|Открой дверь.
🔒|close|close|kləʊz|закрывать|Close the window.|Закрой окно.
🤝|help|help|help|помогать|Can you help me?|Ты можешь мне помочь?
🧠|learn|learn|lɜːn|учить|I learn new words.|Я учу новые слова.`],
 ["Описание","🌈",`🐘|big|big|bɪɡ|большой|The elephant is big.|Слон большой.
🐜|small|small|smɔːl|маленький|The ant is small.|Муравей маленький.
🦒|long|long|lɒŋ|длинный|The giraffe has a long neck.|У жирафа длинная шея.
📏|short|short|ʃɔːt|короткий|This pencil is short.|Этот карандаш короткий.
🐆|fast|fast|fɑːst|быстрый|A cheetah is fast.|Гепард быстрый.
🐢|slow|slow|sləʊ|медленный|A turtle is slow.|Черепаха медленная.
🌺|beautiful|beau·ti·ful|ˈbjuːtɪfl|красивый|What a beautiful flower!|Какой красивый цветок!
🤡|funny|fun·ny|ˈfʌni|смешной|The clown is funny.|Клоун смешной.`]
]
};
const DATA = {};
for(const g of [2,3,4]){
  DATA[g] = RAW[g].map(([title,emoji,txt],i)=>({
    id:`g${g}t${i}`, title, emoji,
    words: txt.trim().split("\n").map(l=>{
      const [e,en,syl,ipa,ru,ex,exru]=l.split("|");
      return {e,en,syl:syl.split("·"),ipa,ru,ex,exru};
    })
  }));
}

// Maintain stable legacy topic IDs and stars. Newly added topics have independent IDs.
const LEGACY_SPOTLIGHT_MODULES=["3","Starter","2","Starter","Starter","2","4"];
DATA[2].forEach((t,i)=>{t.module=LEGACY_SPOTLIGHT_MODULES[i];});
SPOTLIGHT_RAW.forEach(([module,title,emoji,txt],i)=>{
  DATA[2].push({id:"g2spot"+i,module,title,emoji,words:txt.trim().split("\n").map(l=>{
    const [e,en,syl,ipa,ru,ex,exru]=l.split("|");
    return {e,en,syl:syl.split("·"),ipa,ru,ex,exru};
  })});
});
// Module order follows the school year; no stored star or handwriting key changes.
const spotPriority={"g2spot0":0,"g2t4":1,"g2spot1":2,"g2spot2":3,"g2spot3":4,"g2spot4":5,"g2t3":6,"g2spot5":7,"g2t1":8,"g2spot6":9};
DATA[2].sort((a,b)=>SPOTLIGHT_MODULES.findIndex(m=>m[0]===a.module)-SPOTLIGHT_MODULES.findIndex(m=>m[0]===b.module)||
  (spotPriority[a.id]??100)-(spotPriority[b.id]??100));
const WORD_COUNT=Object.values(DATA).flatMap(ts=>ts.flatMap(t=>t.words)).length;

const LETTER_NAME={a:"ay",b:"bee",c:"see",d:"dee",e:"ee",f:"eff",g:"jee",h:"aitch",i:"eye",j:"jay",k:"kay",l:"ell",m:"em",n:"en",o:"oh",p:"pee",q:"cue",r:"are",s:"ess",t:"tee",u:"you",v:"vee",w:"double you",x:"ex",y:"why",z:"zee"};
const VOWELS="aeiouy";
const HAND_FONT='"Segoe Script","Ink Free","Lucida Handwriting","Bradley Hand","Snell Roundhand","URW Chancery L","Z003","Dancing Script","Comic Sans MS",cursive';
const ALPHABET=[["A","apple","🍎"],["B","banana","🍌"],["C","cat","🐱"],["D","dog","🐶"],["E","egg","🥚"],["F","fish","🐟"],["G","girl","👧"],["H","hat","🎩"],["I","ice cream","🍦"],["J","juice","🧃"],["K","kite","🪁"],["L","lion","🦁"],["M","moon","🌙"],["N","nose","👃"],["O","orange","🍊"],["P","pen","🖊️"],["Q","queen","👸"],["R","rabbit","🐰"],["S","sun","☀️"],["T","tree","🌳"],["U","umbrella","☂️"],["V","violin","🎻"],["W","water","💧"],["X","box","📦"],["Y","yellow","💛"],["Z","zebra","🦓"]];
const DIGITS=[["0","zero","0️⃣","ноль"],["1","one","1️⃣","один"],["2","two","2️⃣","два"],["3","three","3️⃣","три"],["4","four","4️⃣","четыре"],["5","five","5️⃣","пять"],["6","six","6️⃣","шесть"],["7","seven","7️⃣","семь"],["8","eight","8️⃣","восемь"],["9","nine","9️⃣","девять"],["10","ten","🔟","десять"]];

/* ============ СОХРАНЕНИЕ ============ */
const APP_VERSION="1.3.0", REPO="borizzzru-dot/English-Quest";
let APP=false; // true, когда открыто из Windows-программы (EXE) — есть локальный сервер
let store={stars:{},hw:{},rate:0.88,ruOn:true,sfx:true,noAnim:false,days:{},stk:[],srs:{},lessons:0,theme:"light",accent:"forest",autoUpdates:false,lastUpdateAttempt:0};
try{ const s=localStorage.getItem("english_quest_v2_prototype"); if(s) Object.assign(store,JSON.parse(s)); }catch(e){}
// Upgrade the former default only; keep progress, voice, accessibility and custom themes.
if(!store.warmPaletteVersion){if(store.theme==="light"&&store.accent==="ocean")store.accent="forest";store.warmPaletteVersion=1;}
let saveTimer=null;
function applyAnim(){ document.body.classList.toggle("noanim",!!store.noAnim); }
function save(){
  try{localStorage.setItem("english_quest_v2_prototype",JSON.stringify(store));}catch(e){}
  if(APP){ clearTimeout(saveTimer); saveTimer=setTimeout(()=>post("/api/state",store),400); }
}
function post(path,body){
  return fetch(path,{method:"POST",headers:{"X-EK":"1","Content-Type":"application/json"},body:body===undefined?"{}":JSON.stringify(body)});
}
const totalStars=()=>Object.values(store.stars).reduce((a,b)=>a+b,0)+Object.values(store.hw).reduce((a,b)=>a+b,0);

/* ============ ЗВУКОВЫЕ ЭФФЕКТЫ ============ */
let ac=null;
function tone(freq,dur,type="sine",when=0,vol=.15){
  if(!store.sfx) return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(),g=ac.createGain(); o.type=type; o.frequency.value=freq;
    o.connect(g); g.connect(ac.destination); const t=ac.currentTime+when;
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+dur); o.start(t); o.stop(t+dur);
  }catch(e){}
}
const sfx={
  ok:()=>{tone(660,.12);tone(880,.18,"sine",.1);},
  bad:()=>tone(200,.25,"sawtooth",0,.07),
  pop:()=>{tone(500,.08,"square",0,.06);tone(900,.06,"square",.03,.04);},
  flip:()=>tone(400,.05,"triangle",0,.08),
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",i*.12))
};

/* ============ ОЗВУЧКА (русский и английский) ============ */


const speechKey=t=>String(t).toLowerCase().replace(/’/g,"'").replace(/ё/g,"е").replace(/[^\p{L}\p{N}']+/gu," ").trim();
function hasClip(text,lang="en"){return !!(lang==="ru"?NEURAL_RU:NEURAL_EN)[speechKey(text)]}
let speechGen=0,curAudio=null,curDone=null,tail=Promise.resolve(), lastMissing="";
function cancelSpeech(){
 speechGen++; if(curAudio){curAudio.pause();curAudio=null} if(curDone){const end=curDone;curDone=null;end()} tail=Promise.resolve();
}
function speak(text,opts={}){
 if(!opts.queue)cancelSpeech();const gen=speechGen;const p=tail.then(()=>gen===speechGen?utter(text,opts,gen):null);tail=p.catch(()=>{});return p;
}
async function utter(text,opts,gen){
 const lang=opts.lang||"en", key=speechKey(text), src=(lang==="ru"?NEURAL_RU:NEURAL_EN)[key];
 if(!src){if((opts.explicit||(lang==="en"&&opts.noClip))&&lastMissing!==key){lastMissing=key;toast("Для этой фразы пока нет записи.")}return}
 if(gen!==speechGen)return;
 const au=new Audio(src);curAudio=au;
 au.defaultPlaybackRate=au.playbackRate=lang==="en"?Math.max(.45,Math.min(1.2,opts.rate||store.rate)):1;
 await new Promise(res=>{let timer;const done=()=>{clearTimeout(timer);if(curAudio===au)curAudio=null;if(curDone===done)curDone=null;res()};curDone=done;au.onended=done;au.onerror=done;timer=setTimeout(done,12000);au.play().catch(done)});
}
// Recordings only: intentionally no speechSynthesis, device voice, or network service.
// русская подсказка / похвала (если включено в настройках)
const ruSay=(text,force)=>(store.ruOn||force)?speak(text,{lang:"ru",queue:true}):Promise.resolve();
const PRAISE=["Молодец!","Отлично!","Правильно!","Супер!","Умница!","Вот это да!","Здорово у тебя получается!","Так держать!","Верно, молодчина!"];
const praise=()=>{const available=PRAISE.filter(t=>hasClip(t,"ru"));return available.length?ruSay(available[Math.floor(Math.random()*available.length)]):Promise.resolve()};
let spellToken=0;
const stopSpeak=()=>{ cancelSpeech(); spellToken++; };
async function spellWord(w,els){
  const my=++spellToken; cancelSpeech();
  for(let i=0;i<w.en.length;i++){
    if(my!==spellToken) return;
    if(!/^[a-z]$/i.test(w.en[i]))continue;
    els.forEach(x=>x.classList.remove("on")); els[i]&&els[i].classList.add("on");
    await speak(LETTER_NAME[w.en[i].toLowerCase()]||w.en[i],{rate:.8,queue:true});
    await new Promise(r=>setTimeout(r,150));
  }
  els.forEach(x=>x.classList.remove("on"));
  if(my===spellToken) await speak(w.en,{queue:true});
}
async function sayParts(w,els){
  const my=++spellToken; cancelSpeech();
  for(let i=0;i<w.syl.length;i++){
    if(my!==spellToken) return;
    els.forEach(x=>x.classList.remove("on")); els[i]&&els[i].classList.add("on");
    await speak(w.syl[i],{rate:.6,queue:true,noClip:w.syl.length>1});
    await new Promise(r=>setTimeout(r,200));
  }
  els.forEach(x=>x.classList.remove("on"));
  if(my===spellToken) await speak(w.en,{rate:.8,queue:true});
}

/* ============ ОБЩЕЕ ============ */
const $app=document.getElementById("app");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const starStr=n=>"★".repeat(n)+"☆".repeat(3-n);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let nav=[], curScreen="home", cleanups=[];
let wrongCount=0;
// ===== умное повторение (коробки Лейтнера): слова с ошибками возвращаются через 1, 2, 4, 8, 15 дней =====
const SRS_DAYS=[0,1,2,4,8,15];
const dayNum=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
function noteMiss(w){ if(!w||!w.en) return; store.srs=store.srs||{}; store.srs[w.en]={w:Object.assign({},w),box:0,due:dayNum()}; save(); }
function noteOk(w){
  if(!w||!w.en||!store.srs||!store.srs[w.en]) return;
  const c=store.srs[w.en]; if(c.due>dayNum()) return;   // повторили раньше срока — не засчитываем
  c.box++; if(c.box>=SRS_DAYS.length){ delete store.srs[w.en]; } else c.due=dayNum()+SRS_DAYS[c.box]; save();
}
const dueWords=()=>Object.values(store.srs||{}).filter(c=>c.due<=dayNum()).sort((a,b)=>a.due-b.due).slice(0,12).map(c=>c.w);
function miss(w){ if(w) noteMiss(w); wrongCount++; sfx.bad(); const e=document.getElementById("wc"); if(e) e.textContent=wrongCount; }
const onLeave=f=>cleanups.push(f);
let screenId=0;
const later=(f,ms)=>{ let id;const run=()=>{if(document.getElementById("quickSettings").open)id=setTimeout(run,250);else f()};id=setTimeout(run,ms);onLeave(()=>clearTimeout(id)); };
// перейти дальше только после того, как фраза договорена (но не раньше min мс)
function afterSpeech(speech,min,next){
  const my=screenId;
  Promise.all([Promise.race([speech.catch(()=>{}),sleep(12000)]),sleep(min)])
    .then(()=>sleep(300)).then(async()=>{while(my===screenId&&document.getElementById("quickSettings").open)await sleep(250);if(my===screenId)next();});
}
function runCleanups(){ screenId++; const c=cleanups; cleanups=[]; c.forEach(f=>{try{f();}catch(e){}}); }
/* The app's DOM is replaced on each render. Bind once on its permanent root. */
let historyReady=false, unwindPop=false, modalScreen="settings";
function isAndroid(){return typeof window.EQNative?.postMessage==="function"}
function appHasBack(){return document.getElementById("quickSettings").open||nav.length>1||curScreen!=="home"}
function syncBackGuard(){
 if(!historyReady||isAndroid())return;
 try{
   const guard=history.state?.eqGuard===true;
   if(appHasBack()&&!guard){history.pushState({eqGuard:true},"",location.href)}
   else if(!appHasBack()&&guard&&!unwindPop){unwindPop=true;history.back()}
 }catch(e){}
}
function renderParent(){
 stopSpeak();runCleanups();wrongCount=0;
 if(nav.length<=1){home();return true}
 if(LESSON&&nav.length===2){LESSON=null;home();return true}
 nav.pop();const t=nav[nav.length-1];if(t)t[0](...t[1]);else home();
 window.scrollTo(0,0);return true;
}
function go(fn,...args){
 wrongCount=0;stopSpeak();runCleanups();
 if(!nav.length)nav=[[home,[]]];
 nav.push([fn,args]);fn(...args);window.scrollTo(0,0);syncBackGuard();
}
function back(){
 const d=document.getElementById("quickSettings");
 if(d.open){if(modalScreen==="about"){drawSettings();modalScreen="settings"}else d.close();syncBackGuard();return true}
 if(nav.length<=1&&curScreen==="home"){syncBackGuard();return false}
 renderParent();syncBackGuard();return true;
}
window.eqBack=back;window.eqNativeBack=back;
window.addEventListener("popstate",()=>{
 if(isAndroid()||!historyReady)return;
 if(unwindPop){unwindPop=false;syncBackGuard();return}
 if(appHasBack()){back();syncBackGuard()}
});
function registerHistory(){
 if(isAndroid())return;
 try{history.replaceState({eqGuard:false},"",location.href);historyReady=true;}catch(e){}
}

function header(title,showBack=true,extra=""){
  const bar=(curScreen==="quiz"||curScreen==="game")?`<div class="wrongbar">❌ Неправильных ответов: <b id="wc">${wrongCount}</b></div>`:"";
  return `<header class="top">${showBack?'<button type="button" class="back" id="bk" data-app-back aria-label="Назад">←</button>':''}<h1>${title}</h1>${extra}<div class="stars-total" aria-label="Звёзды: ${totalStars()}">⭐ ${totalStars()}</div><button type="button" class="settingsGear" aria-label="Настройки" onclick="settings()"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 1.8l1.45 3.1 3.4.55 2.63-1.7 2.25 3.9-2.5 2.4v3.9l2.5 2.4-2.25 3.9-2.63-1.7-3.4.55-1.45 3.1-1.45-3.1-3.4-.55-2.63 1.7-2.25-3.9 2.5-2.4v-3.9l-2.5-2.4 2.25-3.9 2.63 1.7 3.4-.55z"/></svg></button></header>${bar}`;
}
function bindBack(){} // global delegated action covers every screen, including reading
$app.addEventListener("click",e=>{if(e.target.closest("[data-app-back]")){e.preventDefault();back()}});
function getTopic(g,i){
  if(i==="srs") return {id:"srs",title:"Повторение дня",emoji:"🔁",words:dueWords()};
  if(i==="mix") return {id:"g"+g+"mix",title:"Повторение",emoji:"🎲",words:DATA[g].flatMap(t=>t.words)};
  return DATA[g][+i];
}
// слова для игры: сначала слова темы, при нехватке — добавляем из класса
function poolFor(g,i,min){
  const t=getTopic(g,i); let w=shuffle(t.words);
  if(w.length<min){ const extra=shuffle(DATA[g].flatMap(x=>x.words).filter(x=>!w.includes(x))); w=w.concat(extra).slice(0,min); }
  return w;
}
// ===== прогресс: серия дней, цель на день, наклейки =====
const STICKERS=[["🐱",3],["🐶",6],["🦊",10],["🐼",15],["🦁",21],["🐸",28],["🦄",36],["🐙",45],["🦋",55],["🐢",66],["🚀",80],["🏆",100]];
const dayKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const DAY_GOAL=3; // сыграть 3 раза за день
function dayCount(d=new Date()){ return (store.days||{})[dayKey(d)]||0; }
function streakDays(){
  let n=0,d=new Date(); if(!dayCount(d)) d.setDate(d.getDate()-1);
  while(dayCount(d)>0&&n<999){ n++; d.setDate(d.getDate()-1); }
  return n;
}
function toast(msg){
  const t=document.createElement("div"); t.className="toastmsg"; t.textContent=msg; document.body.appendChild(t);
  setTimeout(()=>t.classList.add("out"),2600); setTimeout(()=>t.remove(),3100);
}
function giveStars(t,st){
  const before=totalStars(), prev=store.stars[t.id]||0;
  if(st>prev&&t.id!=="srs") store.stars[t.id]=st;
  const k=dayKey(); store.days=store.days||{}; const was=store.days[k]||0; store.days[k]=was+1;
  const keys=Object.keys(store.days).sort(); if(keys.length>120) keys.slice(0,keys.length-120).forEach(x=>delete store.days[x]);
  save();
  const got=STICKERS.find(([e,n])=>before<n&&totalStars()>=n);
  if(got){ toast("Новая наклейка! "+got[0]); }
  else if(was+1===DAY_GOAL){ toast("🎯 Цель на сегодня выполнена!"); }
}
function confetti(n=90){
  const c=document.createElement("canvas"); c.className="confetti"; c.width=innerWidth; c.height=innerHeight; document.body.appendChild(c);
  const x=c.getContext("2d");
  const ps=Array.from({length:n},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.3,vx:(Math.random()-.5)*4,vy:2+Math.random()*4,r:4+Math.random()*6,col:`hsl(${Math.random()*360},90%,60%)`,rot:Math.random()*6}));
  let f=0; (function tick(){
    x.clearRect(0,0,c.width,c.height);
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.rot+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle=p.col;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore();});
    if(++f<170) requestAnimationFrame(tick); else c.remove();
  })();
}
// итоговый экран любой игры
// ===== «Урок на 5 минут»: слова → слушание → игра → повторение, шаги идут подряд =====
let LESSON=null;
function nextTopic(){
  for(const g of [2,3,4]) for(let i=0;i<DATA[g].length;i++) if((store.stars[DATA[g][i].id]||0)<3) return {g,i};
  return {g:2,i:Math.floor(Math.random()*DATA[2].length)};
}
function startLesson(){
  const {g,i}=nextTopic();
  const games=[gBalloons,gHangman,gRace], game=games[(store.lessons||0)%games.length];
  const steps=[{n:"Знакомимся со словами",f:()=>go(study,g,i,0)},{n:"Слушаем и выбираем",f:()=>go(quiz,g,i,"listen")},{n:"Играем",f:()=>go(game,g,i)}];
  if(dueWords().length) steps.push({n:"Повторяем",f:()=>go(quiz,2,"srs","translate")});
  LESSON={steps,k:0}; runLesson();
}
function runLesson(){ if(!LESSON) return; nav=[[home,[]]];LESSON.steps[LESSON.k].f(); toast(`Шаг ${LESSON.k+1} из ${LESSON.steps.length}: ${LESSON.steps[LESSON.k].n}`); }
function lessonNext(){
  if(!LESSON) return;
  if(++LESSON.k<LESSON.steps.length) return runLesson();
  LESSON=null; store.lessons=(store.lessons||0)+1; save(); lessonDone();
}
function lessonDone(){
  curScreen="lessondone"; sfx.win(); confetti(); const st=streakDays();
  $app.innerHTML=`${header("Урок пройден",true)}<div class="result"><div class="owl happy">🦉</div><div class="stars pop">🎉</div>
    <h2>Молодец!</h2><p style="font-size:19px">🔥 Серия: <b>${st}</b> ${st===1?"день":"дн."} · ⭐ ${totalStars()}</p>
    <div class="row" style="margin-top:18px"><button class="btn primary" id="lagain">▶ Ещё урок</button><button class="btn" id="lhome">На главный</button></div></div>`;
  document.getElementById("lagain").onclick=()=>{ nav=[[home,[]]]; startLesson(); };
  document.getElementById("lhome").onclick=()=>{ home(); };
  speak("Great job!").then(()=>ruSay("Урок пройден! Ты молодец!"));
}
function resultScreen({t,score,total,stars,again,title="Результат",extra=""}){
  giveStars(t,stars); sfx.win(); if(stars>=2) confetti();
  $app.innerHTML=`${header(title)}<div class="result">
    <div class="owl ${stars>=2?"happy":""}">🦉</div>
    <div class="stars pop">${"⭐".repeat(stars)||"💪"}</div>
    <h2>${stars===3?"Великолепно!":stars===2?"Отлично!":stars===1?"Хорошо!":"Попробуй ещё!"}</h2>
    <p style="font-size:20px">${score!=null?`Правильно: <b>${score}</b> из ${total}`:""}${extra}</p>
    <div class="row" style="margin-top:18px">${LESSON?`<button class="btn primary" id="lnext">Дальше ▶</button><button class="btn" id="again">↻ Ещё раз</button>`:`<button class="btn primary" id="again">↻ Ещё раз</button><button class="btn" id="menu">К теме</button>`}</div></div>`;
  bindBack();
  document.getElementById("again").onclick=again;
  if(LESSON) document.getElementById("lnext").onclick=lessonNext; else document.getElementById("menu").onclick=()=>back();
  speak(stars>=2?"Great job!":"Try again!").then(()=>ruSay(stars>=2?"Ты молодец!":"Попробуй ещё раз!"));
}
const starsFor=(ok,total)=>{const p=ok/total;return p>=.9?3:p>=.6?2:p>0?1:0;};

/* ============ ЭКРАНЫ ОБУЧЕНИЯ ============ */
function home(){
  curScreen="home"; LESSON=null; stopSpeak(); runCleanups(); nav=[[home,[]]];
  const nt=nextTopic(), ntt=DATA[nt.g][nt.i], dueN=dueWords().length;
  $app.innerHTML=`
  <div class="homewrap">${header("Английский квест",false)}
  <div class="main"><div class="hero heroCard"><div class="heroCopy"><div class="eyebrow">Ежедневное приключение</div><h2>Привет, я Пикс!</h2><p>${dueN?`Пора повторить слова 🔁 (${dueN})`:`Дальше: ${ntt.emoji} ${ntt.title}`}</p><button class="btn primary lessonbtn" id="lesson">▶ Урок на 5 минут</button></div><svg class="heroArt" viewBox="0 0 170 180" role="img" aria-label="Совёнок Пикс"><ellipse cx="87" cy="166" rx="55" ry="8" fill="#153b43" opacity=".3"/><path d="M44 52 32 17Q30 9 42 15L65 32Q84 23 103 32L132 15Q143 10 139 23L127 54" fill="#42cfbc" stroke="#16878c" stroke-width="4" stroke-linejoin="round"/><path d="M43 82Q22 89 18 113Q19 130 39 120L57 103M127 84Q150 88 152 111Q152 124 133 118L117 105" fill="#269c9a" stroke="#117680" stroke-width="4" stroke-linecap="round"/><rect x="37" y="31" width="100" height="126" rx="48" fill="#52cdb7" stroke="#16878c" stroke-width="4"/><ellipse cx="87" cy="126" rx="31" ry="25" fill="#b4f5d9"/><path d="M45 71Q45 46 67 46 84 46 87 68 93 46 112 46 132 46 133 71 132 96 113 96 93 96 87 82 79 96 66 96 45 96 45 71" fill="#fffbe7"/><ellipse cx="67" cy="73" rx="11" ry="14" fill="#263952"/><ellipse cx="110" cy="73" rx="11" ry="14" fill="#263952"/><circle cx="71" cy="68" r="4" fill="white"/><circle cx="114" cy="68" r="4" fill="white"/><path d="M77 85q10-5 20 0L87 99Z" fill="#ffca61" stroke="#c58d37" stroke-width="2"/><ellipse cx="51" cy="89" rx="6" ry="4" fill="#ffa89c"/><ellipse cx="125" cy="89" rx="6" ry="4" fill="#ffa89c"/><path d="M44 114q43 15 85-1l3 13q-45 16-90 0z" fill="#ffbf65" stroke="#d89c46" stroke-width="2"/><path d="M112 127 127 131 121 155 108 148Z" fill="#ffc46b" stroke="#d89c46" stroke-width="2"/><path d="M58 154q-15 7-9 12h22q8-4 5-12M99 154q-2 12 8 12h21q5-7-9-12" fill="#ffc46b" stroke="#d89c46" stroke-width="2"/></svg></div>
  <div class="grades">
    ${[2,3,4].map(g=>`<button class="grade g${g}" data-g="${g}"><span class="n">${g}</span><span class="t"><i>${g} </i>класс<small>${DATA[g].length} тем · ${DATA[g].reduce((a,t)=>a+t.words.length,0)} слов · 6 игр</small></span></button>`).join("")}
    <button class="grade gread" id="rd"><span class="n">📖</span><span class="t">Чтение<small>короткие рассказы: нажимай на слова</small></span></button>
    <button class="grade ghw" id="hw"><span class="n">✍️</span><span class="t">Прописи<small>буквы, цифры и слова: пиши пальцем или мышкой</small></span></button>
  </div></div>
  <div id="prototypeNote">Английский квест • 1.3.0 · обучение офлайн</div>
  <div class="bottomspace"></div>
  <div class="bottombar"><button class="btn" id="prg">🏅 Успехи${dueWords().length?` <span class="dueb">${dueWords().length}</span>`:""}</button></div></div>`;
  document.getElementById("lesson").onclick=startLesson;
  document.getElementById("prg").onclick=()=>go(progressScreen);

  document.getElementById("hw").onclick=()=>go(hwMenu);
  document.getElementById("rd").onclick=()=>go(readMenu);
  $app.querySelectorAll(".grade[data-g]").forEach(b=>b.onclick=()=>go(topics,+b.dataset.g));syncBackGuard();
}

// панель с клавиатурой прижата к низу экрана на всю ширину; освобождаем под неё место
function dockPad(id){
  const el=document.getElementById(id); if(!el) return;
  const set=()=>{ $app.style.paddingBottom=Math.max(0,innerHeight-el.getBoundingClientRect().top+16)+"px"; };
  set(); if(!dockPad.on){ dockPad.on=true; onLeave(()=>{ dockPad.on=false; $app.style.paddingBottom=""; }); }
}
const READ=[{"g": 2, "id": "my-cat", "t": "My Cat", "e": "🐱", "s": [["I have a cat.", "У меня есть кошка."], ["Her name is Mimi.", "Её зовут Мими."], ["Mimi is small and white.", "Мими маленькая и белая."], ["She likes milk and fish.", "Она любит молоко и рыбу."], ["I love my cat.", "Я люблю свою кошку."]]}, {"g": 2, "id": "my-family", "t": "My Family", "e": "👨‍👩‍👧", "s": [["This is my family.", "Это моя семья."], ["I have a mother and a father.", "У меня есть мама и папа."], ["I have a sister and a brother.", "У меня есть сестра и брат."], ["We live in a big house.", "Мы живём в большом доме."], ["We are happy.", "Мы счастливы."]]}, {"g": 3, "id": "at-school", "t": "At School", "e": "🏫", "s": [["I go to school every day.", "Я хожу в школу каждый день."], ["My school is big and nice.", "Моя школа большая и красивая."], ["I have a red bag and five books.", "У меня красная сумка и пять книг."], ["My teacher is kind.", "Моя учительница добрая."], ["I like English and music.", "Мне нравятся английский и музыка."]]}, {"g": 3, "id": "my-day", "t": "My Day", "e": "⏰", "s": [["I get up at seven o'clock.", "Я встаю в семь часов."], ["I eat breakfast and go to school.", "Я завтракаю и иду в школу."], ["After school I play with my friends.", "После школы я играю с друзьями."], ["In the evening I read a book.", "Вечером я читаю книгу."], ["I go to bed at nine.", "Я ложусь спать в девять."]]}, {"g": 4, "id": "the-zoo", "t": "The Zoo", "e": "🦒", "s": [["Last Sunday we went to the zoo.", "В прошлое воскресенье мы ходили в зоопарк."], ["We saw a tall giraffe and a big elephant.", "Мы видели высокого жирафа и большого слона."], ["The monkeys were very funny.", "Обезьяны были очень смешные."], ["I took many photos.", "Я сделал много фотографий."], ["It was a great day!", "Это был замечательный день!"]]}, {"g": 4, "id": "my-weekend", "t": "My Weekend", "e": "🎂", "s": [["On Saturday I helped my mom in the kitchen.", "В субботу я помогал маме на кухне."], ["We made a big cake.", "Мы испекли большой торт."], ["In the afternoon I rode my bike in the park.", "Днём я катался на велосипеде в парке."], ["On Sunday I visited my grandmother.", "В воскресенье я навестил бабушку."], ["She told me an interesting story.", "Она рассказала мне интересную историю."]]}];
const RD_X={"a": "один, какой-то", "after": "после", "afternoon": "день (после обеда)", "an": "один, какой-то", "and": "и", "are": "есть, являются", "at": "в, на", "bike": "велосипед", "books": "книги", "breakfast": "завтрак", "day": "день", "eat": "есть, кушать", "elephant": "слон", "english": "английский", "evening": "вечер", "every": "каждый", "family": "семья", "friends": "друзья", "get": "получать; get up — вставать", "giraffe": "жираф", "go": "идти, ходить", "grandmother": "бабушка", "great": "замечательный", "have": "иметь, есть (у меня)", "helped": "помогал", "her": "её", "i": "я", "in": "в", "interesting": "интересный", "is": "есть, является", "it": "это, оно", "kind": "добрый", "last": "прошлый", "like": "нравится, любить", "likes": "любит, нравится", "live": "жить", "love": "любить", "made": "сделали, испекли", "many": "много", "me": "мне, меня", "mimi": "Мими (имя)", "mom": "мама", "monkeys": "обезьяны", "music": "музыка", "my": "мой, моя", "name": "имя", "nice": "красивый, приятный", "o'clock": "час, часов", "on": "в, на", "photos": "фотографии", "rode": "ехал, катался", "saw": "видели", "she": "она", "story": "история", "tall": "высокий", "the": "(артикль)", "this": "это, этот", "to": "к, в", "told": "рассказала", "took": "сделал, взял", "up": "вверх", "very": "очень", "visited": "навестил", "was": "был, была", "we": "мы", "went": "ходили", "were": "были", "with": "с", "zoo": "зоопарк"};
function rdKey(s){ return s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9а-яё']+/g," ").trim(); }
function rdDict(){
  if(rdDict.m) return rdDict.m; const m={};
  for(const g of [2,3,4]) DATA[g].forEach(t=>t.words.forEach(w=>{ m[w.en.toLowerCase()]=w.ru; }));
  for(const k in RD_X) if(!(k in m)) m[k]=RD_X[k];
  return rdDict.m=m;
}
function readMenu(){
  curScreen="readmenu";
  const done=id=>store.stars["read-"+id]?"✅":"";
  $app.innerHTML=`${header("Чтение")}
  <p style="margin:6px 4px;opacity:.8">Читай короткие рассказы. Нажимай на слово — услышишь его и увидишь перевод.</p>
  <div class="rdlist">${READ.map(r=>`<button class="btn block rdit" data-id="${r.id}"><span class="rde">${r.e}</span><span><b>${r.t}</b><small>${r.g} класс · ${r.s.length} предложений</small></span><span class="rdok">${done(r.id)}</span></button>`).join("")}</div>`;
  $app.querySelectorAll(".rdit").forEach(b=>b.onclick=()=>go(readText,b.dataset.id));
}
function readText(id){
  curScreen="read"; const r=READ.find(x=>x.id===id), D=rdDict();
  let showRu=false, playing=0;
  const sent=r.s.map(([en,ru],i)=>`<div class="rds" data-i="${i}"><button class="rdp" data-i="${i}" aria-label="Озвучить">🔊</button><div class="rdt"><div class="rden">${en.replace(/[A-Za-z']+/g,w=>`<span class="rdw" data-w="${w}">${w}</span>`)}</div><div class="rdru">${ru}</div></div></div>`).join("");
  $app.innerHTML=`${header(r.e+" "+r.t)}
  <div class="rdbar"><button class="btn primary" id="rdAll">▶ Читать всё</button><button class="btn" id="rdTr">🇷🇺 Перевод: выкл</button></div>
  <div class="rdbox" id="rdbox">${sent}</div>
  <div class="rdtip" id="rdtip">Нажми на слово 👆</div>
  <button class="btn block" id="rdDone" style="margin-top:10px">✔ Я прочитал(а)!</button>`;
  const box=document.getElementById("rdbox"), tip=document.getElementById("rdtip");
  const mark=i=>box.querySelectorAll(".rds").forEach(e=>e.classList.toggle("on",+e.dataset.i===i));
  const sayS=async i=>{ mark(i); await speak(r.s[i][0],{rate:store.rate}); };
  box.querySelectorAll(".rdp").forEach(b=>b.onclick=()=>{ playing++; sayS(+b.dataset.i); });
  box.querySelectorAll(".rdw").forEach(s=>s.onclick=()=>{
    playing++; const w=s.dataset.w;
    box.querySelectorAll(".rdw.sel").forEach(x=>x.classList.remove("sel")); s.classList.add("sel");
    const tr=D[w.toLowerCase()]; tip.innerHTML=`<b>${w}</b> — ${tr||"…"}`;
    speak(w,{rate:store.rate});
  });
  document.getElementById("rdTr").onclick=e=>{ showRu=!showRu; box.classList.toggle("ru",showRu); e.target.textContent="🇷🇺 Перевод: "+(showRu?"вкл":"выкл"); };
  document.getElementById("rdAll").onclick=async()=>{
    const me=++playing;
    for(let i=0;i<r.s.length&&me===playing;i++){ await sayS(i); }
    if(me===playing) mark(-1);
  };
  document.getElementById("rdDone").onclick=()=>{
    const first=!store.stars["read-"+r.id]; giveStars({id:"read-"+r.id},1);
    if(first){ confetti(60); toast("⭐ Рассказ прочитан!"); }
    setTimeout(()=>{ if(curScreen==="read") back(); },first?900:200);
  };
  onLeave(()=>{ playing++; });
}
function progressScreen(){
  curScreen="progress";
  const tot=totalStars(), st=streakDays(), today=dayCount();
  const week=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(6-i)); return {n:dayCount(d),l:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"][d.getDay()]}; });
  const grades=[2,3,4].map(g=>{ const max=DATA[g].length*3, got=DATA[g].reduce((a,t)=>a+(store.stars[t.id]||0),0); return `<div class="pgrow"><b>${g} класс</b><div class="pgbar"><i style="width:${max?Math.round(got*100/max):0}%"></i></div><span>${got}/${max}⭐</span></div>`; }).join("");
  const next=STICKERS.find(([e,n])=>tot<n), due=dueWords().length;
  $app.innerHTML=`${header("Мои успехи")}
  <div class="pgtop">
    <div class="pgcard"><div class="pgbig">🔥 ${st}</div><div>${st===1?"день":"дн."} подряд</div></div>
    <div class="pgcard"><div class="pgbig">🎯 ${Math.min(today,DAY_GOAL)}/${DAY_GOAL}</div><div>цель на сегодня</div></div>
    <div class="pgcard"><div class="pgbig">⭐ ${tot}</div><div>всего звёзд</div></div>
  </div>
  <button class="btn ${due?"primary":""} block" id="srsGo" style="margin:10px 0 2px;font-size:17px" ${due?"":"disabled"}>${due?`🔁 Повторение дня: ${due} ${due%10===1&&due!==11?"слово":(due%10>=2&&due%10<=4&&(due<10||due>20))?"слова":"слов"}`:"🔁 На сегодня повторять нечего 🎉"}</button>
  <div class="sec">НЕДЕЛЯ</div>
  <div class="pgweek">${week.map(w=>`<div class="${w.n?"on":""}"><span>${w.n?"✓":""}</span>${w.l}</div>`).join("")}</div>
  <div class="sec">ПРОГРЕСС ПО КЛАССАМ</div>${grades}
  <div class="sec">НАКЛЕЙКИ ${next?`· следующая через ${next[1]-tot}⭐`:"· все собраны!"}</div>
  <div class="pgstick">${STICKERS.map(([e,n])=>tot>=n?`<div class="stk on"><b>${e}</b></div>`:`<div class="stk"><b>🔒</b><small>${n}⭐</small></div>`).join("")}</div>`;
  bindBack();
  const sg=document.getElementById("srsGo"); if(sg&&due) sg.onclick=()=>go(topicMenu,2,"srs");
}
function topics(g){
  curScreen="topics";
  if(g===2){return spotlightOverview();}

  $app.innerHTML=`${header(g+" класс")}
  <div class="topics" style="--cols:${Math.ceil((DATA[g].length+1)/2)}">
   ${DATA[g].map((t,i)=>`<button class="topic" data-i="${i}"><div class="e">${t.emoji}</div><b>${t.title}</b><div class="st">${starStr(store.stars[t.id]||0)}</div></button>`).join("")}
   <button class="topic mix" data-i="mix"><div class="e">🎲</div><b>Все слова ${g} класса — повторение</b><div class="st">${starStr(store.stars["g"+g+"mix"]||0)}</div></button>
  </div>`;
  bindBack();
  $app.querySelectorAll(".topic").forEach(b=>b.onclick=()=>go(topicMenu,g,b.dataset.i));
}

function spotTopics(module){return DATA[2].map((t,i)=>({t,i})).filter(x=>x.t.module===module);}
function spotlightOverview(){
  const cards=SPOTLIGHT_MODULES.map(([id,title,emoji])=>{
    const ts=spotTopics(id), words=ts.reduce((a,x)=>a+x.t.words.length,0);
    const done=ts.filter(x=>(store.stars[x.t.id]||0)===3).length;
    return `<button class="topic spotModule" data-module="${id}"><div class="e">${emoji}</div><b>${title}</b><small>${words} слов · ${ts.length} тем</small><div class="st">${done}/${ts.length} пройдено</div></button>`;
  }).join("");
  $app.innerHTML=`${header("2 класс · Spotlight")}<div class="spotIntro">Весь учебный год · выбери раздел и тему</div>
    <div class="spotgrid">${cards}<button class="topic mix" id="spotmix"><div class="e">🎲</div><b>Все слова 2 класса — повторение</b></button></div>`;
  $app.querySelectorAll("[data-module]").forEach(b=>b.onclick=()=>go(spotlightModule,b.dataset.module));
  document.getElementById("spotmix").onclick=()=>go(topicMenu,2,"mix");
}
function spotlightModule(module){
  curScreen="spotModule";
  const m=SPOTLIGHT_MODULES.find(x=>x[0]===module), ts=spotTopics(module);
  if(!m)return back();
  $app.innerHTML=`${header(m[2]+" "+m[1])}<div class="spotIntro">${ts.reduce((n,x)=>n+x.t.words.length,0)} слов · игры, словарь и прописи</div>
    <div class="spotgrid">${ts.map(({t,i})=>`<button class="topic" data-i="${i}"><div class="e">${t.emoji}</div><b>${t.title}</b><small>${t.words.length} слов</small><div class="st">${starStr(store.stars[t.id]||0)}</div></button>`).join("")}</div>`;
  $app.querySelectorAll(".topic[data-i]").forEach(b=>b.onclick=()=>go(topicMenu,2,b.dataset.i));
}

const GAMES=[
  {ic:"👂",n:"Послушай и выбери",c:"#2ec27e",fn:(g,i)=>quiz(g,i,"listen")},
  {ic:"🧩",n:"Собери слово",c:"#ff7eb6",fn:(g,i)=>quiz(g,i,"spell")},
  {ic:"🎈",n:"Лопни шарик",c:"#ff5c6c",fn:(g,i)=>gBalloons(g,i)},
  {ic:"🔡",n:"Угадай слово",c:"#e0a100",fn:(g,i)=>gHangman(g,i)},
  {ic:"🚀",n:"Гонка с роботом",c:"#3a86ff",fn:(g,i)=>gRace(g,i)},
  {ic:"📝",n:"Составь предложение",c:"#d6336c",fn:(g,i)=>gSentence(g,i)}
];

function topicMenu(g,i){
  curScreen="topicMenu";
  const t=getTopic(g,i);
  $app.innerHTML=`${header(t.emoji+" "+t.title)}
  <button class="btn primary block" id="learn" style="margin-top:6px;font-size:20px">📖 Учить слова (с озвучкой и разбором)</button>
  <div class="sec">ИГРЫ</div>
  <div class="gamegrid">${GAMES.map((x,k)=>`<button class="gcard" data-k="${k}" style="--c:${x.c}"><span class="gi">${x.ic}</span><span>${x.n}</span></button>`).join("")}</div>
  <button class="btn block" id="wl" style="margin-top:14px;font-size:18px">📚 Слова (${t.words.length})</button>`;
  bindBack();
  document.getElementById("learn").onclick=()=>go(study,g,i,0);
  document.getElementById("wl").onclick=()=>go(wordsScreen,g,i);
  $app.querySelectorAll(".gcard").forEach(b=>b.onclick=()=>go(GAMES[+b.dataset.k].fn,g,i));
}

function wordsScreen(g,i){
  curScreen="words";
  const t=getTopic(g,i);
  $app.innerHTML=`${header("📚 Слова: "+t.title)}
  <div class="sec">Нажми на слово — услышишь</div>
  <div class="wordlist">
   ${t.words.map((w,k)=>`<div class="wrow" data-k="${k}"><div class="e">${w.e}</div><div class="t"><b>${w.en}</b><span>${w.ru} · [${w.ipa}]</span></div><button class="sp" aria-label="Слушать">🔊</button></div>`).join("")}
  </div>`;
  bindBack();
  $app.querySelectorAll(".wrow").forEach(r=>r.onclick=()=>speak(t.words[+r.dataset.k].en));
}

function study(g,i,k){
  curScreen="study";
  const t=getTopic(g,i), w=t.words[k];
  const colored=[...w.en].map(c=>`<div class="lt ${VOWELS.includes(c.toLowerCase())?"v":""}">${c===" "?"&nbsp;":c}</div>`).join("");
  const vcount=[...w.en.toLowerCase()].filter(c=>VOWELS.includes(c)).length;
  $app.innerHTML=`${header(t.emoji+" "+t.title)}
  <div class="card pop" id="card">
    <div class="big bounce">${w.e}</div>
    <div class="en">${w.en}</div>
    <div class="ipa">[${w.ipa}]</div>
    <div class="ru">${w.ru}</div>
    <div class="row" style="margin-top:14px">
      <button class="btn primary" id="say">🔊 Слушать</button>
      <button class="btn" id="slow">🐢 Медленно</button>
      <button class="btn" id="sayru">🇷🇺 Перевод</button>
    </div>
    <div class="panel">
      <h4>По буквам (нажми — произнесу)</h4>
      <div class="letters" id="letters">${colored}</div>
      <div class="legend"><i></i> гласные буквы · букв: ${w.en.replace(/ /g,"").length}</div>
      <button class="btn block" id="spell" style="margin-top:10px">🔤 Назвать по буквам</button>
    </div>
    <div class="panel">
      <h4>По слогам</h4>
      <div class="syls" id="syls">${w.syl.map(s=>`<button class="syl">${s}</button>`).join("")}</div>
      <div class="facts"><span class="chip">слогов: ${w.syl.length}</span><span class="chip">гласных букв: ${vcount}</span></div>
      <button class="btn block" id="parts" style="margin-top:10px">✂️ Прочитать по слогам</button>
    </div>
    <div class="panel">
      <h4>Прописью</h4>
      <div class="handword" style="font-family:${HAND_FONT}">${w.en}</div>
      <button class="btn block" id="wr" style="margin-top:10px">✍️ Пиши сам</button>
    </div>
    <div class="panel example" id="ex">
      <h4>Предложение 🔊</h4>
      <div class="x">${w.ex.replace(new RegExp("\\b("+w.en+")\\b","i"),"<u>$1</u>")}</div>
      <div class="xr">${w.exru}</div>
    </div>
  </div>
  <div class="nav">
    <button class="btn" id="prev" ${k===0?"disabled style='opacity:.4'":""}>← Назад</button>
    <button class="btn primary" id="next">${k===t.words.length-1?"К играм 🎮":"Дальше →"}</button>
  </div>
  <div class="dots">${k+1} / ${t.words.length}</div>`;
  bindBack();
  const L=[...document.querySelectorAll("#letters .lt")], S=[...document.querySelectorAll("#syls .syl")];
  document.getElementById("say").onclick=()=>speak(w.en);
  document.getElementById("slow").onclick=()=>speak(w.en,{rate:.45});
  document.getElementById("sayru").onclick=()=>speak(w.ru,{lang:"ru",explicit:true});
  document.getElementById("spell").onclick=()=>spellWord(w,L);
  document.getElementById("parts").onclick=()=>sayParts(w,S);
  L.forEach((el,n)=>{const letter=w.en[n];if(/^[a-z]$/i.test(letter))el.onclick=()=>speak(LETTER_NAME[letter.toLowerCase()],{rate:.8});});
  S.forEach(el=>el.onclick=()=>speak(el.textContent,{rate:.6,noClip:w.syl.length>1}));
  document.getElementById("ex").onclick=()=>{ const p=speak(w.ex), g=speechGen; p.then(()=>{ if(g===speechGen) ruSay(w.exru); }); };
  document.getElementById("wr").onclick=()=>go(writeScreen,{text:w.en,label:w.en,sub:w.ru,e:w.e,say:()=>speak(w.en),next:null});
  document.getElementById("prev").onclick=()=>{ if(k>0){nav.pop();go(study,g,i,k-1);} };
  document.getElementById("next").onclick=()=>{
    if(k<t.words.length-1){ nav.pop(); go(study,g,i,k+1); } else if(LESSON){ lessonNext(); } else { back(); }
  };
  later(()=>speak(w.en).then(()=>ruSay(w.ru)),250);
}

/* ---------- три викторины ---------- */
function quiz(g,i,mode){
  curScreen="quiz";
  const t=getTopic(g,i);
  const pool=DATA[g].flatMap(x=>x.words);
  const qs=shuffle(t.words).slice(0,Math.min(8,t.words.length));
  const titles={listen:"Послушай и выбери",translate:"Переведи",spell:"Собери слово"};
  let n=0, score=0, locked=false;
  function distractors(w){
    const same=t.words.filter(x=>x!==w); const more=pool.filter(x=>x.en!==w.en&&!same.includes(x));
    const seen=new Set([mode==="listen"?w.ru:w.en]);
    return shuffle(same).concat(shuffle(more)).filter(x=>{const k=mode==="listen"?x.ru:x.en;if(seen.has(k))return false;seen.add(k);return true;}).slice(0,3);
  }
  function show(){
    locked=false;
    if(n>=qs.length) return finish();
    const w=qs[n];
    const prog=`<div class="progress"><i style="width:${n/qs.length*100}%"></i></div>`;
    if(mode==="listen"){
      const opts=shuffle([w,...distractors(w)]);
      $app.innerHTML=`${header(titles[mode])}${prog}<div class="q">
        <div class="prompt">Нажми 🔊 и выбери правильный ответ</div>
        <button class="btn primary" id="rep" style="font-size:28px;padding:18px 34px">🔊</button>
        <div class="opts">${opts.map((o,j)=>`<button class="opt" data-j="${j}"><span class="e">${o.e}</span>${o.ru}</button>`).join("")}</div></div>`;
      bindBack();
      document.getElementById("rep").onclick=()=>speak(w.en);
      $app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>answer(b,opts[+b.dataset.j]===w,w,opts));
      later(()=>speak(w.en),250);
    } else if(mode==="translate"){
      const opts=shuffle([w,...distractors(w)]);
      $app.innerHTML=`${header(titles[mode])}${prog}<div class="q">
        <div class="prompt">Как это по-английски?</div>
        <div class="big bounce">${w.e}</div><div class="qw" style="color:var(--blue-d)">${w.ru}</div>
        <div class="opts">${opts.map((o,j)=>`<button class="opt" data-j="${j}">${o.en}</button>`).join("")}</div></div>`;
      bindBack();
      $app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>answer(b,opts[+b.dataset.j]===w,w,opts));
      later(()=>ruSay(w.ru),250);
    } else spellRound(w,prog);
  }
  function answer(btn,ok,w,opts){
    if(locked) return; locked=true;
    btn.classList.add(ok?"ok":"bad");
    if(!ok) [...$app.querySelectorAll(".opt")].forEach((b,j)=>{ if(opts[j]===w) b.classList.add("ok"); });
    if(ok){ score++; sfx.ok(); noteOk(w); } else miss(w);
    afterSpeech(speak(w.en).then(()=>ok?praise():null), ok?1100:1900, ()=>{n++;show();});
  }
  function spellRound(w,prog){
    const display=[...w.en.toLowerCase()], letters=display.filter(c=>/^[a-z]$/.test(c));
    const slotMarkup=(shown,reveal=false)=>{let k=0;return display.map(c=>/^[a-z]$/.test(c)?`<div class="slot" data-p="${k}" ${reveal?'style="color:var(--red)"':''}>${shown[k++]||""}</div>`:`<span class="slotSep">${c===" "?"&nbsp;":c}</span>`).join("");};
    let tiles=shuffle(letters.map((c,idx)=>({c,idx}))); let attempt=[];
    $app.innerHTML=`${header(titles.spell)}${prog}<div class="q">
      <div class="big bounce">${w.e}</div><div class="qw" style="color:var(--blue-d)">${w.ru}</div>
      <div style="margin:8px 0"><button class="btn primary" id="rep">🔊 Слушать</button></div>
      <div class="slots" id="slots"></div><div class="tiles dock" id="tiles"></div>
      <div class="row" style="margin-top:16px"><button class="btn" id="clr">↺ Заново</button><button class="btn" id="skip">Пропустить</button></div></div>`;
    bindBack(); dockPad("tiles");
    const slots=document.getElementById("slots"), tl=document.getElementById("tiles");
    function draw(){
      dockPad("tiles");
      slots.innerHTML=slotMarkup(attempt.map(x=>x.c));
      tl.innerHTML=tiles.map((x,j)=>`<button class="tile ${attempt.includes(x)?"used":""}" data-j="${j}">${x.c}</button>`).join("");
      slots.querySelectorAll(".slot").forEach(s=>s.onclick=()=>{ const p=+s.dataset.p; if(attempt[p]&&!locked){attempt.splice(p,1);draw();} });
      tl.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{
        if(locked) return; const x=tiles[+b.dataset.j]; attempt.push(x);
        speak(LETTER_NAME[x.c]||x.c,{rate:.9}); draw(); check();
      });
    }
    function check(){
      if(attempt.length<letters.length) return;
      const ok=attempt.map(x=>x.c).join("")===letters.join("");
      if(ok){ locked=true; score++; sfx.ok(); slots.querySelectorAll(".slot").forEach(s=>s.style.color="var(--green)"); afterSpeech(speak(w.en).then(praise),1500,()=>{n++;show();}); }
      else { miss(w); slots.classList.add("shake"); setTimeout(()=>{slots.classList.remove("shake");attempt=[];draw();},450); }
    }
    document.getElementById("rep").onclick=()=>speak(w.en);
    document.getElementById("clr").onclick=()=>{ if(!locked){attempt=[];draw();} };
    document.getElementById("skip").onclick=()=>{
      if(locked) return; locked=true;
      slots.innerHTML=slotMarkup(letters,true);
      afterSpeech(speak(w.en),1800,()=>{n++;show();});
    };
    draw(); later(()=>speak(w.en),250);
  }
  function finish(){
    resultScreen({t,score,total:qs.length,stars:starsFor(score,qs.length),title:"Результат",again:()=>{nav.pop();go(quiz,g,i,mode);}});
  }
  show();
}

/* ============ ПРОПИСИ ============ */
function hwMenu(){
  curScreen="hw";
  $app.innerHTML=`${header("✍️ Прописи")}
  <div class="hero"><div class="logo bounce">✏️</div><p>Смотри, как пишется, и обводи пальцем или мышкой.<br>Строчные и ЗАГЛАВНЫЕ буквы, цифры и целые слова.</p></div>
  <div class="grades">
    <button class="grade g2" id="hl"><span class="n">Aa</span><span>Буквы<small>26 букв: заглавная и строчная</small></span></button>
    <button class="grade g3" id="hd"><span class="n">123</span><span>Цифры<small>от 0 до 10</small></span></button>
    <button class="grade g4" id="hww"><span class="n">abc</span><span>Слова<small>все слова 2–4 классов</small></span></button>
  </div>
  <div class="note">Прописной шрифт берётся из системы (в Windows — Segoe Script или Ink Free).</div>`;
  bindBack();
  document.getElementById("hl").onclick=()=>go(hwLetters);
  document.getElementById("hd").onclick=()=>go(hwDigits);
  document.getElementById("hww").onclick=()=>go(hwWords,2);
}
function hwGrid(title,items,mk){
  curScreen="hwgrid";
  $app.innerHTML=`${header(title)}<div class="hwgrid">${items.map((it,k)=>{
    const st=store.hw[it.text]||0;
    return `<button class="hwbtn" data-k="${k}"><span style="font-family:${HAND_FONT}">${it.text}</span><small>${st?starStr(st):""}</small></button>`;}).join("")}</div>`;
  bindBack();
  $app.querySelectorAll(".hwbtn").forEach(b=>b.onclick=()=>go(writeScreen,items[+b.dataset.k],items,+b.dataset.k));
}
function hwLetters(){
  const items=ALPHABET.map(([L,word,e])=>({text:L+L.toLowerCase(),label:"Буква "+L+L.toLowerCase(),sub:L+" — "+word,e,
    say:()=>speak(LETTER_NAME[L.toLowerCase()]).then(()=>speak(word,{queue:true}))}));
  hwGrid("Буквы",items);
}
function hwDigits(){
  const items=DIGITS.map(([d,w,e,ru])=>({text:d,label:"Цифра "+d,sub:w+" — "+ru,e,say:()=>speak(w)}));
  hwGrid("Цифры",items);
}
function hwWords(g,module="all"){
  curScreen="hwwords";
  $app.innerHTML=`${header("Слова")}
  <div class="row" style="margin:6px 0">${[2,3,4].map(x=>`<button class="btn ${x===g?"primary":""}" data-g="${x}">${x} класс</button>`).join("")}</div>
  ${g===2?`<label class="spotFilter">Раздел Spotlight <select id="hwModule"><option value="all">Все разделы</option>${SPOTLIGHT_MODULES.map(([id,title])=>`<option value="${id}" ${module===id?"selected":""}>${title}</option>`).join("")}</select></label>`:""}
  ${DATA[g].map((t,ti)=>g===2&&module!=="all"&&t.module!==module?"":`<div class="sec">${t.emoji} ${t.title}</div><div class="hwgrid words">${t.words.map((w,k)=>`<button class="hwbtn" data-t="${ti}" data-k="${k}"><span style="font-family:${HAND_FONT}">${w.en}</span><small>${starStr(store.hw[w.en]||0)}</small></button>`).join("")}</div>`).join("")}`;
  bindBack();
  $app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{nav.pop();go(hwWords,+b.dataset.g);});
  const filter=document.getElementById("hwModule");
  if(filter)filter.onchange=()=>{nav.pop();go(hwWords,2,filter.value);};
  $app.querySelectorAll(".hwbtn").forEach(b=>b.onclick=()=>{
    const list=DATA[g][+b.dataset.t].words.map(w=>({text:w.en,label:w.en,sub:w.ru,e:w.e,say:()=>speak(w.en)}));
    go(writeScreen,list[+b.dataset.k],list,+b.dataset.k);
  });
}

/* ПРОПИСИ: контуры букв по школьной печатной прописи (Zaner-Bloser):
   все буквы, кроме e и d, пишутся сверху; вертикали — вниз, горизонтали — слева направо,
   круги — «назад» (против часовой), кроме b, p, h, n, r, m — «вперёд». Единицы: низ строки=0, строчная=1, заглавная=2, хвост=-1 */
const HW=(()=>{
  const R=Math.PI/180;
  const L=(x0,y0,x1,y1)=>[[x0,y0],[x1,y1]];
  const A=(cx,cy,rx,ry,a0,a1)=>{const n=Math.max(3,Math.ceil(Math.abs(a1-a0)/6)),o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*R;o.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]);}return o;};
  const P=(...q)=>[].concat(...q);
  const G={};
  const def=(ch,w,...s)=>{G[ch]={w,s};};
  // строчные
  def("a",1,A(.5,.5,.5,.5,60,420),L(1,1,1,0));
  def("b",1,L(0,2,0,0),A(.5,.5,.5,.5,180,-180));
  def("c",1,A(.55,.5,.55,.5,45,315));
  def("d",1,A(.5,.5,.5,.5,60,420),L(1,2,1,0));
  def("e",1,P(L(0,.5,1,.5),A(.5,.5,.5,.5,0,315)));
  def("f",.8,P(A(.7,1.6,.4,.4,20,180),L(.3,1.6,.3,0)),L(0,1,.7,1));
  def("g",1,A(.5,.5,.5,.5,60,420),P(L(1,1,1,-.45),A(.5,-.45,.5,.5,0,-160)));
  def("h",1,L(0,2,0,0),P(A(.5,.5,.5,.5,180,0),L(1,.5,1,0)));
  def("i",.2,L(.1,1,.1,0),[[.1,1.5]]);
  def("j",.5,P(L(.3,1,.3,-.45),A(-.1,-.45,.4,.5,0,-160)),[[.3,1.5]]);
  def("k",1,L(0,2,0,0),L(.9,1,0,.4),L(.3,.65,.95,0));
  def("l",.2,L(.1,2,.1,0));
  def("m",1.4,L(0,1,0,0),P(A(.35,.65,.35,.35,180,0),L(.7,.65,.7,0)),P(A(1.05,.65,.35,.35,180,0),L(1.4,.65,1.4,0)));
  def("n",1,L(0,1,0,0),P(A(.5,.5,.5,.5,180,0),L(1,.5,1,0)));
  def("o",1,A(.5,.5,.5,.5,90,450));
  def("p",1,L(0,1,0,-1),A(.5,.5,.5,.5,180,-180));
  def("q",1,A(.5,.5,.5,.5,60,420),L(1,1,1,-1));
  def("r",.7,L(0,1,0,0),A(.5,.5,.5,.5,180,55));
  def("s",.9,P(A(.45,.75,.45,.25,25,270),A(.45,.25,.45,.25,90,-155)));
  def("t",.7,L(.3,1.75,.3,0),L(0,1,.65,1));
  def("u",1,P(L(0,1,0,.5),A(.5,.5,.5,.5,180,360)),L(1,1,1,0));
  def("v",1,L(0,1,.5,0).concat(L(.5,0,1,1).slice(1)));
  def("w",1.4,[[0,1],[.35,0],[.7,1],[1.05,0],[1.4,1]]);
  def("x",1,L(0,1,1,0),L(1,1,0,0));
  def("y",1,L(0,1,.5,0),L(1,1,.25,-1));
  def("z",1,[[0,1],[1,1],[0,0],[1,0]]);
  // заглавные
  def("A",1.5,L(.75,2,0,0),L(.75,2,1.5,0),L(.3,.8,1.2,.8));
  const bowl=(x,yt,yb,rx)=>A(x,(yt+yb)/2,rx,(yt-yb)/2,90,-90);
  def("B",1.2,L(0,2,0,0),P(L(0,2,.6,2),bowl(.6,2,1,.55),L(.6,1,0,1)),P(L(0,1,.65,1),bowl(.65,1,0,.6),L(.65,0,0,0)));
  def("C",1.6,A(.8,1,.8,1,40,320));
  def("D",1.4,L(0,2,0,0),P(L(0,2,.6,2),A(.6,1,.8,1,90,-90),L(.6,0,0,0)));
  def("E",1.1,L(0,2,0,0),L(0,2,1.1,2),L(0,1,.9,1),L(0,0,1.1,0));
  def("F",1.1,L(0,2,0,0),L(0,2,1.1,2),L(0,1,.9,1));
  def("G",1.6,A(.8,1,.8,1,40,360),L(.9,1,1.6,1));
  def("H",1.3,L(0,2,0,0),L(1.3,2,1.3,0),L(0,1,1.3,1));
  def("I",.8,L(.4,2,.4,0),L(0,2,.8,2),L(0,0,.8,0));
  def("J",1,P(L(.9,2,.9,.5),A(.45,.5,.45,.45,0,-180)));
  def("K",1.3,L(0,2,0,0),L(1.2,2,0,1),L(.35,1.3,1.3,0));
  def("L",1,P(L(0,2,0,0),L(0,0,1,0)));
  def("M",1.5,L(0,2,0,0),[[0,2],[.75,0],[1.5,2]],L(1.5,2,1.5,0));
  def("N",1.3,L(0,2,0,0),[[0,2],[1.3,0],[1.3,2]]);
  def("O",1.6,A(.8,1,.8,1,90,450));
  def("P",1.2,L(0,2,0,0),P(L(0,2,.6,2),bowl(.6,2,.95,.6),L(.6,.95,0,.95)));
  def("Q",1.6,A(.8,1,.8,1,90,450),L(.9,.5,1.6,-.2));
  def("R",1.3,L(0,2,0,0),P(L(0,2,.6,2),bowl(.6,2,.95,.6),L(.6,.95,0,.95)),L(.6,.95,1.3,0));
  def("S",1.4,P(A(.7,1.5,.7,.5,25,270),A(.7,.5,.7,.5,90,-155)));
  def("T",1.4,L(.7,2,.7,0),L(0,2,1.4,2));
  def("U",1.2,P(L(0,2,0,.7),A(.6,.7,.6,.7,180,360),L(1.2,.7,1.2,2)));
  def("V",1.4,[[0,2],[.7,0],[1.4,2]]);
  def("W",1.8,[[0,2],[.45,0],[.9,1.6],[1.35,0],[1.8,2]]);
  def("X",1.3,L(0,2,1.3,0),L(1.3,2,0,0));
  def("Y",1.4,L(0,2,.7,1),P(L(1.4,2,.7,1),L(.7,1,.7,0)));
  def("Z",1.2,[[0,2],[1.2,2],[0,0],[1.2,0]]);
  // цифры
  def("0",1.2,A(.6,1,.6,1,90,450));
  def("1",.8,[[0,1.6],[.5,2],[.5,0]]);
  def("2",1.2,P(A(.6,1.4,.6,.6,165,-40),L(1.0,1.0,0,0),L(0,0,1.2,0)));
  def("3",1.2,P(A(.6,1.5,.55,.5,150,-90),A(.6,.55,.6,.55,90,-150)));
  def("4",1.2,[[.9,2],[0,.6],[1.2,.6]],L(.9,2,.9,0));
  def("5",1.2,P(L(.2,2,.1,1.1),A(.55,.6,.6,.6,130,-150)),L(.2,2,1,2));
  def("6",1.2,P(A(1.3,1,1.3,1,100,180),L(0,1,0,.6),A(.6,.6,.6,.6,180,540)));
  def("7",1.2,[[0,2],[1.2,2],[.4,0]]);
  def("8",1.2,P(A(.6,1.5,.55,.5,45,270),A(.6,.5,.65,.5,90,-270),A(.6,1.5,.55,.5,270,405)));
  def("9",1.2,A(.6,1.4,.6,.6,60,420),L(1.2,1.4,1.2,0));
  def("-",.7,L(0,.9,.6,.9)); def(".",.2,[[.1,.05]]); def(",",.2,L(.1,.1,0,-.3)); def("'",.2,L(.1,2,.1,1.5)); def("?",1,P(A(.5,1.5,.45,.5,170,-60),L(.5,1,.5,.5)),[[.5,.05]]); def("!",.2,L(.1,2,.1,.5),[[.1,.05]]);
  def(" ",.6);
  return G;
})();

/* раскладка текста: возвращает штрихи в единицах и ширину */
function hwLayout(text){
  const gap=.4; let x=0; const strokes=[];
  for(const ch of text){ const g=HW[ch]; if(!g) continue;
    for(const s of g.s) strokes.push(s.map(p=>[p[0]+x,p[1]]));
    x+=g.w+gap; }
  return {strokes,width:Math.max(.5,x-gap)};
}
const resample=(pts,step)=>{ if(pts.length<2) return pts.map(p=>({x:p[0],y:p[1]}));
  const out=[{x:pts[0][0],y:pts[0][1]}]; let carry=0;
  for(let i=1;i<pts.length;i++){ let [x0,y0]=pts[i-1],[x1,y1]=pts[i]; const d=Math.hypot(x1-x0,y1-y0); let t=step-carry;
    while(t<=d){ out.push({x:x0+(x1-x0)*t/d,y:y0+(y1-y0)*t/d}); t+=step; } carry=d-(t-step); }
  const l=pts[pts.length-1]; out.push({x:l[0],y:l[1]}); return out; };

function writeScreen(it,list,idx,large=false,inkState=null){
  curScreen="write";
  document.body.classList.add("nsc"); onLeave(()=>document.body.classList.remove("nsc"));
  $app.innerHTML=`${header("Пиши красиво")}
  <div class="wscr" id="wscr">
    <div class="hwhead"><span class="e">${it.e||""}</span><b>${it.label}</b><span class="sub" id="turn">${it.sub||""}</span></div>
    <div class="writingLegend"><b>● Начало</b><span>1, 2, 3 — порядок штрихов</span><span>➜ направление</span><div class="writingZoom" id="writingZoom" hidden><button class="btn" id="hwzoom" type="button">Крупнее</button><label id="hwpanwrap" hidden><span>Сдвиг слова</span><input type="range" id="hwpan" min="0" max="100" value="0" aria-label="Сдвиг длинного слова"></label></div></div><div class="canvwrap" id="cw"><canvas id="cg"></canvas><canvas id="cd"></canvas><canvas id="ci"></canvas><div id="hmsg" class="note"></div></div>
    <div class="wbtns">
      <button class="btn orange" id="demo"><i>▶</i><span>Покажи</span></button>
      <button class="btn" id="clr"><i>🧽</i><span>Стереть</span></button>
      <button class="btn green" id="chk"><i>✅</i><span>Проверить</span></button>
      <button class="btn primary" id="hsay"><i>🔊</i><span>Слушать</span></button>
      ${list&&idx<list.length-1?'<button class="btn" id="hnext"><i>→</i><span>Дальше</span></button>':""}
    </div>
  </div>`;
  bindBack();
  const ws=document.getElementById("wscr"), cw=document.getElementById("cw"), cg=document.getElementById("cg"), cd=document.getElementById("cd"), ci=document.getElementById("ci");
  // всё помещается в экран
  ws.style.height=Math.max(150,innerHeight-ws.getBoundingClientRect().top-8)+"px";
  const landscape=window.matchMedia("(orientation: landscape)").matches;
  // Keep the canvas bitmap and touch coordinates aligned with the actual grid cell.
  const viewW=Math.max(1,Math.round(cw.clientWidth)||320), H=Math.max(1,Math.round(cw.clientHeight)||140), dpr=Math.min(2,window.devicePixelRatio||1);
  const lay=hwLayout(it.text), points=lay.strokes.flat();
  // Centre the actual stroke bounds (not a nominal three-unit line with an empty descender).
  // Capitals and short words otherwise appear about half a letter too high.
  const minX=points.length?Math.min(...points.map(p=>p[0])):0;
  const maxX=points.length?Math.max(...points.map(p=>p[0])):lay.width;
  const minY=points.length?Math.min(...points.map(p=>p[1])):0;
  const maxY=points.length?Math.max(...points.map(p=>p[1])):2;
  const spanX=Math.max(.5,maxX-minX), spanY=Math.max(.5,maxY-minY);
  const heightScale=Math.min(H*(landscape ? .30 : .27),H*.90/spanY);
  // Fit the full word by default. On landscape, an optional wider scrollable sheet
  // lets long words use the letter height of short words without chopping the word.
  const idealW=Math.ceil(spanX*heightScale/.93);
  const zoomPossible=landscape&&idealW>viewW+24;
  large=!!(large&&zoomPossible);
  const W=large?Math.max(viewW,Math.min(1800,idealW)):viewW;
  const u=Math.min(heightScale,W*(landscape ? .93 : .88)/spanX), h=u, fs=u/.48;
  const base=Math.round(H/2+(minY+maxY)*u/2), left=(W-(minX+maxX)*u)/2;
  const zoomBox=document.getElementById("writingZoom"),zoomBtn=document.getElementById("hwzoom"),panWrap=document.getElementById("hwpanwrap"),pan=document.getElementById("hwpan");
  zoomBox.hidden=!zoomPossible;panWrap.hidden=!large;
  zoomBtn.textContent=large?"Целое слово":"Крупнее";
  zoomBtn.setAttribute("aria-pressed",String(large));
  pan.max=String(Math.max(0,W-viewW));
  if(u<H*.3-1&&innerHeight>innerWidth&&u<46) document.getElementById("turn").textContent="↻ Поверни телефон боком — буквы крупнее";
  const wasWidth=innerWidth, wasHeight=innerHeight;
  const redraw=(zoom)=>{const previous={canvas:ci,W,H,u,left,base};stopSpeak();runCleanups();writeScreen(it,list,idx,zoom,previous);};
  const onTurn=()=>{ if(landscape!==window.matchMedia("(orientation: landscape)").matches||Math.abs(innerWidth-wasWidth)>60||Math.abs(innerHeight-wasHeight)>60) redraw(large); };
  addEventListener("resize",onTurn); onLeave(()=>removeEventListener("resize",onTurn));
  [cg,cd,ci].forEach(c=>{c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.style.width=W+"px";c.style.height=H+"px";c.getContext("2d").setTransform(dpr,0,0,dpr,0,0);});
  const toPx=p=>({x:left+p[0]*u,y:base-p[1]*u});
  const strokes=lay.strokes.map(s=>resample(s.map(p=>[p[0],p[1]]),.04).map(p=>toPx([p.x,p.y])));
  const labelRadius=Math.max(6,Math.min(10,u*.085)), labelMarks=[];
  for(let i=0;i<strokes.length;i++){
    const st=strokes[i][0],r=labelRadius;
    const candidates=[[-1.3,-1.35],[1.3,-1.35],[-1.45,1.35],[1.45,1.35],[-2.7,-1.2],[2.7,-1.2],[0,-2.8],[0,2.8]];
    const tryPos=candidates.map(([dx,dy])=>({x:Math.max(r+2,Math.min(W-r-2,st.x+dx*r)),y:Math.max(r+2,Math.min(H-r-2,st.y+dy*r))}));
    const pick=tryPos.find(p=>labelMarks.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>r*1.9))||tryPos[i%tryPos.length];labelMarks.push(pick);
  }
  const gw=u*.24;                       // ширина «дорожки», по которой надо вести карандаш
  const trace=(x,wid,pre)=>{ x.lineCap="round"; x.lineJoin="round"; x.lineWidth=wid; for(const s of strokes){ x.beginPath(); x.moveTo(s[0].x,s[0].y); for(let i=1;i<s.length;i++) x.lineTo(s[i].x,s[i].y); if(s.length===1) x.lineTo(s[0].x+.1,s[0].y); x.stroke(); } };
  // разлинованная строка + буква-дорожка (пунктир по центру) + точки начала
  (function drawGuide(){
    const x=cg.getContext("2d"); x.clearRect(0,0,W,H);
    x.strokeStyle="#ffd0e0"; x.lineWidth=1;
    for(let sx=-H;sx<W;sx+=h*.9){ x.beginPath(); x.moveTo(sx,H); x.lineTo(sx+H*.27,0); x.stroke(); }
    const line=(y,col,dash)=>{x.beginPath();x.setLineDash(dash||[]);x.strokeStyle=col;x.lineWidth=dash?1.2:1.6;x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.setLineDash([]);};
    line(base-2*h,"#b9c0ff"); line(base-h,"#8d95ff",[6,6]); line(base,"#5b6cff"); line(base+h,"#b9c0ff");
    x.strokeStyle="#e6e8ff"; trace(x,gw);
    x.setLineDash([Math.max(3,u*.07),Math.max(5,u*.1)]); x.strokeStyle="#7a84ff"; trace(x,Math.max(1.5,u*.03)); x.setLineDash([]);
    strokes.forEach((s,i)=>{
      const start=s[0], r=Math.max(6,Math.min(10,u*.085));x.fillStyle="#198653";x.beginPath();x.arc(start.x,start.y,Math.max(3.5,u*.045),0,7);x.fill();
      const nx=labelMarks[i].x,ny=labelMarks[i].y;
      x.fillStyle="#f6ad50";x.beginPath();x.arc(nx,ny,r*.9,0,7);x.fill();x.fillStyle="#513418";x.textAlign="center";x.textBaseline="middle";x.font=`800 ${Math.max(9,r*1.06)}px sans-serif`;x.fillText(i+1,nx,ny);
      if(s.length>2){const k=Math.max(1,Math.round(s.length*.28)), p=s[Math.min(k,s.length-1)], prev=s[Math.max(0,k-1)];const a=Math.atan2(p.y-prev.y,p.x-prev.x), l=Math.max(5,Math.min(13,u*.12));x.strokeStyle="#198653";x.lineWidth=Math.max(1.5,u*.022);x.beginPath();x.moveTo(p.x-l*Math.cos(a-.55),p.y-l*Math.sin(a-.55));x.lineTo(p.x,p.y);x.lineTo(p.x-l*Math.cos(a+.55),p.y-l*Math.sin(a+.55));x.stroke();}
    });
  })();
  // рисование пальцем / мышью — тонкий стержень
  const ix=ci.getContext("2d"); let drawing=false,last=null;
  if(inkState&&inkState.canvas&&inkState.u>0){
    const ratio=u/inkState.u;
    ix.drawImage(inkState.canvas,left-inkState.left*ratio,base-inkState.base*ratio,inkState.W*ratio,inkState.H*ratio);
  }
  const setPan=value=>{
    if(!large)return;
    const next=Math.max(0,Math.min(W-viewW,Math.round(value)));
    cw.scrollLeft=next;pan.value=String(cw.scrollLeft);
    const note=document.getElementById("hmsg");note.style.left=(cw.scrollLeft+12)+"px";note.style.right="auto";note.style.width=Math.max(20,viewW-24)+"px";
  };
  zoomBtn.onclick=()=>redraw(!large);
  const pos=e=>{const r=ci.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};};
  ix.lineCap="round"; ix.lineJoin="round"; ix.strokeStyle="#ff5c8a"; ix.lineWidth=Math.max(2.5,u*.07);
  ci.addEventListener("pointerdown",e=>{drawing=true;last=pos(e);ci.setPointerCapture(e.pointerId);ix.beginPath();ix.arc(last.x,last.y,ix.lineWidth/2,0,7);ix.fillStyle="#ff5c8a";ix.fill();e.preventDefault();});
  ci.addEventListener("pointermove",e=>{if(!drawing)return;const p=pos(e);ix.beginPath();ix.moveTo(last.x,last.y);ix.lineTo(p.x,p.y);ix.stroke();last=p;e.preventDefault();});
  const up=()=>{drawing=false;}; ci.addEventListener("pointerup",up); ci.addEventListener("pointercancel",up);
  const msg=(t,cls)=>{const m=document.getElementById("hmsg");m.style.display="block";m.textContent=t;m.className="note "+(cls||"");};
  // «Покажи»: карандаш пишет букву штрих за штрихом в правильном порядке и направлении
  let demoToken=0;
  pan.oninput=()=>{demoToken++;cd.getContext("2d").clearRect(0,0,W,H);setPan(Number(pan.value));};
  if(large)setPan(0);
  async function demo(){
    const my=++demoToken, x=cd.getContext("2d");
    x.clearRect(0,0,W,H);
    if(!strokes.length) return;
    const lens=strokes.map(s=>{let l=0; for(let i=1;i<s.length;i++) l+=Math.hypot(s[i].x-s[i-1].x,s[i].y-s[i-1].y); return l;});
    const speed=Math.max(90,u*1.9), lw=Math.max(2.5,u*.09), r=Math.max(9,u*.13);
    const many=strokes.length>1;
    const draw=(k,frac)=>{
      x.clearRect(0,0,W,H); x.lineCap="round"; x.lineJoin="round";
      let tip=null;
      for(let q=0;q<=k;q++){
        const s=strokes[q], n=q<k?s.length:Math.max(1,Math.round(s.length*frac));
        x.strokeStyle="#3b2f9e"; x.lineWidth=lw; x.beginPath(); x.moveTo(s[0].x,s[0].y);
        for(let i=1;i<n;i++) x.lineTo(s[i].x,s[i].y);
        if(s.length===1) x.lineTo(s[0].x+.1,s[0].y); x.stroke();
        if(q===k) tip=s[n-1];
      }
      if(many) for(let q=0;q<=k;q++){ const s=strokes[q];
        x.fillStyle="#ff9f43"; x.beginPath(); x.arc(labelMarks[q].x,labelMarks[q].y,labelRadius*.9,0,7); x.fill();
        x.fillStyle="#fff"; x.font=`800 ${r*1.1}px sans-serif`; x.textAlign="center"; x.textBaseline="middle"; x.fillText(q+1,labelMarks[q].x,labelMarks[q].y); }
      if(tip&&large){if(tip.x>cw.scrollLeft+viewW*.80||tip.x<cw.scrollLeft+viewW*.08)setPan(tip.x-viewW*.35);}
      if(tip){ x.font=`${Math.max(24,u*.5)}px sans-serif`; x.textAlign="left"; x.textBaseline="bottom"; x.fillStyle="#000"; x.fillText("✏️",tip.x-2,tip.y+4); }
    };
    for(let k=0;k<strokes.length;k++){
      const dur=Math.max(350,lens[k]/speed*1000), t0=performance.now();
      await new Promise(res=>{(function frame(now){
        if(my!==demoToken) return res();
        const f=Math.min(1,(now-t0)/dur); draw(k,f);
        if(f<1) requestAnimationFrame(frame); else res();
      })(t0);});
      if(my!==demoToken) return;
      await sleep(260); if(my!==demoToken) return;
    }
    await sleep(1800); if(my===demoToken){x.clearRect(0,0,W,H);if(large)setPan(0);}
  }
  // проверка: след должен лежать вдоль дорожки и покрывать её
  function check(){
    const w=ci.width,hh=ci.height;
    const ink=ix.getImageData(0,0,w,hh).data;
    const dc=document.createElement("canvas");dc.width=w;dc.height=hh;const dx=dc.getContext("2d"), rr=gw/2*dpr;
    for(let k=0;k<12;k++){const an=k*Math.PI/6; dx.drawImage(ci,Math.cos(an)*rr,Math.sin(an)*rr);} dx.drawImage(ci,0,0);
    const dil=dx.getImageData(0,0,w,hh).data;
    const mk=wid=>{const c=document.createElement("canvas");c.width=w;c.height=hh;const m=c.getContext("2d");m.setTransform(dpr,0,0,dpr,0,0);m.strokeStyle="#000";trace(m,wid);return m.getImageData(0,0,w,hh).data;};
    const thin=mk(gw), thick=mk(gw+u*.7);
    let inkN=0,outN=0,glyphN=0,cov=0;
    for(let p=3;p<ink.length;p+=4){
      const a=ink[p]>40, g=thin[p]>100, tk=thick[p]>100;
      if(a){inkN++; if(!tk) outN++;}
      if(g){glyphN++; if(dil[p]>40) cov++;}
    }
    if(inkN<40) return msg("Сначала напиши — веди карандаш по пунктиру ✏️");
    const c=cov/Math.max(1,glyphN), o=outN/inkN;
    const st=(c>=.75&&o<=.2)?3:(c>=.6&&o<=.3)?2:(c>=.45&&o<=.45)?1:0;
    if(st>0){
      if(st>(store.hw[it.text]||0)){store.hw[it.text]=st;save();}
      sfx.win(); if(st>=2) confetti(60);
      msg(`${"⭐".repeat(st)} ${st===3?"Очень красиво!":st===2?"Хорошо получилось!":"Неплохо, можно ещё аккуратнее."}`,"okmsg");
      praise();
    } else {
      sfx.bad(); msg(c<.45?"Обведи всю букву по пунктиру — часть осталась пустой.":"Старайся не выходить за линии. Попробуй ещё раз!");
      ruSay("Попробуй ещё раз!");
    }
  }
  document.getElementById("demo").onclick=()=>{demo();};
  document.getElementById("clr").onclick=()=>{ix.save();ix.setTransform(1,0,0,1,0,0);ix.clearRect(0,0,ci.width,ci.height);ix.restore();document.getElementById("hmsg").style.display="none";};
  document.getElementById("chk").onclick=check;
  document.getElementById("hsay").onclick=()=>it.say&&it.say();
  const nx=document.getElementById("hnext"); if(nx) nx.onclick=()=>{nav.pop();go(writeScreen,list[idx+1],list,idx+1);};
  onLeave(()=>{demoToken++;});
  if(!inkState)later(()=>{ if(it.say) it.say(); demo(); },300);
}

/* ============ ИГРЫ ============ */

/* 1. Найди пару (мемори): картинка ↔ английское слово */
function gMemory(g,i){
  curScreen="game";
  const t=getTopic(g,i), ws=poolFor(g,i,6).slice(0,6);
  const cards=shuffle(ws.flatMap(w=>[{w,type:"pic"},{w,type:"word"}]));
  let first=null,lock=false,moves=0,found=0;
  $app.innerHTML=`${header("🃏 Найди пару")}
  <div class="prompt center">Переворачивай карточки: найди картинку и её слово</div>
  <div class="memgrid">${cards.map((c,k)=>`<button class="mcard" data-k="${k}"><div class="inner"><div class="face front">❓</div><div class="face back ${c.type}">${c.type==="pic"?`<span class="mpic">${c.w.e}</span>`:`<span class="mword">${c.w.en}</span>`}</div></div></button>`).join("")}</div>
  <div class="dots" id="mv">Ходов: 0</div>`;
  bindBack(); ruSay("Найди пару!");
  const els=[...document.querySelectorAll(".mcard")];
  els.forEach((el,k)=>el.onclick=async()=>{
    if(lock||el.classList.contains("flipped")||el.classList.contains("done")) return;
    el.classList.add("flipped"); sfx.flip(); speak(cards[k].w.en);
    if(first===null){ first=k; return; }
    moves++; document.getElementById("mv").textContent="Ходов: "+moves;
    const a=first; first=null; lock=true;
    if(cards[a].w===cards[k].w && cards[a].type!==cards[k].type){
      await sleep(600); els[a].classList.add("done"); el.classList.add("done"); sfx.ok(); found++; lock=false;
      if(found===ws.length){ const my=screenId; await sleep(700); if(my!==screenId) return; resultScreen({t,score:null,stars:moves<=ws.length+3?3:moves<=ws.length*2?2:1,extra:`Ходов: <b>${moves}</b>`,again:()=>{nav.pop();go(gMemory,g,i);}}); }
    } else { await sleep(1000); els[a].classList.remove("flipped"); el.classList.remove("flipped"); miss(); lock=false; }
  });
}

/* 2. Лопни шарик: слышишь слово — лопни шарик с этим словом */
function gBalloons(g,i){
  curScreen="game";
  const t=getTopic(g,i), qs=poolFor(g,i,8).slice(0,8), pool=DATA[g].flatMap(x=>x.words);
  let n=0,score=0,hearts=3,locked=false,firstTry=true;
  const colors=["#ff5c6c","#5b6cff","#2ec27e","#ff9f43","#ff7eb6","#8a5cff"];
  function round(){
    if(n>=qs.length||hearts<=0) return finish();
    locked=false; firstTry=true;
    const w=qs[n]; const opts=shuffle([w,...shuffle(pool.filter(x=>x.en!==w.en)).slice(0,4)]);
    $app.innerHTML=`${header("🎈 Лопни шарик")}<div class="progress"><i style="width:${n/qs.length*100}%"></i></div>
    <div class="hearts">${"❤️".repeat(hearts)}${"🖤".repeat(3-hearts)}</div>
    <div class="center"><button class="btn primary" id="rep">🔊 Слушай слово</button></div>
    <div class="sky">${opts.map((o,k)=>`<button class="balloon" data-k="${k}" style="left:${4+k*19}%;--c:${colors[k%6]};--d:${2.6+k*.35}s;--t:${8+(k%3)*14}%"><span>${o.en}</span></button>`).join("")}</div>`;
    bindBack();
    document.getElementById("rep").onclick=()=>speak(w.en);
    $app.querySelectorAll(".balloon").forEach(b=>b.onclick=()=>{
      if(locked) return; const o=opts[+b.dataset.k];
      if(o===w){ locked=true; if(firstTry){ score++; noteOk(w); } sfx.pop(); b.classList.add("popped"); afterSpeech(speak(w.en).then(praise),1500,()=>{n++;round();}); }
      else { firstTry=false; hearts--; miss(w); b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),400);
        const h=document.querySelector(".hearts"); if(h) h.innerHTML="❤️".repeat(hearts)+"🖤".repeat(3-hearts);
        if(hearts<=0){locked=true;later(finish,800);} }
    });
    later(()=>speak(w.en),500);
  }
  function finish(){ resultScreen({t,score,total:qs.length,stars:starsFor(score,qs.length),again:()=>{nav.pop();go(gBalloons,g,i);}}); }
  round();
}

/* 3. Накорми монстра: перетащи нужную карточку ему в рот */
function gMonster(g,i){
  curScreen="game";
  const t=getTopic(g,i), qs=poolFor(g,i,8).slice(0,8), pool=DATA[g].flatMap(x=>x.words);
  let n=0,score=0,locked=false,mistakes=0;
  function round(){
    if(n>=qs.length) return resultScreen({t,score,total:qs.length,stars:starsFor(score,qs.length),again:()=>{nav.pop();go(gMonster,g,i);}});
    locked=false; mistakes=0;
    const w=qs[n]; const opts=shuffle([w,...shuffle(pool.filter(x=>x.en!==w.en)).slice(0,2)]);
    $app.innerHTML=`${header("👾 Накорми монстра")}<div class="progress"><i style="width:${n/qs.length*100}%"></i></div>
    <div class="stage"><div class="bubble" id="bub">I want <b>${w.en}</b>!</div><div class="monster" id="mon">👾</div></div>
    <div class="center"><button class="btn" id="rep">🔊</button></div>
    <div class="dragrow">${opts.map((o,k)=>`<div class="dcard" data-k="${k}"><span class="e">${o.e}</span><b>${o.en}</b></div>`).join("")}</div>
    <div class="dots">Перетащи карточку монстру в рот (или просто нажми на неё)</div>`;
    bindBack();
    const mon=document.getElementById("mon");
    document.getElementById("rep").onclick=()=>speak("I want "+w.en);
    $app.querySelectorAll(".dcard").forEach(card=>{
      let sx=0,sy=0,drag=false,moved=0;
      card.addEventListener("pointerdown",e=>{if(locked)return;drag=true;moved=0;sx=e.clientX;sy=e.clientY;card.setPointerCapture(e.pointerId);card.classList.add("lift");card.style.transition="none";e.preventDefault();});
      card.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved=Math.max(moved,Math.hypot(dx,dy));card.style.transform=`translate(${dx}px,${dy}px) scale(1.1)`;
        const hit=overlap(card,mon); mon.classList.toggle("open",hit);});
      const end=e=>{ if(!drag)return; drag=false; card.classList.remove("lift"); mon.classList.remove("open");
        const hit=moved<8 || overlap(card,mon);
        card.style.transition="transform .3s cubic-bezier(.3,1.6,.5,1)"; card.style.transform="";
        if(hit) drop(card); };
      card.addEventListener("pointerup",end); card.addEventListener("pointercancel",end);
    });
    function drop(card){
      if(locked) return; const o=opts[+card.dataset.k];
      if(o===w){
        locked=true; if(!mistakes) score++; sfx.ok();
        const a=card.getBoundingClientRect(), b=mon.getBoundingClientRect();
        card.style.transition="transform .4s ease-in, opacity .4s"; card.style.transform=`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.1)`; card.style.opacity=0;
        mon.classList.add("munch"); document.getElementById("bub").innerHTML="Mmm! 😋 "+w.en+"!";
        afterSpeech(speak(w.en).then(praise),1700,()=>{n++;round();});
      } else {
        mistakes++; miss(); mon.classList.add("no"); setTimeout(()=>mon.classList.remove("no"),500);
        card.style.transition="transform .3s"; card.style.transform="";
        document.getElementById("bub").innerHTML="No, no! 🙅 I want <b>"+w.en+"</b>!";
      }
    }
  }
  function overlap(a,b){const r=a.getBoundingClientRect(),m=b.getBoundingClientRect();return !(r.right<m.left+10||r.left>m.right-10||r.bottom<m.top+10||r.top>m.bottom-10);}
  ruSay("Монстр голоден! Перетащи ему нужную карточку.");
  round();
}

/* 4. Бинго: ведущий называет слово — найди его на поле */
function gBingo(g,i){
  curScreen="game";
  const t=getTopic(g,i), ws=poolFor(g,i,9).slice(0,9);
  const calls=shuffle(ws); let n=0,mistakes=0,locked=false; const marked=new Set();
  const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  $app.innerHTML=`${header("🎯 Бинго")}
  <div class="prompt center">Слушай слово и нажимай его на поле. Собери линию из трёх!</div>
  <div class="center"><button class="btn primary" id="rep" style="font-size:22px">🔊 Слушай!</button></div>
  <div class="bingo">${ws.map((w,k)=>`<button class="bcell" data-k="${k}"><span class="e">${w.e}</span><b>${w.en}</b></button>`).join("")}</div>`;
  bindBack(); ruSay("Бинго! Слушай и нажимай.");
  const cells=[...document.querySelectorAll(".bcell")];
  const say=()=>speak(calls[n].en);
  document.getElementById("rep").onclick=say; later(say,900);
  cells.forEach((c,k)=>c.onclick=async()=>{
    if(locked||marked.has(k)) return;
    if(ws[k]===calls[n]){
      marked.add(k); c.classList.add("stamp"); sfx.pop(); n++;
      const line=LINES.find(l=>l.every(x=>marked.has(x)));
      if(line){ locked=true; line.forEach(x=>cells[x].classList.add("win")); const my=screenId; await sleep(900); if(my!==screenId) return;
        const s=mistakes===0?3:mistakes<=2?2:1; resultScreen({t,score:null,stars:s,extra:`Ошибок: <b>${mistakes}</b>`,title:"БИНГО!",again:()=>{nav.pop();go(gBingo,g,i);}}); }
      else if(n>=calls.length){ locked=true; resultScreen({t,score:null,stars:2,again:()=>{nav.pop();go(gBingo,g,i);}}); }
      else later(say,600);
    } else { mistakes++; miss(); c.classList.add("shake"); setTimeout(()=>c.classList.remove("shake"),400); }
  });
}

/* 5. Угадай слово (виселица без страшного): буквы с клавиатуры */
function gHangman(g,i){
  curScreen="game";
  const t=getTopic(g,i), qs=poolFor(g,i,5).slice(0,5).map(w=>({...w,key:w.en.toLowerCase()}));
  let n=0,score=0;
  function round(){
    if(n>=qs.length) return resultScreen({t,score,total:qs.length,stars:starsFor(score,qs.length),again:()=>{nav.pop();go(gHangman,g,i);}});
    const w=qs[n]; let hearts=6, guessed=new Set(), hints=0, done=false;
    const letters=[...w.key];letters.filter(c=>!/^[a-z]$/.test(c)).forEach(c=>guessed.add(c));
    $app.innerHTML=`${header("🔡 Угадай слово")}<div class="progress"><i style="width:${n/qs.length*100}%"></i></div>
    <div class="q"><div class="big bounce">${w.e}</div><div class="qw" style="color:var(--blue-d)">${w.ru}</div>
    <div class="hearts" id="hr"></div><div class="slots" id="sl"></div>
    <div class="keys dock" id="ks">${["qwertyuiop","asdfghjkl","zxcvbnm"].map(r=>`<div class="krow">${r.split("").map(c=>`<button class="key" data-c="${c}">${c}</button>`).join("")}</div>`).join("")}</div>
    <div class="row" style="margin-top:12px"><button class="btn" id="hint">💡 Подсказка</button><button class="btn" id="rep">🔊 Слово</button></div></div>`;
    bindBack(); dockPad("ks");
    const draw=()=>{
      document.getElementById("hr").innerHTML="🌸".repeat(hearts)+"🥀".repeat(6-hearts);
      document.getElementById("sl").innerHTML=letters.map(c=>/^[a-z]$/.test(c)?`<div class="slot ${guessed.has(c)?"pop":""}">${guessed.has(c)?c:""}</div>`:`<span class="slotSep">${c===" "?"&nbsp;":c}</span>`).join("");
    };
    function guess(c){
      if(done||guessed.has(c)) return; guessed.add(c);
      const key=document.querySelector(`.key[data-c="${c}"]`); key.disabled=true;
      if(letters.includes(c)){ key.classList.add("ok"); sfx.ok(); speak(LETTER_NAME[c]); }
      else { key.classList.add("bad"); miss(w); hearts--; }
      draw();
      if(letters.every(x=>guessed.has(x))){ done=true; if(hints<2&&hearts>=3) score++; afterSpeech(speak(w.en).then(praise),1700,()=>{n++;round();}); }
      else if(hearts<=0){ done=true; letters.forEach(x=>guessed.add(x)); draw(); document.querySelectorAll(".slot").forEach(s=>s.style.color="var(--red)"); afterSpeech(speak(w.en),2000,()=>{n++;round();}); }
    }
    document.querySelectorAll(".key").forEach(b=>b.onclick=()=>guess(b.dataset.c));
    document.getElementById("hint").onclick=()=>{ const c=letters.find(x=>!guessed.has(x)); if(c){hints++;guess(c);} };
    document.getElementById("rep").onclick=()=>speak(w.en);
    const kd=e=>{ if(/^[a-z]$/i.test(e.key)) guess(e.key.toLowerCase()); };
    document.addEventListener("keydown",kd); onLeave(()=>document.removeEventListener("keydown",kd));
    draw(); later(()=>speak(w.en),300);
  }
  round();
}

/* 6. Гонка с роботом: отвечай быстро, чтобы ракета обогнала робота */
function gRace(g,i){
  curScreen="game";
  const t=getTopic(g,i), pool=DATA[g].flatMap(x=>x.words);
  let me=0,bot=0,errors=0,over=false,w=null,locked=false;
  const topicWords=getTopic(g,i).words;
  $app.innerHTML=`${header("🚀 Гонка с роботом")}
  <div class="track"><div class="lane"><span class="lbl">Ты</span><span class="runner" id="me">🚀</span><span class="finish">🏁</span></div>
  <div class="lane"><span class="lbl">Робот</span><span class="runner" id="bot">🤖</span><span class="finish">🏁</span></div></div>
  <div class="q" id="rq"></div>`;
  bindBack(); ruSay("Отвечай быстро, чтобы обогнать робота!");
  const meEl=document.getElementById("me"), botEl=document.getElementById("bot");
  const place=()=>{meEl.style.left=`calc(${Math.min(me,100)}% * .86 + 40px)`;botEl.style.left=`calc(${Math.min(bot,100)}% * .86 + 40px)`;};
  place();
  const timer=setInterval(()=>{ if(over||document.getElementById("quickSettings").open) return; bot+=6+Math.random()*3; place(); botEl.classList.add("zoom"); setTimeout(()=>botEl.classList.remove("zoom"),400); if(bot>=100) end(false); },3800);
  onLeave(()=>clearInterval(timer));
  function ask(){
    if(over) return; locked=false;
    w=topicWords[Math.floor(Math.random()*topicWords.length)];
    const opts=shuffle([w,...shuffle(pool.filter(x=>x.en!==w.en)).slice(0,3)]);
    document.getElementById("rq").innerHTML=`<div class="prompt">Что ты слышишь?</div><button class="btn primary" id="rep" style="font-size:26px">🔊</button>
      <div class="opts four">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="e big">${o.e}</span>${g===2?`<small class="raceLabel">${o.ru}</small>`:""}</button>`).join("")}</div>`;
    document.getElementById("rep").onclick=()=>speak(w.en);
    document.querySelectorAll("#rq .opt").forEach(b=>b.onclick=()=>{
      if(locked||over) return; locked=true;
      if(opts[+b.dataset.k]===w){ b.classList.add("ok"); sfx.ok(); me+=12; place(); meEl.classList.add("zoom"); setTimeout(()=>meEl.classList.remove("zoom"),400); if(me>=100) return end(true); later(ask,700); }
      else { b.classList.add("bad"); miss(w); errors++; later(ask,900); }
    });
    speak(w.en);
  }
  function end(win){
    if(over) return; over=true; clearInterval(timer);
    const s=win?(errors===0?3:errors<=2?2:1):0;
    resultScreen({t,score:null,stars:s,title:win?"Ты победил!":"Робот быстрее",extra:win?"Твоя ракета первой на финише! 🏁":"Попробуй ещё раз — ты справишься!",again:()=>{nav.pop();go(gRace,g,i);}});
  }
  ask();
}

/* 7. Составь предложение из слов */
function gSentence(g,i){
  curScreen="game";
  const t=getTopic(g,i);
  const pool=shuffle(getTopic(g,i).words.filter(w=>w.ex.split(" ").length>=3));
  const qs=pool.slice(0,6); let n=0,score=0;
  function round(){
    if(n>=qs.length) return resultScreen({t,score,total:qs.length,stars:starsFor(score,qs.length),again:()=>{nav.pop();go(gSentence,g,i);}});
    const w=qs[n], words=w.ex.split(" ");
    let tiles=shuffle(words.map((x,idx)=>({x,idx}))); if(words.length>1 && tiles.every((a,k)=>a.idx===k)) tiles.reverse();
    let ans=[], locked=false, wrong=0;
    $app.innerHTML=`${header("📝 Составь предложение")}<div class="progress"><i style="width:${n/qs.length*100}%"></i></div>
    <div class="q"><div class="big bounce">${w.e}</div><div class="qw small">${w.exru}</div>
    <div class="sline" id="sl"></div><div class="tiles wide" id="tl"></div>
    <div class="row" style="margin-top:14px"><button class="btn" id="rst">↺ Заново</button><button class="btn" id="sy">🔊</button></div></div>`;
    bindBack(); later(()=>ruSay("Составь предложение"),200);
    const draw=()=>{
      document.getElementById("sl").innerHTML=ans.map((a,p)=>`<button class="wtile in" data-p="${p}">${a.x}</button>`).join("")||'<span class="ghost">Нажимай слова по порядку…</span>';
      document.getElementById("tl").innerHTML=tiles.map((a,k)=>`<button class="wtile ${ans.includes(a)?"used":""}" data-k="${k}">${a.x}</button>`).join("");
      document.querySelectorAll("#sl .wtile").forEach(b=>b.onclick=()=>{if(!locked){ans.splice(+b.dataset.p,1);draw();}});
      document.querySelectorAll("#tl .wtile").forEach(b=>b.onclick=()=>{ if(locked)return; const a=tiles[+b.dataset.k]; if(ans.includes(a))return; ans.push(a); speak(a.x.replace(/[.!?,]/g,"")); draw(); if(ans.length===words.length) check(); });
    };
    function check(){
      const ok=ans.map(a=>a.x).join(" ")===w.ex;
      if(ok){ locked=true; if(!wrong) score++; sfx.ok(); document.getElementById("sl").classList.add("good"); afterSpeech(speak(w.ex).then(praise),2200,()=>{n++;round();}); }
      else { wrong++; miss(); const s=document.getElementById("sl"); s.classList.add("shake"); setTimeout(()=>{s.classList.remove("shake");ans=[];draw();},500); }
    }
    document.getElementById("rst").onclick=()=>{if(!locked){ans=[];draw();}};
    document.getElementById("sy").onclick=()=>speak(w.ex);
    draw();
  }
  round();
}

const palettes=[['forest','Тёплый лес','#17443a'],['ocean','Мята','#087c83'],['violet','Сирень','#7352bd'],['coral','Коралл','#bb5149'],['blue','Небо','#376cb9']];
const themes=[['light','☀','Светлая'],['dark','☾','Тёмная'],['glass','◉','Стекло']];
function applyTheme(){
 const t=themes.some(x=>x[0]===store.theme)?store.theme:'light', a=palettes.some(x=>x[0]===store.accent)?store.accent:'forest';
 document.documentElement.dataset.theme=t;document.documentElement.dataset.accent=a;
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--blue').trim();
}
function pickTheme(k){store.theme=k;applyTheme();save();drawSettings()}
function pickAccent(k){store.accent=k;applyTheme();save();drawSettings()}
function drawSettings(){
 modalScreen="settings";const count=Object.keys(NEURAL_RU).length;
 const d=document.getElementById('quickSettings');
 d.innerHTML=`<div class="settingsHead"><h2>⚙ Настройки</h2><button aria-label="Закрыть настройки" onclick="document.getElementById('quickSettings').close()">×</button></div>
 <div class="settingsBody">
 <section class="settingsBlock"><h3>Тема приложения</h3><div class="modeBtns">${themes.map(([id,ic,n])=>`<button class="${store.theme===id?'selected':''}" aria-pressed="${store.theme===id}" onclick="pickTheme('${id}')"><span style="font-size:23px">${ic}</span>${n}</button>`).join('')}</div></section>
 <section class="settingsBlock"><h3>Цвет оформления</h3><div class="swatches">${palettes.map(([id,n,c])=>`<button class="${store.accent===id?'selected':''}" aria-pressed="${store.accent===id}" style="--dot:${c}" onclick="pickAccent('${id}')"><b></b>${n}</button>`).join('')}</div><p>Изменения применяются сразу и сохраняются.</p></section>
 <section class="settingsBlock"><h3>🇬🇧 Английская речь</h3><p>Kokoro — встроенные нейросетевые записи слов, фраз и рассказов. Без интернета.</p><button class="btn block voiceTest" onclick="speak('Hello! Let’s learn English together!')">🔊 Послушать</button>
 <label class="rng">Скорость <b id="speedValue">${store.rate.toFixed(2)}</b><input type="range" min="0.6" max="1.1" step="0.05" value="${store.rate}" oninput="store.rate=+this.value;document.getElementById('speedValue').textContent=store.rate.toFixed(2);save()"></label></section>
 <section class="settingsBlock"><h3>🇷🇺 Русская речь — новый голос</h3><p>${count?('Оксана (Silero) • '+count+' записей: все слова, примеры и основные игровые подсказки.'):'Новые записи ещё не готовы. Русский системный голос отключён.'} Системный синтезатор не используется.</p>
 <button class="btn block voiceTest" onclick="speak('Привет! Давай вместе учить английский!',{lang:'ru',explicit:true})" ${count?'':'disabled'}>🔊 Послушать новый голос</button>
 <label class="chk"><input type="checkbox" ${store.ruOn?'checked':''} onchange="store.ruOn=this.checked;save()"> Озвучивать по-русски перевод и подсказки</label></section>
 <section class="settingsBlock"><h3>Игры и доступность</h3><label class="chk"><input type="checkbox" ${store.sfx?'checked':''} onchange="store.sfx=this.checked;save()"> Звуки в играх</label><label class="chk"><input type="checkbox" ${store.noAnim?'checked':''} onchange="store.noAnim=this.checked;applyAnim();save()"> Уменьшить анимацию</label></section>
 <section class="settingsBlock"><button class="btn block voiceTest" onclick="drawAbout()">ⓘ О приложении и обновления</button></section><p id="prototypeNote">Английский квест • 1.3.0<br>Игры, словарь и прописи на основе English Kids 1.13.0.</p>
 </div>`;
}
function settings(){const d=document.getElementById('quickSettings');drawSettings();if(!d.open)d.showModal();syncBackGuard();}
/* Native build and offline web variant share a version and public release channel. */
const RELEASE_REPO="borizzzru-dot/English-Quest";
const RELEASE_BASE="https://github.com/"+RELEASE_REPO+"/releases";
const RELEASE_API="https://api.github.com/repos/"+RELEASE_REPO+"/releases/latest";
const CURRENT_VERSION="1.3.0";
let nativeSeq=0;let updateState={message:"Проверка ещё не выполнялась.",apk:null,web:null,available:false}, updateChecking=false;
const twelveHours=12*60*60*1000;
function versionParts(tag){const m=/^v?(\d{1,6})\.(\d{1,6})\.(\d{1,6})$/.exec(String(tag));return m?m.slice(1).map(Number):null}
function versionNewer(a,b){for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i]}return false}
function releaseAsset(r,name){
 const a=(Array.isArray(r.assets)?r.assets:[]).find(x=>x.name===name&&x.state==="uploaded"&&Number(x.size)>0);
 const url=RELEASE_BASE+"/download/"+r.tag_name+"/"+name;
 return a&&a.browser_download_url===url?url:null;
}
function paintUpdate(){
 const s=document.getElementById("updateStatus");if(s)s.textContent=updateState.message;
 const button=document.getElementById("nativeUpdateBtn");if(button){button.hidden=!(isAndroid()&&updateState.available);button.disabled=updateChecking;}
 const install=document.getElementById("nativeInstallBtn");if(install){install.hidden=!(isAndroid()&&updateState.ready);install.disabled=updateChecking;}
 const fallback=document.getElementById("nativeReleaseBtn");if(fallback)fallback.hidden=!(isAndroid()&&(updateState.available||updateState.ready));
 const progress=document.getElementById("nativeDownloadProgress");if(progress){progress.hidden=!(isAndroid()&&Number.isFinite(updateState.percent));if(!progress.hidden)progress.value=updateState.percent;}
 for(const [id,url] of [["webUpdate",updateState.web],["androidApk",updateState.apk]]){
  const el=document.getElementById(id);if(el){el.hidden=!url;if(url)el.href=url;else el.removeAttribute("href")}
 }
 const check=document.getElementById("checkUpdateBtn");if(check)check.disabled=updateChecking;
}
async function checkUpdates(force=false){
 if(updateChecking)return;
 const elapsed=Date.now()-Number(store.lastUpdateAttempt||0);
 if(!force&&(!store.autoUpdates||(elapsed>=0&&elapsed<twelveHours)))return;
 store.lastUpdateAttempt=Date.now();save();updateChecking=true;
 updateState={message:"Проверяем обновления…",apk:null,web:null,available:false};paintUpdate();
 if(isAndroid()){try{window.EQNative.postMessage(JSON.stringify({id:"check-"+(++nativeSeq),action:"checkUpdates",force:!!force}));return}catch(e){updateChecking=false;updateState.message="Не удалось запустить проверку.";paintUpdate();return}}
 const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),12000);
 try{
  const response=await fetch(RELEASE_API,{cache:"no-store",credentials:"omit",signal:ctl.signal,headers:{Accept:"application/vnd.github+json"}});
  if(response.status===404)throw new Error("В новом репозитории пока нет опубликованного выпуска.");
  if(response.status===403||response.status===429)throw new Error("GitHub временно ограничил запросы. Попробуйте позже.");
  if(!response.ok)throw new Error("Ошибка сервера: "+response.status);
  const release=await response.json(), v=versionParts(release.tag_name);
  if(!v||release.draft||release.prerelease)throw new Error("Формат опубликованной версии не поддерживается.");
  const newer=versionNewer(v,versionParts(CURRENT_VERSION));
  const zip=newer?releaseAsset(release,"English_Quest_Web_v"+v.join(".")+".zip"):null;
  const apk=releaseAsset(release,"english-quest-kids.apk");
  updateState={message:(newer?(zip?"Доступно обновление сайта "+release.tag_name+".":"Новый выпуск "+release.tag_name+", но совместимого веб-архива нет."):"Установлена актуальная веб-версия ("+CURRENT_VERSION+").")+(apk?" Android-релиз: "+release.tag_name+".":""),apk,web:zip,available:false};
 }catch(e){updateState={message:e.name==="AbortError"?"Истекло время ожидания.":e instanceof TypeError?"Нет доступа к GitHub. Проверьте интернет.":e.message,apk:null,web:null,available:false}}
 finally{clearTimeout(timeout);updateChecking=false;paintUpdate()}
}
/* Native bridge calls this on the local trusted WebView only, with display strings. */
function registerNativeUpdateBridge(){
 if(!isAndroid())return;
 window.EQNative.addEventListener("message",e=>{
  let r;try{r=JSON.parse(e.data)}catch(err){return}
  if(r.state==="info")return;
  updateChecking=["checking","downloading","verifying","installing"].includes(r.state);
  const percent=r.state==="downloading"&&Number.isFinite(r.percent)?Math.max(0,Math.min(100,Math.round(r.percent))):null;
  updateState={message:String(r.message||"Проверка завершена.")+(percent!==null?" "+percent+"%":""),available:r.state==="available",ready:r.state==="ready",percent,apk:null,web:null};
  paintUpdate();
 });
 window.EQNative.postMessage(JSON.stringify({id:"info-"+(++nativeSeq),action:"getInfo"}));
}
function downloadUpdate(){if(!isAndroid()||!updateState.available||updateChecking)return;try{updateChecking=true;updateState.message="Загрузка обновления…";paintUpdate();window.EQNative.postMessage(JSON.stringify({id:"download-"+(++nativeSeq),action:"downloadUpdate"}))}catch(e){updateChecking=false;updateState.message="Не удалось начать загрузку.";paintUpdate()}}
function installUpdate(){if(!isAndroid()||!updateState.ready||updateChecking)return;try{updateChecking=true;updateState.message="Проверяем APK…";paintUpdate();window.EQNative.postMessage(JSON.stringify({id:"install-"+(++nativeSeq),action:"installUpdate"}))}catch(e){updateChecking=false;updateState.message="Не удалось запустить системную установку.";paintUpdate()}}
function openRelease(){if(!isAndroid()||(!updateState.available&&!updateState.ready)||updateChecking)return;try{window.EQNative.postMessage(JSON.stringify({id:"release-"+(++nativeSeq),action:"openRelease"}))}catch(e){updateState.message="Не удалось открыть страницу выпуска.";paintUpdate()}}
function setAutoUpdate(value){store.autoUpdates=!!value;save();if(value)checkUpdates(false)}
function drawAbout(){
 modalScreen="about";const d=document.getElementById("quickSettings");
 d.innerHTML=`<div class="settingsHead"><div class="headingBack"><button aria-label="Назад в настройки" onclick="drawSettings()">‹</button><h2>О приложении</h2></div><button aria-label="Закрыть настройки" onclick="document.getElementById('quickSettings').close()">×</button></div><div class="settingsBody"><section class="settingsBlock"><div class="aboutInfo"><span class="aboutLogo">EQ</span><div><strong>Английский квест</strong><p>Версия ${CURRENT_VERSION} · ${isAndroid()?"Android":"Windows / браузер"}</p></div></div><ul class="aboutList"><li>Для изучения английского языка в 2–4 классах · ${WORD_COUNT} слов, примеры и 6 коротких историй. Для 2 класса — модули по темам Spotlight.</li><li>Шесть мини-игр, обучение, прописи и сохранение прогресса офлайн.</li><li>Нейросетевая озвучка: Kokoro (EN), Оксана · Silero (RU). Системный голос не используется.</li></ul></section><section class="settingsBlock"><h3>Обновления</h3><p>Проверка через публичные выпуски GitHub. Интернет нужен только для обновления, а не обучения.</p><div class="updateState" id="updateStatus" role="status"></div><button id="checkUpdateBtn" class="btn primary block" onclick="checkUpdates(true)">↻ Проверить обновление</button><progress id="nativeDownloadProgress" max="100" value="0" aria-label="Загрузка обновления" hidden></progress><button id="nativeUpdateBtn" class="btn green block voiceTest" onclick="downloadUpdate()" hidden>⬇ Обновить</button><button id="nativeInstallBtn" class="btn primary block voiceTest" onclick="installUpdate()" hidden>✓ Установить</button><button id="nativeReleaseBtn" class="btn block voiceTest" onclick="openRelease()" hidden>Официальная страница GitHub</button><a id="webUpdate" class="btn green block updateLink" rel="noopener noreferrer" target="_blank" hidden>Скачать веб-обновление ZIP</a><a id="androidApk" class="btn block updateLink" rel="noopener noreferrer" target="_blank" hidden>Скачать Android APK</a><label class="chk"><input type="checkbox" ${store.autoUpdates?"checked":""} onchange="setAutoUpdate(this.checked)"> Проверять обновления автоматически</label><p>При включении проверка на запуске выполняется не чаще одного раза в 12 часов. Обновление скачивается после нажатия «Обновить». Когда APK проверен, нажмите «Установить» и подтвердите действие в системном установщике Android. При первом использовании может потребоваться разрешение Android на установку из этого приложения. Не отключайте Play Protect; если Android блокирует обновление, отмените установку.</p></section>${isAndroid()?"":`<section class="settingsBlock"><a class="btn block updateLink" href="${RELEASE_BASE}" target="_blank" rel="noopener noreferrer">Страница выпусков GitHub</a></section>`}</div>`;
 d.scrollTop=0;paintUpdate();
}


/* ============ ЗАПУСК ============ */
function init(){applyAnim();applyTheme();save();registerHistory();home();registerNativeUpdateBridge();if(store.autoUpdates)checkUpdates(false);}
document.getElementById("quickSettings").addEventListener("close",()=>{modalScreen="settings";stopSpeak();syncBackGuard()});
init();

