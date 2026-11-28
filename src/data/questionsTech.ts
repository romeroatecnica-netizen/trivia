import type {QuizQuestion} from '../types/quiz';

export const TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 't01',
    category: 'tech',
    correctIndex: 1,
    translations: {
      en: {
        q: 'In computing, what does "HTTP" stand for?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'Tim Berners-Lee and his team designed HTTP for the World Wide Web starting in 1989.',
      },
      es: {
        q: 'En informática, ¿qué significan las siglas "HTTP"?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP es el protocolo de transferencia de hipertexto base de la Web.',
      },
      fr: {
        q: 'En informatique, que signifie le sigle « HTTP » ?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP est le protocole de transfert hypertexte au cœur du Web.',
      },
      de: {
        q: 'Wofür steht die Abkürzung „HTTP“ im Web?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP ist das Hypertext-Übertragungsprotokoll des World Wide Web.',
      },
      pt: {
        q: 'Na computação, o que significa a sigla "HTTP"?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP é o protocolo de transferência de hipertexto que sustenta a Web.',
      },
      ar: {
        q: 'في الحوسبة، ما معنى الاختصار «HTTP»؟',
        options: [
          'بروتوكول النص عالي الإرسال',
          'بروتوكول نقل النص التشعبي',
          'عملية تتبع المضيف',
          'بروتوكول النقل الهجين',
        ],
        fact: 'HTTP هو بروتوكول نقل النص التشعبي الذي تقوم عليه شبكة الويب.',
      },
      hi: {
        q: 'कंप्यूटिंग में "HTTP" का पूरा नाम क्या है?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP यानी हाइपरटेक्स्ट ट्रांसफ़र प्रोटोकॉल वर्ल्ड वाइड वेब की नींव है।',
      },
      ru: {
        q: 'Что означает аббревиатура «HTTP» в веб-технологиях?',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP — протокол передачи гипертекста, основа работы Всемирной паутины.',
      },
      zh: {
        q: '在计算机网络中，“HTTP”代表什么？',
        options: [
          '高传输文本协议',
          '超文本传输协议',
          '主机终端追踪进程',
          '混合传输工具协议',
        ],
        fact: 'HTTP（Hypertext Transfer Protocol）是万维网的核心通信协议。',
      },
      ja: {
        q: 'IT分野で「HTTP」は何の略称ですか？',
        options: [
          'High Transmission Text Protocol',
          'Hypertext Transfer Protocol',
          'Host Terminal Tracking Process',
          'Hybrid Transport Tool Protocol',
        ],
        fact: 'HTTP はハイパーテキスト転送プロトコルの略で、Web通信の基本です。',
      },
    },
  },
  {
    id: 't02',
    category: 'tech',
    correctIndex: 0,
    translations: {
      en: {
        q: 'How many bits make up one byte?',
        options: ['8', '4', '16', '32'],
        fact: 'One byte equals 8 bits, representing 256 distinct values (0–255).',
      },
      es: {
        q: '¿Cuántos bits forman un byte?',
        options: ['8', '4', '16', '32'],
        fact: 'Un byte equivale a 8 bits y puede representar 256 valores distintos.',
      },
      fr: {
        q: 'Combien de bits composent un octet (byte) ?',
        options: ['8', '4', '16', '32'],
        fact: 'Un octet est composé de 8 bits, soit 256 combinaisons possibles.',
      },
      de: {
        q: 'Wie viele Bits ergeben ein Byte?',
        options: ['8', '4', '16', '32'],
        fact: 'Ein Byte besteht aus 8 Bits und kann 256 Zustände abbilden.',
      },
      pt: {
        q: 'Quantos bits formam um byte?',
        options: ['8', '4', '16', '32'],
        fact: 'Um byte equivale a 8 bits, representando 256 valores possíveis.',
      },
      ar: {
        q: 'كم بتّاً يساوي البايت الواحد؟',
        options: ['8', '4', '16', '32'],
        fact: 'البايت الواحد يتكون من 8 بتات ويمثل 256 قيمة مختلفة.',
      },
      hi: {
        q: 'एक बाइट में कितने बिट होते हैं?',
        options: ['8', '4', '16', '32'],
        fact: 'एक बाइट 8 बिट्स के बराबर होता है, जो 256 अलग-अलग मान दर्शा सकता है।',
      },
      ru: {
        q: 'Сколько битов в одном байте?',
        options: ['8', '4', '16', '32'],
        fact: 'Один байт состоит из 8 битов и кодирует 256 различных значений.',
      },
      zh: {
        q: '一个字节（Byte）包含多少个比特（Bit）？',
        options: ['8', '4', '16', '32'],
        fact: '1字节等于8比特，可以表示 256 种不同数值。',
      },
      ja: {
        q: '1バイトは何ビットで構成されていますか？',
        options: ['8', '4', '16', '32'],
        fact: '1バイトは8ビットで、256通りの値を表せます。',
      },
    },
  },
  {
    id: 't03',
    category: 'tech',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which standard keyboard shortcut commonly copies selected text on Windows/Linux?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C copies, Ctrl+X cuts, Ctrl+V pastes, and Ctrl+Z undoes.',
      },
      es: {
        q: '¿Qué atajo de teclado estándar copia el texto seleccionado en Windows o Linux?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C copia, Ctrl+X corta, Ctrl+V pega y Ctrl+Z deshace.',
      },
      fr: {
        q: 'Quel raccourci clavier copie un texte sélectionné sous Windows ou Linux ?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C copie, Ctrl+X coupe, Ctrl+V colle et Ctrl+Z annule.',
      },
      de: {
        q: 'Mit welcher Tastenkombination kopiert man unter Windows oder Linux markierten Text?',
        options: ['Strg + X', 'Strg + V', 'Strg + C', 'Strg + Z'],
        fact: 'Strg+C kopiert, Strg+X schneidet aus, Strg+V fügt ein und Strg+Z macht rückgängig.',
      },
      pt: {
        q: 'Qual atalho de teclado copia o texto selecionado no Windows ou Linux?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola e Ctrl+Z desfaz.',
      },
      ar: {
        q: 'ما اختصار لوحة المفاتيح الشائع لنسخ النص المحدد في ويندوز ولينكس؟',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C للنسخ و Ctrl+X للقص و Ctrl+V للصق و Ctrl+Z للتراجع.',
      },
      hi: {
        q: 'विंडोज़/लिनक्स पर चुने गए टेक्स्ट को कॉपी करने का मानक शॉर्टकट क्या है?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C कॉपी, Ctrl+X कट, Ctrl+V पेस्ट और Ctrl+Z अनडू करता है।',
      },
      ru: {
        q: 'Какое сочетание клавиш копирует выделенный текст в Windows и Linux?',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C — копировать, Ctrl+X — вырезать, Ctrl+V — вставить, Ctrl+Z — отменить.',
      },
      zh: {
        q: '在 Windows/Linux 上，复制选中文本的常见快捷键是什么？',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C 复制，Ctrl+X 剪切，Ctrl+V 粘贴，Ctrl+Z 撤销。',
      },
      ja: {
        q: 'WindowsやLinuxで選択したテキストをコピーする標準ショートカットはどれですか？',
        options: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z'],
        fact: 'Ctrl+C がコピー、Ctrl+X が切り取り、Ctrl+V が貼り付け、Ctrl+Z が元に戻すです。',
      },
    },
  },
  {
    id: 't04',
    category: 'tech',
    correctIndex: 3,
    translations: {
      en: {
        q: 'What does a QR code stand for?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Masahiro Hara at Denso Wave invented the Quick Response code in 1994.',
      },
      es: {
        q: '¿Qué significan las siglas "QR" en un código QR?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'El código de respuesta rápida (Quick Response) fue creado en 1994 en Japón.',
      },
      fr: {
        q: 'Que signifie « QR » dans QR code ?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Le code Quick Response (réponse rapide) a été inventé en 1994 par Denso Wave.',
      },
      de: {
        q: 'Wofür steht „QR“ beim QR-Code?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Der Quick-Response-Code wurde 1994 von Masahiro Hara entwickelt.',
      },
      pt: {
        q: 'O que significa "QR" em código QR?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'O código Quick Response (resposta rápida) surgiu em 1994 no Japão.',
      },
      ar: {
        q: 'ماذا تعني الأحرف «QR» في رمز الاستجابة السريعة؟',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'ابتكر ماساهيرو هارا رمز Quick Response في اليابان عام 1994.',
      },
      hi: {
        q: 'QR कोड में "QR" का पूरा रूप क्या होता है?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Quick Response कोड का आविष्कार 1994 में जापान की डेंसो वेव ने किया था।',
      },
      ru: {
        q: 'Как расшифровывается «QR» в названии QR-код?',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Код быстрого отклика (Quick Response) был создан в 1994 году в Японии.',
      },
      zh: {
        q: '二维码“QR Code”中的 QR 是什么的缩写？',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'Quick Response（快速响应）二维码由日本电装公司于1994年发明。',
      },
      ja: {
        q: '「QRコード」の QR は何の略称ですか？',
        options: ['Quantum Read', 'Quality Record', 'Quiet Relay', 'Quick Response'],
        fact: 'QR（Quick Response）コードは1994年にデンソーウェーブの原昌宏氏らが開発しました。',
      },
    },
  },
  {
    id: 't05',
    category: 'tech',
    correctIndex: 1,
    translations: {
      en: {
        q: 'Which wireless technology is named after a 10th-century Danish king?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth was named after King Harald "Bluetooth" Gormsson, who united tribes.',
      },
      es: {
        q: '¿Qué tecnología inalámbrica lleva el nombre de un rey danés del siglo X?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth toma su nombre de Harald Blåtand ("Diente Azul"), rey que unificó Dinamarca.',
      },
      fr: {
        q: 'Quelle technologie sans fil doit son nom à un roi danois du Xe siècle ?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth honore le roi Harald à la dent bleue, qui unifia des tribus nordiques.',
      },
      de: {
        q: 'Welche Funktechnik ist nach einem dänischen König aus dem 10. Jahrhundert benannt?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth wurde nach König Harald „Blauzahn“ benannt.',
      },
      pt: {
        q: 'Qual tecnologia sem fio tem o nome de um rei dinamarquês do século X?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth homenageia o rei Harald "Dente Azul", que unificou tribos.',
      },
      ar: {
        q: 'أي تقنية لاسلكية سُمّيت تيمناً بملك دنماركي من القرن العاشر؟',
        options: ['واي فاي', 'بلوتوث', 'NFC', 'زيجبي'],
        fact: 'سُمّيت تقنية بلوتوث نسبةً إلى الملك هارالد ذي السن الأزرق.',
      },
      hi: {
        q: 'कौन-सी वायरलेस तकनीक 10वीं सदी के डेनिश राजा के नाम पर रखी गई है?',
        options: ['वाई-फ़ाई', 'ब्लूटूथ', 'NFC', 'ज़िगबी'],
        fact: 'ब्लूटूथ का नाम राजा हेराल्ड "ब्लूटूथ" गोर्मसन के नाम पर पड़ा।',
      },
      ru: {
        q: 'Какая беспроводная технология названа в честь датского короля X века?',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth назван в честь короля Харальда Синезубого, объединившего племена.',
      },
      zh: {
        q: '哪种无线技术是以10世纪一位丹麦国王的名字命名的？',
        options: ['Wi-Fi', '蓝牙（Bluetooth）', 'NFC', 'Zigbee'],
        fact: '蓝牙得名于统一丹麦诸部的“蓝牙王”哈拉尔德。',
      },
      ja: {
        q: '10世紀のデンマーク王にちなんで名付けられた無線通信技術はどれですか？',
        options: ['Wi-Fi', 'Bluetooth', 'NFC', 'Zigbee'],
        fact: 'Bluetooth は部族を統一したハーラル青歯王に由来します。',
      },
    },
  },
  {
    id: 't06',
    category: 'tech',
    correctIndex: 0,
    translations: {
      en: {
        q: 'In an everyday calendar, how many days are in a leap year?',
        options: ['366', '365', '364', '360'],
        fact: 'Leap years add February 29 to stay aligned with Earth’s ~365.24-day orbit.',
      },
      es: {
        q: '¿Cuántos días tiene un año bisiesto en el calendario gregoriano?',
        options: ['366', '365', '364', '360'],
        fact: 'El año bisiesto añade el 29 de febrero para compensar la órbita de la Tierra.',
      },
      fr: {
        q: 'Combien de jours compte une année bissextile ?',
        options: ['366', '365', '364', '360'],
        fact: 'On ajoute le 29 février pour rester synchronisé avec l’orbite terrestre.',
      },
      de: {
        q: 'Wie viele Tage hat ein Schaltjahr im gregorianischen Kalender?',
        options: ['366', '365', '364', '360'],
        fact: 'Im Schaltjahr wird der 29. Februar eingefügt.',
      },
      pt: {
        q: 'Quantos dias tem um ano bissexto no calendário gregoriano?',
        options: ['366', '365', '364', '360'],
        fact: 'O ano bissexto adiciona 29 de fevereiro para alinhar o calendário à órbita solar.',
      },
      ar: {
        q: 'كم يوماً في السنة الكبيسة في التقويم الميلادي؟',
        options: ['366', '365', '364', '360'],
        fact: 'تُضاف يوم 29 فبراير في السنة الكبيسة لضبط التقويم مع دورة الأرض حول الشمس.',
      },
      hi: {
        q: 'ग्रेगोरियन कैलेंडर में लीप वर्ष (अधिवर्ष) में कितने दिन होते हैं?',
        options: ['366', '365', '364', '360'],
        fact: 'पृथ्वी की कक्षा से तालमेल रखने के लिए लीप वर्ष में 29 फरवरी जोड़ी जाती है।',
      },
      ru: {
        q: 'Сколько дней в високосном году?',
        options: ['366', '365', '364', '360'],
        fact: 'Дополнительный день 29 февраля компенсирует точное время оборота Земли вокруг Солнца.',
      },
      zh: {
        q: '公历中的一个闰年有多少天？',
        options: ['366天', '365天', '364天', '360天'],
        fact: '闰年增加2月29日，以保持日历与地球公转周期同步。',
      },
      ja: {
        q: 'グレゴリオ暦のうるう年（閏年）は何日ありますか？',
        options: ['366日', '365日', '364日', '360日'],
        fact: '地球の公転周期に合わせるため、2月29日が追加されます。',
      },
    },
  },
  {
    id: 't07',
    category: 'tech',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which file extension is commonly used for crisp, scalable vector graphics on the web?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG stands for Scalable Vector Graphics, remaining sharp at any zoom level.',
      },
      es: {
        q: '¿Qué extensión de archivo se usa habitualmente para gráficos vectoriales escalables en la web?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG (Scalable Vector Graphics) mantiene bordes nítidos a cualquier tamaño.',
      },
      fr: {
        q: 'Quelle extension désigne des graphiques vectoriels redimensionnables sur le Web ?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG (Scalable Vector Graphics) reste net à n’importe quelle résolution.',
      },
      de: {
        q: 'Welche Dateiendung steht im Web für verlustfrei skalierbare Vektorgrafiken?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG (Scalable Vector Graphics) bleibt in jeder Größe gestochen scharf.',
      },
      pt: {
        q: 'Qual extensão de arquivo é usada para gráficos vetoriais escaláveis na web?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG significa Scalable Vector Graphics e mantém nitidez em qualquer escala.',
      },
      ar: {
        q: 'ما امتداد الملفات الشائع للرسوم المتجهية القابلة للتكبير دون فقدان الجودة على الويب؟',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'يرمز SVG إلى Scalable Vector Graphics ويحافظ على حدته عند أي تكبير.',
      },
      hi: {
        q: 'वेब पर स्केलेबल वेक्टर ग्राफ़िक्स के लिए आमतौर पर किस फ़ाइल एक्सटेंशन का उपयोग होता है?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG का अर्थ स्केलेबल वेक्टर ग्राफ़िक्स है जो किसी भी ज़ूम स्तर पर स्पष्ट रहता है।',
      },
      ru: {
        q: 'Какое расширение файлов используется для масштабируемой векторной графики в вебе?',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG (Scalable Vector Graphics) остаётся чётким при любом увеличении.',
      },
      zh: {
        q: '网页上常用于清晰可缩放矢量图形的文件扩展名是什么？',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG 代表可缩放矢量图形，在任意缩放比例下都保持锐利。',
      },
      ja: {
        q: 'Web上で拡大縮小しても鮮明なベクター画像に使われる拡張子はどれですか？',
        options: ['.jpg', '.bmp', '.svg', '.wav'],
        fact: 'SVG は Scalable Vector Graphics の略で、拡大しても劣化しません。',
      },
    },
  },
  {
    id: 't08',
    category: 'tech',
    correctIndex: 3,
    translations: {
      en: {
        q: 'What does "CPU" stand for in a computer?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'The CPU executes arithmetic, logic, and control instructions in a computer.',
      },
      es: {
        q: '¿Qué significan las siglas "CPU" en un ordenador?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'La CPU (Unidad Central de Procesamiento) ejecuta las instrucciones de los programas.',
      },
      fr: {
        q: 'Que signifie « CPU » dans un ordinateur ?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'Le CPU (unité centrale de traitement) exécute les instructions logiques et arithmétiques.',
      },
      de: {
        q: 'Wofür steht „CPU“ bei einem Computer?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'Die CPU ist die zentrale Recheneinheit eines Computers.',
      },
      pt: {
        q: 'O que significa "CPU" em um computador?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'A CPU (Unidade Central de Processamento) executa cálculos e instruções do sistema.',
      },
      ar: {
        q: 'ماذا يعني الاختصار «CPU» في الحاسوب؟',
        options: [
          'وحدة الطاقة الأساسية',
          'وحدة البرامج المخزنة',
          'مستخدم لوحة التحكم',
          'وحدة المعالجة المركزية',
        ],
        fact: 'تُنفّذ وحدة المعالجة المركزية العمليات الحسابية والمنطقية في الجهاز.',
      },
      hi: {
        q: 'कंप्यूटर में "CPU" का पूरा नाम क्या होता है?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'CPU (सेंट्रल प्रोसेसिंग यूनिट) कंप्यूटर के निर्देशों को प्रोसेस करता है।',
      },
      ru: {
        q: 'Как расшифровывается «CPU» в компьютере?',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'CPU — центральное процессорное устройство, выполняющее машинные инструкции.',
      },
      zh: {
        q: '计算机中的“CPU”指的是什么？',
        options: ['核心电源工具', '缓存程序单元', '控制面板用户', '中央处理器'],
        fact: 'CPU（Central Processing Unit）负责执行计算机的算术和逻辑指令。',
      },
      ja: {
        q: 'コンピュータの「CPU」は何の略ですか？',
        options: [
          'Core Power Utility',
          'Cached Program Unit',
          'Control Panel User',
          'Central Processing Unit',
        ],
        fact: 'CPU（中央処理装置）はプログラムの演算や制御を実行します。',
      },
    },
  },
  {
    id: 't09',
    category: 'tech',
    correctIndex: 1,
    translations: {
      en: {
        q: 'How many minutes are in 2.5 hours?',
        options: ['125', '150', '140', '165'],
        fact: '2.5 × 60 minutes equals 150 minutes.',
      },
      es: {
        q: '¿Cuántos minutos hay en 2,5 horas?',
        options: ['125', '150', '140', '165'],
        fact: '2,5 multiplicado por 60 minutos equivale a 150 minutos.',
      },
      fr: {
        q: 'Combien de minutes y a-t-il dans 2,5 heures ?',
        options: ['125', '150', '140', '165'],
        fact: '2,5 × 60 minutes font exactement 150 minutes.',
      },
      de: {
        q: 'Wie viele Minuten sind 2,5 Stunden?',
        options: ['125', '150', '140', '165'],
        fact: '2,5 × 60 Minuten ergeben genau 150 Minuten.',
      },
      pt: {
        q: 'Quantos minutos há em 2,5 horas?',
        options: ['125', '150', '140', '165'],
        fact: '2,5 × 60 minutos equivalem a 150 minutos.',
      },
      ar: {
        q: 'كم دقيقة في ساعتين ونصف (2.5 ساعة)؟',
        options: ['125', '150', '140', '165'],
        fact: '2.5 × 60 دقيقة يساوي 150 دقيقة.',
      },
      hi: {
        q: '2.5 घंटे में कितने मिनट होते हैं?',
        options: ['125', '150', '140', '165'],
        fact: '2.5 × 60 मिनट बराबर 150 मिनट होते हैं।',
      },
      ru: {
        q: 'Сколько минут в 2,5 часах?',
        options: ['125', '150', '140', '165'],
        fact: '2,5 × 60 минут равно 150 минутам.',
      },
      zh: {
        q: '2.5小时等于多少分钟？',
        options: ['125', '150', '140', '165'],
        fact: '2.5 × 60 分钟等于 150 分钟。',
      },
      ja: {
        q: '2.5時間は何分ですか？',
        options: ['125分', '150分', '140分', '165分'],
        fact: '2.5 × 60分で 150分になります。',
      },
    },
  },
  {
    id: 't10',
    category: 'tech',
    correctIndex: 0,
    translations: {
      en: {
        q: 'In digital color codes like #FFFFFF, which color does #FFFFFF represent?',
        options: ['Pure white', 'Pure black', 'Bright red', 'Royal blue'],
        fact: 'Full red (FF), green (FF), and blue (FF) light combine to produce pure white.',
      },
      es: {
        q: 'En códigos hexadecimales RGB, ¿qué color representa #FFFFFF?',
        options: ['Blanco puro', 'Negro puro', 'Rojo vivo', 'Azul intenso'],
        fact: 'El máximo de rojo, verde y azul (FF, FF, FF) forma el blanco puro.',
      },
      fr: {
        q: 'En code hexadécimal RGB, quelle couleur représente #FFFFFF ?',
        options: ['Blanc pur', 'Noir pur', 'Rouge vif', 'Bleu roi'],
        fact: 'Le maximum de rouge, vert et bleu (FF, FF, FF) produit du blanc pur.',
      },
      de: {
        q: 'Welche Farbe stellt der Hex-Farbcode #FFFFFF dar?',
        options: ['Reines Weiß', 'Reines Schwarz', 'Leuchtendes Rot', 'Königsblau'],
        fact: 'Volle Intensität bei Rot, Grün und Blau (FF, FF, FF) ergibt reines Weiß.',
      },
      pt: {
        q: 'Em códigos hexadecimais RGB, qual cor representa #FFFFFF?',
        options: ['Branco puro', 'Preto puro', 'Vermelho vivo', 'Azul-royal'],
        fact: 'O máximo de vermelho, verde e azul (FF, FF, FF) resulta em branco puro.',
      },
      ar: {
        q: 'في رموز الألوان الرقمية RGB، أي لون يمثله الرمز #FFFFFF؟',
        options: ['الأبيض النقي', 'الأسود النقي', 'الأحمر الفاقع', 'الأزرق الملكي'],
        fact: 'دمج أقصى شدة للأحمر والأخضر والأزرق (FF) ينتج اللون الأبيض النقي.',
      },
      hi: {
        q: 'डिजिटल रंग कोड #FFFFFF किस रंग को दर्शाता है?',
        options: ['शुद्ध सफेद', 'शुद्ध काला', 'चमकीला लाल', 'गहरा नीला'],
        fact: 'लाल, हरे और नीले प्रकाश के अधिकतम मान (FF, FF, FF) मिलकर सफेद बनाते हैं।',
      },
      ru: {
        q: 'Какой цвет обозначает шестнадцатеричный код #FFFFFF?',
        options: ['Чистый белый', 'Чистый чёрный', 'Ярко-красный', 'Королевский синий'],
        fact: 'Максимальная яркость красного, зелёного и синего (FF) даёт чистый белый цвет.',
      },
      zh: {
        q: '在网页十六进制颜色代码中，#FFFFFF 代表什么颜色？',
        options: ['纯白色', '纯黑色', '亮红色', '宝蓝色'],
        fact: '红、绿、蓝三原色均达到最大值 FF 时混合为纯白色。',
      },
      ja: {
        q: 'Webの16進数カラーコード #FFFFFF が表す色は何ですか？',
        options: ['純白', '純黒', '鮮やかな赤', 'ロイヤルブルー'],
        fact: '赤・緑・青のすべてが最大値 FF のとき純白になります。',
      },
    },
  },
  {
    id: 't11',
    category: 'tech',
    correctIndex: 2,
    translations: {
      en: {
        q: 'Which common kitchen appliance heats food using electromagnetic waves?',
        options: ['Toaster', 'Slow cooker', 'Microwave oven', 'Pressure kettle'],
        fact: 'Microwave ovens agitate water molecules in food using 2.45 GHz radio waves.',
      },
      es: {
        q: '¿Qué electrodoméstico calienta alimentos haciendo vibrar moléculas con ondas electromagnéticas?',
        options: ['Tostadora', 'Olla lenta', 'Horno microondas', 'Hervidor eléctrico'],
        fact: 'El microondas emplea ondas de 2,45 GHz para calentar principalmente moléculas de agua.',
      },
      fr: {
        q: 'Quel appareil de cuisine chauffe les aliments par ondes électromagnétiques ?',
        options: ['Grille-pain', 'Mijoteuse', 'Four à micro-ondes', 'Bouilloire'],
        fact: 'Le micro-ondes agite les molécules d’eau grâce à des ondes à 2,45 GHz.',
      },
      de: {
        q: 'Welches Küchengerät erwärmt Speisen mithilfe elektromagnetischer Wellen?',
        options: ['Toaster', 'Schongarer', 'Mikrowellenherd', 'Wasserkocher'],
        fact: 'Die Mikrowelle nutzt elektromagnetische Wellen bei 2,45 GHz.',
      },
      pt: {
        q: 'Qual eletrodoméstico aquece alimentos usando ondas eletromagnéticas?',
        options: ['Torradeira', 'Panela elétrica lenta', 'Forno micro-ondas', 'Chaleira elétrica'],
        fact: 'O micro-ondas utiliza ondas de 2,45 GHz para agitar moléculas de água.',
      },
      ar: {
        q: 'أي جهاز مطبخ شائع يسخّن الطعام باستخدام الموجات الكهرومغناطيسية؟',
        options: ['محمصة الخبز', 'طباخ بطيء', 'فرن الميكروويف', 'غلاية كهربائية'],
        fact: 'يستخدم فرن الميكروويف موجات بتردد 2.45 غيغاهرتز لتحريك جزيئات الماء.',
      },
      hi: {
        q: 'कौन-सा सामान्य रसोई उपकरण विद्युतचुंबकीय तरंगों से भोजन गर्म करता है?',
        options: ['टोस्टर', 'स्लो कुकर', 'माइक्रोवेव ओवन', 'इलेक्ट्रिक केतली'],
        fact: 'माइक्रोवेव ओवन 2.45 GHz तरंगों से भोजन में पानी के अणुओं को गर्म करता है।',
      },
      ru: {
        q: 'Какой бытовой прибор разогревает пищу с помощью электромагнитных волн?',
        options: ['Тостер', 'Медленноварка', 'Микроволновая печь', 'Электрочайник'],
        fact: 'Микроволновая печь использует волны частотой 2,45 ГГц для нагрева молекул воды.',
      },
      zh: {
        q: '哪种常见厨房电器利用电磁波来加热食物？',
        options: ['烤面包机', '慢炖锅', '微波炉', '电水壶'],
        fact: '微波炉通过 2.45 GHz 电磁波使食物中的水分子振动生热。',
      },
      ja: {
        q: '電磁波を使って食品を温める一般的な調理家電はどれですか？',
        options: ['トースター', 'スロークッカー', '電子レンジ', '電気ケトル'],
        fact: '電子レンジは 2.45 GHz のマイクロ波で食品内の水分子を振動させて加熱します。',
      },
    },
  },
  {
    id: 't12',
    category: 'tech',
    correctIndex: 1,
    translations: {
      en: {
        q: 'What does "GPS" stand for in navigation apps?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'GPS uses a constellation of satellites to calculate precise position and time.',
      },
      es: {
        q: '¿Qué significan las siglas "GPS" en navegación?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'El Sistema de Posicionamiento Global (GPS) usa satélites para calcular la ubicación.',
      },
      fr: {
        q: 'Que signifie « GPS » dans les applications de navigation ?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'Le GPS (Global Positioning System) s’appuie sur un réseau de satellites.',
      },
      de: {
        q: 'Wofür steht „GPS“ in Navigationssystemen?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'Das Global Positioning System nutzt Satelliten zur exakten Positionsbestimmung.',
      },
      pt: {
        q: 'O que significa "GPS" nos aplicativos de navegação?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'O Sistema de Posicionamento Global utiliza satélites para localizar posições na Terra.',
      },
      ar: {
        q: 'ماذا يعني الاختصار «GPS» في تطبيقات الملاحة؟',
        options: [
          'برنامج المسار العام',
          'نظام تحديد المواقع العالمي',
          'خدمة الدبوس الجغرافي',
          'إشارة النبض الأرضي',
        ],
        fact: 'يعتمد نظام تحديد المواقع العالمي على شبكة أقمار صناعية لحساب الموقع بدقة.',
      },
      hi: {
        q: 'नेविगेशन ऐप में "GPS" का पूरा नाम क्या होता है?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'ग्लोबल पोज़िशनिंग सिस्टम उपग्रहों की मदद से सटीक स्थान बताता है।',
      },
      ru: {
        q: 'Как расшифровывается «GPS» в навигационных приложениях?',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'Global Positioning System определяет координаты с помощью спутников.',
      },
      zh: {
        q: '导航应用中的“GPS”是什么的缩写？',
        options: ['通用路径软件', '全球定位系统', '地理标记服务', '地面脉冲信号'],
        fact: '全球定位系统（Global Positioning System）利用卫星计算精确位置。',
      },
      ja: {
        q: 'ナビゲーションアプリで使われる「GPS」は何の略称ですか？',
        options: [
          'General Path Software',
          'Global Positioning System',
          'Geographic Pin Service',
          'Ground Pulse Signal',
        ],
        fact: 'GPS（全地球測位システム）は人工衛星を用いて現在地を算出します。',
      },
    },
  },
];
