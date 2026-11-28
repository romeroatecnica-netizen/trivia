import type {QuizQuestion} from '../types/quiz';

export const ARTS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'a01',
    category: 'arts',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Who painted The Starry Night in 1889?',
        options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Paul Cézanne'],
        fact: 'Van Gogh painted The Starry Night while staying at Saint-Rémy-de-Provence.',
      },
      es: {
        q: '¿Quién pintó La noche estrellada en 1889?',
        options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Paul Cézanne'],
        fact: 'Van Gogh pintó La noche estrellada durante su estancia en Saint-Rémy-de-Provence.',
      },
      fr: {
        q: 'Qui a peint La Nuit étoilée en 1889 ?',
        options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Paul Cézanne'],
        fact: 'Van Gogh a peint La Nuit étoilée lors de son séjour à Saint-Rémy-de-Provence.',
      },
      de: {
        q: 'Wer malte 1889 das Gemälde „Sternennacht“?',
        options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Paul Cézanne'],
        fact: 'Van Gogh schuf die „Sternennacht“ 1889 in Saint-Rémy-de-Provence.',
      },
      pt: {
        q: 'Quem pintou A Noite Estrelada em 1889?',
        options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Paul Cézanne'],
        fact: 'Van Gogh pintou A Noite Estrelada durante sua estadia em Saint-Rémy-de-Provence.',
      },
      ar: {
        q: 'من رسم لوحة «ليلة النجوم» عام 1889؟',
        options: ['كلود مونيه', 'فينسنت فان غوخ', 'بابلو بيكاسو', 'بول سيزان'],
        fact: 'رسم فان غوخ «ليلة النجوم» أثناء إقامته في سان ريمي دو بروفانس.',
      },
      hi: {
        q: '1889 में प्रसिद्ध पेंटिंग "द स्टारी नाइट" किसने बनाई थी?',
        options: ['क्लॉड मोने', 'विंसेंट वैन गॉग', 'पाब्लो पिकासो', 'पॉल सेज़ान'],
        fact: 'वैन गॉग ने यह कृति फ्रांस के साँ-रेमी-द-प्रोवेंस में बनाई थी।',
      },
      ru: {
        q: 'Кто написал картину «Звёздная ночь» в 1889 году?',
        options: ['Клод Моне', 'Винсент ван Гог', 'Пабло Пикассо', 'Поль Сезанн'],
        fact: 'Ван Гог написал «Звёздную ночь» в Сен-Реми-де-Прованс.',
      },
      zh: {
        q: '1889年《星夜》是谁的画作？',
        options: ['克劳德·莫奈', '文森特·梵高', '巴勃罗·毕加索', '保罗·塞尚'],
        fact: '梵高于1889年在法国圣雷米创作了《星夜》。',
      },
      ja: {
        q: '1889年に『星月夜』を描いた画家は誰ですか？',
        options: ['クロード・モネ', 'フィンセント・ファン・ゴッホ', 'パブロ・ピカソ', 'ポール・セザンヌ'],
        fact: 'ゴッホはサン＝レミ＝ド＝プロヴァンス滞在中に『星月夜』を描きました。',
      },
    },
  },
  {
    id: 'a02',
    category: 'arts',
    correctIndex: 0,
    translations: {
      en: {
        q: 'How many keys does a standard modern concert piano have?',
        options: ['88', '76', '96', '64'],
        fact: 'A standard piano features 52 white keys and 36 black keys.',
      },
      es: {
        q: '¿Cuántas teclas tiene un piano de concierto estándar moderno?',
        options: ['88', '76', '96', '64'],
        fact: 'Un piano estándar cuenta con 52 teclas blancas y 36 teclas negras.',
      },
      fr: {
        q: 'Combien de touches comporte un piano de concert standard ?',
        options: ['88', '76', '96', '64'],
        fact: 'Un piano standard possède 52 touches blanches et 36 touches noires.',
      },
      de: {
        q: 'Wie viele Tasten hat ein moderner Standard-Konzertflügel?',
        options: ['88', '76', '96', '64'],
        fact: 'Ein Standardklavier hat 52 weiße und 36 schwarze Tasten.',
      },
      pt: {
        q: 'Quantas teclas tem um piano de concerto padrão moderno?',
        options: ['88', '76', '96', '64'],
        fact: 'Um piano padrão possui 52 teclas brancas e 36 teclas pretas.',
      },
      ar: {
        q: 'كم مفتاحاً في البيانو القياسي الحديث؟',
        options: ['88', '76', '96', '64'],
        fact: 'يضم البيانو القياسي 52 مفتاحاً أبيض و36 مفتاحاً أسود.',
      },
      hi: {
        q: 'एक मानक आधुनिक कॉन्सर्ट पियानो में कितनी कुंजियाँ (कीज़) होती हैं?',
        options: ['88', '76', '96', '64'],
        fact: 'मानक पियानो में 52 सफेद और 36 काली कुंजियाँ होती हैं।',
      },
      ru: {
        q: 'Сколько клавиш у стандартного современного концертного пианино?',
        options: ['88', '76', '96', '64'],
        fact: 'Стандартный инструмент имеет 52 белые и 36 чёрных клавиш.',
      },
      zh: {
        q: '一架标准的现代音乐会钢琴有多少个琴键？',
        options: ['88', '76', '96', '64'],
        fact: '标准钢琴包含52个白键和36个黑键。',
      },
      ja: {
        q: '標準的な現代のコンサートピアノには鍵盤がいくつありますか？',
        options: ['88', '76', '96', '64'],
        fact: '標準的なピアノは白鍵52個と黒鍵36個の計88鍵です。',
      },
    },
  },
  {
    id: 'a03',
    category: 'arts',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Who directed the 1993 dinosaur blockbuster Jurassic Park?',
        options: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Ridley Scott'],
        fact: 'Steven Spielberg’s Jurassic Park pioneered photorealistic CGI and animatronics.',
      },
      es: {
        q: '¿Quién dirigió la película Parque Jurásico (Jurassic Park) en 1993?',
        options: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Ridley Scott'],
        fact: 'Steven Spielberg combinó animatrónica y CGI pionero en Jurassic Park.',
      },
      fr: {
        q: 'Qui a réalisé le film Jurassic Park sorti en 1993 ?',
        options: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Ridley Scott'],
        fact: 'Steven Spielberg y a marié animatroniques et effets numériques révolutionnaires.',
      },
      de: {
        q: 'Wer führte 1993 beim Filmklassiker „Jurassic Park“ Regie?',
        options: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Ridley Scott'],
        fact: 'Steven Spielberg setzte in „Jurassic Park“ Maßstäbe bei Animatronik und CGI.',
      },
      pt: {
        q: 'Quem dirigiu o filme Jurassic Park em 1993?',
        options: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Ridley Scott'],
        fact: 'Steven Spielberg combinou animatrônica e computação gráfica pioneira no filme.',
      },
      ar: {
        q: 'من أخرج فيلم «الحديقة الجوراسية» عام 1993؟',
        options: ['جيمس كاميرون', 'جورج لوكاس', 'ستيفن سبيلبرغ', 'ريدلي سكوت'],
        fact: 'قدّم ستيفن سبيلبرغ مزيجاً رائداً من المجسمات والرسوم الحاسوبية.',
      },
      hi: {
        q: '1993 की प्रसिद्ध फ़िल्म "जुरासिक पार्क" के निर्देशक कौन थे?',
        options: ['जेम्स कैमरन', 'जॉर्ज लुकास', 'स्टीवन स्पीलबर्ग', 'रिडले स्कॉट'],
        fact: 'स्टीवन स्पीलबर्ग ने इसमें एनिमेट्रॉनिक्स और CGI का ऐतिहासिक उपयोग किया।',
      },
      ru: {
        q: 'Кто снял фильм «Парк юрского периода» в 1993 году?',
        options: ['Джеймс Кэмерон', 'Джордж Лукас', 'Стивен Спилберг', 'Ридли Скотт'],
        fact: 'Стивен Спилберг объединил в фильме аниматронику и новаторскую компьютерную графику.',
      },
      zh: {
        q: '1993年电影《侏罗纪公园》的导演是谁？',
        options: ['詹姆斯·卡梅隆', '乔治·卢卡斯', '史蒂文·斯皮尔伯格', '雷德利·斯科特'],
        fact: '斯皮尔伯格在该片中开创性地结合了机械模型与电脑特效。',
      },
      ja: {
        q: '1993年公開の映画『ジュラシック・パーク』の監督は誰ですか？',
        options: ['ジェームズ・キャメロン', 'ジョージ・ルーカス', 'スティーヴン・スピルバーグ', 'リドリー・スコット'],
        fact: 'スピルバーグ監督はアニマトロニクスと先進的なCGを融合させました。',
      },
    },
  },
  {
    id: 'a04',
    category: 'arts',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which Japanese studio produced Spirited Away (2001)?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Directed by Hayao Miyazaki at Studio Ghibli, it won the Academy Award for Best Animated Feature.',
      },
      es: {
        q: '¿Qué estudio japonés produjo El viaje de Chihiro (2001)?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Dirigida por Hayao Miyazaki en Studio Ghibli, ganó el Óscar a la mejor película animada.',
      },
      fr: {
        q: 'Quel studio japonais a produit Le Voyage de Chihiro (2001) ?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Réalisé par Hayao Miyazaki chez Studio Ghibli, il remporta l’Oscar du meilleur film d’animation.',
      },
      de: {
        q: 'Welches japanische Studio produzierte „Chihiros Reise ins Zauberland“ (2001)?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Unter der Regie von Hayao Miyazaki gewann der Ghibli-Film einen Oscar.',
      },
      pt: {
        q: 'Qual estúdio japonês produziu A Viagem de Chihiro (2001)?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Dirigido por Hayao Miyazaki no Studio Ghibli, venceu o Oscar de Melhor Animação.',
      },
      ar: {
        q: 'أي استوديو ياباني أنتج فيلم «المخطوفة» (Spirited Away) عام 2001؟',
        options: ['توي أنيميشن', 'كيوتو أنيميشن', 'مادهاوس', 'استوديو غيبلي'],
        fact: 'أخرج هاياو ميازاكي الفيلم في استوديو غيبلي وفاز بجائزة الأوسكار.',
      },
      hi: {
        q: '2001 की एनिमेटेड फ़िल्म "स्पिरिटेड अवे" किस जापानी स्टूडियो ने बनाई थी?',
        options: ['टोई एनिमेशन', 'क्योटो एनिमेशन', 'मैडहाउस', 'स्टूडियो घिबली'],
        fact: 'स्टूडियो घिबली में हयाओ मियाज़ाकी द्वारा निर्देशित इस फ़िल्म ने ऑस्कर जीता।',
      },
      ru: {
        q: 'Какая японская студия выпустила аниме «Унесённые призраками» (2001)?',
        options: ['Toei Animation', 'Kyoto Animation', 'Madhouse', 'Studio Ghibli'],
        fact: 'Фильм Хаяо Миядзаки на студии Ghibli получил премию «Оскар».',
      },
      zh: {
        q: '2001年动画电影《千与千寻》由哪家日本动画工作室制作？',
        options: ['东映动画', '京都动画', '疯房子 Madhouse', '吉卜力工作室'],
        fact: '宫崎骏在吉卜力工作室执导该片并荣获奥斯卡最佳动画长片奖。',
      },
      ja: {
        q: '2001年公開の映画『千と千尋の神隠し』を制作した日本のスタジオはどれですか？',
        options: ['東映アニメーション', '京都アニメーション', 'マッドハウス', 'スタジオジブリ'],
        fact: 'スタジオジブリ制作・宮崎駿監督の本作はアカデミー長編アニメ映画賞を受賞しました。',
      },
    },
  },
  {
    id: 'a05',
    category: 'arts',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Who wrote the novel 1984, introducing terms like "Big Brother"?',
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
        fact: 'George Orwell published 1984 in 1949 as a dystopian warning on surveillance.',
      },
      es: {
        q: '¿Quién escribió la novela 1984, popularizando el término "Gran Hermano"?',
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
        fact: 'George Orwell publicó 1984 en 1949 como crítica distópica al totalitarismo.',
      },
      fr: {
        q: 'Qui a écrit le roman 1984, à l’origine de l’expression « Big Brother » ?',
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
        fact: 'George Orwell publia 1984 en 1949.',
      },
      de: {
        q: 'Wer schrieb den Roman „1984“, aus dem der Begriff „Big Brother“ stammt?',
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
        fact: 'George Orwell veröffentlichte die Dystopie „1984“ im Jahr 1949.',
      },
      pt: {
        q: 'Quem escreveu o romance 1984, famoso pelo termo "Grande Irmão"?',
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
        fact: 'George Orwell publicou 1984 em 1949.',
      },
      ar: {
        q: 'من ألّف رواية «1984» التي اشتهرت بعبارة «الأخ الأكبر»؟',
        options: ['ألدوس هكسلي', 'جورج أورويل', 'راي برادبري', 'إتش جي ويلز'],
        fact: 'نشر جورج أورويل رواية 1984 عام 1949.',
      },
      hi: {
        q: 'प्रसिद्ध उपन्यास "1984" किसने लिखा था, जिससे "बिग ब्रदर" शब्द लोकप्रिय हुआ?',
        options: ['ऑल्डस हक्सले', 'जॉर्ज ऑरवेल', 'रे ब्रैडबरी', 'एच. जी. वेल्स'],
        fact: 'जॉर्ज ऑरवेल ने 1949 में यह डिस्टोपियन उपन्यास प्रकाशित किया था।',
      },
      ru: {
        q: 'Кто написал роман «1984», откуда пришло выражение «Большой Брат»?',
        options: ['Олдос Хаксли', 'Джордж Оруэлл', 'Рэй Брэдбери', 'Герберт Уэллс'],
        fact: 'Джордж Оруэлл опубликовал антиутопию «1984» в 1949 году.',
      },
      zh: {
        q: '《1984》这部提出“老大哥”概念的小说作者是谁？',
        options: ['奥尔德斯·赫胥黎', '乔治·奥威尔', '雷·布拉德伯里', '赫伯特·乔治·威尔斯'],
        fact: '乔治·奥威尔于1949年出版了反乌托邦名著《1984》。',
      },
      ja: {
        q: '「ビッグ・ブラザー」という言葉で知られる小説『1984年』の著者は誰ですか？',
        options: ['オルダス・ハクスリー', 'ジョージ・オーウェル', 'レイ・ブラッドベリ', 'H・G・ウェルズ'],
        fact: 'ジョージ・オーウェルは1949年にディストピア小説『1984年』を発表しました。',
      },
    },
  },
  {
    id: 'a06',
    category: 'arts',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which classical composer wrote the Ninth Symphony ("Ode to Joy")?',
        options: ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 'Franz Schubert'],
        fact: 'Beethoven premiered his Ninth Symphony in Vienna in 1824.',
      },
      es: {
        q: '¿Qué compositor clásico creó la Novena Sinfonía ("Himno a la Alegría")?',
        options: ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 'Franz Schubert'],
        fact: 'Beethoven estrenó su Novena Sinfonía en Viena en 1824.',
      },
      fr: {
        q: 'Quel compositeur a écrit la Neuvième Symphonie (« Hymne à la joie ») ?',
        options: ['Wolfgang Amadeus Mozart', 'Jean-Sébastien Bach', 'Ludwig van Beethoven', 'Franz Schubert'],
        fact: 'Beethoven créa sa Neuvième Symphonie à Vienne en 1824.',
      },
      de: {
        q: 'Welcher Komponist schuf die Neunte Sinfonie („Ode an die Freude“)?',
        options: ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 'Franz Schubert'],
        fact: 'Beethoven brachte seine Neunte Sinfonie 1824 in Wien zur Uraufführung.',
      },
      pt: {
        q: 'Qual compositor clássico criou a Nona Sinfonia ("Hino à Alegria")?',
        options: ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 'Franz Schubert'],
        fact: 'Beethoven estreou sua Nona Sinfonia em Viena em 1824.',
      },
      ar: {
        q: 'أي مؤلف موسيقي كلاسيكي ألّف السيمفونية التاسعة («نشيد الفرح»)؟',
        options: ['فولفغانغ أماديوس موزارت', 'يوهان سيباستيان باخ', 'لودفيغ فان بيتهوفن', 'فرانتس شوبرت'],
        fact: 'قدّم بيتهوفن السيمفونية التاسعة لأول مرة في فيينا عام 1824.',
      },
      hi: {
        q: 'किस शास्त्रीय संगीतकार ने नाइंथ सिम्फनी ("ओड टू जॉय") की रचना की?',
        options: ['वुल्फगैंग अमाडेउस मोज़ार्ट', 'जोहान सेबेस्टियन बाख', 'लुडविग वैन बीथोवेन', 'फ्रांज़ शुबर्ट'],
        fact: 'बीथोवेन ने 1824 में वियना में अपनी नौवीं सिम्फनी का प्रीमियर किया।',
      },
      ru: {
        q: 'Кто из композиторов написал Девятую симфонию («Ода к радости»)?',
        options: ['Вольфганг Амадей Моцарт', 'Иоганн Себастьян Бах', 'Людвиг ван Бетховен', 'Франц Шуберт'],
        fact: 'Премьера Девятой симфонии Бетховена состоялась в Вене в 1824 году.',
      },
      zh: {
        q: '哪位古典作曲家创作了《第九交响曲》（《欢乐颂》）？',
        options: ['莫扎特', '巴赫', '贝多芬', '舒伯特'],
        fact: '贝多芬的《第九交响曲》于1824年在维也纳首演。',
      },
      ja: {
        q: '『歓喜の歌』を含む交響曲第9番を作曲した音楽家は誰ですか？',
        options: ['モーツァルト', 'バッハ', 'ベートーヴェン', 'シューベルト'],
        fact: 'ベートーヴェンの交響曲第9番は1824年にウィーンで初演されました。',
      },
    },
  },
  {
    id: 'a07',
    category: 'arts',
    correctIndex: 0,
    translations: {
      en: {
        q: 'In music notation, what does the Italian term "forte" instruct performers to play?',
        options: ['Loudly', 'Softly', 'Very slowly', 'Smoothly'],
        fact: 'Forte (marked f) means loud/strong, while piano (p) means soft.',
      },
      es: {
        q: 'En notación musical, ¿qué indica el término italiano "forte"?',
        options: ['Fuerte / con intensidad', 'Suave / bajito', 'Muy lento', 'Ligado'],
        fact: 'Forte (f) indica intensidad fuerte, frente a piano (p) que indica suavidad.',
      },
      fr: {
        q: 'En solfège, qu’indique le terme italien « forte » ?',
        options: ['Fort', 'Doux', 'Très lent', 'Lié'],
        fact: 'Forte (f) signifie jouer avec force, à l’inverse de piano (p).',
      },
      de: {
        q: 'Was bedeutet in der Musiknotation die italienische Vortragsanweisung „forte“?',
        options: ['Laut / kräftig', 'Leise', 'Sehr langsam', 'Gebunden'],
        fact: 'Forte (f) verlangt ein kräftiges Spiel, das Gegenteil ist piano (p).',
      },
      pt: {
        q: 'Na notação musical, o que indica o termo italiano "forte"?',
        options: ['Com intensidade / alto', 'Suave / baixo', 'Muito lento', 'Ligado'],
        fact: 'Forte (f) orienta tocar com volume forte, ao contrário de piano (p).',
      },
      ar: {
        q: 'في التدوين الموسيقي، ماذا يعني المصطلح الإيطالي «forte»؟',
        options: ['بصوت قوي ومرتفع', 'بصوت خافت', 'ببطء شديد', 'بشكل متصل'],
        fact: 'يشير الرمز f (forte) إلى العزف بقوة، بينما يشير p إلى الخفوت.',
      },
      hi: {
        q: 'संगीत संकेतन में इतालवी शब्द "forte" बजाने वाले को क्या निर्देश देता है?',
        options: ['ज़ोर से / तेज़ आवाज़ में', 'धीमे / हल्के से', 'बहुत धीरे', 'लगातार जोड़कर'],
        fact: 'Forte (f) का अर्थ तेज़/मज़बूत ध्वनि है, जबकि piano (p) का अर्थ धीमा होता है।',
      },
      ru: {
        q: 'Что означает итальянский музыкальный термин «forte»?',
        options: ['Громко', 'Тихо', 'Очень медленно', 'Плавно'],
        fact: 'Forte (f) означает громко, в отличие от piano (p) — тихо.',
      },
      zh: {
        q: '在乐谱记号中，意大利语“forte”（记作 f）指示演奏者如何演奏？',
        options: ['强奏（响亮）', '弱奏（轻柔）', '极慢', '连贯'],
        fact: 'forte（f）表示强奏，而 piano（p）表示弱奏。',
      },
      ja: {
        q: '楽譜の音楽記号でイタリア語の「forte（フォルテ）」はどう演奏する指示ですか？',
        options: ['強く', '弱く', 'とても遅く', '滑らかに'],
        fact: 'フォルテ（f）は「強く」、ピアノ（p）は「弱く」を意味します。',
      },
    },
  },
  {
    id: 'a08',
    category: 'arts',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which museum in Paris houses the Mona Lisa and the Winged Victory of Samothrace?',
        options: ['Musée d’Orsay', 'Centre Pompidou', 'Musée Rodin', 'The Louvre'],
        fact: 'The Louvre is the most visited art museum in the world.',
      },
      es: {
        q: '¿Qué museo de París alberga la Mona Lisa y la Victoria de Samotracia?',
        options: ['Museo de Orsay', 'Centro Pompidou', 'Museo Rodin', 'Museo del Louvre'],
        fact: 'El Louvre es el museo de arte más visitado del mundo.',
      },
      fr: {
        q: 'Quel musée parisien abrite La Joconde et la Victoire de Samothrace ?',
        options: ['Musée d’Orsay', 'Centre Pompidou', 'Musée Rodin', 'Le Louvre'],
        fact: 'Le musée du Louvre est le musée d’art le plus visité au monde.',
      },
      de: {
        q: 'Welches Pariser Museum beherbergt die Mona Lisa und die Nike von Samothrake?',
        options: ['Musée d’Orsay', 'Centre Pompidou', 'Musée Rodin', 'Der Louvre'],
        fact: 'Der Louvre ist das meistbesuchte Kunstmuseum der Welt.',
      },
      pt: {
        q: 'Qual museu de Paris abriga a Mona Lisa e a Vitória de Samotrácia?',
        options: ['Museu d’Orsay', 'Centro Pompidou', 'Museu Rodin', 'Museu do Louvre'],
        fact: 'O Louvre é o museu de arte mais visitado do mundo.',
      },
      ar: {
        q: 'أي متحف في باريس يضم لوحة الموناليزا وتمثال النصر المجنح؟',
        options: ['متحف أورساي', 'مركز بومبيدو', 'متحف رودان', 'متحف اللوفر'],
        fact: 'يُعد متحف اللوفر أكثر متاحف الفنون زيارةً في العالم.',
      },
      hi: {
        q: 'पेरिस के किस संग्रहालय में मोना लिसा और विंग्ड विक्ट्री ऑफ़ समोथ्रेस रखी गई हैं?',
        options: ['म्यूज़ी डी’ऑर्से', 'सेंटर पॉम्पिडू', 'म्यूज़ी रोदिन', 'लूव्र संग्रहालय'],
        fact: 'लूव्र दुनिया का सबसे अधिक देखा जाने वाला कला संग्रहालय है।',
      },
      ru: {
        q: 'В каком парижском музее хранятся «Мона Лиза» и Ника Самофракийская?',
        options: ['Музей Орсе', 'Центр Помпиду', 'Музей Родена', 'Лувр'],
        fact: 'Лувр — самый посещаемый художественный музей в мире.',
      },
      zh: {
        q: '巴黎哪座博物馆收藏了《蒙娜丽莎》和《萨莫色雷斯的胜利女神》？',
        options: ['奥赛博物馆', '蓬皮杜中心', '罗丹美术馆', '卢浮宫'],
        fact: '卢浮宫是世界上参观人数最多的艺术博物馆。',
      },
      ja: {
        q: '『モナ・リザ』と『サモトラケのニケ』が所蔵されているパリの美術館はどれですか？',
        options: ['オルセー美術館', 'ポンピドゥー・センター', 'ロダン美術館', 'ルーヴル美術館'],
        fact: 'ルーヴル美術館は世界で最も来館者の多い美術館です。',
      },
    },
  },
  {
    id: 'a09',
    category: 'arts',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which playwright wrote Hamlet, Macbeth, and Romeo and Juliet?',
        options: ['Christopher Marlowe', 'William Shakespeare', 'Molière', 'Sophocles'],
        fact: 'William Shakespeare wrote around 39 plays in late 16th- and early 17th-century England.',
      },
      es: {
        q: '¿Qué dramaturgo escribió Hamlet, Macbeth y Romeo y Julieta?',
        options: ['Christopher Marlowe', 'William Shakespeare', 'Molière', 'Sófocles'],
        fact: 'William Shakespeare escribió cerca de 39 obras teatrales entre los siglos XVI y XVII.',
      },
      fr: {
        q: 'Quel dramaturge a écrit Hamlet, Macbeth et Roméo et Juliette ?',
        options: ['Christopher Marlowe', 'William Shakespeare', 'Molière', 'Sophocle'],
        fact: 'William Shakespeare a écrit environ 39 pièces entre la fin du XVIe et le début du XVIIe siècle.',
      },
      de: {
        q: 'Welcher Dramatiker schrieb Hamlet, Macbeth und Romeo und Julia?',
        options: ['Christopher Marlowe', 'William Shakespeare', 'Molière', 'Sophokles'],
        fact: 'William Shakespeare verfasste rund 39 Theaterstücke.',
      },
      pt: {
        q: 'Qual dramaturgo escreveu Hamlet, Macbeth e Romeu e Julieta?',
        options: ['Christopher Marlowe', 'William Shakespeare', 'Molière', 'Sófocles'],
        fact: 'William Shakespeare escreveu cerca de 39 peças teatrais.',
      },
      ar: {
        q: 'من الكاتب المسرحي الذي ألّف هاملت وماكبث وروميو وجولييت؟',
        options: ['كريستوفر مارلو', 'ويليام شكسبير', 'موليير', 'سوفوكليس'],
        fact: 'ألّف ويليام شكسبير نحو 39 مسرحية خالدة.',
      },
      hi: {
        q: 'हैमलेट, मैकबेथ और रोमियो एंड जूलियट किस नाटककार ने लिखे थे?',
        options: ['क्रिस्टोफर मार्लो', 'विलियम शेक्सपियर', 'मोलिएर', 'सोफ़ोक्लीज़'],
        fact: 'विलियम शेक्सपियर ने लगभग 39 प्रसिद्ध नाटकों की रचना की।',
      },
      ru: {
        q: 'Какой драматург написал пьесы «Гамлет», «Макбет» и «Ромео и Джульетта»?',
        options: ['Кристофер Марло', 'Уильям Шекспир', 'Мольер', 'Софокл'],
        fact: 'Уильям Шекспир создал около 39 пьес на рубеже XVI и XVII веков.',
      },
      zh: {
        q: '《哈姆雷特》《麦克白》和《罗密欧与朱丽叶》的剧作家是谁？',
        options: ['克里斯托弗·马洛', '威廉·莎士比亚', '莫里哀', '索福克勒斯'],
        fact: '莎士比亚在16世纪末至17世纪初创作了约39部戏剧。',
      },
      ja: {
        q: '『ハムレット』『マクベス』『ロミオとジュリエット』を書いた劇作家は誰ですか？',
        options: ['クリストファー・マーロウ', 'ウィリアム・シェイクスピア', 'モリエール', 'ソポクレス'],
        fact: 'シェイクスピアは16世紀末から17世紀初頭にかけて約39編の戯曲を書きました。',
      },
    },
  },
  {
    id: 'a10',
    category: 'arts',
    correctIndex: 2,
    translations: {
      en: {
        q: 'What is the traditional Japanese art of paper folding called?',
        options: ['Ikebana', 'Bonsai', 'Origami', 'Calligraphy'],
        fact: 'Origami combines ori ("folding") and kami ("paper").',
      },
      es: {
        q: '¿Cómo se llama el arte tradicional japonés de doblar papel?',
        options: ['Ikebana', 'Bonsái', 'Origami', 'Sumi-e'],
        fact: 'Origami proviene de ori (doblar) y kami (papel).',
      },
      fr: {
        q: 'Comment s’appelle l’art traditionnel japonais du pliage du papier ?',
        options: ['Ikebana', 'Bonsaï', 'Origami', 'Calligraphie'],
        fact: 'Origami vient des mots japonais ori (plier) et kami (papier).',
      },
      de: {
        q: 'Wie heißt die traditionelle japanische Kunst des Papierfaltens?',
        options: ['Ikebana', 'Bonsai', 'Origami', 'Kalligrafie'],
        fact: 'Origami setzt sich aus ori (falten) und kami (Papier) zusammen.',
      },
      pt: {
        q: 'Como se chama a arte tradicional japonesa de dobrar papel?',
        options: ['Ikebana', 'Bonsai', 'Origami', 'Caligrafia'],
        fact: 'Origami vem de ori (dobrar) e kami (papel).',
      },
      ar: {
        q: 'ما اسم الفن الياباني التقليدي لطيّ الورق؟',
        options: ['إيكيبانا', 'بونساي', 'أوريغامي', 'الخط'],
        fact: 'كلمة أوريغامي تعني في اليابانية «طيّ الورق».',
      },
      hi: {
        q: 'कागज़ मोड़ने की पारंपरिक जापानी कला को क्या कहा जाता है?',
        options: ['इकेबाना', 'बोनसाई', 'ओरिगामी', 'सुलेख'],
        fact: 'ओरिगामी शब्द जापानी के ori (मोड़ना) और kami (कागज़) से बना है।',
      },
      ru: {
        q: 'Как называется традиционное японское искусство складывания фигурок из бумаги?',
        options: ['Икебана', 'Бонсай', 'Оригами', 'Каллиграфия'],
        fact: 'Слово «оригами» образовано от японских слов «ори» (складывать) и «ками» (бумага).',
      },
      zh: {
        q: '日本传统的折纸艺术叫什么？',
        options: ['花道（生花）', '盆栽', '折纸（Origami）', '书法'],
        fact: '日语 Origami 由 ori（折叠）和 kami（纸）组合而成。',
      },
      ja: {
        q: '紙を折って形を作る日本の伝統芸術は何と呼ばれますか？',
        options: ['生け花', '盆栽', '折り紙', '書道'],
        fact: '折り紙は「折る」と「紙」を組み合わせた言葉です。',
      },
    },
  },
  {
    id: 'a11',
    category: 'arts',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which stringed instrument is typically the smallest and highest-pitched in a standard string quartet?',
        options: ['Violin', 'Viola', 'Cello', 'Double bass'],
        fact: 'A standard string quartet consists of two violins, one viola, and one cello.',
      },
      es: {
        q: '¿Qué instrumento es el más pequeño y agudo de un cuarteto de cuerda clásico?',
        options: ['Violín', 'Viola', 'Violonchelo', 'Contrabajo'],
        fact: 'El cuarteto de cuerda clásico consta de dos violines, una viola y un violonchelo.',
      },
      fr: {
        q: 'Quel instrument est le plus petit et le plus aigu d’un quatuor à cordes classique ?',
        options: ['Violon', 'Alto', 'Violoncelle', 'Contrebasse'],
        fact: 'Un quatuor à cordes réunit deux violons, un alto et un violoncelle.',
      },
      de: {
        q: 'Welches Streichinstrument ist das kleinste und höchste in einem klassischen Streichquartett?',
        options: ['Violine', 'Bratsche (Viola)', 'Cello', 'Kontrabass'],
        fact: 'Ein klassisches Streichquartett besteht aus zwei Violinen, einer Viola und einem Cello.',
      },
      pt: {
        q: 'Qual instrumento é o menor e mais agudo em um quarteto de cordas clássico?',
        options: ['Violino', 'Viola', 'Violoncelo', 'Contrabaixo'],
        fact: 'Um quarteto de cordas clássico é formado por dois violinos, uma viola e um violoncelo.',
      },
      ar: {
        q: 'أي آلة وترية هي الأصغر والأعلى طبقةً في الرباعي الوتري القياسي؟',
        options: ['الكمان', 'الفيولا', 'التشيلو', 'الكونترباص'],
        fact: 'يتألف الرباعي الوتري القياسي من آلتي كمان وفيولا وتشيلو.',
      },
      hi: {
        q: 'मानक स्ट्रिंग क्वार्टेट में सबसे छोटा और सबसे ऊँचे स्वर वाला वाद्य यंत्र कौन-सा होता है?',
        options: ['वायलिन', 'वायोला', 'सेलो', 'डबल बास'],
        fact: 'मानक स्ट्रिंग क्वार्टेट में दो वायलिन, एक वायोला और एक सेलो होते हैं।',
      },
      ru: {
        q: 'Какой инструмент самый маленький и высокий по звучанию в классическом струнном квартете?',
        options: ['Скрипка', 'Альт', 'Виолончель', 'Контрабас'],
        fact: 'Классический струнный квартет состоит из двух скрипок, альта и виолончели.',
      },
      zh: {
        q: '标准弦乐四重奏中体积最小、音域最高的乐器是什么？',
        options: ['小提琴', '中提琴', '大提琴', '低音提琴'],
        fact: '标准弦乐四重奏由两把小提琴、一把中提琴和一把大提琴组成。',
      },
      ja: {
        q: '標準的な弦楽四重奏で最も小さく音域が高い楽器はどれですか？',
        options: ['ヴァイオリン', 'ヴィオラ', 'チェロ', 'コントラバス'],
        fact: '弦楽四重奏は通常、ヴァイオリン2、ヴィオラ1、チェロ1で構成されます。',
      },
    },
  },
  {
    id: 'a12',
    category: 'arts',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which Spanish artist co-founded Cubism and painted Guernica in 1937?',
        options: ['Salvador Dalí', 'Joan Miró', 'Francisco Goya', 'Pablo Picasso'],
        fact: 'Pablo Picasso created Guernica in Paris in response to the 1937 bombing.',
      },
      es: {
        q: '¿Qué artista español cofundó el cubismo y pintó el Guernica en 1937?',
        options: ['Salvador Dalí', 'Joan Miró', 'Francisco de Goya', 'Pablo Picasso'],
        fact: 'Pablo Picasso pintó el Guernica en 1937 como alegato contra los horrores de la guerra.',
      },
      fr: {
        q: 'Quel artiste espagnol a cofondé le cubisme et peint Guernica en 1937 ?',
        options: ['Salvador Dalí', 'Joan Miró', 'Francisco de Goya', 'Pablo Picasso'],
        fact: 'Pablo Picasso peignit Guernica à Paris en 1937.',
      },
      de: {
        q: 'Welcher spanische Künstler begründete den Kubismus mit und malte 1937 „Guernica“?',
        options: ['Salvador Dalí', 'Joan Miró', 'Francisco de Goya', 'Pablo Picasso'],
        fact: 'Pablo Picasso schuf „Guernica“ 1937 in Paris.',
      },
      pt: {
        q: 'Qual artista espanhol cofundou o cubismo e pintou Guernica em 1937?',
        options: ['Salvador Dalí', 'Joan Miró', 'Francisco de Goya', 'Pablo Picasso'],
        fact: 'Pablo Picasso pintou Guernica em Paris no ano de 1937.',
      },
      ar: {
        q: 'أي فنان إسباني شارك في تأسيس التكعيبية ورسم لوحة «غرنيكا» عام 1937؟',
        options: ['سلفادور دالي', 'خوان ميرو', 'فرانسيسكو غويا', 'بابلو بيكاسو'],
        fact: 'رسم بابلو بيكاسو لوحة «غرنيكا» في باريس عام 1937.',
      },
      hi: {
        q: 'किस स्पेनिश कलाकार ने क्यूबिज़्म की सह-स्थापना की और 1937 में "गुएर्निका" पेंटिंग बनाई?',
        options: ['सल्वाडोर डाली', 'जोन मीरो', 'फ्रांसिस्को गोया', 'पाब्लो पिकासो'],
        fact: 'पाब्लो पिकासो ने 1937 में पेरिस में गुएर्निका का निर्माण किया था।',
      },
      ru: {
        q: 'Какой испанский художник стал сооснователем кубизма и написал «Гернику» в 1937 году?',
        options: ['Сальвадор Дали', 'Жоан Миро', 'Франсиско Гойя', 'Пабло Пикассо'],
        fact: 'Пабло Пикассо создал «Гернику» в Париже в 1937 году.',
      },
      zh: {
        q: '哪位西班牙艺术家共同创立了立体主义并于1937年创作了《格尔尼卡》？',
        options: ['萨尔瓦多·达利', '胡安·米罗', '戈雅', '巴勃罗·毕加索'],
        fact: '毕加索于1937年在巴黎创作了反战名作《格尔尼卡》。',
      },
      ja: {
        q: 'キュビスムを創始し、1937年に『ゲルニカ』を描いたスペインの画家は誰ですか？',
        options: ['サルバドール・ダリ', 'ジョアン・ミロ', 'フランシスコ・デ・ゴヤ', 'パブロ・ピカソ'],
        fact: 'パブロ・ピカソは1937年にパリで『ゲルニカ』を制作しました。',
      },
    },
  },
];
