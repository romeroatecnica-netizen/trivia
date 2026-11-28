import type {QuizQuestion} from '../types/quiz';

export const GEOGRAPHY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'g01',
    category: 'geography',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which is the largest ocean on Earth by surface area?',
        options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
        fact: 'The Pacific Ocean covers about one-third of Earth’s entire surface.',
      },
      es: {
        q: '¿Cuál es el océano más extenso de la Tierra?',
        options: ['Océano Atlántico', 'Océano Índico', 'Océano Pacífico', 'Océano Ártico'],
        fact: 'El océano Pacífico cubre cerca de un tercio de toda la superficie terrestre.',
      },
      fr: {
        q: 'Quel est le plus vaste océan de la Terre ?',
        options: ['Océan Atlantique', 'Océan Indien', 'Océan Pacifique', 'Océan Arctique'],
        fact: 'L’océan Pacifique recouvre environ un tiers de la surface du globe.',
      },
      de: {
        q: 'Welcher Ozean ist der flächenmäßig größte der Erde?',
        options: ['Atlantischer Ozean', 'Indischer Ozean', 'Pazifischer Ozean', 'Arktischer Ozean'],
        fact: 'Der Pazifische Ozean bedeckt rund ein Drittel der gesamten Erdoberfläche.',
      },
      pt: {
        q: 'Qual é o maior oceano da Terra em área superficial?',
        options: ['Oceano Atlântico', 'Oceano Índico', 'Oceano Pacífico', 'Oceano Ártico'],
        fact: 'O Oceano Pacífico cobre cerca de um terço de toda a superfície da Terra.',
      },
      ar: {
        q: 'ما أكبر محيط على وجه الأرض من حيث المساحة؟',
        options: ['المحيط الأطلسي', 'المحيط الهندي', 'المحيط الهادئ', 'المحيط المتجمد الشمالي'],
        fact: 'يغطي المحيط الهادئ نحو ثلث إجمالي مساحة سطح الأرض.',
      },
      hi: {
        q: 'क्षेत्रफल की दृष्टि से पृथ्वी का सबसे बड़ा महासागर कौन-सा है?',
        options: ['अटलांटिक महासागर', 'हिंद महासागर', 'प्रशांत महासागर', 'आर्कटिक महासागर'],
        fact: 'प्रशांत महासागर पृथ्वी की कुल सतह के लगभग एक-तिहाई हिस्से को ढकता है।',
      },
      ru: {
        q: 'Какой океан на Земле является самым большим по площади?',
        options: ['Атлантический океан', 'Индийский океан', 'Тихий океан', 'Северный Ледовитый океан'],
        fact: 'Тихий океан занимает около трети всей поверхности нашей планеты.',
      },
      zh: {
        q: '地球上面积最大的海洋是哪个？',
        options: ['大西洋', '印度洋', '太平洋', '北冰洋'],
        fact: '太平洋覆盖了地球总表面积的约三分之一。',
      },
      ja: {
        q: '地球上で面積が最も広い海はどれですか？',
        options: ['大西洋', 'インド洋', '太平洋', '北極海'],
        fact: '太平洋は地球表面の約3分の1を占めています。',
      },
    },
  },
  {
    id: 'g02',
    category: 'geography',
    correctIndex: 1,
    translations: {
      en: {
        q: 'What is the capital city of Australia?',
        options: ['Sydney', 'Canberra', 'Melbourne', 'Brisbane'],
        fact: 'Canberra was chosen in 1908 as a compromise between Sydney and Melbourne.',
      },
      es: {
        q: '¿Cuál es la capital de Australia?',
        options: ['Sídney', 'Canberra', 'Melbourne', 'Brisbane'],
        fact: 'Canberra fue elegida en 1908 como punto medio entre Sídney y Melbourne.',
      },
      fr: {
        q: 'Quelle est la capitale de l’Australie ?',
        options: ['Sydney', 'Canberra', 'Melbourne', 'Brisbane'],
        fact: 'Canberra fut choisie en 1908 comme compromis entre Sydney et Melbourne.',
      },
      de: {
        q: 'Wie heißt die Hauptstadt Australiens?',
        options: ['Sydney', 'Canberra', 'Melbourne', 'Brisbane'],
        fact: 'Canberra wurde 1908 als Kompromiss zwischen Sydney und Melbourne ausgewählt.',
      },
      pt: {
        q: 'Qual é a capital da Austrália?',
        options: ['Sydney', 'Camberra', 'Melbourne', 'Brisbane'],
        fact: 'Camberra foi escolhida em 1908 como compromisso entre Sydney e Melbourne.',
      },
      ar: {
        q: 'ما عاصمة أستراليا؟',
        options: ['سيدني', 'كانبرا', 'ملبورن', 'بريزبان'],
        fact: 'اختيرت كانبرا عام 1908 حلاً وسطاً بين سيدني وملبورن.',
      },
      hi: {
        q: 'ऑस्ट्रेलिया की राजधानी कौन-सी है?',
        options: ['सिडनी', 'कैनबरा', 'मेलबर्न', 'ब्रिस्बेन'],
        fact: 'सिडनी और मेलबर्न के बीच समझौते के रूप में 1908 में कैनबरा को चुना गया था।',
      },
      ru: {
        q: 'Какой город является столицей Австралии?',
        options: ['Сидней', 'Канберра', 'Мельбурн', 'Брисбен'],
        fact: 'Канберра была выбрана в 1908 году как компромисс между Сиднеем и Мельбурном.',
      },
      zh: {
        q: '澳大利亚的首都是哪座城市？',
        options: ['悉尼', '堪培拉', '墨尔本', '布里斯班'],
        fact: '堪培拉于1908年作为悉尼与墨尔本之间的折中选择成为首都。',
      },
      ja: {
        q: 'オーストラリアの首都はどこですか？',
        options: ['シドニー', 'キャンベラ', 'メルボルン', 'ブリスベン'],
        fact: 'キャンベラは1908年にシドニーとメルボルンの折衷案として選ばれました。',
      },
    },
  },
  {
    id: 'g03',
    category: 'geography',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which desert is the largest hot desert in the world?',
        options: ['Sahara', 'Gobi', 'Kalahari', 'Atacama'],
        fact: 'The Sahara spans roughly 9.2 million square kilometers across North Africa.',
      },
      es: {
        q: '¿Cuál es el desierto cálido más grande del mundo?',
        options: ['Sáhara', 'Gobi', 'Kalahari', 'Atacama'],
        fact: 'El Sáhara se extiende por unos 9,2 millones de km² en el norte de África.',
      },
      fr: {
        q: 'Quel est le plus grand désert chaud du monde ?',
        options: ['Sahara', 'Gobi', 'Kalahari', 'Atacama'],
        fact: 'Le Sahara couvre environ 9,2 millions de km² en Afrique du Nord.',
      },
      de: {
        q: 'Welche Wüste ist die größte heiße Wüste der Erde?',
        options: ['Sahara', 'Gobi', 'Kalahari', 'Atacama'],
        fact: 'Die Sahara erstreckt sich über rund 9,2 Millionen km² in Nordafrika.',
      },
      pt: {
        q: 'Qual é o maior deserto quente do mundo?',
        options: ['Saara', 'Gobi', 'Kalahari', 'Atacama'],
        fact: 'O Saara abrange cerca de 9,2 milhões de km² no norte da África.',
      },
      ar: {
        q: 'ما أكبر صحراء حارة في العالم؟',
        options: ['الصحراء الكبرى', 'صحراء غوبي', 'كالاهاري', 'أتاكاما'],
        fact: 'تمتد الصحراء الكبرى على مساحة تقارب 9.2 مليون كيلومتر مربع في شمال أفريقيا.',
      },
      hi: {
        q: 'विश्व का सबसे बड़ा गर्म मरुस्थल कौन-सा है?',
        options: ['सहारा', 'गोबी', 'कालाहारी', 'अटाकामा'],
        fact: 'सहारा मरुस्थल उत्तरी अफ्रीका में लगभग 92 लाख वर्ग किमी में फैला है।',
      },
      ru: {
        q: 'Какая пустыня является крупнейшей жаркой пустыней мира?',
        options: ['Сахара', 'Гоби', 'Калахари', 'Атакама'],
        fact: 'Сахара занимает около 9,2 миллиона км² в Северной Африке.',
      },
      zh: {
        q: '世界上面积最大的热带沙漠是哪一个？',
        options: ['撒哈拉沙漠', '戈壁沙漠', '卡拉哈里沙漠', '阿塔卡马沙漠'],
        fact: '撒哈拉沙漠横跨北非，面积约920万平方公里。',
      },
      ja: {
        q: '世界で最も広い高温の砂漠はどれですか？',
        options: ['サハラ砂漠', 'ゴビ砂漠', 'カラハリ砂漠', 'アタカマ砂漠'],
        fact: 'サハラ砂漠は北アフリカに約920万平方キロメートル広がっています。',
      },
    },
  },
  {
    id: 'g04',
    category: 'geography',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which river flows through Cairo, Egypt?',
        options: ['Tigris', 'Euphrates', 'Congo', 'Nile'],
        fact: 'The Nile flows northward through Cairo into the Mediterranean Sea.',
      },
      es: {
        q: '¿Qué río atraviesa la ciudad de El Cairo, en Egipto?',
        options: ['Tigris', 'Éufrates', 'Congo', 'Nilo'],
        fact: 'El Nilo recorre Egipto hacia el norte atravesando El Cairo hasta el Mediterráneo.',
      },
      fr: {
        q: 'Quel fleuve traverse Le Caire, en Égypte ?',
        options: ['Tigre', 'Euphrate', 'Congo', 'Nil'],
        fact: 'Le Nil coule vers le nord à travers Le Caire jusqu’à la Méditerranée.',
      },
      de: {
        q: 'Welcher Fluss fließt durch Kairo in Ägypten?',
        options: ['Tigris', 'Euphrat', 'Kongo', 'Nil'],
        fact: 'Der Nil fließt nordwärts durch Kairo ins Mittelmeer.',
      },
      pt: {
        q: 'Qual rio passa pelo Cairo, no Egito?',
        options: ['Tigre', 'Eufrates', 'Congo', 'Nilo'],
        fact: 'O rio Nilo segue para o norte passando pelo Cairo até o Mar Mediterrâneo.',
      },
      ar: {
        q: 'أي نهر يمر عبر مدينة القاهرة في مصر؟',
        options: ['دجلة', 'الفرات', 'الكونغو', 'النيل'],
        fact: 'يتدفق نهر النيل شمالاً عبر القاهرة ليصب في البحر الأبيض المتوسط.',
      },
      hi: {
        q: 'मिस्र के काहिरा शहर से होकर कौन-सी नदी बहती है?',
        options: ['टिगरिस', 'फरात', 'कांगो', 'नील'],
        fact: 'नील नदी काहिरा से उत्तर की ओर बहती हुई भूमध्य सागर में मिलती है।',
      },
      ru: {
        q: 'Какая река протекает через Каир в Египте?',
        options: ['Тигр', 'Евфрат', 'Конго', 'Нил'],
        fact: 'Нил течёт на север через Каир и впадает в Средиземное море.',
      },
      zh: {
        q: '流经埃及开罗的河流是哪一条？',
        options: ['底格里斯河', '幼发拉底河', '刚果河', '尼罗河'],
        fact: '尼罗河向北流经开罗并注入地中海。',
      },
      ja: {
        q: 'エジプトのカイロを流れている川はどれですか？',
        options: ['チグリス川', 'ユーフラテス川', 'コンゴ川', 'ナイル川'],
        fact: 'ナイル川はカイロを通って北へ流れ、地中海へ注ぎます。',
      },
    },
  },
  {
    id: 'g05',
    category: 'geography',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which country has the most natural lakes in the world?',
        options: ['Finland', 'Canada', 'Russia', 'Brazil'],
        fact: 'Canada holds well over half of all natural lakes on Earth.',
      },
      es: {
        q: '¿Qué país posee la mayor cantidad de lagos naturales del mundo?',
        options: ['Finlandia', 'Canadá', 'Rusia', 'Brasil'],
        fact: 'Canadá concentra más de la mitad de los lagos naturales del planeta.',
      },
      fr: {
        q: 'Quel pays compte le plus grand nombre de lacs naturels au monde ?',
        options: ['Finlande', 'Canada', 'Russie', 'Brésil'],
        fact: 'Le Canada abrite plus de la moitié des lacs naturels de la planète.',
      },
      de: {
        q: 'Welches Land besitzt weltweit die meisten natürlichen Seen?',
        options: ['Finnland', 'Kanada', 'Russland', 'Brasilien'],
        fact: 'In Kanada liegen weit über die Hälfte aller natürlichen Seen der Erde.',
      },
      pt: {
        q: 'Qual país tem o maior número de lagos naturais do mundo?',
        options: ['Finlândia', 'Canadá', 'Rússia', 'Brasil'],
        fact: 'O Canadá reúne mais da metade de todos os lagos naturais da Terra.',
      },
      ar: {
        q: 'أي دولة تضم أكبر عدد من البحيرات الطبيعية في العالم؟',
        options: ['فنلندا', 'كندا', 'روسيا', 'البرازيل'],
        fact: 'تحتضن كندا أكثر من نصف البحيرات الطبيعية في العالم.',
      },
      hi: {
        q: 'दुनिया में सबसे अधिक प्राकृतिक झीलें किस देश में हैं?',
        options: ['फ़िनलैंड', 'कनाडा', 'रूस', 'ब्राज़ील'],
        fact: 'पृथ्वी की आधे से अधिक प्राकृतिक झीलें कनाडा में स्थित हैं।',
      },
      ru: {
        q: 'В какой стране больше всего природных озёр в мире?',
        options: ['Финляндия', 'Канада', 'Россия', 'Бразилия'],
        fact: 'В Канаде сосредоточено более половины всех естественных озёр планеты.',
      },
      zh: {
        q: '世界上拥有最多天然湖泊的国家是？',
        options: ['芬兰', '加拿大', '俄罗斯', '巴西'],
        fact: '加拿大拥有全球一半以上的天然湖泊。',
      },
      ja: {
        q: '世界で最も多くの天然湖沼を有する国はどこですか？',
        options: ['フィンランド', 'カナダ', 'ロシア', 'ブラジル'],
        fact: '世界の天然湖の半数以上がカナダにあります。',
      },
    },
  },
  {
    id: 'g06',
    category: 'geography',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Mount Kilimanjaro, Africa’s highest peak, is located in which country?',
        options: ['Kenya', 'Ethiopia', 'Tanzania', 'Uganda'],
        fact: 'Mount Kilimanjaro rises to 5,895 meters in northeastern Tanzania.',
      },
      es: {
        q: '¿En qué país se encuentra el monte Kilimanjaro, la cima más alta de África?',
        options: ['Kenia', 'Etiopía', 'Tanzania', 'Uganda'],
        fact: 'El Kilimanjaro alcanza 5895 metros en el noreste de Tanzania.',
      },
      fr: {
        q: 'Dans quel pays se trouve le Kilimandjaro, plus haut sommet d’Afrique ?',
        options: ['Kenya', 'Éthiopie', 'Tanzanie', 'Ouganda'],
        fact: 'Le Kilimandjaro culmine à 5 895 m au nord-est de la Tanzanie.',
      },
      de: {
        q: 'In welchem Land liegt der Kilimandscharo, Afrikas höchster Berg?',
        options: ['Kenia', 'Äthiopien', 'Tansania', 'Uganda'],
        fact: 'Der Kilimandscharo ragt im Nordosten Tansanias 5.895 Meter hoch auf.',
      },
      pt: {
        q: 'Em que país fica o Monte Kilimanjaro, o ponto mais alto da África?',
        options: ['Quênia', 'Etiópia', 'Tanzânia', 'Uganda'],
        fact: 'O Monte Kilimanjaro atinge 5.895 metros no nordeste da Tanzânia.',
      },
      ar: {
        q: 'في أي دولة يقع جبل كليمنجارو، أعلى قمة في أفريقيا؟',
        options: ['كينيا', 'إثيوبيا', 'تنزانيا', 'أوغندا'],
        fact: 'يرتفع جبل كليمنجارو إلى 5895 متراً في شمال شرق تنزانيا.',
      },
      hi: {
        q: 'अफ्रीका की सबसे ऊँची चोटी माउंट किलिमंजारो किस देश में स्थित है?',
        options: ['केन्या', 'इथियोपिया', 'तंजानिया', 'युगांडा'],
        fact: 'माउंट किलिमंजारो पूर्वोत्तर तंजानिया में 5,895 मीटर ऊँचा है।',
      },
      ru: {
        q: 'В какой стране находится гора Килиманджаро — высочайшая вершина Африки?',
        options: ['Кения', 'Эфиопия', 'Танзания', 'Уганда'],
        fact: 'Килиманджаро (5895 м) расположена на северо-востоке Танзании.',
      },
      zh: {
        q: '非洲最高峰乞力马扎罗山位于哪个国家？',
        options: ['肯尼亚', '埃塞俄比亚', '坦桑尼亚', '乌干达'],
        fact: '乞力马扎罗山海拔 5895 米，位于坦桑尼亚东北部。',
      },
      ja: {
        q: 'アフリカ最高峰のキリマンジャロがある国はどこですか？',
        options: ['ケニア', 'エチオピア', 'タンザニア', 'ウガンダ'],
        fact: 'キリマンジャロ（標高5,895m）はタンザニア北東部にあります。',
      },
    },
  },
  {
    id: 'g07',
    category: 'geography',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which European capital is split across the Danube into Buda and Pest?',
        options: ['Budapest', 'Belgrade', 'Vienna', 'Bratislava'],
        fact: 'Buda and Pest united with Óbuda in 1873 to form Budapest.',
      },
      es: {
        q: '¿Qué capital europea se divide a ambos lados del Danubio entre Buda y Pest?',
        options: ['Budapest', 'Belgrado', 'Viena', 'Bratislava'],
        fact: 'Buda, Pest y Óbuda se unieron en 1873 para formar Budapest.',
      },
      fr: {
        q: 'Quelle capitale européenne est divisée par le Danube entre Buda et Pest ?',
        options: ['Budapest', 'Belgrade', 'Vienne', 'Bratislava'],
        fact: 'Buda, Pest et Óbuda se sont unies en 1873 pour créer Budapest.',
      },
      de: {
        q: 'Welche europäische Hauptstadt besteht aus den durch die Donau getrennten Teilen Buda und Pest?',
        options: ['Budapest', 'Belgrad', 'Wien', 'Bratislava'],
        fact: 'Buda, Pest und Óbuda schlossen sich 1873 zur Stadt Budapest zusammen.',
      },
      pt: {
        q: 'Qual capital europeia é dividida pelo Danúbio entre Buda e Peste?',
        options: ['Budapeste', 'Belgrado', 'Viena', 'Bratislava'],
        fact: 'Buda e Peste uniram-se a Óbuda em 1873 formando Budapeste.',
      },
      ar: {
        q: 'أي عاصمة أوروبية يقسمها نهر الدانوب إلى بودا وبست؟',
        options: ['بودابست', 'بلغراد', 'فيينا', 'براتيسلافا'],
        fact: 'اتحدت بودا وبست وأوبودا عام 1873 لتشكيل مدينة بودابست.',
      },
      hi: {
        q: 'कौन-सी यूरोपीय राजधानी डेन्यूब नदी के दोनों ओर बुडा और पेस्ट में बँटी थी?',
        options: ['बुडापेस्ट', 'बेलग्रेड', 'वियना', 'ब्रातिस्लावा'],
        fact: '1873 में बुडा, पेस्ट और ओबुडा के विलय से बुडापेस्ट बना।',
      },
      ru: {
        q: 'Какая европейская столица объединяет Буду и Пешт на берегах Дуная?',
        options: ['Будапешт', 'Белград', 'Вена', 'Братислава'],
        fact: 'Буда, Пешт и Обуда объединились в 1873 году, образовав Будапешт.',
      },
      zh: {
        q: '多瑙河穿过、由布达和佩斯合并而成的欧洲首都是？',
        options: ['布达佩斯', '贝尔格莱德', '维也纳', '布拉迪斯拉发'],
        fact: '1873年布达、佩斯与老布达合并成为布达佩斯。',
      },
      ja: {
        q: 'ドナウ川を挟んでブダとペストが統合されて誕生したヨーロッパの首都はどこですか？',
        options: ['ブダペスト', 'ベオグラード', 'ウィーン', 'ブラチスラヴァ'],
        fact: '1873年にブダ、ペスト、オーブダが合併してブダペストになりました。',
      },
    },
  },
  {
    id: 'g08',
    category: 'geography',
    correctIndex: 3,
    translations: {
      en: {
        q: 'Which country is home to the world’s smallest independent state by area, Vatican City?',
        options: ['Spain', 'Greece', 'France', 'Italy'],
        fact: 'Vatican City is an enclave entirely surrounded by Rome, Italy.',
      },
      es: {
        q: '¿Dentro de qué país se encuentra la Ciudad del Vaticano, el Estado más pequeño del mundo?',
        options: ['España', 'Grecia', 'Francia', 'Italia'],
        fact: 'La Ciudad del Vaticano es un enclave rodeado por completo por Roma, Italia.',
      },
      fr: {
        q: 'Dans quel pays est enclavée la Cité du Vatican, le plus petit État du monde ?',
        options: ['Espagne', 'Grèce', 'France', 'Italie'],
        fact: 'La Cité du Vatican est entièrement entourée par Rome, en Italie.',
      },
      de: {
        q: 'In welchem Land liegt die Vatikanstadt, der flächenmäßig kleinste Staat der Welt?',
        options: ['Spanien', 'Griechenland', 'Frankreich', 'Italien'],
        fact: 'Die Vatikanstadt ist eine Enklave mitten in Rom, Italien.',
      },
      pt: {
        q: 'Em que país está encravada a Cidade do Vaticano, o menor Estado do mundo?',
        options: ['Espanha', 'Grécia', 'França', 'Itália'],
        fact: 'A Cidade do Vaticano é um enclave inteiramente cercado por Roma, Itália.',
      },
      ar: {
        q: 'في أي دولة تقع دولة الفاتيكان، أصغر دولة مستقلة في العالم مساحةً؟',
        options: ['إسبانيا', 'اليونان', 'فرنسا', 'إيطاليا'],
        fact: 'تقع مدينة الفاتيكان كجيب محاط بالكامل بمدينة روما في إيطاليا.',
      },
      hi: {
        q: 'क्षेत्रफल में दुनिया का सबसे छोटा स्वतंत्र देश वेटिकन सिटी किस देश के भीतर स्थित है?',
        options: ['स्पेन', 'ग्रीस', 'फ़्रांस', 'इटली'],
        fact: 'वेटिकन सिटी पूरी तरह से इटली की राजधानी रोम से घिरा हुआ है।',
      },
      ru: {
        q: 'На территории какой страны расположен Ватикан — самое маленькое государство мира?',
        options: ['Испания', 'Греция', 'Франция', 'Италия'],
        fact: 'Ватикан является анклавом внутри Рима, столицы Италии.',
      },
      zh: {
        q: '世界上面积最小的国家梵蒂冈位于哪个国家境内？',
        options: ['西班牙', '希腊', '法国', '意大利'],
        fact: '梵蒂冈城完全被意大利首都罗马所环绕。',
      },
      ja: {
        q: '世界で最も面積が小さい独立国バチカン市国はどの国に囲まれていますか？',
        options: ['スペイン', 'ギリシャ', 'フランス', 'イタリア'],
        fact: 'バチカン市国はイタリアの首都ローマ市内に完全に囲まれています。',
      },
    },
  },
  {
    id: 'g09',
    category: 'geography',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which strait separates Spain from Morocco?',
        options: ['Strait of Hormuz', 'Strait of Gibraltar', 'Bosphorus Strait', 'Bering Strait'],
        fact: 'At its narrowest point, the Strait of Gibraltar is only about 14 km wide.',
      },
      es: {
        q: '¿Qué estrecho separa España de Marruecos?',
        options: ['Estrecho de Ormuz', 'Estrecho de Gibraltar', 'Estrecho del Bósforo', 'Estrecho de Bering'],
        fact: 'En su punto más angosto, el estrecho de Gibraltar mide unos 14 km.',
      },
      fr: {
        q: 'Quel détroit sépare l’Espagne du Maroc ?',
        options: ['Détroit d’Ormuz', 'Détroit de Gibraltar', 'Détroit du Bosphore', 'Détroit de Béring'],
        fact: 'À son point le plus étroit, le détroit de Gibraltar ne mesure qu’environ 14 km.',
      },
      de: {
        q: 'Welche Meerenge trennt Spanien von Marokko?',
        options: ['Straße von Hormus', 'Straße von Gibraltar', 'Bosporus', 'Beringstraße'],
        fact: 'An ihrer schmalsten Stelle ist die Straße von Gibraltar nur rund 14 km breit.',
      },
      pt: {
        q: 'Qual estreito separa a Espanha do Marrocos?',
        options: ['Estreito de Ormuz', 'Estreito de Gibraltar', 'Estreito de Bósforo', 'Estreito de Bering'],
        fact: 'No ponto mais estreito, o Estreito de Gibraltar tem cerca de 14 km de largura.',
      },
      ar: {
        q: 'ما اسم المضيق الذي يفصل إسبانيا عن المغرب؟',
        options: ['مضيق هرمز', 'مضيق جبل طارق', 'مضيق البوسفور', 'مضيق بيرنغ'],
        fact: 'يبلغ عرض مضيق جبل طارق في أضيق نقاطه نحو 14 كيلومتراً فقط.',
      },
      hi: {
        q: 'स्पेन को मोरक्को से कौन-सा जलडमरूमध्य अलग करता है?',
        options: ['होर्मुज़ जलडमरूमध्य', 'जिब्राल्टर जलडमरूमध्य', 'बॉस्पोरस जलडमरूमध्य', 'बेरिंग जलडमरूमध्य'],
        fact: 'अपने सबसे संकरे स्थान पर जिब्राल्टर जलडमरूमध्य केवल लगभग 14 किमी चौड़ा है।',
      },
      ru: {
        q: 'Какой пролив разделяет Испанию и Марокко?',
        options: ['Ормузский пролив', 'Гибралтарский пролив', 'Босфор', 'Берингов пролив'],
        fact: 'В самой узкой части ширина Гибралтарского пролива составляет около 14 км.',
      },
      zh: {
        q: '分隔西班牙与摩洛哥的海峡是哪一个？',
        options: ['霍尔木兹海峡', '直布罗陀海峡', '博斯普鲁斯海峡', '白令海峡'],
        fact: '直布罗陀海峡最窄处仅约 14 公里宽。',
      },
      ja: {
        q: 'スペインとモロッコを隔てている海峡はどれですか？',
        options: ['ホルムズ海峡', 'ジブラルタル海峡', 'ボスポラス海峡', 'ベーリング海峡'],
        fact: 'ジブラルタル海峡は最も狭い場所で約14kmしかありません。',
      },
    },
  },
  {
    id: 'g10',
    category: 'geography',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which South American country speaks Portuguese as its official language?',
        options: ['Argentina', 'Colombia', 'Brazil', 'Peru'],
        fact: 'Brazil is the largest Portuguese-speaking nation in the world.',
      },
      es: {
        q: '¿Qué país sudamericano tiene el portugués como idioma oficial?',
        options: ['Argentina', 'Colombia', 'Brasil', 'Perú'],
        fact: 'Brasil es el país lusófono más grande y poblado del mundo.',
      },
      fr: {
        q: 'Quel pays d’Amérique du Sud a le portugais comme langue officielle ?',
        options: ['Argentine', 'Colombie', 'Brésil', 'Pérou'],
        fact: 'Le Brésil est le plus grand pays lusophone du monde.',
      },
      de: {
        q: 'Welches südamerikanische Land hat Portugiesisch als Amtssprache?',
        options: ['Argentinien', 'Kolumbien', 'Brasilien', 'Peru'],
        fact: 'Brasilien ist das größte portugiesischsprachige Land der Welt.',
      },
      pt: {
        q: 'Qual país sul-americano tem o português como língua oficial?',
        options: ['Argentina', 'Colômbia', 'Brasil', 'Peru'],
        fact: 'O Brasil é o maior país de língua portuguesa do mundo.',
      },
      ar: {
        q: 'أي دولة في أمريكا الجنوبية لغتها الرسمية هي البرتغالية؟',
        options: ['الأرجنتين', 'كولومبيا', 'البرازيل', 'بيرو'],
        fact: 'البرازيل هي أكبر دولة ناطقة بالبرتغالية في العالم.',
      },
      hi: {
        q: 'दक्षिण अमेरिका के किस देश की आधिकारिक भाषा पुर्तगाली है?',
        options: ['अर्जेंटीना', 'कोलंबिया', 'ब्राज़ील', 'पेरू'],
        fact: 'ब्राज़ील दुनिया का सबसे बड़ा पुर्तगाली-भाषी देश है।',
      },
      ru: {
        q: 'В какой стране Южной Америки государственным языком является португальский?',
        options: ['Аргентина', 'Колумбия', 'Бразилия', 'Перу'],
        fact: 'Бразилия — крупнейшая португалоязычная страна мира.',
      },
      zh: {
        q: '南美洲哪个国家的官方语言是葡萄牙语？',
        options: ['阿根廷', '哥伦比亚', '巴西', '秘鲁'],
        fact: '巴西是世界上最大的葡语国家。',
      },
      ja: {
        q: '南米でポルトガル語を公用語とする国はどこですか？',
        options: ['アルゼンチン', 'コロンビア', 'ブラジル', 'ペルー'],
        fact: 'ブラジルは世界最大のポルトガル語圏の国です。',
      },
    },
  },
  {
    id: 'g11',
    category: 'geography',
    correctIndex: 0,
    translations: {
      en: {
        q: 'Which island nation sits directly southeast of India?',
        options: ['Sri Lanka', 'Madagascar', 'Maldives', 'Mauritius'],
        fact: 'Sri Lanka is separated from southeastern India by the Palk Strait.',
      },
      es: {
        q: '¿Qué nación insular se sitúa justo al sureste de la India?',
        options: ['Sri Lanka', 'Madagascar', 'Maldivas', 'Mauricio'],
        fact: 'Sri Lanka está separada del sureste de la India por el estrecho de Palk.',
      },
      fr: {
        q: 'Quelle nation insulaire se trouve juste au sud-est de l’Inde ?',
        options: ['Sri Lanka', 'Madagascar', 'Maldives', 'Maurice'],
        fact: 'Le Sri Lanka est séparé du sud-est de l’Inde par le détroit de Palk.',
      },
      de: {
        q: 'Welcher Inselstaat liegt unmittelbar südöstlich von Indien?',
        options: ['Sri Lanka', 'Madagaskar', 'Malediven', 'Mauritius'],
        fact: 'Sri Lanka wird durch die Palkstraße vom Südosten Indiens getrennt.',
      },
      pt: {
        q: 'Qual país insular fica logo a sudeste da Índia?',
        options: ['Sri Lanka', 'Madagascar', 'Maldivas', 'Maurício'],
        fact: 'O Sri Lanka é separado do sudeste da Índia pelo Estreito de Palk.',
      },
      ar: {
        q: 'أي دولة جزيرة تقع مباشرة جنوب شرق الهند؟',
        options: ['سريلانكا', 'مدغشقر', 'المالديف', 'موريشيوس'],
        fact: 'يفصل مضيق بالك دولة سريلانكا عن الساحل الجنوبي الشرقي للهند.',
      },
      hi: {
        q: 'भारत के ठीक दक्षिण-पूर्व में कौन-सा द्वीपीय देश स्थित है?',
        options: ['श्रीलंका', 'मेडागास्कर', 'मालदीव', 'मॉरीशस'],
        fact: 'श्रीलंका पाक जलडमरूमध्य द्वारा दक्षिण-पूर्वी भारत से अलग होता है।',
      },
      ru: {
        q: 'Какое островное государство расположено непосредственно к юго-востоку от Индии?',
        options: ['Шри-Ланка', 'Мадагаскар', 'Мальдивы', 'Маврикий'],
        fact: 'Шри-Ланка отделена от Индии Полкским проливом.',
      },
      zh: {
        q: '紧邻印度东南方的岛国是？',
        options: ['斯里兰卡', '马达加斯加', '马尔代夫', '毛里求斯'],
        fact: '斯里兰卡与印度东南部隔保克海峡相望。',
      },
      ja: {
        q: 'インドのすぐ南東に位置する島国はどこですか？',
        options: ['スリランカ', 'マダガスカル', 'モルディブ', 'モーリシャス'],
        fact: 'スリランカはポーク海峡を挟んでインド南東部のすぐ近くにあります。',
      },
    },
  },
  {
    id: 'g12',
    category: 'geography',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which mountain range forms a natural border between France and Spain?',
        options: ['Alps', 'Carpathians', 'Pyrenees', 'Apennines'],
        fact: 'The Pyrenees stretch roughly 430 km from the Bay of Biscay to the Mediterranean.',
      },
      es: {
        q: '¿Qué cordillera forma la frontera natural entre España y Francia?',
        options: ['Alpes', 'Cárpatos', 'Pirineos', 'Apeninos'],
        fact: 'Los Pirineos se extienden unos 430 km desde el Cantábrico hasta el Mediterráneo.',
      },
      fr: {
        q: 'Quelle chaîne de montagnes forme la frontière naturelle entre la France et l’Espagne ?',
        options: ['Alpes', 'Carpates', 'Pyrénées', 'Apennins'],
        fact: 'Les Pyrénées s’étendent sur environ 430 km de l’Atlantique à la Méditerranée.',
      },
      de: {
        q: 'Welches Gebirge bildet die natürliche Grenze zwischen Frankreich und Spanien?',
        options: ['Alpen', 'Karpaten', 'Pyrenäen', 'Apennin'],
        fact: 'Die Pyrenäen erstrecken sich rund 430 km vom Golf von Biskaya bis zum Mittelmeer.',
      },
      pt: {
        q: 'Qual cordilheira forma a fronteira natural entre a França e a Espanha?',
        options: ['Alpes', 'Cárpatos', 'Pireneus', 'Apeninos'],
        fact: 'Os Pireneus estendem-se por cerca de 430 km do Golfo da Biscaia ao Mediterrâneo.',
      },
      ar: {
        q: 'أي سلسلة جبال تشكّل حدوداً طبيعية بين فرنسا وإسبانيا؟',
        options: ['الألب', 'الكاربات', 'البرانس', 'الأبينيني'],
        fact: 'تمتد جبال البرانس نحو 430 كم من خليج بسكاي إلى البحر المتوسط.',
      },
      hi: {
        q: 'कौन-सी पर्वत श्रृंखला फ्रांस और स्पेन के बीच प्राकृतिक सीमा बनाती है?',
        options: ['आल्प्स', 'कार्पेथियन', 'पिरेनीज़', 'एपेनाइन'],
        fact: 'पिरेनीज़ पर्वत बिस्के की खाड़ी से भूमध्य सागर तक लगभग 430 किमी तक फैले हैं।',
      },
      ru: {
        q: 'Какая горная система образует естественную границу между Францией и Испанией?',
        options: ['Альпы', 'Карпаты', 'Пиренеи', 'Апеннины'],
        fact: 'Пиренеи тянутся примерно на 430 км от Бискайского залива до Средиземного моря.',
      },
      zh: {
        q: '哪座山脉构成了法国与西班牙之间的天然边界？',
        options: ['阿尔卑斯山脉', '喀尔巴阡山脉', '比利牛斯山脉', '亚平宁山脉'],
        fact: '比利牛斯山脉长约430公里，横亘于比斯开湾与地中海之间。',
      },
      ja: {
        q: 'フランスとスペインの自然国境をなす山脈はどれですか？',
        options: ['アルプス山脈', 'カルパティア山脈', 'ピレネー山脈', 'アペニン山脈'],
        fact: 'ピレネー山脈はビスケー湾から地中海まで約430km続いています。',
      },
    },
  },
];
