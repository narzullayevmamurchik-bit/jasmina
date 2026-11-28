/* ===== Course content (Uzbek explanations, English examples) ===== */
const ROADMAP = [
  [1,"A1","to be (am / is / are), shaxs olmoshlari","Salomlashish, ism, mamlakat","O'zini tanishtiradi"],
  [2,"A1","a / an, ko'plik (-s), this / that","Raqamlar 1–100, alifbo, buyumlar","Ismini harflab aytadi, telefon raqam aytadi"],
  [3,"A1","Egalik: my, your, his, her; 's","Oila","Oilasi haqida 5 gap aytadi"],
  [4,"A1","Takrorlash + 1-oy testi","1–3-haftalar so'zlari","1-oy testidan 70%+ oladi"],
  [5,"A1","have got / has got","Tana a'zolari, tashqi ko'rinish","Odamni tasvirlaydi"],
  [6,"A1","Present Simple (+)","Kundalik ishlar, soat","Kun tartibini aytadi"],
  [7,"A1","Present Simple (− / ?), do / does","Ovqat va ichimliklar","Savol beradi: Do you like...?"],
  [8,"A1","Takrorlash + 2-oy testi","5–7-haftalar so'zlari","2-oy testi"],
  [9,"A1","there is / there are, in / on / under","Uy, xonalar","Uyini tasvirlaydi"],
  [10,"A1","can / can't","Sport, qobiliyatlar","Nima qila olishini aytadi"],
  [11,"A1","Present Continuous","Kiyimlar, ob-havo","Rasmda nima bo'layotganini aytadi"],
  [12,"A1","A1 yakuniy test","Hamma A1 so'zlari (~600)","A1 darajasi tugadi"],
  [13,"A2","Past Simple: was / were","Shahar, joylar","Kecha qayerda bo'lganini aytadi"],
  [14,"A2","Past Simple: to'g'ri fe'llar (-ed)","Dam olish kunlari","O'tgan hafta haqida gapiradi"],
  [15,"A2","Past Simple: noto'g'ri fe'llar (go – went)","Sayohat","Qisqa hikoya yozadi (50 so'z)"],
  [16,"A2","Takrorlash + 4-oy testi","13–15-haftalar so'zlari","4-oy testi"],
  [17,"A2","some / any, much / many","Do'kon, narxlar","Do'konda xarid qiladi"],
  [18,"A2","Qiyosiy daraja: bigger, more beautiful","Shaharlar, mamlakatlar","Ikki narsani solishtiradi"],
  [19,"A2","Orttirma daraja: the biggest","Rekordlar","Eng zo'r narsalar haqida gapiradi"],
  [20,"A2","Takrorlash + 5-oy testi","17–19-haftalar so'zlari","5-oy testi"],
  [21,"A2","going to (rejalar)","Ish, kasblar","Kelajak rejalarini aytadi"],
  [22,"A2","will (bashorat, va'da)","Texnologiya","Bashorat qiladi"],
  [23,"A2","should / must / have to","Salomatlik","Maslahat beradi"],
  [24,"A2","A2 yakuniy test","Hamma A2 so'zlari (~1200)","A2 darajasi tugadi"],
  [25,"B1","Present Perfect (ever / never)","Tajriba, hayot voqealari","Have you ever...? savollari"],
  [26,"B1","Present Perfect va Past Simple","Yangiliklar","Yangilik aytib beradi"],
  [27,"B1","Past Continuous","Hikoyalar","Voqea haqida gapirib beradi"],
  [28,"B1","Takrorlash + 7-oy testi","25–27-haftalar so'zlari","7-oy testi"],
  [29,"B1","1-shart gaplar (If it rains, I will...)","Atrof-muhit","Shartli gap tuzadi"],
  [30,"B1","2-shart gaplar (If I had..., I would...)","Orzular","Orzulari haqida gapiradi"],
  [31,"B1","Majhul nisbat (is made, was built)","Ishlab chiqarish, tarix","Jarayonni tasvirlaydi"],
  [32,"B1","Takrorlash + 8-oy testi","29–31-haftalar so'zlari","8-oy testi"],
  [33,"B1","Ko'chirma gap (He said that...)","Media, intervyu","Birovning gapini aytib beradi"],
  [34,"B1","Nisbiy gaplar (who, which, that)","Odamlar, ta'lim","150 so'zli insho yozadi"],
  [35,"B1","Gerund / infinitive","Ish va karyera","2 daqiqa to'xtamay gapiradi"],
  [36,"B1","B1 yakuniy test (namunaviy CEFR)","~2000 so'z","B1 darajasi tugadi"]
];

const W1 = {
  title: "Salom! Men Jasminaman",
  days: [
    { title: "Yangi so'zlar: salomlashish", blocks: [
      {t:"p", text:"Bu hafta oxirida siz o'zingizni inglizcha tanishtira olasiz. Bugun 16 ta yangi so'z va iborani o'rganamiz. Har bir so'z yonidagi tugmani bosib, talaffuzini tinglang va baland ovozda takrorlang."},
      {t:"vocab", items:[
        ["Hello / Hi","xelou / xay","Salom"],["Good morning","gud mo:ning","Xayrli tong"],["Good evening","gud i:vning","Xayrli kech"],
        ["Goodbye / Bye","gudbay / bay","Xayr"],["name","neym","ism"],["How are you?","xau a: yu","Qalaysiz?"],
        ["I'm fine, thanks.","aym fayn, senks","Yaxshi, rahmat."],["Nice to meet you.","nays tu mi:t yu","Tanishganimdan xursandman."],
        ["student","styu:dent","talaba"],["teacher","ti:cher","o'qituvchi"],["friend","frend","do'st"],
        ["from","from","...dan (kelgan)"],["Uzbekistan","uzbekista:n","O'zbekiston"],["Uzbek","uzbek","o'zbek"],
        ["years old","yiaz ould","yoshda"],["What's your name?","vots yo: neym","Ismingiz nima?"]
      ]},
      {t:"mcq", title:"Tekshiring: so'z ma'nosi", items:[
        {q:"\"Good morning\" qachon aytiladi?", o:["Ertalab","Kechqurun","Xayrlashganda"], a:0},
        {q:"\"Nice to meet you\" ma'nosi:", o:["Qalaysiz?","Tanishganimdan xursandman","Xayr"], a:1},
        {q:"\"teacher\" —", o:["talaba","do'st","o'qituvchi"], a:2},
        {q:"\"How are you?\" ga to'g'ri javob:", o:["I'm fine, thanks.","My name is Jasmina.","Goodbye!"], a:0}
      ]}
    ]},
    { title: "Grammatika: am / is / are", blocks: [
      {t:"p", text:"O'zbek tilida \"Men talabaman\" deymiz, ya'ni **-man** qo'shimchasi bor. Ingliz tilida esa alohida so'z kerak: **am, is, are**. Bu so'zsiz gap noto'g'ri bo'ladi."},
      {t:"table", head:["Olmosh","to be","Qisqa","Misol"], rows:[
        ["I (men)","am","I'm","I am a student."],["You (sen / siz)","are","you're","You are my friend."],
        ["He (u, erkak)","is","he's","He is a teacher."],["She (u, ayol)","is","she's","She is from Uzbekistan."],
        ["It (u, narsa)","is","it's","It is a book."],["We (biz)","are","we're","We are students."],["They (ular)","are","they're","They are friends."]
      ], speakCol:3},
      {t:"note", text:"Diqqat: o'zbek tilida \"u\" bitta so'z, ingliz tilida esa uchta: **he** (erkak), **she** (ayol), **it** (narsa yoki hayvon)."},
      {t:"fill", title:"A mashq. am, is yoki are qo'ying", items:[
        {q:"I ___ Jasmina.", a:["am"]},{q:"She ___ a teacher.", a:["is"]},{q:"We ___ from Uzbekistan.", a:["are"]},
        {q:"He ___ my friend.", a:["is"]},{q:"They ___ students.", a:["are"]},{q:"You ___ 19 years old.", a:["are"]},
        {q:"It ___ a book.", a:["is"]},{q:"My name ___ Jasmina.", a:["is"]}
      ]},
      {t:"fill", title:"B mashq. he, she yoki it?", items:[
        {q:"Max → ___", a:["he"]},{q:"Jasmina → ___", a:["she"]},{q:"a phone → ___", a:["it"]},
        {q:"my mother → ___", a:["she"]},{q:"a cat → ___", a:["it"]}
      ]}
    ]},
    { title: "Inkor va so'roq gaplar", blocks: [
      {t:"p", text:"**Inkor (−):** am / is / are dan keyin **not** qo'shiladi."},
      {t:"list", speak:true, items:["I am not a teacher. (I'm not)","She is not from Russia. (She isn't)","They are not students. (They aren't)"]},
      {t:"p", text:"**So'roq (?):** am / is / are gap boshiga o'tadi. Qisqa javobda yana shu so'z ishlatiladi."},
      {t:"list", speak:true, items:["Are you a student? — Yes, I am. / No, I'm not.","Is he your friend? — Yes, he is. / No, he isn't."]},
      {t:"note", text:"Yosh aytish: o'zbekcha \"Men 19 yoshdaman\", inglizcha **I am 19 years old.** \"I have 19 years\" deyilmaydi!"},
      {t:"fill", title:"C mashq. Inkor gapga aylantiring", soft:true, items:[
        {q:"I am a teacher. →", a:["I am not a teacher.","I'm not a teacher."]},
        {q:"She is from Russia. →", a:["She is not from Russia.","She isn't from Russia.","She's not from Russia."]},
        {q:"They are friends. →", a:["They are not friends.","They aren't friends.","They're not friends."]}
      ]},
      {t:"fill", title:"D mashq. So'roq gap tuzing", soft:true, items:[
        {q:"you / a student →", a:["Are you a student?"]},
        {q:"he / from Uzbekistan →", a:["Is he from Uzbekistan?"]},
        {q:"they / teachers →", a:["Are they teachers?"]}
      ]}
    ]},
    { title: "Suhbat: tanishuv", blocks: [
      {t:"p", text:"Suhbatni avval tinglang, keyin Max bilan birga o'qing. Keyin rollarni almashtiring va oxirida kitobga qaramasdan aytib ko'ring."},
      {t:"dialog", lines:[
        ["Max","Hello! My name is Max. What's your name?"],["Jasmina","Hi! My name is Jasmina."],
        ["Max","Nice to meet you, Jasmina. How are you?"],["Jasmina","I'm fine, thanks. And you?"],
        ["Max","I'm good. Where are you from?"],["Jasmina","I'm from Uzbekistan. I'm Uzbek."],
        ["Max","How old are you?"],["Jasmina","I'm 19 years old. I'm a student."],
        ["Max","Goodbye, Jasmina!"],["Jasmina","Bye!"]
      ]},
      {t:"fill", title:"E mashq. Ingliz tiliga tarjima qiling", soft:true, items:[
        {q:"Mening ismim Jasmina.", a:["My name is Jasmina."]},
        {q:"Men O'zbekistondanman.", a:["I am from Uzbekistan.","I'm from Uzbekistan."]},
        {q:"Men 19 yoshdaman.", a:["I am 19 years old.","I'm 19 years old.","I am 19.","I'm 19."]},
        {q:"U (ayol) mening do'stim.", a:["She is my friend.","She's my friend."]},
        {q:"Biz talabamiz.", a:["We are students.","We're students."]}
      ]},
      {t:"tasks", title:"F mashq (gapirish)", items:["O'zingiz haqingizda 5 ta gapni baland ovozda ayting: ism, yosh, qayerdan, kim (talaba?), do'stingiz kim.","Suhbatni telefoningizga ovozli yozib oling va tinglang."]}
    ]},
    { title: "Takrorlash va yozish", blocks: [
      {t:"mcq", title:"Takrorlash", items:[
        {q:"She ___ my sister.", o:["am","is","are"], a:1},
        {q:"___ you a student?", o:["Is","Am","Are"], a:2},
        {q:"I ___ not tired.", o:["am","is","are"], a:0},
        {q:"\"Men 19 yoshdaman\" inglizcha:", o:["I have 19 years.","I am 19 years old.","I is 19 years old."], a:1},
        {q:"a book → ___", o:["he","she","it"], a:2}
      ]},
      {t:"write", title:"Yozing: o'zingiz haqingizda 6 ta gap", prompt:"Masalan: Hello! My name is Jasmina. I am 19 years old. I am from Uzbekistan...", sample:"Hello! My name is Jasmina. I am 19 years old. I am from Uzbekistan. I am a student. My friend is Madina. She is a student too."},
      {t:"tasks", title:"Uy vazifasi", items:["15 ta yangi so'zni daftarga yozing: so'z, tarjima, bitta misol gap.","Oilangizdagi 3 kishi haqida he / she bilan gap yozing (masalan: She is my mother.).","Shanba yoki yakshanba kuni 1-hafta testini topshiring."]}
    ]}
  ],
  quiz: [
    {q:"I ___ a student.", o:["am","is","are"], a:0},
    {q:"They ___ from Uzbekistan.", o:["is","are","am"], a:1},
    {q:"Max ___ my friend.", o:["are","am","is"], a:2},
    {q:"\"Xayrli kech\" inglizcha:", o:["Good morning","Good evening","Goodbye"], a:1},
    {q:"Jasmina → ___", o:["he","she","it"], a:1},
    {q:"She is not a teacher. Qisqa shakli:", o:["She aren't a teacher.","She isn't a teacher.","She amn't a teacher."], a:1},
    {q:"To'g'ri so'roq gap:", o:["You are a student?","Are you a student?","Is you a student?"], a:1},
    {q:"\"Are you from Uzbekistan?\" — \"Yes, ___\"", o:["I am.","I'm.","I is."], a:0},
    {f:"We ___ friends. (am / is / are)", a:["are"]},
    {f:"\"Ism\" inglizcha:", a:["name"]},
    {f:"Tarjima qiling: \"Men talabaman.\"", a:["I am a student.","I'm a student."]},
    {f:"Tarjima qiling: \"U (erkak) o'qituvchi.\"", a:["He is a teacher.","He's a teacher."]}
  ]
};

const W2 = {
  title: "Alifbo, raqamlar va buyumlar",
  days: [
    { title: "Ingliz alifbosi", blocks: [
      {t:"p", text:"Ingliz alifbosida 26 ta harf bor. Harflarning **nomi** ko'pincha o'zbekchadan farq qiladi: masalan, **A** \"ey\", **E** \"i:\", **I** \"ay\" deb o'qiladi. Har bir harfni bosib tinglang."},
      {t:"alphabet"},
      {t:"note", text:"Ismni harflab aytish juda kerakli ko'nikma: **How do you spell your name?** — **J-A-S-M-I-N-A.**"},
      {t:"mcq", title:"Tekshiring", items:[
        {q:"\"I\" harfi qanday o'qiladi?", o:["i:","ay","ey"], a:1},
        {q:"\"E\" harfi qanday o'qiladi?", o:["e","ey","i:"], a:2},
        {q:"\"W\" harfining nomi:", o:["vi:","dabl-yu:","uay"], a:1},
        {q:"\"How do you spell it?\" ma'nosi:", o:["Qanday yoziladi (harflab)?","Qanday o'qiladi?","Bu nima?"], a:0}
      ]},
      {t:"tasks", title:"Gapirish", items:["Ismingiz va familiyangizni baland ovozda harflab ayting.","Max, Uzbekistan, Tashkent so'zlarini harflab ayting."]}
    ]},
    { title: "Raqamlar 1–100", blocks: [
      {t:"vocab", items:[
        ["one","uan","1"],["two","tu:","2"],["three","sri:","3"],["four","fo:","4"],["five","fayv","5"],["six","siks","6"],["seven","sevn","7"],
        ["eight","eyt","8"],["nine","nayn","9"],["ten","ten","10"],["eleven","ilevn","11"],["twelve","tuelv","12"],["thirteen","sə:ti:n","13"],
        ["fifteen","fifti:n","15"],["twenty","tuenti","20"],["thirty","sə:ti","30"],["forty","fo:ti","40"],["fifty","fifti","50"],["one hundred","uan xandred","100"]
      ]},
      {t:"note", text:"**forty** (40) da \"u\" harfi yo'q: four → forty. 21 dan 99 gacha chiziqcha bilan yoziladi: **twenty-one, thirty-five**. Diqqat: thir**TEEN** (13) va **THIR**ty (30) urg'usi har xil."},
      {t:"fill", title:"Raqamni so'z bilan yozing", items:[
        {q:"15 → ___", a:["fifteen"]},{q:"40 → ___", a:["forty"]},{q:"72 → ___", a:["seventy-two"]},
        {q:"13 → ___", a:["thirteen"]},{q:"90 → ___", a:["ninety"]},{q:"48 → ___", a:["forty-eight"]},{q:"100 → ___", a:["one hundred","a hundred"]}
      ]},
      {t:"list", speak:true, items:["What's your phone number? — It's 90 123 45 67.","How old is your mother? — She is forty-five."]},
      {t:"note", text:"Telefon raqam aytilganda har bir raqam alohida aytiladi: nine-oh, one-two-three... (0 ko'pincha \"oh\" deb aytiladi)."}
    ]},
    { title: "a / an", blocks: [
      {t:"p", text:"Birlikdagi sanaladigan so'z oldidan **a** yoki **an** qo'yiladi (\"bitta\" ma'nosida). Qoida **tovushga** qarab: undosh tovush oldidan **a**, unli tovush oldidan **an**."},
      {t:"table", head:["a + undosh","an + unli"], rows:[["a book","an apple"],["a phone","an orange"],["a teacher","an umbrella"],["a university (yu-)","an hour (h o'qilmaydi)"]], speakCol:-1},
      {t:"note", text:"**university** \"yu\" tovushi bilan boshlanadi, shuning uchun **a university**. **hour** da \"h\" o'qilmaydi, shuning uchun **an hour**."},
      {t:"fill", title:"a yoki an?", items:[
        {q:"___ apple", a:["an"]},{q:"___ book", a:["a"]},{q:"___ orange", a:["an"]},{q:"___ teacher", a:["a"]},
        {q:"___ umbrella", a:["an"]},{q:"___ hour", a:["an"]},{q:"___ university", a:["a"]},{q:"___ egg", a:["an"]},
        {q:"___ phone", a:["a"]},{q:"___ English book", a:["an"]}
      ]}
    ]},
    { title: "Buyumlar va ko'plik (-s)", blocks: [
      {t:"vocab", items:[
        ["book","buk","kitob"],["pen","pen","ruchka"],["pencil","pensl","qalam"],["bag","beg","sumka"],["phone","foun","telefon"],
        ["key","ki:","kalit"],["chair","cheə","stul"],["table","teybl","stol"],["door","do:","eshik"],["window","uindou","deraza"],
        ["cup","kap","piyola, chashka"],["apple","epl","olma"],["umbrella","ambrela","soyabon"],["watch","voch","qo'l soati"],
        ["notebook","noutbuk","daftar"],["computer","kompyu:ter","kompyuter"]
      ]},
      {t:"table", head:["Qoida","Misol"], rows:[
        ["Ko'pchilik so'z: + s","book → books, key → keys"],
        ["-s, -x, -ch, -sh: + es","bus → buses, box → boxes, watch → watches"],
        ["undosh + y: y → ies","city → cities, baby → babies"],
        ["Noto'g'ri (yodlash kerak)","man → men, woman → women, child → children"]
      ], speakCol:-1},
      {t:"fill", title:"Ko'plik shaklini yozing", items:[
        {q:"book → ___", a:["books"]},{q:"bus → ___", a:["buses"]},{q:"box → ___", a:["boxes"]},{q:"city → ___", a:["cities"]},
        {q:"boy → ___", a:["boys"]},{q:"man → ___", a:["men"]},{q:"child → ___", a:["children"]},{q:"watch → ___", a:["watches"]}
      ]}
    ]},
    { title: "this / that / these / those", blocks: [
      {t:"table", head:["","Yaqin (bu)","Uzoq (u)"], rows:[["Birlik (1 ta)","this","that"],["Ko'plik","these","those"]], speakCol:-1},
      {t:"list", speak:true, items:["This is my phone.","That is a car.","These are my books.","Those are my friends.","What's this? — It's a pen.","What are those? — They're keys."]},
      {t:"fill", title:"this, that, these yoki those?", items:[
        {q:"(yaqin, 1 ta) ___ is my phone.", a:["this"]},{q:"(uzoq, 1 ta) ___ is a car.", a:["that"]},
        {q:"(yaqin, ko'p) ___ are my books.", a:["these"]},{q:"(uzoq, ko'p) ___ are my friends.", a:["those"]},
        {q:"(tanishtirish) ___ is my sister, Madina.", a:["this"]},{q:"Look at ___ birds in the sky!", a:["those"]}
      ]},
      {t:"write", title:"Yozing: xonangizdagi 6 ta buyum", prompt:"this / that / these / those va a / an ishlating. Masalan: This is a pen. Those are my books.", sample:"This is my phone. That is a window. These are my books. Those are my bags. This is an umbrella. That is a chair."},
      {t:"tasks", title:"Uy vazifasi", items:["Uydagi 10 ta buyumning inglizcha nomini stikerga yozib yopishtiring.","Telefon raqamingizni inglizcha baland ovozda 3 marta ayting.","Dam olish kuni 2-hafta testini topshiring."]}
    ]}
  ],
  quiz: [
    {q:"___ umbrella", o:["a","an"], a:1},{q:"___ university", o:["a","an"], a:0},{q:"___ hour", o:["a","an"], a:1},
    {q:"child → ko'plik:", o:["childs","childes","children"], a:2},{q:"city → ko'plik:", o:["citys","cities","cityes"], a:1},
    {q:"(uzoq, ko'p) ___ are my keys.", o:["These","Those","That"], a:1},{q:"\"40\" to'g'ri yozilishi:", o:["fourty","forty","fourteen"], a:1},
    {q:"\"A\" harfi qanday o'qiladi?", o:["a:","ey","e"], a:1},
    {f:"box → ko'plik: ___", a:["boxes"]},{f:"\"Bu mening kitobim.\" — ___ is my book.", a:["this"]},
    {f:"17 → so'z bilan:", a:["seventeen"]},{f:"\"kalit\" inglizcha:", a:["key"]}
  ]
};

const W3 = {
  title: "Mening oilam",
  days: [
    { title: "Oila so'zlari", blocks: [
      {t:"vocab", items:[
        ["family","femili","oila"],["mother / mum","mazer / mam","ona"],["father / dad","fa:zer / ded","ota"],["parents","peərents","ota-ona"],
        ["sister","sistə","opa / singil"],["brother","brazə","aka / uka"],["grandmother","grenmazə","buvi"],["grandfather","grenfa:zə","bobo"],
        ["aunt","a:nt","xola / amma"],["uncle","ankl","tog'a / amaki"],["cousin","kazn","amakivachcha, xolavachcha"],
        ["son","san","o'g'il"],["daughter","do:tə","qiz (farzand)"],["husband","xazbend","er"],["wife","uayf","xotin"],["children","children","bolalar"]
      ]},
      {t:"note", text:"Ingliz tilida yoshga qarab farq yo'q: aka ham, uka ham **brother**; opa ham, singil ham **sister**. Kerak bo'lsa: **older brother** (aka), **younger sister** (singil)."},
      {t:"mcq", title:"Tekshiring", items:[
        {q:"\"buvi\" inglizcha:", o:["aunt","grandmother","daughter"], a:1},
        {q:"\"parents\" —", o:["ota-ona","bolalar","qarindoshlar"], a:0},
        {q:"\"singil\" eng aniq:", o:["older sister","younger sister","cousin"], a:1},
        {q:"\"uncle\" —", o:["xola","tog'a / amaki","bobo"], a:1}
      ]}
    ]},
    { title: "Egalik: my, your, his, her...", blocks: [
      {t:"p", text:"O'zbek tilida egalik qo'shimcha bilan bildiriladi: kitob**im**, kitob**ing**. Ingliz tilida esa so'z oldiga alohida so'z qo'yiladi: **my** book, **your** book."},
      {t:"table", head:["Olmosh","Egalik","Misol"], rows:[
        ["I","my","my name"],["you","your","your bag"],["he","his","his phone"],["she","her","her mother"],
        ["it","its","its food"],["we","our","our teacher"],["they","their","their house"]
      ], speakCol:2},
      {t:"note", text:"**its** (uning, narsa) va **it's** (= it is) har xil! The cat is hungry. **Its** food is here. / **It's** a cat."},
      {t:"fill", title:"To'g'ri egalik so'zini yozing", items:[
        {q:"I have a cat. ___ cat is white.", a:["my"]},{q:"This is Max. ___ phone is new.", a:["his"]},
        {q:"This is Jasmina. ___ name is beautiful.", a:["her"]},{q:"We are students. ___ teacher is kind.", a:["our"]},
        {q:"They are my friends. ___ house is big.", a:["their"]},{q:"You are my friend. ___ bag is here.", a:["your"]},
        {q:"The dog is hungry. ___ food is here.", a:["its"]},{q:"Madina and I are sisters. ___ mother is a doctor.", a:["our"]}
      ]}
    ]},
    { title: "'s egalik: Max's phone", blocks: [
      {t:"p", text:"Kimningdir narsasini aytish uchun ismga **'s** qo'shiladi: **Max's phone** (Maxning telefoni), **my mother's name** (onamning ismi). Ko'plikdagi -s bilan tugagan so'zga faqat **'** qo'shiladi: **my parents' house**."},
      {t:"note", text:"**'s** ikki xil ma'noda keladi: **She's** my sister (= she is) va **Max's** car (Maxning mashinasi). Gapga qarab ajratamiz."},
      {t:"fill", title:"'s bilan birikma tuzing", items:[
        {q:"Max / car → ___", a:["Max's car"]},{q:"Jasmina / book → ___", a:["Jasmina's book"]},
        {q:"my mother / name → ___", a:["my mother's name"]},{q:"my parents / house → ___", a:["my parents' house"]},
        {q:"the teacher / bag → ___", a:["the teacher's bag"]},{q:"my brother / phone → ___", a:["my brother's phone"]}
      ]}
    ]},
    { title: "Suhbat: oilaviy rasm", blocks: [
      {t:"dialog", lines:[
        ["Max","Who is this in the photo?"],["Jasmina","This is my family. This is my mother."],
        ["Max","What's her name?"],["Jasmina","Her name is Gulnora. She's a teacher."],
        ["Max","And who is he?"],["Jasmina","He's my father. His name is Rustam."],
        ["Max","Is this your sister?"],["Jasmina","Yes, she is. Her name is Madina. She's fifteen."],
        ["Max","What a nice family!"]
      ]},
      {t:"note", text:"Suhbatdagi ismlar misol uchun. Takrorlaganda o'zingizning oilangiz ismlarini qo'ying."},
      {t:"fill", title:"Ingliz tiliga tarjima qiling", soft:true, items:[
        {q:"Mening onam o'qituvchi.", a:["My mother is a teacher.","My mum is a teacher."]},
        {q:"Uning (ayol) ismi Madina.", a:["Her name is Madina."]},
        {q:"Bu mening akam.", a:["This is my brother.","This is my older brother."]},
        {q:"Ularning uyi katta.", a:["Their house is big."]},
        {q:"Maxning telefoni yangi.", a:["Max's phone is new."]}
      ]},
      {t:"tasks", title:"Gapirish", items:["Oilaviy rasmingizni oling va har bir kishi haqida 2 ta gap ayting: Who is this? What's his / her name?"]}
    ]},
    { title: "Takrorlash va yozish", blocks: [
      {t:"mcq", title:"Takrorlash", items:[
        {q:"This is Rustam. ___ is my father.", o:["His","He","Her"], a:1},
        {q:"This is my sister. ___ name is Madina.", o:["His","She","Her"], a:2},
        {q:"\"Onamning ismi\" —", o:["my mother name","my mother's name","my mothers name"], a:1},
        {q:"The cat is small. ___ eyes are green.", o:["It's","Its","It"], a:1},
        {q:"We love ___ parents.", o:["our","we","us"], a:0}
      ]},
      {t:"write", title:"Yozing: oilangiz haqida 5–6 gap", prompt:"Masalan: This is my family. My mother's name is... She is a... I have one brother. His name is...", sample:"This is my family. My mother's name is Gulnora. She is a teacher. My father's name is Rustam. I have one sister. Her name is Madina and she is fifteen."},
      {t:"tasks", title:"Uy vazifasi", items:["Oila daraxtingizni chizing va har bir kishining yoniga inglizcha so'zini yozing (mother, uncle...).","Max'ga oilangiz haqida inglizcha 3 ta gap yuboring.","Dam olish kuni 3-hafta testini topshiring. Keyingi hafta — 1-oy testi!"]}
    ]}
  ],
  quiz: [
    {q:"\"aka / uka\" inglizcha:", o:["sister","brother","cousin"], a:1},{q:"\"xola / amma\":", o:["aunt","uncle","grandmother"], a:0},
    {q:"Max is my friend. ___ car is red.", o:["Her","His","He"], a:1},{q:"They are students. ___ school is new.", o:["Their","They","There"], a:0},
    {q:"\"Jasminaning sumkasi\":", o:["Jasmina bag","Jasmina's bag","Jasminas' bag"], a:1},{q:"\"She's my sister\" da 's =", o:["is","egalik","ko'plik"], a:0},
    {q:"The dog is happy. ___ tail is long.", o:["Its","It's","His"], a:0},{q:"\"daughter\" —", o:["qiz (farzand)","o'g'il","opa"], a:0},
    {f:"I ___ Jasmina. (am / is / are)", a:["am"]},{f:"we → egalik so'zi: ___", a:["our"]},
    {f:"\"ota-ona\" inglizcha:", a:["parents"]},{f:"Tarjima: \"Uning (erkak) ismi Max.\"", a:["His name is Max."]}
  ]
};

/* Week 4: review built from weeks 1–3 */
function buildReviewWeek(){
  const vocabOf = w => w.days.flatMap(d => d.blocks.filter(b => b.t === "vocab").flatMap(b => b.items));
  const fillsOf = w => w.days.flatMap(d => d.blocks.filter(b => b.t === "fill" && !b.soft).flatMap(b => b.items));
  const all = [W1, W2, W3];
  const days = all.map((w, i) => ({
    title: `${i + 1}-hafta takrori: ${w.title}`,
    blocks: [
      {t:"p", text:`${i + 1}-hafta so'zlarini qaytadan tinglang va takrorlang. Bilmagan so'zlaringizni daftarga qayta yozing.`},
      {t:"vocab", items: vocabOf(w)},
      {t:"fill", title:"Mashqlarni qayta bajaring", items: fillsOf(w).filter((_, k) => k % 2 === 0).slice(0, 8)}
    ]
  }));
  days.push({ title: "Aralash mashqlar", blocks: [
    {t:"mcq", title:"Aralash savollar", items:[...W1.quiz, ...W2.quiz, ...W3.quiz].filter(q => q.o).filter((_, k) => k % 3 === 0)},
    {t:"tasks", title:"Gapirish", items:["1 daqiqa davomida o'zingiz va oilangiz haqida to'xtamay gapiring. Telefoningizga yozib oling."]}
  ]});
  days.push({ title: "1-oy testiga tayyorgarlik", blocks: [
    {t:"p", text:"Bu oy siz **to be**, **a / an**, **ko'plik**, **this / that**, **egalik** va 50 dan ortiq so'zni o'rgandingiz. Dam olish kuni katta 1-oy testi bor: maqsad **70% va undan yuqori**."},
    {t:"write", title:"Yozing: o'zingiz va oilangiz haqida 8 gap", prompt:"Shu oy o'rgangan hamma narsani ishlating.", sample:"Hello! My name is Jasmina. I'm 19 years old and I'm from Uzbekistan. I'm a student. This is my family. My mother's name is Gulnora. She is a teacher. I have one sister. Her name is Madina."}
  ]});
  return { title: "Takrorlash va 1-oy testi", days, quiz: [...W1.quiz, ...W2.quiz, ...W3.quiz].filter((_, k) => k % 2 === 1) };
}

const WEEKS = ROADMAP.map(([n, lvl, grammar, vocab, cando]) => ({ n, lvl, grammar, vocab, cando }));
WEEKS[0].c = W1; WEEKS[1].c = W2; WEEKS[2].c = W3; WEEKS[3].c = buildReviewWeek();

const ALPHABET = [["A","ey"],["B","bi:"],["C","si:"],["D","di:"],["E","i:"],["F","ef"],["G","ji:"],["H","eych"],["I","ay"],["J","jey"],["K","key"],["L","el"],["M","em"],["N","en"],["O","ou"],["P","pi:"],["Q","kyu:"],["R","a:"],["S","es"],["T","ti:"],["U","yu:"],["V","vi:"],["W","dabl-yu:"],["X","eks"],["Y","uay"],["Z","zed"]];

const HABITS = [
  {id:"lesson", label:"Bugungi darsni bajardim", auto:true},
  {id:"words", label:"10 ta yangi so'zni daftarga yozdim"},
  {id:"cards", label:"So'zlarni kartochkada takrorladim (5 daqiqa)"},
  {id:"listen", label:"Inglizcha video yoki audio tingladim (10 daqiqa)"},
  {id:"sentences", label:"Kechqurun 3 ta gap yozdim: bugun nima qildim"}
];
