import type {QuizQuestion} from '../types/quiz';

export const SCIENCE_QUESTIONS: QuizQuestion[] = [
  {
    id: 's01',
    category: 'science',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which chemical element has the symbol Au?',
        options: ['Silver', 'Gold', 'Aluminum', 'Argon'],
        fact: 'Au comes from the Latin word aurum, meaning gold.',
      },
      es: {
        q: '¿Qué elemento químico tiene el símbolo Au?',
        options: ['Plata', 'Oro', 'Aluminio', 'Argón'],
        fact: 'Au procede del latín aurum, que significa oro.',
      },
      fr: {
        q: 'Quel élément chimique a pour symbole Au ?',
        options: ['Argent', 'Or', 'Aluminium', 'Argon'],
        fact: 'Au vient du latin aurum, qui signifie or.',
      },
      de: {
        q: 'Welches chemische Element hat das Symbol Au?',
        options: ['Silber', 'Gold', 'Aluminium', 'Argon'],
        fact: 'Au stammt vom lateinischen Wort aurum für Gold.',
      },
      pt: {
        q: 'Qual elemento químico tem o símbolo Au?',
        options: ['Prata', 'Ouro', 'Alumínio', 'Argônio'],
        fact: 'Au vem do latim aurum, que significa ouro.',
      },
      ar: {
        q: 'أي عنصر كيميائي رمزه Au؟',
        options: ['الفضة', 'الذهب', 'الألمنيوم', 'الأرغون'],
        fact: 'الرمز Au مشتق من الكلمة اللاتينية aurum وتعني الذهب.',
      },
      hi: {
        q: 'किस रासायनिक तत्व का प्रतीक Au है?',
        options: ['चाँदी', 'सोना', 'एल्युमिनियम', 'आर्गन'],
        fact: 'Au लैटिन शब्द aurum से आया है जिसका अर्थ सोना होता है।',
      },
      ru: {
        q: 'Какой химический элемент обозначается символом Au?',
        options: ['Серебро', 'Золото', 'Алюминий', 'Аргон'],
        fact: 'Символ Au происходит от латинского слова aurum — золото.',
      },
      zh: {
        q: '化学符号 Au 代表哪种元素？',
        options: ['银', '金', '铝', '氩'],
        fact: 'Au 来自拉丁语 aurum，意为黄金。',
      },
      ja: {
        q: '元素記号 Au が表す元素はどれですか？',
        options: ['銀', '金', 'アルミニウム', 'アルゴン'],
        fact: 'Au はラテン語で金を意味する aurum に由来します。',
      },
    },
  },
  {
    id: 's02',
    category: 'science',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which planet in our solar system is known for its prominent ring system?',
        options: ['Mars', 'Venus', 'Saturn', 'Mercury'],
        fact: 'Saturn’s rings are mostly made of water ice and rocky debris.',
      },
      es: {
        q: '¿Qué planeta del sistema solar destaca por su gran sistema de anillos?',
        options: ['Marte', 'Venus', 'Saturno', 'Mercurio'],
        fact: 'Los anillos de Saturno están formados principalmente por hielo de agua y roca.',
      },
      fr: {
        q: 'Quelle planète du système solaire est célèbre pour son vaste système d’anneaux ?',
        options: ['Mars', 'Vénus', 'Saturne', 'Mercure'],
        fact: 'Les anneaux de Saturne sont composés surtout de glace d’eau et de roches.',
      },
      de: {
        q: 'Welcher Planet unseres Sonnensystems ist für sein markantes Ringsystem bekannt?',
        options: ['Mars', 'Venus', 'Saturn', 'Merkur'],
        fact: 'Die Ringe des Saturn bestehen hauptsächlich aus Wassereis und Gestein.',
      },
      pt: {
        q: 'Qual planeta do sistema solar é famoso por seu grande sistema de anéis?',
        options: ['Marte', 'Vênus', 'Saturno', 'Mercúrio'],
        fact: 'Os anéis de Saturno são formados sobretudo por gelo de água e poeira rochosa.',
      },
      ar: {
        q: 'أي كوكب في المجموعة الشمسية يشتهر بنظام حلقاته البارز؟',
        options: ['المريخ', 'الزهرة', 'زحل', 'عطارد'],
        fact: 'تتكون حلقات زحل أساساً من جليد الماء وشظايا صخرية.',
      },
      hi: {
        q: 'सौरमंडल का कौन-सा ग्रह अपने प्रमुख वलय तंत्र के लिए जाना जाता है?',
        options: ['मंगल', 'शुक्र', 'शनि', 'बुध'],
        fact: 'शनि के वलय मुख्यतः जल-बर्फ और चट्टानी कणों से बने हैं।',
      },
      ru: {
        q: 'Какая планета Солнечной системы известна своей ярко выраженной системой колец?',
        options: ['Марс', 'Венера', 'Сатурн', 'Меркурий'],
        fact: 'Кольца Сатурна состоят в основном из водяного льда и каменных частиц.',
      },
      zh: {
        q: '太阳系中哪颗行星以壮观的光环系统闻名？',
        options: ['火星', '金星', '土星', '水星'],
        fact: '土星环主要由水冰和岩石碎屑组成。',
      },
      ja: {
        q: '太陽系で顕著な環のシステムで知られる惑星はどれですか？',
        options: ['火星', '金星', '土星', '水星'],
        fact: '土星の環は主に水の氷と岩石の破片でできています。',
      },
    },
  },
  {
    id: 's03',
    category: 'science',
    correctIndex: 0,
    translations: {
      en: {
        q: 'What gas do plants primarily absorb from the air for photosynthesis?',
        options: ['Carbon dioxide', 'Nitrogen', 'Helium', 'Methane'],
        fact: 'Plants convert carbon dioxide and water into glucose using sunlight.',
      },
      es: {
        q: '¿Qué gas absorben principalmente las plantas del aire para la fotosíntesis?',
        options: ['Dióxido de carbono', 'Nitrógeno', 'Helio', 'Metano'],
        fact: 'Las plantas transforman dióxido de carbono y agua en glucosa usando luz solar.',
      },
      fr: {
        q: 'Quel gaz les plantes absorbent-elles principalement pour la photosynthèse ?',
        options: ['Dioxyde de carbone', 'Azote', 'Hélium', 'Méthane'],
        fact: 'Les plantes transforment le CO₂ et l’eau en glucose grâce à la lumière.',
      },
      de: {
        q: 'Welches Gas nehmen Pflanzen hauptsächlich für die Fotosynthese aus der Luft auf?',
        options: ['Kohlendioxid', 'Stickstoff', 'Helium', 'Methan'],
        fact: 'Pflanzen wandeln Kohlendioxid und Wasser mithilfe von Sonnenlicht in Glukose um.',
      },
      pt: {
        q: 'Qual gás as plantas absorvem principalmente do ar para a fotossíntese?',
        options: ['Dióxido de carbono', 'Nitrogênio', 'Hélio', 'Metano'],
        fact: 'As plantas convertem gás carbônico e água em glicose usando luz solar.',
      },
      ar: {
        q: 'ما الغاز الذي تمتصه النباتات أساساً من الهواء لعملية التمثيل الضوئي؟',
        options: ['ثاني أكسيد الكربون', 'النيتروجين', 'الهيليوم', 'الميثان'],
        fact: 'تحوّل النباتات ثاني أكسيد الكربون والماء إلى جلوكوز بمساعدة ضوء الشمس.',
      },
      hi: {
        q: 'प्रकाश संश्लेषण के लिए पौधे हवा से मुख्य रूप से कौन-सी गैस सोखते हैं?',
        options: ['कार्बन डाइऑक्साइड', 'नाइट्रोजन', 'हीलियम', 'मीथेन'],
        fact: 'पौधे सूर्य के प्रकाश से कार्बन डाइऑक्साइड और पानी को ग्लूकोज़ में बदलते हैं।',
      },
      ru: {
        q: 'Какой газ растения в основном поглощают из воздуха для фотосинтеза?',
        options: ['Углекислый газ', 'Азот', 'Гелий', 'Метан'],
        fact: 'На свету растения преобразуют углекислый газ и воду в глюкозу.',
      },
      zh: {
        q: '植物进行光合作用时主要从空气中吸收哪种气体？',
        options: ['二氧化碳', '氮气', '氦气', '甲烷'],
        fact: '植物利用阳光把二氧化碳和水转化为葡萄糖。',
      },
      ja: {
        q: '植物が光合成のために空気中から主に吸収する気体は何ですか？',
        options: ['二酸化炭素', '窒素', 'ヘリウム', 'メタン'],
        fact: '植物は太陽光を使って二酸化炭素と水からグルコースを作ります。',
      },
    },
  },
  {
    id: 's04',
    category: 'science',
    correctIndex: 3,
    translations: {
      en: {
        q: 'How many chambers does a normal human heart have?',
        options: ['Two', 'Three', 'Six', 'Four'],
        fact: 'The heart has two upper atria and two lower ventricles.',
      },
      es: {
        q: '¿Cuántas cavidades tiene un corazón humano sano?',
        options: ['Dos', 'Tres', 'Seis', 'Cuatro'],
        fact: 'El corazón humano posee dos aurículas superiores y dos ventrículos inferiores.',
      },
      fr: {
        q: 'Combien de cavités possède un cœur humain normal ?',
        options: ['Deux', 'Trois', 'Six', 'Quatre'],
        fact: 'Le cœur compte deux oreillettes supérieures et deux ventricules inférieurs.',
      },
      de: {
        q: 'Wie viele Kammern und Vorhöfe zusammen hat ein normales menschliches Herz?',
        options: ['Zwei', 'Drei', 'Sechs', 'Vier'],
        fact: 'Das Herz besteht aus zwei Vorhöfen und zwei Herzkammern.',
      },
      pt: {
        q: 'Quantas câmaras tem um coração humano normal?',
        options: ['Duas', 'Três', 'Seis', 'Quatro'],
        fact: 'O coração humano tem dois átrios superiores e dois ventrículos inferiores.',
      },
      ar: {
        q: 'كم حجرة في قلب الإنسان السليم؟',
        options: ['حجرتان', 'ثلاث حجرات', 'ست حجرات', 'أربع حجرات'],
        fact: 'يتكون القلب من أذينين علويين وبطينين سفليين.',
      },
      hi: {
        q: 'सामान्य मानव हृदय में कितने कक्ष होते हैं?',
        options: ['दो', 'तीन', 'छह', 'चार'],
        fact: 'मानव हृदय में दो ऊपरी अलिंद और दो निचले निलय होते हैं।',
      },
      ru: {
        q: 'Сколько камер имеет сердце человека?',
        options: ['Две', 'Три', 'Шесть', 'Четыре'],
        fact: 'Сердце человека состоит из двух предсердий и двух желудочков.',
      },
      zh: {
        q: '正常人的心脏有几个腔室？',
        options: ['2个', '3个', '6个', '4个'],
        fact: '人类心脏由两个心房和两个心室共四个腔室组成。',
      },
      ja: {
        q: '健康な人間の心臓にはいくつの部屋（心腔）がありますか？',
        options: ['2つ', '3つ', '6つ', '4つ'],
        fact: '人間の心臓は2つの心房と2つの心室の計4部屋で構成されています。',
      },
    },
  },
  {
    id: 's05',
    category: 'science',
    correctIndex: 1,
    translations: {
      en: {
        q: 'At standard sea-level pressure, at what temperature does pure water boil?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'At 1 atmosphere, water boils at 100 °C (212 °F).',
      },
      es: {
        q: 'A presión atmosférica normal al nivel del mar, ¿a qué temperatura hierve el agua pura?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'A una atmósfera de presión, el agua pura hierve exactamente a 100 °C.',
      },
      fr: {
        q: 'À pression normale au niveau de la mer, à quelle température l’eau pure bout-elle ?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'À 1 atmosphère, l’eau pure bout à 100 °C.',
      },
      de: {
        q: 'Bei welcher Temperatur siedet reines Wasser bei normalem Luftdruck auf Meereshöhe?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'Bei Standarddruck von 1 atm liegt der Siedepunkt von Wasser bei 100 °C.',
      },
      pt: {
        q: 'Ao nível do mar, a que temperatura a água pura ferve?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'A 1 atmosfera de pressão, a água pura entra em ebulição a 100 °C.',
      },
      ar: {
        q: 'عند مستوى سطح البحر، عند أي درجة حرارة يغلي الماء النقي؟',
        options: ['90 °م', '100 °م', '110 °م', '80 °م'],
        fact: 'تحت ضغط جوي قياسي يغلي الماء النقي عند 100 درجة مئوية.',
      },
      hi: {
        q: 'समुद्र तल के सामान्य दबाव पर शुद्ध पानी किस तापमान पर उबलता है?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: '1 वायुमंडलीय दबाव पर शुद्ध पानी 100 °C पर उबलता है।',
      },
      ru: {
        q: 'При какой температуре кипит чистая вода на уровне моря?',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: 'При нормальном атмосферном давлении вода кипит при 100 °C.',
      },
      zh: {
        q: '在海平面标准大气压下，纯水的沸点是多少？',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: '在一个标准大气压下，纯水的沸点是 100 °C。',
      },
      ja: {
        q: '海面上の標準気圧で、純水が沸騰する温度は何度ですか？',
        options: ['90 °C', '100 °C', '110 °C', '80 °C'],
        fact: '1気圧のもとでは、純水は 100 °C で沸騰します。',
      },
    },
  },
  {
    id: 's06',
    category: 'science',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which mammal is capable of sustained true flight?',
        options: ['Flying squirrel', 'Sugar glider', 'Bat', 'Colugo'],
        fact: 'Bats are the only mammals with powered, sustained flight.',
      },
      es: {
        q: '¿Qué mamífero es capaz de realizar un vuelo verdadero sostenido?',
        options: ['Ardilla voladora', 'Petauro del azúcar', 'Murciélago', 'Colugo'],
        fact: 'Los murciélagos son los únicos mamíferos con vuelo propulsado activo.',
      },
      fr: {
        q: 'Quel mammifère est capable d’un vol battu véritable et soutenu ?',
        options: ['Écureuil volant', 'Phalanger volant', 'Chauve-souris', 'Galéopithèque'],
        fact: 'Les chauves-souris sont les seuls mammifères capables de voler activement.',
      },
      de: {
        q: 'Welches Säugetier beherrscht den echten aktiven Flug?',
        options: ['Flughörnchen', 'Kurzkopfgleitbeutler', 'Fledermaus', 'Riesengleiter'],
        fact: 'Fledermäuse sind die einzigen Säugetiere, die aktiv fliegen können.',
      },
      pt: {
        q: 'Qual mamífero é capaz de voar de forma verdadeira e sustentada?',
        options: ['Esquilo-voador', 'Petauro-do-açúcar', 'Morcego', 'Colugo'],
        fact: 'Os morcegos são os únicos mamíferos com voo ativo batendo asas.',
      },
      ar: {
        q: 'أي حيوان ثديي قادر على الطيران الحقيقي المستمر؟',
        options: ['السنجاب الطائر', 'البتاور السكري', 'الخفاش', 'الكولوجو'],
        fact: 'الخفافيش هي الثدييات الوحيدة القادرة على الطيران الفعلي لا الانزلاق فقط.',
      },
      hi: {
        q: 'कौन-सा स्तनपायी वास्तविक निरंतर उड़ान भरने में सक्षम है?',
        options: ['उड़ने वाली गिलहरी', 'शुगर ग्लाइडर', 'चमगादड़', 'कोलुगो'],
        fact: 'चमगादड़ एकमात्र स्तनपायी है जो सक्रिय रूप से उड़ सकता है।',
      },
      ru: {
        q: 'Какое млекопитающее способно к настоящему длительному полёту?',
        options: ['Летяга', 'Сахарный поссум', 'Летучая мышь', 'Шерстокрыл'],
        fact: 'Рукокрылые (летучие мыши) — единственные млекопитающие, способные к активному полёту.',
      },
      zh: {
        q: '哪种哺乳动物能够进行真正的持续飞行？',
        options: ['飞鼠', '蜜袋鼯', '蝙蝠', '鼯猴'],
        fact: '蝙蝠是唯一能够依靠双翼主动持续飞行的哺乳动物。',
      },
      ja: {
        q: '真の持続的な飛行ができる哺乳類はどれですか？',
        options: ['モモンガ', 'フクロモモンガ', 'コウモリ', 'ヒヨケザル'],
        fact: 'コウモリは滑空ではなく羽ばたいて飛べる唯一の哺乳類です。',
      },
    },
  },
  {
    id: 's07',
    category: 'science',
    correctIndex: 0,
    translations: {
      en: {
        q: 'What part of the cell contains most of its genetic DNA in eukaryotes?',
        options: ['Nucleus', 'Ribosome', 'Golgi body', 'Lysosome'],
        fact: 'Eukaryotic cells store their chromosomal DNA inside the membrane-bound nucleus.',
      },
      es: {
        q: '¿Qué parte de la célula eucariota contiene la mayor parte del ADN genético?',
        options: ['Núcleo', 'Ribosoma', 'Aparato de Golgi', 'Lisosoma'],
        fact: 'Las células eucariotas guardan su ADN cromosómico dentro del núcleo.',
      },
      fr: {
        q: 'Quelle structure d’une cellule eucaryote renferme la majorité de son ADN ?',
        options: ['Noyau', 'Ribosome', 'Appareil de Golgi', 'Lysosome'],
        fact: 'Dans les cellules eucaryotes, l’ADN chromosomique est logé dans le noyau.',
      },
      de: {
        q: 'Welcher Teil einer eukaryotischen Zelle enthält den Großteil der DNA?',
        options: ['Zellkern', 'Ribosom', 'Golgi-Apparat', 'Lysosom'],
        fact: 'Eukaryoten speichern ihre chromosomale DNA im membranumhüllten Zellkern.',
      },
      pt: {
        q: 'Qual parte da célula eucarionte guarda a maior parte do DNA genético?',
        options: ['Núcleo', 'Ribossomo', 'Complexo de Golgi', 'Lisossomo'],
        fact: 'Nas células eucariontes, o DNA cromossômico fica protegido no núcleo.',
      },
      ar: {
        q: 'أي جزء من الخلية حقيقية النواة يحتوي على معظم الحمض النووي؟',
        options: ['النواة', 'الريبوسوم', 'جهاز غولجي', 'الليسوسوم'],
        fact: 'تحتفظ الخلايا حقيقية النواة بالحمض النووي الصبغي داخل النواة.',
      },
      hi: {
        q: 'यूकैरियोटिक कोशिका के किस भाग में अधिकांश आनुवंशिक DNA होता है?',
        options: ['केंद्रक (न्यूक्लियस)', 'राइबोसोम', 'गॉल्जीकाय', 'लाइसोसोम'],
        fact: 'यूकैरियोटिक कोशिकाओं में गुणसूत्रीय DNA केंद्रक के भीतर रहता है।',
      },
      ru: {
        q: 'В какой части эукариотической клетки хранится основная часть ДНК?',
        options: ['Ядро', 'Рибосома', 'Аппарат Гольджи', 'Лизосома'],
        fact: 'В эукариотических клетках хромосомная ДНК находится в клеточном ядре.',
      },
      zh: {
        q: '真核细胞中绝大部分遗传 DNA 位于哪个结构内？',
        options: ['细胞核', '核糖体', '高尔基体', '溶酶体'],
        fact: '真核生物将染色体 DNA 储存在有膜包裹的细胞核中。',
      },
      ja: {
        q: '真核細胞で遺伝情報（DNA）の大部分が存在するのはどこですか？',
        options: ['細胞核', 'リボソーム', 'ゴルジ体', 'リソソーム'],
        fact: '真核細胞では染色体 DNA は膜に包まれた細胞核に収められています。',
      },
    },
  },
  {
    id: 's08',
    category: 'science',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Roughly how long does light take to travel from the Sun to Earth?',
        options: ['8 seconds', '80 seconds', '8 hours', '8 minutes'],
        fact: 'Sunlight travels about 150 million km to reach Earth in ~8 minutes 20 seconds.',
      },
      es: {
        q: '¿Cuánto tarda aproximadamente la luz del Sol en llegar a la Tierra?',
        options: ['8 segundos', '80 segundos', '8 horas', '8 minutos'],
        fact: 'La luz solar recorre ~150 millones de km en unos 8 minutos y 20 segundos.',
      },
      fr: {
        q: 'Combien de temps met environ la lumière du Soleil pour atteindre la Terre ?',
        options: ['8 secondes', '80 secondes', '8 heures', '8 minutes'],
        fact: 'La lumière solaire parcourt ~150 millions de km en environ 8 minutes 20.',
      },
      de: {
        q: 'Wie lange braucht das Licht der Sonne ungefähr bis zur Erde?',
        options: ['8 Sekunden', '80 Sekunden', '8 Stunden', '8 Minuten'],
        fact: 'Sonnenlicht legt die rund 150 Mio. km zur Erde in etwa 8 Minuten 20 Sekunden zurück.',
      },
      pt: {
        q: 'Quanto tempo a luz do Sol leva aproximadamente para chegar à Terra?',
        options: ['8 segundos', '80 segundos', '8 horas', '8 minutos'],
        fact: 'A luz solar percorre cerca de 150 milhões de km em aproximadamente 8 min 20 s.',
      },
      ar: {
        q: 'كم يستغرق ضوء الشمس تقريباً للوصول إلى الأرض؟',
        options: ['8 ثوانٍ', '80 ثانية', '8 ساعات', '8 دقائق'],
        fact: 'يقطع ضوء الشمس نحو 150 مليون كم في قرابة 8 دقائق و20 ثانية.',
      },
      hi: {
        q: 'सूर्य से पृथ्वी तक प्रकाश को पहुँचने में लगभग कितना समय लगता है?',
        options: ['8 सेकंड', '80 सेकंड', '8 घंटे', '8 मिनट'],
        fact: 'सूर्य का प्रकाश लगभग 15 करोड़ किमी की दूरी करीब 8 मिनट 20 सेकंड में तय करता है।',
      },
      ru: {
        q: 'Сколько примерно времени требуется свету от Солнца до Земли?',
        options: ['8 секунд', '80 секунд', '8 часов', '8 минут'],
        fact: 'Свет преодолевает около 150 млн км примерно за 8 минут 20 секунд.',
      },
      zh: {
        q: '太阳光到达地球大约需要多长时间？',
        options: ['8秒', '80秒', '8小时', '8分钟'],
        fact: '太阳光穿越约1.5亿公里到达地球需要约8分20秒。',
      },
      ja: {
        q: '太陽の光が地球に届くまでおよそどれくらいかかりますか？',
        options: ['約8秒', '約80秒', '約8時間', '約8分'],
        fact: '太陽光は約1億5000万kmを約8分20秒かけて地球に届きます。',
      },
    },
  },
  {
    id: 's09',
    category: 'science',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which vitamin is mainly produced in human skin when exposed to sunlight?',
        options: ['Vitamin C', 'Vitamin D', 'Vitamin B12', 'Vitamin K'],
        fact: 'UVB rays trigger vitamin D synthesis in the epidermis.',
      },
      es: {
        q: '¿Qué vitamina produce principalmente la piel humana al exponerse al sol?',
        options: ['Vitamina C', 'Vitamina D', 'Vitamina B12', 'Vitamina K'],
        fact: 'La radiación UVB estimula la síntesis de vitamina D en la piel.',
      },
      fr: {
        q: 'Quelle vitamine la peau humaine synthétise-t-elle principalement grâce au soleil ?',
        options: ['Vitamine C', 'Vitamine D', 'Vitamine B12', 'Vitamine K'],
        fact: 'Les rayons UVB déclenchent la synthèse de la vitamine D dans l’épiderme.',
      },
      de: {
        q: 'Welches Vitamin bildet die menschliche Haut hauptsächlich bei Sonnenlicht?',
        options: ['Vitamin C', 'Vitamin D', 'Vitamin B12', 'Vitamin K'],
        fact: 'UVB-Strahlung regt die Bildung von Vitamin D in der Haut an.',
      },
      pt: {
        q: 'Qual vitamina é produzida principalmente pela pele humana sob luz solar?',
        options: ['Vitamina C', 'Vitamina D', 'Vitamina B12', 'Vitamina K'],
        fact: 'Os raios UVB estimulam a síntese de vitamina D na epiderme.',
      },
      ar: {
        q: 'أي فيتامين ينتجه الجلد البشري أساساً عند التعرض لأشعة الشمس؟',
        options: ['فيتامين C', 'فيتامين D', 'فيتامين B12', 'فيتامين K'],
        fact: 'تحفّز الأشعة فوق البنفسجية UVB تصنيع فيتامين D في البشرة.',
      },
      hi: {
        q: 'सूर्य के प्रकाश के संपर्क में आने पर मानव त्वचा मुख्य रूप से कौन-सा विटामिन बनाती है?',
        options: ['विटामिन C', 'विटामिन D', 'विटामिन B12', 'विटामिन K'],
        fact: 'UVB किरणें त्वचा में विटामिन D के निर्माण को सक्रिय करती हैं।',
      },
      ru: {
        q: 'Какой витамин в основном вырабатывается в коже человека под воздействием солнца?',
        options: ['Витамин C', 'Витамин D', 'Витамин B12', 'Витамин K'],
        fact: 'УФ-лучи спектра B запускают синтез витамина D в коже.',
      },
      zh: {
        q: '人体皮肤在阳光照射下主要合成哪种维生素？',
        options: ['维生素 C', '维生素 D', '维生素 B12', '维生素 K'],
        fact: '紫外线 UVB 会促进表皮合成维生素 D。',
      },
      ja: {
        q: '日光を浴びることで人間の皮膚が主に生成するビタミンはどれですか？',
        options: ['ビタミンC', 'ビタミンD', 'ビタミンB12', 'ビタミンK'],
        fact: 'UVB 波が皮膚でのビタミンD合成を促します。',
      },
    },
  },
  {
    id: 's10',
    category: 'science',
    correctIndex: 2,
    translations: {
      en: {
        q: 'What is the hardest naturally occurring mineral on the Mohs scale?',
        options: ['Quartz', 'Topaz', 'Diamond', 'Corundum'],
        fact: 'Diamond scores 10, the maximum value on the Mohs hardness scale.',
      },
      es: {
        q: '¿Cuál es el mineral natural más duro en la escala de Mohs?',
        options: ['Cuarzo', 'Topacio', 'Diamante', 'Corindón'],
        fact: 'El diamante alcanza el nivel 10, el máximo en la escala de Mohs.',
      },
      fr: {
        q: 'Quel est le minéral naturel le plus dur sur l’échelle de Mohs ?',
        options: ['Quartz', 'Topaze', 'Diamant', 'Corindon'],
        fact: 'Le diamant occupe le niveau 10, le sommet de l’échelle de Mohs.',
      },
      de: {
        q: 'Welches natürlich vorkommende Mineral ist das härteste auf der Mohs-Skala?',
        options: ['Quarz', 'Topas', 'Diamant', 'Korund'],
        fact: 'Diamant erreicht den Höchstwert 10 auf der Mohsschen Härteskala.',
      },
      pt: {
        q: 'Qual é o mineral natural mais duro na escala de Mohs?',
        options: ['Quartzo', 'Topázio', 'Diamante', 'Coríndon'],
        fact: 'O diamante atinge nota 10, o topo da escala de dureza de Mohs.',
      },
      ar: {
        q: 'ما أصلب معدن طبيعي على مقياس موس للصلابة؟',
        options: ['الكوارتز', 'التوباز', 'الألماس', 'الكورندم'],
        fact: 'يسجل الألماس الدرجة 10 وهي الأعلى على مقياس موس.',
      },
      hi: {
        q: 'मोह्स पैमाने पर प्राकृतिक रूप से पाया जाने वाला सबसे कठोर खनिज कौन-सा है?',
        options: ['क्वार्ट्ज़', 'पुखराज', 'हीरा', 'कोरंडम'],
        fact: 'मोह्स कठोरता पैमाने पर हीरे का मान अधिकतम 10 होता है।',
      },
      ru: {
        q: 'Какой природный минерал является самым твёрдым по шкале Мооса?',
        options: ['Кварц', 'Топаз', 'Алмаз', 'Корунд'],
        fact: 'Алмаз имеет максимальный балл 10 по шкале твёрдости Мооса.',
      },
      zh: {
        q: '在莫氏硬度表中，天然最硬的矿物是什么？',
        options: ['石英', '黄玉', '金刚石（钻石）', '刚玉'],
        fact: '金刚石在莫氏硬度表中位居最高级 10。',
      },
      ja: {
        q: 'モース硬度計で最も硬い天然鉱物はどれですか？',
        options: ['石英', 'トパーズ', 'ダイヤモンド', 'コランダム'],
        fact: 'ダイヤモンドはモース硬度の最高値 10 を示します。',
      },
    },
  },
  {
    id: 's11',
    category: 'science',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which blood type is known as the universal red-cell donor?',
        options: ['O negative', 'AB positive', 'A positive', 'B negative'],
        fact: 'O negative red blood cells lack A, B, and Rh antigens.',
      },
      es: {
        q: '¿Qué grupo sanguíneo se conoce como donante universal de glóbulos rojos?',
        options: ['O negativo', 'AB positivo', 'A positivo', 'B negativo'],
        fact: 'Los glóbulos rojos O negativo carecen de antígenos A, B y Rh.',
      },
      fr: {
        q: 'Quel groupe sanguin est le donneur universel de globules rouges ?',
        options: ['O négatif', 'AB positif', 'A positif', 'B négatif'],
        fact: 'Les globules rouges O négatif sont dépourvus d’antigènes A, B et Rh.',
      },
      de: {
        q: 'Welche Blutgruppe gilt als Universalspender für rote Blutkörperchen?',
        options: ['0 negativ', 'AB positiv', 'A positiv', 'B negativ'],
        fact: 'Erythrozyten der Gruppe 0 negativ tragen weder A-, B- noch Rh-Antigene.',
      },
      pt: {
        q: 'Qual tipo sanguíneo é conhecido como doador universal de hemácias?',
        options: ['O negativo', 'AB positivo', 'A positivo', 'B negativo'],
        fact: 'As hemácias O negativo não possuem antígenos A, B nem fator Rh.',
      },
      ar: {
        q: 'أي فصيلة دم تُعرف بالمتبرع العام لخلايا الدم الحمراء؟',
        options: ['O سالب', 'AB موجب', 'A موجب', 'B سالب'],
        fact: 'تخلو خلايا الدم الحمراء من فصيلة O سالب من مستضدات A و B وعامل Rh.',
      },
      hi: {
        q: 'किस रक्त समूह को लाल रक्त कोशिकाओं का सार्वभौमिक दाता कहा जाता है?',
        options: ['O नेगेटिव', 'AB पॉज़िटिव', 'A पॉज़िटिव', 'B नेगेटिव'],
        fact: 'O नेगेटिव लाल रक्त कोशिकाओं में A, B और Rh एंटीजन नहीं होते।',
      },
      ru: {
        q: 'Какая группа крови считается универсальным донором эритроцитов?',
        options: ['O (I) отрицательная', 'AB (IV) положительная', 'A (II) положительная', 'B (III) отрицательная'],
        fact: 'Эритроциты группы I (O) Rh- не содержат антигенов A, B и резус-фактора.',
      },
      zh: {
        q: '哪种血型被称为红细胞的“万能供血者”？',
        options: ['O型阴性', 'AB型阳性', 'A型阳性', 'B型阴性'],
        fact: 'O型阴性红细胞表面不含 A、B 和 Rh 抗原。',
      },
      ja: {
        q: '赤血球の「ユニバーサルドナー（万能供血者）」とされる血液型はどれですか？',
        options: ['O型 Rhマイナス', 'AB型 Rhプラス', 'A型 Rhプラス', 'B型 Rhマイナス'],
        fact: 'O型 Rhマイナスの赤血球には A・B・Rh 抗原がありません。',
      },
    },
  },
  {
    id: 's12',
    category: 'science',
    correctIndex: 2,
    translations: {
      en: {
        q: 'What unit measures electrical resistance?',
        options: ['Watt', 'Volt', 'Ohm', 'Ampere'],
        fact: 'Electrical resistance is measured in ohms (Ω), named after Georg Ohm.',
      },
      es: {
        q: '¿Qué unidad mide la resistencia eléctrica?',
        options: ['Vatio', 'Voltio', 'Ohmio', 'Amperio'],
        fact: 'La resistencia eléctrica se mide en ohmios (Ω) en honor a Georg Ohm.',
      },
      fr: {
        q: 'Quelle unité mesure la résistance électrique ?',
        options: ['Watt', 'Volt', 'Ohm', 'Ampère'],
        fact: 'La résistance électrique s’exprime en ohms (Ω), d’après Georg Ohm.',
      },
      de: {
        q: 'Welche Einheit misst den elektrischen Widerstand?',
        options: ['Watt', 'Volt', 'Ohm', 'Ampere'],
        fact: 'Der elektrische Widerstand wird in Ohm (Ω) angegeben.',
      },
      pt: {
        q: 'Qual unidade mede a resistência elétrica?',
        options: ['Watt', 'Volt', 'Ohm', 'Ampère'],
        fact: 'A resistência elétrica é medida em ohms (Ω), em homenagem a Georg Ohm.',
      },
      ar: {
        q: 'ما الوحدة المستخدمة لقياس المقاومة الكهربائية؟',
        options: ['واط', 'فولت', 'أوم', 'أمبير'],
        fact: 'تُقاس المقاومة الكهربائية بوحدة الأوم (Ω) نسبةً إلى غيورغ أوم.',
      },
      hi: {
        q: 'विद्युत प्रतिरोध को किस इकाई में मापा जाता है?',
        options: ['वाट', 'वोल्ट', 'ओम', 'एम्पीयर'],
        fact: 'विद्युत प्रतिरोध को जॉर्ज ओम के नाम पर ओम (Ω) में मापा जाता है।',
      },
      ru: {
        q: 'В каких единицах измеряется электрическое сопротивление?',
        options: ['Ватт', 'Вольт', 'Ом', 'Ампер'],
        fact: 'Электрическое сопротивление измеряется в омах (Ω).',
      },
      zh: {
        q: '电阻的测量单位是什么？',
        options: ['瓦特', '伏特', '欧姆', '安培'],
        fact: '电阻的单位是欧姆（Ω），以物理学家乔治·欧姆命名。',
      },
      ja: {
        q: '電気抵抗を測る単位は何ですか？',
        options: ['ワット', 'ボルト', 'オーム', 'アンペア'],
        fact: '電気抵抗はゲオルク・オームにちなんでオーム（Ω）で表されます。',
      },
    },
  },
];
