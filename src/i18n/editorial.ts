import type {LangCode} from '../types/quiz';

export interface EditorialSection {
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface EditorialContent {
  sectionHeading: string;
  sectionSubheading: string;
  howToName: string;
  howToDescription: string;
  howToSteps: {name: string; text: string}[];
  sections: EditorialSection[];
  faqHeading: string;
  faqs: FaqItem[];
}

export const EDITORIAL_TRANSLATIONS: Record<LangCode, EditorialContent> = {
  en: {
    sectionHeading: 'How to Master Lightning Category Trivia & Link Challenges',
    sectionSubheading:
      'Practical tactics for 30s–60s rounds, streak multipliers, and fair head-to-head WhatsApp duels without signups.',
    howToName: 'How to Play and Send a Head-to-Head Trivia Challenge Link',
    howToDescription:
      'Complete a timed category trivia round and share a backendless challenge link or WhatsApp duel to compare correct answers and seconds.',
    howToSteps: [
      {
        name: 'Choose Category & Timer',
        text: 'Select All Categories or a focused topic and pick a 30s, 45s, or 60s lightning round.',
      },
      {
        name: 'Build Streaks & Speed Bonus',
        text: 'Answer accurately using mouse/tap or keys 1–4 to chain streak multipliers up to 3.0x and earn speed points.',
      },
      {
        name: 'Share the Exact Round Link or WhatsApp Duel',
        text: 'Send the generated #q= link so your opponent plays the exact same 10 questions and compares correct answers and seconds directly.',
      },
    ],
    sections: [
      {
        title: '1. Balancing Accuracy, Streaks, and Timer Pressure (30s / 45s / 60s)',
        body: 'In a lightning trivia round, every correct answer raises your streak multiplier from 1.0x up to 3.0x, while faster responses add extra speed points. A single miss resets the active streak, so reading the key noun of the prompt first before scanning the four options prevents careless taps. On 30-second sprints, aim for steady rhythm (under 2.8 seconds per question) to finish all 10 prompts with spare seconds on the clock.',
      },
      {
        title: '2. Backendless Head-to-Head Duels via Link & WhatsApp',
        body: 'When you finish a round, BlitzQuizCue encodes the exact question IDs, their order, the category, the timer limit (30s, 45s, or 60s), your correct answers, and your elapsed seconds directly inside the #q= URL hash. No account, room code, or server database is needed. When a friend opens your WhatsApp or copied link, they play the identical 10-question sequence and immediately see a side-by-side comparison of Correct Answers and Seconds Used, plus a one-click Rematch link.',
      },
      {
        title: '3. Improving Reading Speed Across Categories',
        body: 'Using keyboard shortcuts (1–4 or A–D) shaves half a second per question on desktop compared to moving a cursor. In mixed rounds (All Categories), train mental context-switching between Science, History, Geography, Arts, and Tech cues. Review the post-round question list and log tricky facts in your local Notes panel to turn misses into automatic recall on future rematches.',
      },
      {
        title: '4. Quick Duel Formats for Friends, Classrooms & Groups',
        body: 'Run a best-of-three series in a group chat by rotating categories (for example: Round 1 Science 30s, Round 2 Geography 45s, Tie-breaker All Categories 30s). Because ties on Correct Answers are broken by fewer Seconds Used, finishing all 10 questions cleanly ahead of the buzzer creates intense, fair photo finishes.',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Lightning Trivia & Challenges',
    faqs: [
      {
        q: 'How does the shareable trivia challenge link work without a backend server?',
        a: 'All round parameters—exact question IDs in order, category, timer duration, challenger name, correct answers, and elapsed seconds—are compressed into the #q= fragment of the URL. Your opponent’s browser decodes that link locally and runs the exact same round.',
      },
      {
        q: 'How is the winner decided in a head-to-head challenge?',
        a: 'The player with more Correct Answers wins the duel. If both players achieve the exact same number of correct answers, the player who finished in fewer Seconds wins the tie-breaker.',
      },
      {
        q: 'Can I send a rematch after playing someone else’s challenge?',
        a: 'Yes. As soon as you finish a challenge round, the summary screen compares your Correct Answers and Seconds side-by-side and provides Send Rematch on WhatsApp, Copy Challenge Link, and Play Fresh Rematch Round buttons.',
      },
      {
        q: 'Are my scores, streaks, and notes stored privately?',
        a: 'Yes. Everything is saved exclusively in your browser’s localStorage. You can export a full JSON backup anytime, import it on another device, or print your round summary cleanly.',
      },
      {
        q: 'Does BlitzQuizCue use any AI API or paid quota during gameplay?',
        a: 'No. The entire multilingual question bank, timer engine, streak scoring, SVG diagram, and URL challenge codec run 100% locally and deterministically in your browser with zero external API calls.',
      },
    ],
  },
  es: {
    sectionHeading: 'Cómo Dominar la Trivia Relámpago por Categorías y los Retos por Enlace',
    sectionSubheading:
      'Tácticas prácticas para rondas de 30s–60s, multiplicadores de racha y duelos justos por WhatsApp sin registro.',
    howToName: 'Cómo jugar y enviar un reto de trivia por enlace o WhatsApp',
    howToDescription:
      'Completa una ronda cronometrada por categorías y comparte un enlace sin servidor para comparar aciertos y segundos.',
    howToSteps: [
      {name: 'Elige categoría y reloj', text: 'Selecciona Todas las Categorías o un tema concreto y fija 30s, 45s o 60s.'},
      {name: 'Encadena rachas y velocidad', text: 'Responde con clic, toque o teclas 1–4 para subir el multiplicador hasta 3.0x y sumar bonificación por velocidad.'},
      {name: 'Envía el enlace exacto o reto por WhatsApp', text: 'Comparte el enlace #q= para que tu rival juegue las mismas 10 preguntas y compare aciertos y segundos.'},
    ],
    sections: [
      {
        title: '1. Equilibrio entre precisión, racha y reloj (30s / 45s / 60s)',
        body: 'Cada acierto consecutivo eleva tu multiplicador de racha desde 1.0x hasta 3.0x, mientras que responder rápido añade puntos extra de velocidad. Un fallo reinicia la racha, por lo que conviene identificar la palabra clave de la pregunta antes de mirar las cuatro opciones. En rondas de 30 segundos, mantener un ritmo por debajo de 2,8 segundos por pregunta permite completar las 10 cuestiones antes de que expire el cronómetro.',
      },
      {
        title: '2. Duelos directos sin servidor por enlace y WhatsApp',
        body: 'Al terminar la partida, BlitzQuizCue codifica los IDs exactos de las preguntas, su orden, la categoría, el tiempo (30s, 45s o 60s), tus aciertos y los segundos empleados dentro del fragmento #q= de la URL. Sin cuentas ni bases de datos: quien abre tu enlace de WhatsApp juega la misma ronda exacta y ve al instante la tabla comparativa de Aciertos y Segundos, además de poder enviar una revancha en un clic.',
      },
      {
        title: '3. Cómo ganar velocidad lectora en todas las categorías',
        body: 'En ordenador, usar las teclas 1–4 o A–D ahorra medio segundo por pregunta frente al ratón. En el modo Todas las Categorías entrenas el cambio rápido entre Ciencia, Historia, Geografía, Arte y Tecnología. Al terminar, revisa el desglose de preguntas y guarda datos clave en tus notas locales para recordarlos al instante en la revancha.',
      },
      {
        title: '4. Ideas para retos rápidos entre amigos o grupos',
        body: 'Organiza ligas al mejor de tres en un chat de WhatsApp rotando categorías: Ronda 1 Ciencia 30s, Ronda 2 Geografía 45s y desempate en Todas las Categorías 30s. Como los empates en aciertos se deciden por quién empleó menos segundos, terminar las 10 preguntas con precisión y velocidad resulta decisivo.',
      },
    ],
    faqHeading: 'Preguntas Frecuentes sobre Retos y Mecánicas del Quiz',
    faqs: [
      {
        q: '¿Cómo funciona el enlace de reto por WhatsApp sin servidor ni registro?',
        a: 'Toda la ronda (orden exacto de las 10 preguntas, categoría, duración, nombre, aciertos y segundos) se comprime en el parámetro #q= del enlace. El navegador de tu amigo lo decodifica localmente para jugar exactamente las mismas preguntas.',
      },
      {
        q: '¿Cómo se decide el ganador en un duelo directo?',
        a: 'Gana quien logre mayor número de aciertos. En caso de empate a aciertos, vence quien haya completado la ronda en menos segundos.',
      },
      {
        q: '¿Puedo enviar una revancha tras jugar el reto de un amigo?',
        a: 'Sí. Al terminar verás la comparativa directa de aciertos y segundos junto con botones para enviar revancha por WhatsApp, copiar el enlace o iniciar una nueva ronda de revancha.',
      },
      {
        q: '¿Dónde se guardan mis marcas, rachas y notas?',
        a: 'Todo se guarda localmente en el localStorage de tu navegador. Puedes exportar e importar copias en JSON cuando quieras o imprimir el resumen limpio en papel.',
      },
      {
        q: '¿Se utiliza alguna API de IA o cuota externa durante las partidas?',
        a: 'No. Tanto el banco multilingüe de preguntas como el cronómetro, las rachas, el esquema SVG y la codificación del enlace funcionan 100 % en local sin APIs externas.',
      },
    ],
  },
  fr: {
    sectionHeading: 'Maîtriser le Quiz Éclair par Catégories et les Duels par Lien',
    sectionSubheading:
      'Conseils concrets pour les manches 30s–60s, les séries gagnantes et les défis WhatsApp sans inscription.',
    howToName: 'Comment jouer et envoyer un défi quiz par lien ou WhatsApp',
    howToDescription:
      'Terminez une manche chronométrée et partagez un lien sans serveur pour comparer bonnes réponses et secondes.',
    howToSteps: [
      {name: 'Choisir catégorie et chrono', text: 'Sélectionnez Toutes Catégories ou un thème précis avec un timer de 30s, 45s ou 60s.'},
      {name: 'Enchaîner séries et rapidité', text: 'Répondez au clic ou via les touches 1–4 pour monter le multiplicateur jusqu’à 3,0x.'},
      {name: 'Partager le lien exact ou WhatsApp', text: 'Envoyez le lien #q= afin que votre ami joue les mêmes 10 questions et compare réponses et secondes.'},
    ],
    sections: [
      {
        title: '1. Équilibrer précision, série et gestion du temps (30s / 45s / 60s)',
        body: 'Chaque bonne réponse consécutive augmente votre multiplicateur de série jusqu’à 3,0x tout en ajoutant un bonus de vitesse. Une erreur remet la série à zéro : repérez d’abord le mot-clé de la question avant de cliquer. Sur 30 secondes, viser moins de 2,8 secondes par question permet de boucler les 10 questions avant le gong.',
      },
      {
        title: '2. Duels sans serveur encodés dans l’URL et WhatsApp',
        body: 'À la fin de la manche, BlitzQuizCue encode les identifiants exacts des questions, leur ordre, la catégorie, la durée, vos bonnes réponses et vos secondes dans le hash #q=. Votre adversaire ouvre le lien et joue exactement la même partie, avec un tableau comparatif direct et un bouton Revanche.',
      },
      {
        title: '3. Gagner en vitesse de lecture sur chaque thème',
        body: 'Sur ordinateur, les touches 1–4 ou A–D font gagner de précieuses fractions de seconde. En mode Toutes Catégories, vous entraînez votre cerveau à passer rapidement des sciences à l’histoire, la géographie, les arts et la tech.',
      },
      {
        title: '4. Idées de tournois rapides entre amis',
        body: 'Organisez une série en trois manches dans un groupe WhatsApp en variant les thèmes. En cas d’égalité sur le nombre de bonnes réponses, le joueur le plus rapide en secondes remporte le duel.',
      },
    ],
    faqHeading: 'Questions Fréquentes sur les Défis BlitzQuizCue',
    faqs: [
      {
        q: 'Comment le lien de défi fonctionne-t-il sans serveur ?',
        a: 'La liste exacte des questions, la catégorie, le chrono, le score de réponses justes et les secondes sont encodés dans le fragment #q= de l’URL.',
      },
      {
        q: 'Comment le vainqueur du duel est-il départagé ?',
        a: 'Le plus grand nombre de bonnes réponses l’emporte ; en cas d’égalité, le meilleur temps en secondes fait la différence.',
      },
      {
        q: 'Puis-je renvoyer une revanche immédiatement ?',
        a: 'Oui, dès la fin du duel vous pouvez envoyer une revanche sur WhatsApp, copier votre lien ou lancer une nouvelle manche identique en un clic.',
      },
      {
        q: 'Mes records et notes restent-ils privés ?',
        a: 'Oui, tout est stocké localement dans le navigateur avec export/import JSON et impression propre.',
      },
      {
        q: 'L’application appelle-t-elle une API d’IA payante ?',
        a: 'Non, 100 % du jeu et du codage des défis s’exécute localement dans votre navigateur.',
      },
    ],
  },
  de: {
    sectionHeading: 'Blitz-Kategorien-Quiz & Direkt-Duelle per Link meistern',
    sectionSubheading:
      'Praxistipps für 30s–60s-Runden, Serien-Multiplikatoren und faire WhatsApp-Duelle ohne Registrierung.',
    howToName: 'Blitz-Quiz spielen und Duell-Link oder WhatsApp-Herausforderung senden',
    howToDescription:
      'Spiele eine Zeitrunde und teile einen serverlosen Link, um Treffer und Sekunden direkt zu vergleichen.',
    howToSteps: [
      {name: 'Kategorie & Timer wählen', text: 'Wähle Alle Kategorien oder ein Fachgebiet sowie 30s, 45s oder 60s.'},
      {name: 'Serie & Tempo kombinieren', text: 'Antworte per Klick oder Tasten 1–4 für Serien-Multiplikatoren bis 3,0x.'},
      {name: 'Duell-Link oder WhatsApp teilen', text: 'Sende den #q=-Link, damit dein Gegner exakt dieselben 10 Fragen spielt.'},
    ],
    sections: [
      {
        title: '1. Präzision, Serie und Zeitdruck (30s / 45s / 60s) ausbalancieren',
        body: 'Jede richtige Antwort in Folge hebt deinen Multiplikator auf bis zu 3,0x und liefert Tempo-Bonuspunkte. Ein Fehlgriff setzt die Serie zurück – erfasse zuerst das Schlüsselwort der Frage, bevor du eine Option wählst.',
      },
      {
        title: '2. Serverlose Duelle über URL-Hash und WhatsApp',
        body: 'Nach Rundenende speichert BlitzQuizCue die genauen Fragen-IDs, Reihenfolge, Kategorie, Zeitlimit, Treffer und verbrauchte Sekunden im #q=-Link. Dein Gegenüber spielt exakt dieselbe Runde und sieht sofort den Direktvergleich von Treffern und Sekunden.',
      },
      {
        title: '3. Lesegeschwindigkeit im Quiz gezielt steigern',
        body: 'Mit den Tasten 1–4 oder A–D sparst du am Desktop wertvolle Zehntelsekunden. Nutze die Auswertung nach der Runde und deine lokalen Notizen, um verpasste Fakten für die Revanche zu festigen.',
      },
      {
        title: '4. Schnelle Turnierformate für Gruppen',
        body: 'Spielt im Freundeschat Best-of-Three über wechselnde Kategorien. Bei gleicher Trefferzahl entscheidet die schnellere Zeit in Sekunden über den Sieg.',
      },
    ],
    faqHeading: 'Häufige Fragen zu BlitzQuizCue & Duellen',
    faqs: [
      {
        q: 'Wie funktioniert der Duell-Link ohne Backend?',
        a: 'Alle Rundendaten inklusive Fragenfolge, Kategorie, Dauer, Trefferzahl und Sekunden werden kompakt im #q=-Fragment der URL codiert.',
      },
      {
        q: 'Wer gewinnt bei gleicher Trefferzahl?',
        a: 'Zuerst zählen die meisten richtigen Antworten; bei Gleichstand gewinnt die kürzere Zeit in Sekunden.',
      },
      {
        q: 'Kann ich nach einem Duell eine Revanche senden?',
        a: 'Ja, direkt in der Auswertung gibt es Buttons für WhatsApp-Revanche, Link-Kopie und eine neue Revanche-Runde.',
      },
      {
        q: 'Wo werden Bestwerte und Notizen gespeichert?',
        a: 'Ausschließlich lokal im localStorage deines Browsers, inklusive JSON-Export/-Import und sauberer Druckansicht.',
      },
      {
        q: 'Werden KI-APIs während des Spiels genutzt?',
        a: 'Nein, alles läuft 100 % deterministisch und lokal im Browser ohne externe API-Aufrufe.',
      },
    ],
  },
  pt: {
    sectionHeading: 'Como Dominar o Quiz Relâmpago e os Desafios por Link',
    sectionSubheading:
      'Estratégias práticas para rodadas de 30s–60s, multiplicadores de sequência e duelos no WhatsApp sem cadastro.',
    howToName: 'Como jogar e enviar um desafio de trivia por link ou WhatsApp',
    howToDescription:
      'Complete uma rodada cronometrada e compartilhe um link sem servidor para comparar acertos e segundos.',
    howToSteps: [
      {name: 'Escolha categoria e tempo', text: 'Selecione Todas as Categorias ou um tema específico com relógio de 30s, 45s ou 60s.'},
      {name: 'Some sequência e velocidade', text: 'Responda com toque ou teclas 1–4 para elevar o multiplicador até 3.0x.'},
      {name: 'Envie o link exato ou WhatsApp', text: 'Compartilhe o link #q= para seu amigo jogar as mesmas 10 perguntas e comparar acertos e segundos.'},
    ],
    sections: [
      {
        title: '1. Equilíbrio entre precisão, sequência e tempo (30s / 45s / 60s)',
        body: 'Cada acerto seguido aumenta seu multiplicador até 3.0x e rende bônus de velocidade. Como um erro zera a sequência, leia primeiro o termo principal da pergunta antes de escolher uma das quatro opções.',
      },
      {
        title: '2. Duelos diretos sem servidor por link e WhatsApp',
        body: 'Ao terminar a rodada, o BlitzQuizCue codifica os IDs exatos das perguntas, a ordem, a categoria, o limite de tempo, os acertos e os segundos gastos dentro do hash #q= da URL. Quem abre seu link joga a mesma rodada e compara acertos e segundos lado a lado.',
      },
      {
        title: '3. Como responder mais rápido nas categorias',
        body: 'No computador, as teclas 1–4 ou A–D economizam tempo precioso. Revise os erros ao final da rodada e registre curiosidades no bloco de notas local para vencer a revanche.',
      },
      {
        title: '4. Formatos rápidos de duelo para grupos e amigos',
        body: 'Crie disputas em melhor de três no grupo de WhatsApp alternando categorias. Empates em acertos são decididos por quem completou em menos segundos.',
      },
    ],
    faqHeading: 'Perguntas Frequentes sobre o Quiz e Desafios',
    faqs: [
      {
        q: 'Como o link de desafio funciona sem servidor?',
        a: 'A ordem exata das perguntas, categoria, duração, acertos e segundos do desafiante são codificados no fragmento #q= do link.',
      },
      {
        q: 'Como é definido o vencedor do duelo?',
        a: 'Vence quem tiver mais acertos; em caso de empate, vence quem gastou menos segundos.',
      },
      {
        q: 'Posso enviar uma revanche logo após jogar um desafio?',
        a: 'Sim, a tela final traz botões diretos para enviar revanche no WhatsApp, copiar o link ou jogar uma nova rodada.',
      },
      {
        q: 'Onde ficam salvos os meus recordes e notas?',
        a: 'Tudo fica salvo no localStorage do navegador, com exportação e importação em JSON e impressão limpa.',
      },
      {
        q: 'O jogo usa alguma API de IA paga?',
        a: 'Não. Toda a lógica e o banco multilíngue funcionam 100% localmente no navegador.',
      },
    ],
  },
  ar: {
    sectionHeading: 'كيف تتقن تحدي المعلومات السريع والمنافسات عبر الروابط',
    sectionSubheading:
      'نصائح عملية لجولات 30–60 ثانية ومضاعفات التتابع ومباريات واتساب المباشرة دون تسجيل.',
    howToName: 'كيفية اللعب وإرسال رابط تحدي معلومات عامة عبر واتساب',
    howToDescription:
      'أكمل جولة مؤقتة وشارك رابطاً بدون خادم لمقارنة الإجابات الصحيحة والثواني مباشرة.',
    howToSteps: [
      {name: 'اختر الفئة والمؤقت', text: 'حدد جميع الفئات أو مجالاً محدداً واختر 30 أو 45 أو 60 ثانية.'},
      {name: 'ابنِ التتابع ونقاط السرعة', text: 'أجب بالنقر أو بالمفاتيح 1–4 لرفع المضاعف حتى 3.0x.'},
      {name: 'شارك الرابط الدقيق أو عبر واتساب', text: 'أرسل رابط #q= ليخوض صديقك نفس الأسئلة العشرة ويقارن النتيجة والثواني.'},
    ],
    sections: [
      {
        title: '1. الموازنة بين الدقة والتتابع وضغط الوقت (30 / 45 / 60 ثانية)',
        body: 'كل إجابة صحيحة متتالية ترفع مضاعف التتابع حتى 3.0x وتضيف نقاط سرعة. الخطأ الواحد يعيد التتابع إلى الصفر، لذا ركّز على الكلمة المفتاحية في السؤال قبل الاختيار.',
      },
      {
        title: '2. منافسات مباشرة بدون خادم عبر الرابط وواتساب',
        body: 'عند انتهاء الجولة، يرمّز BlitzQuizCue أرقام الأسئلة وترتيبها والفئة والمدة وإجاباتك الصحيحة والثواني المستغرقة داخل جزء #q= في الرابط. عند فتح الرابط يلعب الخصم الجولة نفسها تماماً ويرى المقارنة المباشرة مع زر إعادة التحدي.',
      },
      {
        title: '3. تسريع القراءة والاستجابة عبر الفئات',
        body: 'استخدام الأرقام 1–4 على لوحة المفاتيح يوفر أجزاء مهمة من الثانية في كل سؤال، كما تساعدك مراجعة الأسئلة والملاحظات المحلية على تثبيت المعلومات للجولات التالية.',
      },
      {
        title: '4. أفكار بطولات سريعة بين الأصدقاء',
        body: 'نظّم تحدياً من ثلاث جولات في مجموعة واتساب مع تبديل الفئات. عند التعادل في عدد الإجابات الصحيحة يحسم الوقت الأقل بالثواني نتيجة التحدي.',
      },
    ],
    faqHeading: 'الأسئلة الشائعة حول التحديات وآلية اللعب',
    faqs: [
      {
        q: 'كيف يعمل رابط التحدي بدون خادم أو قاعدة بيانات؟',
        a: 'تُضغط بيانات الجولة كاملةً داخل الجزء #q= من الرابط ليفكها متصفح الخصم محلياً ويلعب نفس الأسئلة.',
      },
      {
        q: 'كيف يتحدد الفائز في التحدي المباشر؟',
        a: 'يفوز صاحب أكبر عدد من الإجابات الصحيحة، وعند التساوي يفوز الأسرع بالثواني.',
      },
      {
        q: 'هل يمكنني إرسال إعادة تحدٍ بعد إنهاء التحدي؟',
        a: 'نعم، تظهر أزرار إرسال إعادة التحدي عبر واتساب أو نسخ الرابط أو لعب جولة جديدة مباشرة في ملخص النتيجة.',
      },
      {
        q: 'أين تُحفظ السجلات والملاحظات؟',
        a: 'في ذاكرة المتصفح المحلية localStorage مع إمكانية التصدير والاستيراد بصيغة JSON والطباعة النظيفة.',
      },
      {
        q: 'هل يستخدم الموقع أي واجهات ذكاء اصطناعي مدفوعة؟',
        a: 'لا، كل الأسئلة والمؤقت والمقارنة تعمل محلياً 100% في المتصفح.',
      },
    ],
  },
  hi: {
    sectionHeading: 'लाइटनिंग कैटेगरी ट्रिविया और लिंक चैलेंज में महारत कैसे हासिल करें',
    sectionSubheading:
      '30s–60s राउंड, स्ट्रीक मल्टीप्लायर और बिना साइन-अप WhatsApp मुकाबलों के व्यावहारिक सुझाव।',
    howToName: 'ट्रिविया खेलना और लिंक या WhatsApp से चैलेंज भेजना',
    howToDescription:
      'समयबद्ध राउंड पूरा करें और सही उत्तर व सेकंड की तुलना के लिए बिना बैकएंड वाला लिंक साझा करें।',
    howToSteps: [
      {name: 'श्रेणी और टाइमर चुनें', text: 'सभी श्रेणियाँ या एक विषय चुनें और 30s, 45s या 60s का समय सेट करें।'},
      {name: 'स्ट्रीक और गति बोनस बढ़ाएं', text: '1–4 कुंजियों या टैप से सटीक उत्तर देकर 3.0x तक गुणक प्राप्त करें।'},
      {name: 'लिंक या WhatsApp से चुनौती भेजें', text: '#q= लिंक साझा करें ताकि आपका मित्र ठीक उन्हीं 10 प्रश्नों पर खेल सके।'},
    ],
    sections: [
      {
        title: '1. सटीकता, स्ट्रीक और समय के दबाव (30s / 45s / 60s) में संतुलन',
        body: 'लगातार हर सही उत्तर आपका स्ट्रीक गुणक 3.0x तक बढ़ाता है और तेज़ जवाब पर अतिरिक्त गति अंक मिलते हैं। एक गलत उत्तर स्ट्रीक को रीसेट कर देता है, इसलिए विकल्प चुनने से पहले प्रश्न का मुख्य शब्द ध्यान से पढ़ें।',
      },
      {
        title: '2. लिंक और WhatsApp द्वारा बिना सर्वर आमने-सामने मुकाबले',
        body: 'राउंड समाप्त होने पर BlitzQuizCue प्रश्नों का सटीक क्रम, श्रेणी, अवधि, आपके सही उत्तर और लगे सेकंड को सीधे URL के #q= हिस्से में एन्कोड कर देता है। लिंक खोलने वाला खिलाड़ी ठीक वही राउंड खेलता है और सीधी तुलना देख सकता है।',
      },
      {
        title: '3. श्रेणियों में पढ़ने और उत्तर देने की गति बढ़ाना',
        body: 'डेस्कटॉप पर कीबोर्ड शॉर्टकट 1–4 या A–D समय बचाते हैं। राउंड के बाद प्रश्नों की समीक्षा करें और कठिन तथ्य अपने स्थानीय नोट्स में सहेजें।',
      },
      {
        title: '4. दोस्तों और समूहों के लिए त्वरित द्वंद्व प्रारूप',
        body: 'चैट ग्रुप में अलग-अलग श्रेणियों के 3 राउंड की श्रृंखला खेलें। समान सही उत्तर होने पर कम सेकंड लेने वाला खिलाड़ी विजेता बनता है।',
      },
    ],
    faqHeading: 'ट्रिविया चैलेंज के बारे में सामान्य प्रश्न',
    faqs: [
      {
        q: 'बिना बैकएंड के चैलेंज लिंक कैसे काम करता है?',
        a: 'प्रश्नों के आईडी, क्रम, श्रेणी, समय, सही उत्तर और सेकंड सीधे #q= URL हैश में एन्कोड रहते हैं।',
      },
      {
        q: 'हेड-टू-हेड मुकाबले में विजेता कैसे तय होता है?',
        a: 'अधिक सही उत्तर देने वाला जीतता है; बराबरी होने पर कम सेकंड में राउंड पूरा करने वाला जीतता है।',
      },
      {
        q: 'क्या मैं चैलेंज के बाद रीमैच भेज सकता हूँ?',
        a: 'हाँ, सारांश स्क्रीन पर WhatsApp रीमैच, लिंक कॉपी और नया रीमैच राउंड खेलने के सीधे बटन मिलते हैं।',
      },
      {
        q: 'क्या मेरे रिकॉर्ड और नोट्स निजी रहते हैं?',
        a: 'हाँ, सारा डेटा आपके ब्राउज़र के localStorage में रहता है और आप JSON बैकअप एक्सपोर्ट या प्रिंट कर सकते हैं।',
      },
      {
        q: 'क्या गेम के दौरान किसी AI API का उपयोग होता है?',
        a: 'नहीं, सब कुछ 100% स्थानीय रूप से ब्राउज़र में चलता है।',
      },
    ],
  },
  ru: {
    sectionHeading: 'Как побеждать в молниеносной викторине и дуэлях по ссылке',
    sectionSubheading:
      'Практические приёмы для раундов 30–60 секунд, множителей серии и честных вызовов в WhatsApp без регистрации.',
    howToName: 'Как сыграть раунд и отправить ссылку-вызов на дуэль',
    howToDescription:
      'Пройдите раунд на время и отправьте ссылку без сервера, чтобы сравнить точные ответы и секунды.',
    howToSteps: [
      {name: 'Выберите категорию и таймер', text: 'Укажите Все категории или конкретную тему и длительность 30, 45 или 60 секунд.'},
      {name: 'Собирайте серию и бонус скорости', text: 'Отвечайте кликом или клавишами 1–4, повышая множитель до 3.0x.'},
      {name: 'Отправьте ссылку или вызов в WhatsApp', text: 'Передайте ссылку #q=, чтобы соперник прошёл те же 10 вопросов.'},
    ],
    sections: [
      {
        title: '1. Баланс точности, серии и таймера (30с / 45с / 60с)',
        body: 'Каждый верный ответ подряд повышает множитель серии до 3.0x и приносит бонус за скорость. Ошибка сбрасывает серию, поэтому сначала выделите ключевое слово вопроса, а затем нажимайте вариант.',
      },
      {
        title: '2. Дуэли без сервера через URL-ссылку и WhatsApp',
        body: 'После завершения раунда BlitzQuizCue кодирует точные ID вопросов, порядок, категорию, таймер, число верных ответов и секунды прямо в хэш #q=. Соперник открывает ссылку, играет идентичный набор вопросов и сразу видит сравнение.',
      },
      {
        title: '3. Как быстрее читать и отвечать в разных категориях',
        body: 'Клавиши 1–4 на клавиатуре экономят время на каждом вопросе. После раунда просматривайте разбор ответов и сохраняйте сложные факты в локальные заметки.',
      },
      {
        title: '4. Идеи быстрых турниров для друзей',
        body: 'Проводите мини-матчи до двух побед в чате, меняя категории. При равном числе верных ответов побеждает игрок с меньшим временем в секундах.',
      },
    ],
    faqHeading: 'Частые вопросы о викторине и дуэлях',
    faqs: [
      {
        q: 'Как работает ссылка-вызов без сервера?',
        a: 'Все параметры раунда — точный список вопросов, категория, длительность, верные ответы и секунды — сжаты внутри фрагмента #q= в ссылке.',
      },
      {
        q: 'Как определяется победитель дуэли?',
        a: 'Побеждает участник с большим числом верных ответов. При равенстве побеждает тот, кто уложился в меньшее количество секунд.',
      },
      {
        q: 'Можно ли сразу отправить реванш?',
        a: 'Да, на экране итогов доступны кнопки отправки реванша в WhatsApp, копирования ссылки и запуска нового раунда.',
      },
      {
        q: 'Где хранятся рекорды и заметки?',
        a: 'Исключительно локально в localStorage вашего браузера с поддержкой экспорта/импорта JSON и чистой печати.',
      },
      {
        q: 'Используются ли во время игры ИИ API?',
        a: 'Нет, весь игровой процесс и кодирование вызовов работают на 100% локально в браузере.',
      },
    ],
  },
  zh: {
    sectionHeading: '掌握闪电分类问答与链接同题对战技巧',
    sectionSubheading:
      '30秒–60秒极速答题节奏、连胜倍率策略，以及无需注册的 WhatsApp 同题对战指南。',
    howToName: '如何进行闪电问答并发送同题对战链接',
    howToDescription:
      '完成计时分类问答后，通过无后端分享链接或 WhatsApp 对比答对题数与秒数。',
    howToSteps: [
      {name: '选择分类与倒计时', text: '选择全部分类或单一主题，并设置 30秒、45秒 或 60秒。'},
      {name: '冲击连胜与速度加分', text: '使用点击或快捷键 1–4 作答，将连胜倍率提升至最高 3.0x。'},
      {name: '分享挑战链接或 WhatsApp', text: '发送 #q= 链接，好友将作答完全相同的 10 道题并直接对比答对数与秒数。'},
    ],
    sections: [
      {
        title: '1. 兼顾准确率、连胜倍率与倒计时压力（30秒 / 45秒 / 60秒）',
        body: '每次连续答对都会把连胜倍率逐步提高到 3.0x，并叠加极速响应加分；一旦答错则连胜清零。建议先扫读题干核心名词再看选项，在 30 秒冲刺模式中把每题控制在 2.8 秒以内。',
      },
      {
        title: '2. 无需服务器的链接与 WhatsApp 同题对战',
        body: '每轮结束时，BlitzQuizCue 会将题目 ID 顺序、分类、限时、你的答对题数和精确秒数直接编码到 #q= 链接参数中。好友点开链接即可作答一模一样的 10 道题，并立刻看到双方对比和一键复赛按钮。',
      },
      {
        title: '3. 提升跨分类阅读与反应速度',
        body: '桌面端使用键盘 1–4 或 A–D 比鼠标移动更快。赛后查看题目解析，并将易错冷知识记入本地笔记，能在下次复赛中抢占先机。',
      },
      {
        title: '4. 适合好友群与课堂的快节奏对战玩法',
        body: '可以在群聊中发起三局两胜制，依次切换科学、地理和全分类。由于答对题数相同时以秒数更少者获胜，又快又准往往决定最终胜负。',
      },
    ],
    faqHeading: '关于闪电问答与挑战链接的常见问题',
    faqs: [
      {
        q: '没有后端服务器，挑战链接是如何实现同题对战的？',
        a: '该轮的题目编号顺序、分类、计时长度以及发起者的答对题数和用时秒数都压缩编码在链接的 #q= 片段中，对方浏览器在本地解码即可同步还原。',
      },
      {
        q: '同题对战的胜负如何判定？',
        a: '答对题数多的一方获胜；若答对题数完全相同，则用时秒数更短的一方胜出。',
      },
      {
        q: '打完对手的挑战后可以立刻发起复赛吗？',
        a: '可以。结算页面会并排显示双方答对数与秒数，并提供 WhatsApp 复赛、复制链接以及开启新一轮复赛按钮。',
      },
      {
        q: '我的成绩、连胜记录和笔记会上传吗？',
        a: '不会。所有战绩和笔记均保存在浏览器的 localStorage 中，支持随时导出/导入 JSON 备份与干净打印。',
      },
      {
        q: '游戏过程会调用 AI 接口或消耗额度吗？',
        a: '完全不会。全部题库、计分与对战编码均在本地浏览器确定性运行。',
      },
    ],
  },
  ja: {
    sectionHeading: '早押しカテゴリクイズ＆リンク対戦を攻略するコツ',
    sectionSubheading:
      '30秒〜60秒ラウンドのペース配分、連続正解倍率、登録不要の WhatsApp 対戦の仕組みを解説します。',
    howToName: '早押しクイズをプレイして対戦リンクや WhatsApp で挑戦状を送る手順',
    howToDescription:
      '制限時間付きラウンドを完了し、サーバー不要のリンクで同じ問題・正解数・秒数を比較します。',
    howToSteps: [
      {name: 'カテゴリと制限時間を選択', text: '全カテゴリまたは得意分野を選び、30秒・45秒・60秒を設定します。'},
      {name: '連続正解とスピードボーナスを狙う', text: 'タップやキー 1–4 で素早く正解し、倍率を最大 3.0x まで伸ばします。'},
      {name: '同じ問題のリンクや WhatsApp を共有', text: '生成された #q= リンクを送ると、相手もまったく同じ10問に挑戦できます。'},
    ],
    sections: [
      {
        title: '1. 正確さ・連続正解・残り時間（30秒 / 45秒 / 60秒）のバランス',
        body: '連続で正解するたびに倍率が最大 3.0x まで上昇し、素早い回答にはスピードボーナスが加算されます。1問ミスすると連続記録がリセットされるため、問題文のキーワードを素早く捉えてから選択肢を選ぶのがコツです。',
      },
      {
        title: '2. サーバー不要の URL ハッシュ＆WhatsApp 直接対戦',
        body: 'ラウンド終了時、BlitzQuizCue は出題された10問のID順・カテゴリ・制限時間・あなたの正解数と秒数を #q= リンク内に直接エンコードします。相手がリンクを開くとまったく同じ問題セットで対戦でき、終了後に正解数と秒数の比較表や再戦リンクが表示されます。',
      },
      {
        title: '3. カテゴリ横断の読解スピードを高める方法',
        body: 'PCではマウス移動よりキーボードの 1〜4 または A〜D が有利です。終了後は問題と解説を振り返り、覚えておきたい知識をローカルメモに残しておくと次の再戦で役立ちます。',
      },
      {
        title: '4. 友だちグループや休憩時間のおすすめ対戦ルール',
        body: 'グループチャットでカテゴリを変えながら3本勝負を行うのも盛り上がります。正解数が同じ場合は経過秒数が少ない方が勝つため、最後の1問までスピード勝負が楽しめます。',
      },
    ],
    faqHeading: '早押しクイズ・対戦リンクに関するよくある質問',
    faqs: [
      {
        q: 'サーバーなしでどうやって同じ問題セットを共有しているのですか？',
        a: '出題順・カテゴリ・時間設定・挑戦者の正解数と秒数を URL の #q= フラグメントに圧縮して埋め込んでおり、相手のブラウザ上でローカル復元されます。',
      },
      {
        q: '対戦の勝敗はどのように決まりますか？',
        a: '正解数が多いプレイヤーが勝利します。正解数が同数の場合は、より短い秒数で終えたプレイヤーが勝ちとなります。',
      },
      {
        q: '挑戦を受けたあと、すぐに再戦を送れますか？',
        a: 'はい。結果画面で「WhatsApp で再戦を送る」「対戦リンクをコピー」「新しい問題で再戦」ボタンをすぐ使えます。',
      },
      {
        q: '記録やメモはどこに保存されますか？',
        a: 'すべてブラウザの localStorage に保存され、JSON 形式での書き出し・読み込みや印刷用レイアウトにも対応しています。',
      },
      {
        q: 'プレイ中に AI API や外部通信は発生しますか？',
        a: 'いいえ。10言語の問題バンク、タイマー、採点、対戦リンク生成はすべてブラウザ内で完結します。',
      },
    ],
  },
};
