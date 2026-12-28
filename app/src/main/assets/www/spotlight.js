/* Самостоятельные словарные карточки по темам курса Spotlight 2. */
const SPOTLIGHT_MODULES=[["Starter","Старт: знакомство и семья","👋"],["1","Модуль 1 · Мой дом","🏠"],["2","Модуль 2 · День рождения и еда","🎂"],["3","Модуль 3 · Животные и умения","🐾"],["4","Модуль 4 · Игрушки и внешность","🧸"],["5","Модуль 5 · Погода и каникулы","🏖️"]];
const SPOTLIGHT_RAW=[
 [
  "Starter",
  "Знакомство",
  "👋",
  "👋|hello|hel·lo|həˈləʊ|привет|Hello, my friend!|Привет, мой друг!\n👋|goodbye|good·bye|ɡʊdˈbaɪ|до свидания|Goodbye, my friend!|До свидания, мой друг!\n🏷️|name|name|neɪm|имя|My name is Alex.|Меня зовут Алекс.\n👍|yes|yes|jes|да|Yes, I can.|Да, я могу.\n🙅|no|no|nəʊ|нет|No, I cannot.|Нет, я не могу.\n🙏|please|please|pliːz|пожалуйста|A banana, please.|Банан, пожалуйста.\n💛|thanks|thanks|θæŋks|спасибо|Thanks for the gift.|Спасибо за подарок.\n💬|fine|fine|faɪn|хорошо|I am fine.|У меня всё хорошо.\n☀️|today|to·day|təˈdeɪ|сегодня|It is sunny today.|Сегодня солнечно.\n🙋|I|I|aɪ|я|I am seven.|Мне семь лет.\n🫵|you|you|juː|ты|You are my friend.|Ты мой друг."
 ],
 [
  "Starter",
  "Школьные команды",
  "🎒",
  "🙋|stand up|stand·up|stænd ʌp|встань|Please stand up.|Пожалуйста, встань.\n🪑|sit down|sit·down|sɪt daʊn|сядь|Please sit down.|Пожалуйста, сядь.\n👀|look|look|lʊk|смотреть|Look at the board.|Посмотри на доску.\n👂|listen|lis·ten|ˈlɪsən|слушать|Listen to me.|Послушай меня.\n📖|open|o·pen|ˈəʊpən|открывать|Open the book.|Открой книгу.\n📕|close|close|kləʊz|закрывать|Close your book.|Закрой свою книгу.\n📚|read|read|riːd|читать|Read this word.|Прочитай это слово.\n✍️|write|write|raɪt|писать|Write your name.|Напиши своё имя.\n🔢|count|count|kaʊnt|считать|Count the stars.|Посчитай звёзды.\n🎨|draw|draw|drɔː|рисовать|Draw a cat.|Нарисуй кошку.\n📋|board|board|bɔːd|доска|Look at the board.|Посмотри на доску.\n🧽|rubber|rub·ber|ˈrʌbə|ластик|I have a rubber.|У меня есть ластик.\n📓|notebook|note·book|ˈnəʊtbʊk|тетрадь|My notebook is blue.|Моя тетрадь синяя."
 ],
 [
  "Starter",
  "Буквы и звуки: начало",
  "🔤",
  "🐜|ant|ant|ænt|муравей|The ant is small.|Муравей маленький.\n🐻|bear|bear|beə|медведь|The bear is brown.|Медведь коричневый.\n🚗|car|car|kɑː|машина|My car is red.|Моя машина красная.\n🐘|elephant|el·e·phant|ˈelɪfənt|слон|The elephant is big.|Слон большой.\n🐐|goat|goat|ɡəʊt|коза|The goat is white.|Коза белая.\n👒|hat|hat|hæt|шляпа|This is my hat.|Это моя шляпа.\n🐛|insect|in·sect|ˈɪnsekt|насекомое|An insect is small.|Насекомое маленькое.\n🏺|jug|jug|dʒʌɡ|кувшин|The jug is blue.|Кувшин синий.\n🪁|kite|kite|kaɪt|воздушный змей|I have a kite.|У меня есть воздушный змей.\n🦁|lion|li·on|ˈlaɪən|лев|The lion can run.|Лев умеет бегать.\n🌙|moon|moon|muːn|луна|The moon is bright.|Луна яркая.\n🪺|nest|nest|nest|гнездо|A bird has a nest.|У птицы есть гнездо."
 ],
 [
  "Starter",
  "Буквы и звуки: продолжение",
  "🔠",
  "🐙|octopus|oc·to·pus|ˈɒktəpəs|осьминог|An octopus can swim.|Осьминог умеет плавать.\n👸|queen|queen|kwiːn|королева|The queen has a crown.|У королевы есть корона.\n🤖|robot|ro·bot|ˈrəʊbɒt|робот|My robot is green.|Мой робот зелёный.\n🐍|snake|snake|sneɪk|змея|The snake is long.|Змея длинная.\n☀️|sun|sun|sʌn|солнце|The sun is yellow.|Солнце жёлтое.\n🌳|tree|tree|triː|дерево|The tree is tall.|Дерево высокое.\n☂️|umbrella|um·brel·la|ʌmˈbrelə|зонт|I have an umbrella.|У меня есть зонт.\n🚐|van|van|væn|фургон|The van is white.|Фургон белый.\n⌚|watch|watch|wɒtʃ|наручные часы|This is my watch.|Это мои наручные часы.\n📦|box|box|bɒks|коробка|The box is big.|Коробка большая.\n🦊|fox|fox|fɒks|лиса|The fox can run.|Лиса умеет бегать.\n🦓|zebra|ze·bra|ˈzebrə|зебра|A zebra is black and white.|Зебра чёрно-белая."
 ],
 [
  "Starter",
  "Буквосочетания",
  "🗣️",
  "🐑|sheep|sheep|ʃiːp|овца|The sheep is white.|Овца белая.\n🚢|ship|ship|ʃɪp|корабль|The ship is big.|Корабль большой.\n🐤|chick|chick|tʃɪk|цыплёнок|The chick is yellow.|Цыплёнок жёлтый.\n👍|thumb|thumb|θʌm|большой палец|This is my thumb.|Это мой большой палец.\n🪡|thimble|thim·ble|ˈθɪmbl|напёрсток|The thimble is small.|Напёрсток маленький.\n☎️|phone|phone|fəʊn|телефон|This is a phone.|Это телефон.\n📷|photo|pho·to|ˈfəʊtəʊ|фотография|Look at my photo.|Посмотри на мою фотографию.\n👉|this|this|ðɪs|этот, это|This is my book.|Это моя книга."
 ],
 [
  "Starter",
  "Семья и друзья",
  "👪",
  "👩|mummy|mum·my|ˈmʌmi|мамочка|My mummy is kind.|Моя мамочка добрая.\n👨|daddy|dad·dy|ˈdædi|папочка|My daddy is tall.|Мой папочка высокий.\n👪|family|fam·i·ly|ˈfæməli|семья|I love my family.|Я люблю свою семью.\n👫|children|chil·dren|ˈtʃɪldrən|дети|The children are happy.|Дети счастливы.\n👦|boy|boy|bɔɪ|мальчик|The boy can swim.|Мальчик умеет плавать.\n👧|girl|girl|ɡɜːl|девочка|The girl can sing.|Девочка умеет петь.\n👨|he|he|hiː|он|He is my brother.|Он мой брат.\n👩|she|she|ʃiː|она|She is my sister.|Она моя сестра.\n👥|we|we|wiː|мы|We are friends.|Мы друзья.\n👥|they|they|ðeɪ|они|They are happy.|Они счастливы."
 ],
 [
  "Starter",
  "Ещё цвета",
  "🌈",
  "🟤|brown|brown|braʊn|коричневый|The bear is brown.|Медведь коричневый.\n🟣|purple|pur·ple|ˈpɜːpl|фиолетовый|My bag is purple.|Мой рюкзак фиолетовый.\n🩶|grey|grey|ɡreɪ|серый|The cat is grey.|Кошка серая.\n🎨|colour|col·our|ˈkʌlə|цвет|What colour is it?|Какого это цвета?\n⭐|favourite|fa·vour·ite|ˈfeɪvərɪt|любимый|Blue is my favourite colour.|Синий — мой любимый цвет."
 ],
 [
  "1",
  "Мой дом и мебель",
  "🏠",
  "🏠|house|house|haʊs|дом|This is my house.|Это мой дом.\n🏡|home|home|həʊm|родной дом|I am at home.|Я дома.\n🌳|tree house|tree·house|triː haʊs|домик на дереве|My tree house is green.|Мой домик на дереве зелёный.\n🪑|chair|chair|tʃeə|стул|The chair is brown.|Стул коричневый.\n🍽️|table|ta·ble|ˈteɪbl|стол|The book is on the table.|Книга на столе.\n📻|radio|ra·di·o|ˈreɪdiəʊ|радио|This is a radio.|Это радио.\n🛏️|bed|bed|bed|кровать|My bed is small.|Моя кровать маленькая.\n🛋️|sofa|so·fa|ˈsəʊfə|диван|The cat is on the sofa.|Кошка на диване.\n💡|lamp|lamp|læmp|лампа|The lamp is yellow.|Лампа жёлтая."
 ],
 [
  "1",
  "Комнаты и части дома",
  "🚪",
  "🌷|garden|gar·den|ˈɡɑːdən|сад|The dog is in the garden.|Собака в саду.\n🍳|kitchen|kitch·en|ˈkɪtʃɪn|кухня|Dad is in the kitchen.|Папа на кухне.\n🛌|bedroom|bed·room|ˈbedruːm|спальня|Mum is in the bedroom.|Мама в спальне.\n🛋️|living room|liv·ing·room|ˈlɪvɪŋ ruːm|гостиная|Grandpa is in the living room.|Дедушка в гостиной.\n🛁|bathroom|bath·room|ˈbɑːθruːm|ванная комната|The bathroom is clean.|Ванная комната чистая.\n🛁|bath|bath|bɑːθ|ванна|The bath is white.|Ванна белая.\n🪟|window|win·dow|ˈwɪndəʊ|окно|Open the window.|Открой окно.\n🚪|door|door|dɔː|дверь|Close the door.|Закрой дверь.\n🟫|floor|floor|flɔː|пол|The ball is on the floor.|Мяч на полу.\n🧱|wall|wall|wɔːl|стена|The wall is green.|Стена зелёная.\n🪜|stairs|stairs|steəz|лестница|He is on the stairs.|Он на лестнице.\n🏠|hall|hall|hɔːl|прихожая|My shoes are in the hall.|Моя обувь в прихожей."
 ],
 [
  "1",
  "Где находится предмет?",
  "📍",
  "📦|in|in|ɪn|в, внутри|The toy is in the box.|Игрушка в коробке.\n⬆️|on|on|ɒn|на|The pen is on the desk.|Ручка на парте.\n⬇️|under|un·der|ˈʌndə|под|The ball is under the bed.|Мяч под кроватью.\n❓|where|where|weə|где|Where is my book?|Где моя книга?\n❓|what|what|wɒt|что|What is this?|Что это?\n👉|here|here|hɪə|здесь|My bag is here.|Мой рюкзак здесь.\n👈|there|there|ðeə|там|The cat is there.|Кошка там.\n🌳|outside|out·side|ˌaʊtˈsaɪd|на улице|The dog is outside.|Собака на улице."
 ],
 [
  "2",
  "День рождения",
  "🎂",
  "🎂|birthday|birth·day|ˈbɜːθdeɪ|день рождения|It is my birthday.|Сегодня мой день рождения.\n🎉|party|par·ty|ˈpɑːti|вечеринка|We have a party.|У нас вечеринка.\n🕯️|candle|can·dle|ˈkændl|свеча|The candle is red.|Свеча красная.\n😊|happy|hap·py|ˈhæpi|счастливый|I am happy today.|Сегодня я счастлив.\n😢|sad|sad|sæd|грустный|The boy is sad.|Мальчик грустный.\n🎁|gift|gift|ɡɪft|подарок|This gift is for you.|Этот подарок тебе.\n🎈|balloon|bal·loon|bəˈluːn|воздушный шар|The balloon is blue.|Воздушный шар синий.\n💌|card|card|kɑːd|открытка|I have a birthday card.|У меня есть поздравительная открытка.\n🎉|surprise|sur·prise|səˈpraɪz|сюрприз|This is a surprise.|Это сюрприз.\n🧒|old|old|əʊld|возраст, старый|How old are you?|Сколько тебе лет?"
 ],
 [
  "2",
  "Еда: угощения",
  "🍕",
  "🍔|burger|bur·ger|ˈbɜːɡə|бургер|I like burgers.|Мне нравятся бургеры.\n🍟|chips|chips|tʃɪps|картофель фри|The chips are hot.|Картофель фри горячий.\n🥪|sandwich|sand·wich|ˈsænwɪdʒ|бутерброд|I have a sandwich.|У меня есть бутерброд.\n🍫|chocolate|choc·olate|ˈtʃɒklət|шоколад|I like chocolate.|Я люблю шоколад.\n🍪|biscuit|bis·cuit|ˈbɪskɪt|печенье|Have a biscuit, please.|Угощайся печеньем, пожалуйста.\n🍦|ice cream|ice·cream|aɪs kriːm|мороженое|I like ice cream.|Я люблю мороженое.\n🍕|pizza|piz·za|ˈpiːtsə|пицца|My pizza is hot.|Моя пицца горячая.\n🧃|orange juice|or·ange·juice|ˈɒrɪndʒ dʒuːs|апельсиновый сок|I like orange juice.|Я люблю апельсиновый сок.\n🫖|tea|tea|tiː|чай|Grandma likes tea.|Бабушка любит чай.\n🍬|sweet|sweet|swiːt|конфета|This sweet is for you.|Эта конфета тебе.\n😋|yummy|yum·my|ˈjʌmi|вкусно|The cake is yummy.|Торт вкусный."
 ],
 [
  "2",
  "Застолье и вкусы",
  "🍽️",
  "🍽️|food|food|fuːd|еда|Pizza is my favourite food.|Пицца — моя любимая еда.\n🥤|drink|drink|drɪŋk|пить|I drink milk.|Я пью молоко.\n🥣|eat|eat|iːt|есть, кушать|I eat an apple.|Я ем яблоко.\n❤️|like|like|laɪk|нравиться, любить|I like bananas.|Мне нравятся бананы.\n⛔|do not like|do·not·like|duː nɒt laɪk|не любить|I do not like chips.|Я не люблю картофель фри.\n🍽️|plate|plate|pleɪt|тарелка|The cake is on the plate.|Торт на тарелке.\n🥛|cup|cup|kʌp|чашка|My cup is blue.|Моя чашка синяя.\n🥣|bowl|bowl|bəʊl|миска|The bowl is on the table.|Миска на столе.\n➡️|from|from|frɒm|от, из|The card is from Dad.|Открытка от папы.\n➡️|to|to|tuː|к, для|A card to my friend.|Открытка моему другу."
 ],
 [
  "3",
  "Ещё животные",
  "🐒",
  "🐒|chimp|chimp|tʃɪmp|шимпанзе|The chimp can climb.|Шимпанзе умеет карабкаться.\n🐵|monkey|mon·key|ˈmʌŋki|обезьяна|The monkey is funny.|Обезьяна смешная.\n🐭|mouse|mouse|maʊs|мышь|The mouse is small.|Мышь маленькая.\n🐈|animal|an·i·mal|ˈænɪməl|животное|A horse is an animal.|Лошадь — животное.\n🐢|turtle|tur·tle|ˈtɜːtl|черепаха|The turtle can swim.|Черепаха умеет плавать.\n🦆|duck|duck|dʌk|утка|The duck can swim.|Утка умеет плавать.\n🐖|pig|pig|pɪɡ|свинья|The pig is pink.|Свинья розовая.\n🐝|bee|bee|biː|пчела|The bee can fly.|Пчела умеет летать."
 ],
 [
  "3",
  "Что я умею",
  "🏃",
  "🏊|swim|swim|swɪm|плавать|I can swim.|Я умею плавать.\n🏃|run|run|rʌn|бегать|The dog can run.|Собака умеет бегать.\n🤸|jump|jump|dʒʌmp|прыгать|A frog can jump.|Лягушка умеет прыгать.\n💃|dance|dance|dɑːns|танцевать|I can dance.|Я умею танцевать.\n🎤|sing|sing|sɪŋ|петь|The girl can sing.|Девочка умеет петь.\n🧗|climb|climb|klaɪm|карабкаться|A chimp can climb.|Шимпанзе умеет карабкаться.\n🕊️|fly|fly|flaɪ|летать|A bird can fly.|Птица умеет летать.\n🎮|play|play|pleɪ|играть|We play with toys.|Мы играем с игрушками.\n💪|can|can|kæn|мочь, уметь|I can run.|Я умею бегать.\n🙅|cannot|can·not|ˈkænɒt|не мочь|A fish cannot fly.|Рыба не умеет летать."
 ],
 [
  "3",
  "В цирке",
  "🎪",
  "🎪|circus|cir·cus|ˈsɜːkəs|цирк|We are at the circus.|Мы в цирке.\n🤡|clown|clown|klaʊn|клоун|The clown is funny.|Клоун смешной.\n🪄|magician|ma·gi·cian|məˈdʒɪʃən|фокусник|The magician has a hat.|У фокусника есть шляпа.\n🛝|swing|swing|swɪŋ|качаться|I can swing.|Я умею качаться.\n😄|funny|fun·ny|ˈfʌni|смешной|The clown is funny.|Клоун смешной.\n🎉|fun|fun|fʌn|веселье|The circus is fun.|В цирке весело.\n🔝|high|high|haɪ|высоко|I can jump high.|Я умею прыгать высоко.\n⚽|football|foot·ball|ˈfʊtbɔːl|футбол|I play football.|Я играю в футбол."
 ],
 [
  "4",
  "Мо+и игрушки",
  "🧸",
  "🧸|toy|toy|tɔɪ|игрушка|This is my toy.|Это моя игрушка.\n🧸|teddy bear|ted·dy·bear|ˈtedi beə|плюшевый мишка|My teddy bear is brown.|Мой плюшевый мишка коричневый.\n🪆|doll|doll|dɒl|кукла|The doll has blue eyes.|У куклы голубые глаза.\n⚽|ball|ball|bɔːl|мяч|The ball is red.|Мяч красный.\n💂|toy soldier|toy·sol·dier|tɔɪ ˈsəʊldʒə|игрушечный солдатик|The toy soldier is small.|Игрушечный солдатик маленький.\n🩰|ballerina|bal·le·ri·na|ˌbæləˈriːnə|балерина|The ballerina can dance.|Балерина умеет танцевать.\n🚂|train|train|treɪn|поезд|My toy train is blue.|Мой игрушечный поезд синий.\n📦|toy box|toy·box|tɔɪ bɒks|коробка для игрушек|The ball is in the toy box.|Мяч в коробке для игрушек.\n🪵|shelf|shelf|ʃelf|полка|The doll is on the shelf.|Кукла на полке.\n🥁|drum|drum|drʌm|барабан|The drum is red.|Барабан красный."
 ],
 [
  "4",
  "Внешность и описание",
  "🙂",
  "🙂|face|face|feɪs|лицо|This is my face.|Это моё лицо.\n💇|hair|hair|heə|волосы|She has long hair.|У неё длинные волосы.\n👀|eyes|eyes|aɪz|глаза|The doll has blue eyes.|У куклы голубые глаза.\n👂|ears|ears|ɪəz|уши|The rabbit has long ears.|У кролика длинные уши.\n✋|hands|hands|hændz|руки|I have two hands.|У меня две руки.\n🦶|feet|feet|fiːt|ступни|I have two feet.|У меня две ступни.\n💪|arm|arm|ɑːm|рука|This is my arm.|Это моя рука.\n🦵|legs|legs|leɡz|ноги|The horse has four legs.|У лошади четыре ноги.\n🦶|toe|toe|təʊ|палец ноги|This is my toe.|Это мой палец ноги.\n🖐️|touch|touch|tʌtʃ|трогать|Touch your nose.|Дотронься до носа."
 ],
 [
  "4",
  "Большой и маленький",
  "📏",
  "🐘|big|big|bɪɡ|большой|The house is big.|Дом большой.\n🐜|small|small|smɔːl|маленький|The mouse is small.|Мышь маленькая.\n🦒|long|long|lɒŋ|длинный|The doll has long hair.|У куклы длинные волосы.\n📏|short|short|ʃɔːt|короткий|My pencil is short.|Мой карандаш короткий.\n🌃|dark|dark|dɑːk|тёмный|The boy has dark hair.|У мальчика тёмные волосы.\n☀️|fair|fair|feə|светлый|The girl has fair hair.|У девочки светлые волосы.\n✨|wonderful|won·der·ful|ˈwʌndəfl|замечательный|My teddy is wonderful.|Мой мишка замечательный.\n😊|nice|nice|naɪs|милый|This is a nice doll.|Это милая кукла."
 ],
 [
  "5",
  "Погода",
  "🌦️",
  "☀️|sunny|sun·ny|ˈsʌni|солнечно|It is sunny today.|Сегодня солнечно.\n💨|windy|wind·y|ˈwɪndi|ветрено|It is windy today.|Сегодня ветрено.\n🌧️|raining|rain·ing|ˈreɪnɪŋ|идёт дождь|It is raining now.|Сейчас идёт дождь.\n❄️|snowing|snow·ing|ˈsnəʊɪŋ|идёт снег|It is snowing now.|Сейчас идёт снег.\n🥶|cold|cold|kəʊld|холодно|It is cold today.|Сегодня холодно.\n🥵|hot|hot|hɒt|жарко|It is hot today.|Сегодня жарко.\n☁️|cloudy|cloud·y|ˈklaʊdi|облачно|It is cloudy today.|Сегодня облачно.\n🌤️|weather|weath·er|ˈweðə|погода|The weather is nice.|Погода хорошая."
 ],
 [
  "5",
  "Одежда",
  "👕",
  "👚|T-shirt|T·shirt|ˈtiːʃɜːt|футболка|My T-shirt is yellow.|Моя футболка жёлтая.\n🧥|jacket|jack·et|ˈdʒækɪt|куртка|My jacket is blue.|Моя куртка синяя.\n🧥|coat|coat|kəʊt|пальто|The coat is warm.|Пальто тёплое.\n🩳|shorts|shorts|ʃɔːts|шорты|I have red shorts.|У меня есть красные шорты.\n👖|jeans|jeans|dʒiːnz|джинсы|My jeans are blue.|Мои джинсы синие.\n👟|shoes|shoes|ʃuːz|туфли, обувь|My shoes are black.|Мои туфли чёрные.\n🧦|socks|socks|sɒks|носки|My socks are white.|Мои носки белые.\n👗|dress|dress|dres|платье|Her dress is pink.|Её платье розовое.\n👗|skirt|skirt|skɜːt|юбка|The skirt is green.|Юбка зелёная.\n🩱|swimsuit|swim·suit|ˈswɪmsuːt|купальник|My swimsuit is blue.|Мой купальник синий.\n👕|wear|wear|weə|носить одежду|I wear a hat.|Я ношу шляпу.\n🧤|put on|put·on|pʊt ɒn|надевать|Put on your coat.|Надень пальто."
 ],
 [
  "5",
  "Каникулы и море",
  "🏖️",
  "🏖️|holiday|hol·i·day|ˈhɒlədeɪ|отпуск, каникулы|I am on holiday.|Я на каникулах.\n🌞|summer|sum·mer|ˈsʌmə|лето|It is hot in summer.|Летом жарко.\n⛄|winter|win·ter|ˈwɪntə|зима|It is cold in winter.|Зимой холодно.\n🏖️|beach|beach|biːtʃ|пляж|We are on the beach.|Мы на пляже.\n🌊|sea|sea|siː|море|I swim in the sea.|Я плаваю в море.\n🏝️|island|is·land|ˈaɪlənd|остров|The island is small.|Остров маленький.\n🏰|sandcastle|sand·cas·tle|ˈsændkɑːsl|замок из песка|My sandcastle is big.|Мой замок из песка большой.\n🚣|boat|boat|bəʊt|лодка|I see a boat.|Я вижу лодку.\n📷|camera|cam·er·a|ˈkæmərə|фотоаппарат|This is my camera.|Это мой фотоаппарат.\n🕶️|sunglasses|sun·glass·es|ˈsʌnɡlɑːsɪz|солнцезащитные очки|My sunglasses are black.|Мои солнцезащитные очки чёрные."
 ],
 [
  "5",
  "Страны и праздники",
  "🌍",
  "🇷🇺|Russia|Rus·sia|ˈrʌʃə|Россия|I live in Russia.|Я живу в России.\n🇬🇧|Britain|Brit·ain|ˈbrɪtn|Британия|London is in Britain.|Лондон находится в Британии.\n🏙️|Moscow|Mos·cow|ˈmɒskəʊ|Москва|Moscow is in Russia.|Москва находится в России.\n🏙️|London|Lon·don|ˈlʌndən|Лондон|London is a big city.|Лондон — большой город.\n🎄|New Year|New·Year|njuː jɪə|Новый год|Happy New Year!|С Новым годом!\n🎅|Christmas|Christ·mas|ˈkrɪsməs|Рождество|We celebrate Christmas.|Мы празднуем Рождество.\n🌟|star|star|stɑː|звезда|The star is yellow.|Звезда жёлтая.\n🎁|present|pres·ent|ˈprezənt|подарок на праздник|This present is for you.|Этот подарок тебе."
 ],
 [
  "Starter",
  "Буквы и предметы",
  "🔡",
  "🚩|flag|flag|flæɡ|флаг|The flag is red.|Флаг красный.\n🥛|glass|glass|ɡlɑːs|стакан|The glass is on the table.|Стакан на столе.\n🖋️|ink|ink|ɪŋk|чернила|The ink is blue.|Чернила синие.\n🦘|kangaroo|kan·ga·roo|ˌkæŋɡəˈruː|кенгуру|A kangaroo can jump.|Кенгуру умеет прыгать.\n📍|pin|pin|pɪn|булавка|The pin is small.|Булавка маленькая.\n🦺|vest|vest|vest|майка, жилет|My vest is white.|Мой жилет белый.\n⛵|yacht|yacht|jɒt|яхта|The yacht is in the sea.|Яхта в море.\n🤐|zip|zip|zɪp|застёжка-молния|The zip is black.|Молния чёрная."
 ],
 [
  "Starter",
  "Маленькие важные слова",
  "💬",
  "🙋|my|my|maɪ|мой, моя|My bag is yellow.|Мой рюкзак жёлтый.\n🫵|your|your|jɔː|твой, твоя|Your book is here.|Твоя книга здесь.\n👦|his|his|hɪz|его|His toy is blue.|Его игрушка синяя.\n👧|her|her|hɜː|её|Her doll is small.|Её кукла маленькая.\n🔗|and|and|ænd|и, а также|I like apples and bananas.|Я люблю яблоки и бананы.\n❓|how|how|haʊ|как|How are you?|Как у тебя дела?\n❓|who|who|huː|кто|Who is this?|Кто это?\n🤲|have got|have·got|hæv ɡɒt|иметь, у меня есть|I have got a toy.|У меня есть игрушка.\n⏰|now|now|naʊ|сейчас|It is raining now.|Сейчас идёт дождь."
 ],
 [
  "1",
  "Дома в городе и деревне",
  "🏘️",
  "🏙️|town|town|taʊn|городок|I live in a town.|Я живу в городке.\n🏡|village|vil·lage|ˈvɪlɪdʒ|деревня|Grandma lives in a village.|Бабушка живёт в деревне.\n🏡|country house|coun·try·house|ˈkʌntri haʊs|загородный дом|This is a country house.|Это загородный дом.\n🪴|greenhouse|green·house|ˈɡriːnhaʊs|теплица|Flowers grow in the greenhouse.|Цветы растут в теплице.\n🐦|birdhouse|bird·house|ˈbɜːdhaʊs|скворечник|The birdhouse is in the tree.|Скворечник на дереве.\n🐭|mice|mice|maɪs|мыши|The mice like cheese.|Мыши любят сыр.\n❤️|love|love|lʌv|любить|I love my home.|Я люблю свой дом.\n🧼|clean|clean|kliːn|чистый|My room is clean.|Моя комната чистая.\n🏠|room|room|ruːm|комната|My room is small.|Моя комната маленькая.\n🫧|bubble|bub·ble|ˈbʌbl|пузырь|The bubble is round.|Пузырь круглый.\n🏠|chimney|chim·ney|ˈtʃɪmni|дымоход|The house has a chimney.|У дома есть дымоход.\n🦶|footprints|foot·prints|ˈfʊtprɪnts|следы ног|I see footprints.|Я вижу следы ног."
 ],
 [
  "2",
  "Еда: готовим и угощаем",
  "🥧",
  "🍖|meat|meat|miːt|мясо|I like meat.|Я люблю мясо.\n🍗|chicken|chick·en|ˈtʃɪkɪn|курица|Chicken is my favourite food.|Моё любимое блюдо — курица.\n🥧|pie|pie|paɪ|пирог|Grandma has a pie.|У бабушки есть пирог.\n🍲|dish|dish|dɪʃ|блюдо|This dish is yummy.|Это вкусное блюдо.\n🐟|fish and chips|fish·and·chips|fɪʃ ən tʃɪps|рыба с картофелем фри|Dad likes fish and chips.|Папа любит рыбу с картофелем фри.\n🍫|chocolate cake|choc·olate·cake|ˈtʃɒklət keɪk|шоколадный торт|I like chocolate cake.|Я люблю шоколадный торт.\n🍯|honey|hon·ey|ˈhʌni|мёд|The bear likes honey.|Медведь любит мёд.\n🍓|fruit|fruit|fruːt|фрукты|I like fruit.|Я люблю фрукты.\n🥕|vegetables|veg·eta·bles|ˈvedʒtəblz|овощи|Vegetables are good.|Овощи полезны.\n🥟|dumplings|dump·lings|ˈdʌmplɪŋz|пельмени|I like dumplings.|Я люблю пельмени."
 ],
 [
  "2",
  "Делаем праздник",
  "🎨",
  "👒|party hat|par·ty·hat|ˈpɑːti hæt|праздничный колпак|My party hat is blue.|Мой праздничный колпак синий.\n📄|paper|pa·per|ˈpeɪpə|бумага|I have white paper.|У меня есть белая бумага.\n✂️|scissors|scis·sors|ˈsɪzəz|ножницы|The scissors are here.|Ножницы здесь.\n🖍️|crayon|cray·on|ˈkreɪɒn|восковой мелок|This crayon is red.|Этот мелок красный.\n🖌️|paint|paint|peɪnt|краска|The paint is blue.|Краска синяя.\n🧴|glue|glue|ɡluː|клей|I need some glue.|Мне нужен клей.\n🕯️|candles|can·dles|ˈkændlz|свечи|There are eight candles.|Здесь восемь свечей.\n🎉|happy birthday|hap·py·birth·day|ˈhæpi ˈbɜːθdeɪ|с днём рождения|Happy birthday, my friend!|С днём рождения, мой друг!"
 ],
 [
  "3",
  "Мой питомец",
  "🐕",
  "🐾|pet|pet|pet|домашний питомец|My pet is a dog.|Мой питомец — собака.\n🧠|clever|clev·er|ˈklevə|умный|My dog is clever.|Моя собака умная.\n🐕|sheepdog|sheep·dog|ˈʃiːpdɒɡ|овчарка|The sheepdog can run.|Овчарка умеет бегать.\n🏅|medal|med·al|ˈmedl|медаль|My dog has a medal.|У моей собаки есть медаль.\n📖|story|sto·ry|ˈstɔːri|рассказ|I read a story.|Я читаю рассказ.\n💤|dream|dream|driːm|мечта, сон|I have a dream.|У меня есть мечта.\n🛏️|lie|lie|laɪ|лежать|The dog can lie down.|Собака умеет ложиться.\n👍|good|good|ɡʊd|хороший|My pet is good.|Мой питомец хороший."
 ],
 [
  "4",
  "Игрушечный театр",
  "🎭",
  "🎭|puppet|pup·pet|ˈpʌpɪt|кукла-марионетка|The puppet can dance.|Марионетка умеет танцевать.\n🎁|jack-in-the-box|jack·in·the·box|ˌdʒæk ɪn ðə ˈbɒks|игрушка из коробки на пружине|The jack-in-the-box is funny.|Игрушка на пружине смешная.\n🪀|yo-yo|yo·yo|ˈjəʊjəʊ|йо-йо|My yo-yo is green.|Моё йо-йо зелёное.\n🩷|cute|cute|kjuːt|милый, симпатичный|The teddy is cute.|Мишка очень милый.\n🖼️|picture|pic·ture|ˈpɪktʃə|картинка|Look at this picture.|Посмотри на эту картинку.\n🔍|find|find|faɪnd|найти|Find your doll.|Найди свою куклу.\n🤝|help|help|help|помогать|Please help me.|Пожалуйста, помоги мне.\n🎉|great|great|ɡreɪt|отличный|You are great!|Ты молодец!"
 ],
 [
  "5",
  "Что надеть и где гулять",
  "🧢",
  "🧢|clothes|clothes|kləʊðz|одежда|My clothes are clean.|Моя одежда чистая.\n🧥|take off|take·off|teɪk ɒf|снимать одежду|Take off your coat.|Сними пальто.\n🏪|shop|shop|ʃɒp|магазин|The shop is near.|Магазин рядом.\n🎁|souvenir|sou·ve·nir|ˌsuːvəˈnɪə|сувенир|I have a souvenir.|У меня есть сувенир.\n🪄|magic|mag·ic|ˈmædʒɪk|волшебство|This is a magic boat.|Это волшебная лодка.\n🏕️|camp|camp|kæmp|лагерь|We go to camp.|Мы едем в лагерь.\n🚶|go|go|ɡəʊ|идти, ехать|We go to the beach.|Мы идём на пляж.\n🌊|seaside|sea·side|ˈsiːsaɪd|морское побережье|I like the seaside.|Я люблю морское побережье."
 ],
 [
  "5",
  "Времена года и природа",
  "🍁",
  "🍁|autumn|au·tumn|ˈɔːtəm|осень|It is cool in autumn.|Осенью прохладно.\n🌱|spring|spring|sprɪŋ|весна|It is warm in spring.|Весной тепло.\n🌷|flowers|flow·ers|ˈflaʊəz|цветы|The flowers are pink.|Цветы розовые.\n🎵|music|mu·sic|ˈmjuːzɪk|музыка|I like music.|Я люблю музыку.\n🎶|song|song|sɒŋ|песня|Sing a song.|Спой песню.\n🌡️|cool|cool|kuːl|прохладно|It is cool today.|Сегодня прохладно.\n🌡️|warm|warm|wɔːm|тепло|It is warm today.|Сегодня тепло.\n🌸|beautiful|beau·ti·ful|ˈbjuːtɪfl|красивый|These flowers are beautiful.|Эти цветы красивые.\n⭐|starfish|star·fish|ˈstɑːfɪʃ|морская звезда|A starfish lives in the sea.|Морская звезда живёт в море."
 ],
 [
  "Starter",
  "Полезные фразы",
  "🤗",
  "👏|well done|well·done|wel dʌn|молодец|Well done, my friend!|Молодец, мой друг!\n🚪|come in|come·in|kʌm ɪn|входи, входить|Come in, please.|Входи, пожалуйста.\n👥|everyone|ev·ery·one|ˈevriwʌn|все, каждый|Hello, everyone!|Привет всем!\n🤸|let us go|let·us·go|let ʌs ɡəʊ|пойдём, давай начнём|Let us go to school.|Пойдём в школу.\n🤗|meet|meet|miːt|знакомиться, встречать|Meet my family.|Познакомься с моей семьёй.\n👀|see|see|siː|видеть|I see a bird.|Я вижу птицу.\n🙋|show|show|ʃəʊ|показывать|Show me your book.|Покажи мне свою книгу.\n🍏|want|want|wɒnt|хотеть|I want an apple.|Я хочу яблоко.\n⬆️|up|up|ʌp|вверх|Look up at the sky.|Посмотри вверх на небо.\n⬇️|down|down|daʊn|вниз|Look down at the floor.|Посмотри вниз на пол."
 ],
 [
  "2",
  "Один и много: еда",
  "🍎",
  "🍎|apples|ap·ples|ˈæplz|яблоки|I have three apples.|У меня три яблока.\n🍌|bananas|ba·na·nas|bəˈnɑːnəz|бананы|The bananas are yellow.|Бананы жёлтые.\n🍔|burgers|bur·gers|ˈbɜːɡəz|бургеры|The burgers are yummy.|Бургеры вкусные.\n🥪|sandwiches|sand·wich·es|ˈsænwɪdʒɪz|бутерброды|I have two sandwiches.|У меня два бутерброда.\n🏆|popular|pop·u·lar|ˈpɒpjələ|популярный|Pizza is popular.|Пицца популярна.\n😖|yuck|yuck|jʌk|фу, невкусно|Yuck! I do not like it.|Фу! Мне это не нравится."
 ],
 [
  "4",
  "Цвет и внешность: сочетания",
  "👁️",
  "💇|dark hair|dark·hair|dɑːk heə|тёмные волосы|She has dark hair.|У неё тёмные волосы.\n💛|fair hair|fair·hair|feə heə|светлые волосы|He has fair hair.|У него светлые волосы.\n🌸|pretty|pret·ty|ˈprɪti|симпатичный|The doll is pretty.|Кукла симпатичная.\n🦶|toes|toes|təʊz|пальцы ног|I have ten toes.|У меня десять пальцев ног.\n🧸|its|its|ɪts|его, её (не о человеке)|Its eyes are blue.|Её глаза голубые."
 ],
 [
  "5",
  "Страна и путешествие",
  "🗺️",
  "🇬🇧|Great Britain|Great·Brit·ain|ɡreɪt ˈbrɪtn|Великобритания|London is in Great Britain.|Лондон в Великобритании.\n🇬🇧|the UK|the·UK|ðə ˌjuːˈkeɪ|Соединённое Королевство|The UK has a flag.|У Соединённого Королевства есть флаг.\n🤳|take|take|teɪk|брать|Take a photo.|Сделай фотографию.\n🌊|sail|sail|seɪl|плыть под парусом|We sail in a boat.|Мы плывём на лодке.\n🧊|ice|ice|aɪs|лёд|The ice is cold.|Лёд холодный.\n🏖️|sand|sand|sænd|песок|We play on the sand.|Мы играем на песке."
 ]
];
