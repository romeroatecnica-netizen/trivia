import type {QuizQuestion} from '../types/quiz';

export const HISTORY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'h01',
    category: 'history',
    correctIndex: 1,
    translations: {
      en: {
        q: 'In which year did the Apollo 11 mission first land astronauts on the Moon?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Neil Armstrong and Buzz Aldrin landed on the Moon on July 20, 1969.',
      },
      es: {
        q: '¿En qué año alunizó por primera vez la misión Apolo 11?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Neil Armstrong y Buzz Aldrin pisaron la Luna el 20 de julio de 1969.',
      },
      fr: {
        q: 'En quelle année la mission Apollo 11 a-t-elle posé des humains sur la Lune ?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Neil Armstrong et Buzz Aldrin ont aluni le 20 juillet 1969.',
      },
      de: {
        q: 'In welchem Jahr landete Apollo 11 erstmals Menschen auf dem Mond?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Am 20. Juli 1969 betraten Neil Armstrong und Buzz Aldrin den Mond.',
      },
      pt: {
        q: 'Em que ano a missão Apollo 11 levou os primeiros humanos à Lua?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Neil Armstrong e Buzz Aldrin pousaram na Lua em 20 de julho de 1969.',
      },
      ar: {
        q: 'في أي عام هبطت مهمة أبولو 11 بأول رواد فضاء على سطح القمر؟',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'هبط نيل أرمسترونغ وباز ألدرين على القمر في 20 يوليو 1969.',
      },
      hi: {
        q: 'अपोलो 11 मिशन ने पहली बार अंतरिक्ष यात्रियों को चंद्रमा पर किस वर्ष उतारा था?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'नील आर्मस्ट्रांग और बज़ एल्ड्रिन ने 20 जुलाई 1969 को चंद्रमा पर कदम रखा।',
      },
      ru: {
        q: 'В каком году миссия «Аполлон-11» впервые высадила людей на Луну?',
        options: ['1965', '1969', '1972', '1961'],
        fact: 'Нил Армстронг и Базз Олдрин высадились на Луну 20 июля 1969 года.',
      },
      zh: {
        q: '阿波罗11号任务在哪一年首次将宇航员送上月球？',
        options: ['1965年', '1969年', '1972年', '1961年'],
        fact: '1969年7月20日，阿姆斯特朗与奥尔德林成功登月。',
      },
      ja: {
        q: 'アポロ11号が初めて人類を月面に着陸させたのは何年ですか？',
        options: ['1965年', '1969年', '1972年', '1961年'],
        fact: '1969年7月20日、アームストロングとオルドリンが月面に降り立ちました。',
      },
    },
  },
  {
    id: 'h02',
    category: 'history',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which ancient civilization built the citadel of Machu Picchu?',
        options: ['Inca', 'Maya', 'Aztec', 'Olmec'],
        fact: 'Machu Picchu was built by the Inca Empire in the 15th century in Peru.',
      },
      es: {
        q: '¿Qué civilización antigua construyó la ciudadela de Machu Picchu?',
        options: ['Inca', 'Maya', 'Azteca', 'Olmeca'],
        fact: 'Machu Picchu fue construida por el Imperio inca en el siglo XV en Perú.',
      },
      fr: {
        q: 'Quelle civilisation ancienne a bâti la citadelle du Machu Picchu ?',
        options: ['Inca', 'Maya', 'Aztèque', 'Olmèque'],
        fact: 'Le Machu Picchu fut construit par l’Empire inca au XVe siècle au Pérou.',
      },
      de: {
        q: 'Welche Hochkultur erbaute die Zitadelle Machu Picchu?',
        options: ['Inka', 'Maya', 'Azteken', 'Olmeken'],
        fact: 'Machu Picchu wurde im 15. Jahrhundert vom Inkareich in Peru errichtet.',
      },
      pt: {
        q: 'Qual civilização antiga construiu a cidadela de Machu Picchu?',
        options: ['Inca', 'Maia', 'Asteca', 'Olmeca'],
        fact: 'Machu Picchu foi erguida pelo Império Inca no século XV, no Peru.',
      },
      ar: {
        q: 'أي حضارة قديمة شيّدت قلعة ماتشو بيتشو؟',
        options: ['الإنكا', 'المايا', 'الأزتك', 'الأولمك'],
        fact: 'بنت إمبراطورية الإنكا مدينة ماتشو بيتشو في القرن الخامس عشر في بيرو.',
      },
      hi: {
        q: 'माचू पिचू का प्रसिद्ध गढ़ किस प्राचीन सभ्यता ने बनवाया था?',
        options: ['इंका', 'माया', 'एज़्टेक', 'ओल्मेक'],
        fact: 'माचू पिचू का निर्माण 15वीं सदी में पेरू में इंका साम्राज्य द्वारा किया गया था।',
      },
      ru: {
        q: 'Какая древняя цивилизация построила цитадель Мачу-Пикчу?',
        options: ['Инки', 'Майя', 'Ацтеки', 'Ольмеки'],
        fact: 'Мачу-Пикчу был построен инками в XV веке на территории современного Перу.',
      },
      zh: {
        q: '马丘比丘古城是由哪个古代文明建造的？',
        options: ['印加文明', '玛雅文明', '阿兹特克文明', '奥尔梅克文明'],
        fact: '马丘比丘由印加帝国于15世纪在秘鲁安第斯山脉建造。',
      },
      ja: {
        q: 'マチュ・ピチュの遺跡を築いた古代文明はどれですか？',
        options: ['インカ文明', 'マヤ文明', 'アステカ文明', 'オルメカ文明'],
        fact: 'マチュ・ピチュは15世紀にペルーのインカ帝国によって築かれました。',
      },
    },
  },
  {
    id: 'h03',
    category: 'history',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Who invented the movable-type printing press in Europe around 1440?',
        options: ['Galileo Galilei', 'Leonardo da Vinci', 'Johannes Gutenberg', 'Martin Luther'],
        fact: 'Gutenberg’s press in Mainz revolutionized the spread of printed books.',
      },
      es: {
        q: '¿Quién introdujo la imprenta de tipos móviles en Europa hacia 1440?',
        options: ['Galileo Galilei', 'Leonardo da Vinci', 'Johannes Gutenberg', 'Martín Lutero'],
        fact: 'La imprenta de Gutenberg en Maguncia revolucionó la difusión de los libros.',
      },
      fr: {
        q: 'Qui a mis au point l’imprimerie à caractères mobiles en Europe vers 1440 ?',
        options: ['Galilée', 'Léonard de Vinci', 'Johannes Gutenberg', 'Martin Luther'],
        fact: 'L’atelier de Gutenberg à Mayence a bouleversé la diffusion du savoir écrit.',
      },
      de: {
        q: 'Wer entwickelte um 1440 in Europa den Buchdruck mit beweglichen Lettern?',
        options: ['Galileo Galilei', 'Leonardo da Vinci', 'Johannes Gutenberg', 'Martin Luther'],
        fact: 'Gutenbergs Druckpresse in Mainz veränderte die Verbreitung von Büchern grundlegend.',
      },
      pt: {
        q: 'Quem inventou a prensa de tipos móveis na Europa por volta de 1440?',
        options: ['Galileu Galilei', 'Leonardo da Vinci', 'Johannes Gutenberg', 'Martinho Lutero'],
        fact: 'A prensa de Gutenberg em Mainz revolucionou a circulação de livros.',
      },
      ar: {
        q: 'من ابتكر المطبعة ذات الحروف المعدنية المتحركة في أوروبا نحو عام 1440؟',
        options: ['غاليليو غاليلي', 'ليوناردو دا فينشي', 'يوهانس غوتنبرغ', 'مارتن لوثر'],
        fact: 'أحدثت مطبعة غوتنبرغ في ماينتس ثورة في نشر الكتب والمعرفة.',
      },
      hi: {
        q: 'लगभग 1440 में यूरोप में चल-टाइप प्रिंटिंग प्रेस का आविष्कार किसने किया था?',
        options: ['गैलीलियो गैलीली', 'लियोनार्डो दा विंची', 'जोहान्स गुटेनबर्ग', 'मार्टिन लूथर'],
        fact: 'माइन्त्स में गुटेनबर्ग के प्रिंटिंग प्रेस ने किताबों के प्रसार में क्रांति ला दी।',
      },
      ru: {
        q: 'Кто изобрёл в Европе печатный станок с подвижными литерами около 1440 года?',
        options: ['Галилео Галилей', 'Леонардо да Винчи', 'Иоганн Гутенберг', 'Мартин Лютер'],
        fact: 'Типография Гутенберга в Майнце совершила революцию в книгопечатании.',
      },
      zh: {
        q: '约1440年在欧洲发明活字印刷机的人是谁？',
        options: ['伽利略', '达·芬奇', '约翰内斯·古腾堡', '马丁·路德'],
        fact: '古腾堡在美因茨研制的印刷机极大推动了欧洲书籍的普及。',
      },
      ja: {
        q: '1440年頃にヨーロッパで活版印刷機を発明した人物は誰ですか？',
        options: ['ガリレオ・ガリレイ', 'レオナルド・ダ・ヴィンチ', 'ヨハネス・グーテンベルク', 'マルティン・ルター'],
        fact: 'マインツのグーテンベルクの印刷機は書籍の普及に革命をもたらしました。',
      },
    },
  },
  {
    id: 'h04',
    category: 'history',
    correctIndex: 3,
    translations: {
      en: {
        q: 'The Rosetta Stone helped scholars decipher which ancient script?',
        options: ['Cuneiform', 'Linear B', 'Runic', 'Egyptian hieroglyphs'],
        fact: 'Jean-François Champollion decoded Egyptian hieroglyphs in 1822 using the stone.',
      },
      es: {
        q: '¿Qué escritura antigua permitió descifrar la Piedra de Rosetta?',
        options: ['Cuneiforme', 'Lineal B', 'Rúnica', 'Jeroglíficos egipcios'],
        fact: 'Champollion descifró los jeroglíficos egipcios en 1822 gracias a esta estela.',
      },
      fr: {
        q: 'Quelle écriture ancienne la pierre de Rosette a-t-elle permis de déchiffrer ?',
        options: ['Cunéiforme', 'Linéaire B', 'Runique', 'Hiéroglyphes égyptiens'],
        fact: 'Jean-François Champollion déchiffra les hiéroglyphes en 1822 grâce à elle.',
      },
      de: {
        q: 'Welche alte Schrift konnte mithilfe des Steins von Rosette entziffert werden?',
        options: ['Keilschrift', 'Linear B', 'Runen', 'Ägyptische Hieroglyphen'],
        fact: 'Jean-François Champollion entschlüsselte 1822 die ägyptischen Hieroglyphen.',
      },
      pt: {
        q: 'Que escrita antiga a Pedra de Roseta ajudou a decifrar?',
        options: ['Cuneiforme', 'Linear B', 'Rúnica', 'Hieróglifos egípcios'],
        fact: 'Champollion decifrou os hieróglifos egípcios em 1822 com a Pedra de Roseta.',
      },
      ar: {
        q: 'أي خط قديم ساعد حجر رشيد العلماء على فك رموزه؟',
        options: ['المسمارية', 'الخطي ب', 'الرونية', 'الهيروغليفية المصرية'],
        fact: 'تمكّن شامبليون عام 1822 من فك رموز الهيروغليفية المصرية باستخدامه.',
      },
      hi: {
        q: 'रोसेटा स्टोन ने विद्वानों को किस प्राचीन लिपि को पढ़ने में मदद की?',
        options: ['कीलाक्षर (क्यूनीफॉर्म)', 'लीनियर बी', 'रूनिक', 'मिस्री चित्रलिपि'],
        fact: '1822 में शांपोलियन ने रोसेटा स्टोन की मदद से मिस्री चित्रलिपि को समझा।',
      },
      ru: {
        q: 'Какую древнюю письменность помог расшифровать Розеттский камень?',
        options: ['Клинопись', 'Линейное письмо Б', 'Руны', 'Египетские иероглифы'],
        fact: 'Жан-Франсуа Шампольон расшифровал египетские иероглифы в 1822 году.',
      },
      zh: {
        q: '罗塞塔石碑帮助学者破译了哪种古代文字？',
        options: ['楔形文字', '线形文字B', '卢恩字母', '古埃及象形文字'],
        fact: '1822年商博良借助罗塞塔石碑成功破译了古埃及象形文字。',
      },
      ja: {
        q: 'ロゼッタ・ストーンによって解読された古代文字はどれですか？',
        options: ['楔形文字', '線文字B', 'ルーン文字', 'エジプトのヒエログリフ'],
        fact: '1822年、シャンポリオンがロゼッタ・ストーンを用いて解読に成功しました。',
      },
    },
  },
  {
    id: 'h05',
    category: 'history',
    correctIndex: 1,
    translations: {
      en: {
        q: 'In which city was the Berlin Wall torn down starting in November 1989?',
        options: ['Vienna', 'Berlin', 'Prague', 'Warsaw'],
        fact: 'The fall of the Berlin Wall on November 9, 1989 marked the end of the Cold War divide.',
      },
      es: {
        q: '¿En qué ciudad comenzó a derribarse el famoso muro divisorio en noviembre de 1989?',
        options: ['Viena', 'Berlín', 'Praga', 'Varsovia'],
        fact: 'La caída del Muro de Berlín el 9 de noviembre de 1989 simbolizó el fin de la Guerra Fría.',
      },
      fr: {
        q: 'Dans quelle ville le célèbre mur s’est-il ouvert puis effondré en novembre 1989 ?',
        options: ['Vienne', 'Berlin', 'Prague', 'Varsovie'],
        fact: 'La chute du mur de Berlin le 9 novembre 1989 a marqué la fin de la Guerre froide.',
      },
      de: {
        q: 'In welcher Stadt fiel am 9. November 1989 die historische Grenzmauer?',
        options: ['Wien', 'Berlin', 'Prag', 'Warschau'],
        fact: 'Der Fall der Berliner Mauer am 9. November 1989 ebnete den Weg zur deutschen Einheit.',
      },
      pt: {
        q: 'Em que cidade o famoso muro começou a ser derrubado em novembro de 1989?',
        options: ['Viena', 'Berlim', 'Praga', 'Varsóvia'],
        fact: 'A queda do Muro de Berlim em 9 de novembro de 1989 marcou o fim da Guerra Fria.',
      },
      ar: {
        q: 'في أي مدينة سقط الجدار الفاصل الشهير في نوفمبر 1989؟',
        options: ['فيينا', 'برلين', 'براغ', 'وارسو'],
        fact: 'سقوط جدار برلين في 9 نوفمبر 1989 مثّل نهاية حقبة الحرب الباردة.',
      },
      hi: {
        q: 'नवंबर 1989 में किस शहर की प्रसिद्ध विभाजन दीवार गिराई गई थी?',
        options: ['वियना', 'बर्लिन', 'प्राग', 'वारसॉ'],
        fact: '9 नवंबर 1989 को बर्लिन की दीवार गिरना शीत युद्ध के अंत का प्रतीक बना।',
      },
      ru: {
        q: 'В каком городе в ноябре 1989 года пала знаменитая стена?',
        options: ['Вена', 'Берлин', 'Прага', 'Варшава'],
        fact: 'Падение Берлинской стены 9 ноября 1989 года стало символом окончания холодной войны.',
      },
      zh: {
        q: '1989年11月倒塌的著名高墙位于哪座城市？',
        options: ['维也纳', '柏林', '布拉格', '华沙'],
        fact: '1989年11月9日柏林墙倒塌成为冷战结束的重要标志。',
      },
      ja: {
        q: '1989年11月に崩壊した歴史的な壁はどの都市にありましたか？',
        options: ['ウィーン', 'ベルリン', 'プラハ', 'ワルシャワ'],
        fact: '1989年11月9日のベルリンの壁崩壊は冷戦終結の象徴となりました。',
      },
    },
  },
  {
    id: 'h06',
    category: 'history',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which Italian explorer led the 1492 expedition across the Atlantic funded by Spain?',
        options: ['Christopher Columbus', 'Marco Polo', 'Amerigo Vespucci', 'Vasco da Gama'],
        fact: 'Columbus reached islands in the Caribbean in October 1492.',
      },
      es: {
        q: '¿Qué navegante lideró la expedición de 1492 financiada por los Reyes Católicos?',
        options: ['Cristóbal Colón', 'Marco Polo', 'Américo Vespucio', 'Vasco da Gama'],
        fact: 'Cristóbal Colón llegó a islas del Caribe en octubre de 1492.',
      },
      fr: {
        q: 'Quel navigateur a dirigé l’expédition atlantique de 1492 financée par l’Espagne ?',
        options: ['Christophe Colomb', 'Marco Polo', 'Amerigo Vespucci', 'Vasco de Gama'],
        fact: 'Christophe Colomb a atteint les Caraïbes en octobre 1492.',
      },
      de: {
        q: 'Welcher Seefahrer leitete 1492 die von Spanien finanzierte Atlantikexpedition?',
        options: ['Christoph Kolumbus', 'Marco Polo', 'Amerigo Vespucci', 'Vasco da Gama'],
        fact: 'Kolumbus erreichte im Oktober 1492 Inseln in der Karibik.',
      },
      pt: {
        q: 'Qual navegador liderou a expedição de 1492 financiada pela Espanha?',
        options: ['Cristóvão Colombo', 'Marco Polo', 'Américo Vespúcio', 'Vasco da Gama'],
        fact: 'Cristóvão Colombo chegou ao Caribe em outubro de 1492.',
      },
      ar: {
        q: 'أي رحالة قاد رحلة عام 1492 عبر الأطلسي بتمويل من إسبانيا؟',
        options: ['كريستوفر كولومبوس', 'ماركو بولو', 'أمريكو فسبوتشي', 'فاسكو دا غاما'],
        fact: 'وصل كولومبوس إلى جزر الكاريبي في أكتوبر 1492.',
      },
      hi: {
        q: 'स्पेन के समर्थन से 1492 में अटलांटिक पार करने वाले अभियान का नेतृत्व किसने किया?',
        options: ['क्रिस्टोफर कोलंबस', 'मार्को पोलो', 'अमेरिगो वेस्पुची', 'वास्को द गामा'],
        fact: 'कोलंबस अक्टूबर 1492 में कैरेबियाई द्वीपों पर पहुँचे थे।',
      },
      ru: {
        q: 'Какой мореплаватель возглавил испанскую экспедицию через Атлантику в 1492 году?',
        options: ['Христофор Колумб', 'Марко Поло', 'Америго Веспуччи', 'Васко да Гама'],
        fact: 'Колумб достиг островов Карибского моря в октябре 1492 года.',
      },
      zh: {
        q: '1492年受西班牙资助横渡大西洋的探险家是谁？',
        options: ['克里斯托弗·哥伦布', '马可·波罗', '亚美利哥·韦斯普奇', '达·伽马'],
        fact: '哥伦布于1492年10月抵达加勒比海岛屿。',
      },
      ja: {
        q: '1492年にスペインの支援で大西洋横断航海を率いた探検家は誰ですか？',
        options: ['クリストファー・コロンブス', 'マルコ・ポーロ', 'アメリゴ・ヴェスプッチ', 'ヴァスコ・ダ・ガマ'],
        fact: 'コロンブスは1492年10月にカリブ海の島々に到達しました。',
      },
    },
  },
  {
    id: 'h07',
    category: 'history',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which country was the first to grant women the right to vote in national elections (1893)?',
        options: ['United Kingdom', 'Norway', 'New Zealand', 'Canada'],
        fact: 'New Zealand passed the Electoral Act granting women’s suffrage in September 1893.',
      },
      es: {
        q: '¿Qué país aprobó por primera vez el voto femenino en elecciones nacionales en 1893?',
        options: ['Reino Unido', 'Noruega', 'Nueva Zelanda', 'Canadá'],
        fact: 'Nueva Zelanda aprobó el sufragio femenino nacional en septiembre de 1893.',
      },
      fr: {
        q: 'Quel pays a été le premier à accorder le droit de vote aux femmes en 1893 ?',
        options: ['Royaume-Uni', 'Norvège', 'Nouvelle-Zélande', 'Canada'],
        fact: 'La Nouvelle-Zélande a adopté le suffrage féminin en septembre 1893.',
      },
      de: {
        q: 'Welches Land führte 1893 als erstes das nationale Frauenwahlrecht ein?',
        options: ['Großbritannien', 'Norwegen', 'Neuseeland', 'Kanada'],
        fact: 'Neuseeland verabschiedete das Frauenwahlrecht im September 1893.',
      },
      pt: {
        q: 'Qual país foi o primeiro a conceder às mulheres o direito de voto nacional em 1893?',
        options: ['Reino Unido', 'Noruega', 'Nova Zelândia', 'Canadá'],
        fact: 'A Nova Zelândia aprovou o sufrágio feminino em setembro de 1893.',
      },
      ar: {
        q: 'أي دولة كانت الأولى في منح النساء حق التصويت في الانتخابات الوطنية عام 1893؟',
        options: ['المملكة المتحدة', 'النرويج', 'نيوزيلندا', 'كندا'],
        fact: 'أقرت نيوزيلندا حق المرأة في التصويت في سبتمبر 1893.',
      },
      hi: {
        q: '1893 में राष्ट्रीय चुनावों में महिलाओं को मतदान का अधिकार देने वाला पहला देश कौन-सा था?',
        options: ['यूनाइटेड किंगडम', 'नॉर्वे', 'न्यूज़ीलैंड', 'कनाडा'],
        fact: 'न्यूज़ीलैंड ने सितंबर 1893 में महिलाओं को मताधिकार प्रदान किया था।',
      },
      ru: {
        q: 'Какая страна первой в мире предоставила женщинам право голоса на национальных выборах в 1893 году?',
        options: ['Великобритания', 'Норвегия', 'Новая Зеландия', 'Канада'],
        fact: 'Новая Зеландия приняла закон о женском избирательном праве в сентябре 1893 года.',
      },
      zh: {
        q: '1893年世界上第一个赋予女性全国选举投票权的国家是？',
        options: ['英国', '挪威', '新西兰', '加拿大'],
        fact: '新西兰于1893年9月正式立法赋予女性投票权。',
      },
      ja: {
        q: '1893年に世界で初めて国政選挙での女性参政権を認めた国はどこですか？',
        options: ['イギリス', 'ノルウェー', 'ニュージーランド', 'カナダ'],
        fact: 'ニュージーランドは1893年9月に女性参政権法を成立させました。',
      },
    },
  },
  {
    id: 'h08',
    category: 'history',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which Renaissance polymath painted the Mona Lisa?',
        options: ['Michelangelo', 'Raphael', 'Donatello', 'Leonardo da Vinci'],
        fact: 'Leonardo da Vinci began painting the Mona Lisa around 1503 in Florence.',
      },
      es: {
        q: '¿Qué polímata del Renacimiento pintó la Mona Lisa?',
        options: ['Miguel Ángel', 'Rafael', 'Donatello', 'Leonardo da Vinci'],
        fact: 'Leonardo da Vinci comenzó la Mona Lisa hacia 1503 en Florencia.',
      },
      fr: {
        q: 'Quel polymathe de la Renaissance a peint La Joconde (Mona Lisa) ?',
        options: ['Michel-Ange', 'Raphaël', 'Donatello', 'Léonard de Vinci'],
        fact: 'Léonard de Vinci commença La Joconde vers 1503 à Florence.',
      },
      de: {
        q: 'Welcher Universalgelehrte der Renaissance malte die Mona Lisa?',
        options: ['Michelangelo', 'Raffael', 'Donatello', 'Leonardo da Vinci'],
        fact: 'Leonardo da Vinci begann um 1503 in Florenz mit der Mona Lisa.',
      },
      pt: {
        q: 'Qual polímata do Renascimento pintou a Mona Lisa?',
        options: ['Michelangelo', 'Rafael', 'Donatello', 'Leonardo da Vinci'],
        fact: 'Leonardo da Vinci iniciou a Mona Lisa por volta de 1503 em Florença.',
      },
      ar: {
        q: 'أي موسوعي من عصر النهضة رسم لوحة الموناليزا؟',
        options: ['مايكل أنجلو', 'رافائيل', 'دوناتيلو', 'ليوناردو دا فينشي'],
        fact: 'بدأ ليوناردو دا فينشي رسم الموناليزا نحو عام 1503 في فلورنسا.',
      },
      hi: {
        q: 'पुनर्जागरण काल के किस बहुमुखी प्रतिभाशाली कलाकार ने मोना लिसा को चित्रित किया?',
        options: ['माइकलएंजेलो', 'राफेल', 'दोनातेल्लो', 'लियोनार्डो दा विंची'],
        fact: 'लियोनार्डो दा विंची ने लगभग 1503 में फ्लोरेंस में मोना लिसा बनाना शुरू किया।',
      },
      ru: {
        q: 'Какой мастер эпохи Возрождения написал «Мону Лизу»?',
        options: ['Микеланджело', 'Рафаэль', 'Донателло', 'Леонардо да Винчи'],
        fact: 'Леонардо да Винчи начал писать «Джоконду» около 1503 года во Флоренции.',
      },
      zh: {
        q: '文艺复兴时期的哪位博学家创作了《蒙娜丽莎》？',
        options: ['米开朗基罗', '拉斐尔', '多纳泰罗', '列奥纳多·达·芬奇'],
        fact: '达·芬奇约于1503年在佛罗伦萨开始创作《蒙娜丽莎》。',
      },
      ja: {
        q: 'ルネサンス期に『モナ・リザ』を描いた万能の天才は誰ですか？',
        options: ['ミケランジェロ', 'ラファエロ', 'ドナテッロ', 'レオナルド・ダ・ヴィンチ'],
        fact: 'ダ・ヴィンチは1503年頃にフィレンツェで『モナ・リザ』を描き始めました。',
      },
    },
  },
  {
    id: 'h09',
    category: 'history',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which ancient trade route connected China with the Mediterranean world?',
        options: ['Amber Road', 'Silk Road', 'Spice Strait', 'Royal Canal'],
        fact: 'The Silk Road carried silk, spices, paper, and ideas across Eurasia.',
      },
      es: {
        q: '¿Qué antigua ruta comercial conectaba China con el mundo mediterráneo?',
        options: ['Ruta del Ámbar', 'Ruta de la Seda', 'Estrecho de las Especias', 'Canal Real'],
        fact: 'La Ruta de la Seda conectó Asia y el Mediterráneo con comercio e intercambio cultural.',
      },
      fr: {
        q: 'Quelle ancienne route commerciale reliait la Chine au bassin méditerranéen ?',
        options: ['Route de l’Ambre', 'Route de la Soie', 'Détroit des Épices', 'Canal Royal'],
        fact: 'La route de la Soie transportait soie, épices, papier et savoirs à travers l’Eurasie.',
      },
      de: {
        q: 'Welche antike Handelsroute verband China mit dem Mittelmeerraum?',
        options: ['Bernsteinstraße', 'Seidenstraße', 'Gewürzstraße', 'Königskanal'],
        fact: 'Über die Seidenstraße gelangten Seide, Papier und Ideen quer durch Eurasien.',
      },
      pt: {
        q: 'Qual antiga rota comercial ligava a China ao mundo mediterrâneo?',
        options: ['Rota do Âmbar', 'Rota da Seda', 'Estreito das Especiarias', 'Canal Real'],
        fact: 'A Rota da Seda levava seda, especiarias e papel pela Eurásia.',
      },
      ar: {
        q: 'ما اسم طريق التجارة القديم الذي ربط الصين بحوض البحر المتوسط؟',
        options: ['طريق الكهرمان', 'طريق الحرير', 'مضيق التوابل', 'القناة الملكية'],
        fact: 'نقل طريق الحرير السلع والورق والأفكار عبر أوراسيا لقرون.',
      },
      hi: {
        q: 'कौन-सा प्राचीन व्यापार मार्ग चीन को भूमध्यसागरीय क्षेत्र से जोड़ता था?',
        options: ['एम्बर रोड', 'सिल्क रोड (रेशम मार्ग)', 'स्पाइस स्ट्रेट', 'रॉयल कैनाल'],
        fact: 'रेशम मार्ग ने यूरेशिया में रेशम, मसालों, कागज़ और विचारों का आदान-प्रदान किया।',
      },
      ru: {
        q: 'Какой древний торговый путь связывал Китай со Средиземноморьем?',
        options: ['Янтарный путь', 'Великий шёлковый путь', 'Пролив пряностей', 'Царский канал'],
        fact: 'По Шёлковому пути через Евразию везли шёлк, бумагу, специи и знания.',
      },
      zh: {
        q: '古代连接中国与地中海世界的著名商路叫什么？',
        options: ['琥珀之路', '丝绸之路', '香料海峡', '皇家运河'],
        fact: '丝绸之路贯穿亚欧大陆，促进了丝绸、造纸术与文化的交流。',
      },
      ja: {
        q: '古代に中国と地中海世界を結んだ交易路は何と呼ばれますか？',
        options: ['琥珀の道', 'シルクロード', '香辛料海峡', '王の運河'],
        fact: 'シルクロードはユーラシア大陸を横断して絹や紙、文化を運びました。',
      },
    },
  },
  {
    id: 'h10',
    category: 'history',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which ship sank on its maiden voyage in April 1912 after striking an iceberg?',
        options: ['RMS Titanic', 'RMS Lusitania', 'SS Andrea Doria', 'HMS Beagle'],
        fact: 'The RMS Titanic sank in the North Atlantic on April 15, 1912.',
      },
      es: {
        q: '¿Qué barco se hundió en su viaje inaugural en abril de 1912 tras chocar con un iceberg?',
        options: ['RMS Titanic', 'RMS Lusitania', 'SS Andrea Doria', 'HMS Beagle'],
        fact: 'El RMS Titanic se hundió en el Atlántico Norte el 15 de abril de 1912.',
      },
      fr: {
        q: 'Quel paquebot a sombré lors de son voyage inaugural en avril 1912 après avoir heurté un iceberg ?',
        options: ['RMS Titanic', 'RMS Lusitania', 'SS Andrea Doria', 'HMS Beagle'],
        fact: 'Le RMS Titanic a coulé dans l’Atlantique Nord le 15 avril 1912.',
      },
      de: {
        q: 'Welches Schiff sank im April 1912 auf seiner Jungfernfahrt nach einer Kollision mit einem Eisberg?',
        options: ['RMS Titanic', 'RMS Lusitania', 'SS Andrea Doria', 'HMS Beagle'],
        fact: 'Die RMS Titanic sank am 15. April 1912 im Nordatlantik.',
      },
      pt: {
        q: 'Qual navio afundou em sua viagem inaugural em abril de 1912 após atingir um iceberg?',
        options: ['RMS Titanic', 'RMS Lusitania', 'SS Andrea Doria', 'HMS Beagle'],
        fact: 'O RMS Titanic naufragou no Atlântico Norte em 15 de abril de 1912.',
      },
      ar: {
        q: 'أي سفينة غرقت في رحلتها الأولى في أبريل 1912 بعد اصطدامها بجبل جليدي؟',
        options: ['تيتانيك', 'لوسيتانيا', 'أندريا دوريا', 'بيغل'],
        fact: 'غرقت سفينة تيتانيك في شمال المحيط الأطلسي في 15 أبريل 1912.',
      },
      hi: {
        q: 'अप्रैल 1912 में अपनी पहली यात्रा के दौरान हिमखंड से टकराकर कौन-सा जहाज़ डूबा था?',
        options: ['आरएमएस टाइटैनिक', 'आरएमएस लुसितानिया', 'एसएस एंड्रिया डोरिया', 'एचएमएस बीगल'],
        fact: 'आरएमएस टाइटैनिक 15 अप्रैल 1912 को उत्तरी अटलांटिक में डूब गया था।',
      },
      ru: {
        q: 'Какой лайнер затонул в апреле 1912 года в своём первом рейсе после столкновения с айсбергом?',
        options: ['«Титаник»', '«Лузитания»', '«Андреа Дориа»', '«Бигль»'],
        fact: '«Титаник» затонул в Северной Атлантике 15 апреля 1912 года.',
      },
      zh: {
        q: '1912年4月在首航中撞上冰山而沉没的是哪艘邮轮？',
        options: ['泰坦尼克号', '卢西塔尼亚号', '安德烈亚·多利亚号', '小猎犬号'],
        fact: '泰坦尼克号于1912年4月15日在北大西洋沉没。',
      },
      ja: {
        q: '1912年4月の処女航海中に氷山に衝突して沈没した客船はどれですか？',
        options: ['タイタニック号', 'ルシタニア号', 'アンドレア・ドーリア号', 'ビーグル号'],
        fact: 'タイタニック号は1912年4月15日に北大西洋で沈没しました。',
      },
    },
  },
  {
    id: 'h11',
    category: 'history',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Who was the first woman to win a Nobel Prize?',
        options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Florence Nightingale'],
        fact: 'Marie Curie won the 1903 Nobel Prize in Physics and later Chemistry in 1911.',
      },
      es: {
        q: '¿Quién fue la primera mujer en ganar un Premio Nobel?',
        options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Florence Nightingale'],
        fact: 'Marie Curie ganó el Nobel de Física en 1903 y el de Química en 1911.',
      },
      fr: {
        q: 'Qui a été la première femme lauréate d’un prix Nobel ?',
        options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Florence Nightingale'],
        fact: 'Marie Curie reçut le prix Nobel de physique en 1903, puis celui de chimie en 1911.',
      },
      de: {
        q: 'Wer war die erste Frau, die einen Nobelpreis erhielt?',
        options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Florence Nightingale'],
        fact: 'Marie Curie erhielt 1903 den Nobelpreis für Physik und 1911 für Chemie.',
      },
      pt: {
        q: 'Quem foi a primeira mulher a ganhar um Prêmio Nobel?',
        options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Florence Nightingale'],
        fact: 'Marie Curie ganhou o Nobel de Física em 1903 e o de Química em 1911.',
      },
      ar: {
        q: 'من هي أول امرأة تفوز بجائزة نوبل؟',
        options: ['روزاليند فرانكلين', 'آدا لوفليس', 'ماري كوري', 'فلورنس نايتنغيل'],
        fact: 'فازت ماري كوري بنوبل في الفيزياء عام 1903 وفي الكيمياء عام 1911.',
      },
      hi: {
        q: 'नोबेल पुरस्कार जीतने वाली पहली महिला कौन थीं?',
        options: ['रोज़ालिंड फ्रैंकलिन', 'एडा लवलेस', 'मैरी क्यूरी', 'फ्लोरेंस नाइटिंगेल'],
        fact: 'मैरी क्यूरी ने 1903 में भौतिकी और 1911 में रसायन विज्ञान का नोबेल जीता।',
      },
      ru: {
        q: 'Кто стала первой женщиной, получившей Нобелевскую премию?',
        options: ['Розалинд Франклин', 'Ада Лавлейс', 'Мария Кюри', 'Флоренс Найтингейл'],
        fact: 'Мария Кюри получила Нобелевскую премию по физике в 1903 году и по химии в 1911 году.',
      },
      zh: {
        q: '第一位获得诺贝尔奖的女性是谁？',
        options: ['罗莎琳德·富兰克林', '阿达·洛芙莱斯', '玛丽·居里', '弗洛伦斯·南丁格尔'],
        fact: '居里夫人于1903年获诺贝尔物理学奖，1911年再获化学奖。',
      },
      ja: {
        q: '女性として初めてノーベル賞を受賞したのは誰ですか？',
        options: ['ロザリンド・フランクリン', 'エイダ・ラブレス', 'マリ・キュリー', 'フローレンス・ナイチンゲール'],
        fact: 'マリ・キュリーは1903年に物理学賞、1911年に化学賞を受賞しました。',
      },
    },
  },
  {
    id: 'h12',
    category: 'history',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which empire built the Colosseum in Rome?',
        options: ['Byzantine Empire', 'Roman Empire', 'Ottoman Empire', 'Greek League'],
        fact: 'Completed in 80 CE under Emperor Titus, the Colosseum seated over 50,000 spectators.',
      },
      es: {
        q: '¿Qué imperio construyó el Coliseo de Roma?',
        options: ['Imperio bizantino', 'Imperio romano', 'Imperio otomano', 'Liga griega'],
        fact: 'Inaugurado en el año 80 d. C., el Coliseo acogía a más de 50 000 espectadores.',
      },
      fr: {
        q: 'Quel empire a construit le Colisée à Rome ?',
        options: ['Empire byzantin', 'Empire romain', 'Empire ottoman', 'Ligue grecque'],
        fact: 'Achevé en 80 apr. J.-C., le Colisée pouvait accueillir plus de 50 000 spectateurs.',
      },
      de: {
        q: 'Welches Reich erbaute das Kolosseum in Rom?',
        options: ['Byzantinisches Reich', 'Römisches Reich', 'Osmanisches Reich', 'Griechischer Bund'],
        fact: 'Das im Jahr 80 n. Chr. vollendete Kolosseum bot über 50.000 Zuschauern Platz.',
      },
      pt: {
        q: 'Qual império construiu o Coliseu em Roma?',
        options: ['Império Bizantino', 'Império Romano', 'Império Otomano', 'Liga Grega'],
        fact: 'Concluído em 80 d.C., o Coliseu comportava mais de 50 mil espectadores.',
      },
      ar: {
        q: 'أي إمبراطورية بنت مدرّج الكولوسيوم في روما؟',
        options: ['الإمبراطورية البيزنطية', 'الإمبراطورية الرومانية', 'الإمبراطورية العثمانية', 'الرابطة اليونانية'],
        fact: 'اكتمل بناء الكولوسيوم عام 80 ميلادية واتّسع لأكثر من 50 ألف متفرج.',
      },
      hi: {
        q: 'रोम में प्रसिद्ध कोलोसियम किस साम्राज्य ने बनवाया था?',
        options: ['बीज़ैंटिन साम्राज्य', 'रोमन साम्राज्य', 'ऑटोमन साम्राज्य', 'ग्रीक लीग'],
        fact: '80 ईस्वी में पूरा हुआ कोलोसियम 50,000 से अधिक दर्शकों की क्षमता रखता था।',
      },
      ru: {
        q: 'Какая империя построила Колизей в Риме?',
        options: ['Византийская империя', 'Римская империя', 'Османская империя', 'Греческий союз'],
        fact: 'Завершённый в 80 году н. э. Колизей вмещал свыше 50 тысяч зрителей.',
      },
      zh: {
        q: '罗马斗兽场是由哪个帝国建造的？',
        options: ['拜占庭帝国', '罗马帝国', '奥斯曼帝国', '希腊同盟'],
        fact: '罗马斗兽场于公元80年竣工，可容纳五万多名观众。',
      },
      ja: {
        q: 'ローマのコロッセオを建設した帝国はどれですか？',
        options: ['ビザンツ帝国', 'ローマ帝国', 'オスマン帝国', 'ギリシャ同盟'],
        fact: '西暦80年に完成したコロッセオは5万人以上を収容できました。',
      },
    },
  },
];
