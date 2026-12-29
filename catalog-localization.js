/* Shared, offline translations for the current University Guide catalogue.
 * The database and English text remain the source of truth. Unknown or newly
 * edited content falls back to its original text instead of guessing.
 */
(function () {
  "use strict";
  const entries = {
  "subjects": [
    [
      "agricultural sciences",
      "Qishloq xo‘jaligi fanlari",
      "Сельскохозяйственные науки"
    ],
    [
      "architecture",
      "Arxitektura",
      "Архитектура"
    ],
    [
      "civil engineering",
      "Qurilish muhandisligi",
      "Гражданское строительство"
    ],
    [
      "design",
      "Dizayn",
      "Дизайн"
    ],
    [
      "urban planning",
      "Shaharsozlik",
      "Градостроительство"
    ],
    [
      "biology",
      "Biologiya",
      "Биология"
    ],
    [
      "business",
      "Biznes",
      "Бизнес"
    ],
    [
      "law",
      "Huquq",
      "Право"
    ],
    [
      "social sciences",
      "Ijtimoiy fanlar",
      "Социальные науки"
    ],
    [
      "politics",
      "Siyosatshunoslik",
      "Политология"
    ],
    [
      "computer science",
      "Kompyuter fanlari",
      "Информатика"
    ],
    [
      "education",
      "Ta’lim",
      "Педагогика"
    ],
    [
      "mathematics",
      "Matematika",
      "Математика"
    ],
    [
      "engineering",
      "Muhandislik",
      "Инженерные науки"
    ],
    [
      "medicine",
      "Tibbiyot",
      "Медицина"
    ],
    [
      "economics",
      "Iqtisodiyot",
      "Экономика"
    ],
    [
      "data science",
      "Ma’lumotlar tahlili",
      "Наука о данных"
    ],
    [
      "renewable energy",
      "Qayta tiklanuvchi energiya",
      "Возобновляемая энергетика"
    ],
    [
      "cultural studies",
      "Madaniyatshunoslik",
      "Культурология"
    ],
    [
      "humanities",
      "Gumanitar fanlar",
      "Гуманитарные науки"
    ],
    [
      "environmental sciences",
      "Atrof-muhit fanlari",
      "Науки об окружающей среде"
    ],
    [
      "natural sciences",
      "Tabiiy fanlar",
      "Естественные науки"
    ],
    [
      "maritime studies",
      "Dengiz sohasi bo‘yicha ta’lim",
      "Морские науки"
    ],
    [
      "social work",
      "Ijtimoiy ish",
      "Социальная работа"
    ],
    [
      "logistics",
      "Logistika",
      "Логистика"
    ],
    [
      "media",
      "Media",
      "Медиа"
    ],
    [
      "statistics",
      "Statistika",
      "Статистика"
    ],
    [
      "energy",
      "Energetika",
      "Энергетика"
    ],
    [
      "materials science",
      "Materialshunoslik",
      "Материаловедение"
    ],
    [
      "sciences",
      "Fanlar",
      "Научные дисциплины"
    ],
    [
      "technology",
      "Texnologiya",
      "Технологии"
    ],
    [
      "geosciences",
      "Yer haqidagi fanlar",
      "Науки о Земле"
    ],
    [
      "information systems",
      "Axborot tizimlari",
      "Информационные системы"
    ],
    [
      "psychology",
      "Psixologiya",
      "Психология"
    ],
    [
      "life sciences",
      "Hayot haqidagi fanlar",
      "Науки о жизни"
    ],
    [
      "physics",
      "Fizika",
      "Физика"
    ],
    [
      "chemistry",
      "Kimyo",
      "Химия"
    ],
    [
      "business and economics",
      "Biznes va iqtisodiyot",
      "Бизнес и экономика"
    ],
    [
      "nearly 200 degree fields",
      "Qariyb 200 ta ta’lim yo‘nalishi",
      "Около 200 направлений обучения"
    ],
    [
      "wide range of fields",
      "Turli xil ta’lim yo‘nalishlari",
      "Широкий выбор направлений обучения"
    ],
    [
      "sociology",
      "Sotsiologiya",
      "Социология"
    ]
  ],
  "places": [
    [
      "Germany",
      "Germaniya",
      "Германия"
    ],
    [
      "North Rhine-Westphalia",
      "Shimoliy Reyn-Vestfaliya",
      "Северный Рейн — Вестфалия"
    ],
    [
      "Bavaria",
      "Bavariya",
      "Бавария"
    ],
    [
      "Berlin",
      "Berlin",
      "Берлин"
    ],
    [
      "Lower Saxony",
      "Quyi Saksoniya",
      "Нижняя Саксония"
    ],
    [
      "Bremen",
      "Bremen",
      "Бремен"
    ],
    [
      "Saxony",
      "Saksoniya",
      "Саксония"
    ],
    [
      "Brandenburg",
      "Brandenburg",
      "Бранденбург"
    ],
    [
      "Thuringia",
      "Tyuringiya",
      "Тюрингия"
    ],
    [
      "Schleswig-Holstein",
      "Shlezvig-Golshteyn",
      "Шлезвиг-Гольштейн"
    ],
    [
      "Hesse",
      "Gessen",
      "Гессен"
    ],
    [
      "Baden-Württemberg",
      "Baden-Vyurtemberg",
      "Баден-Вюртемберг"
    ],
    [
      "Mecklenburg-Vorpommern",
      "Meklenburg-Old Pomeraniya",
      "Мекленбург — Передняя Померания"
    ],
    [
      "Saxony-Anhalt",
      "Saksoniya-Anhalt",
      "Саксония-Анхальт"
    ],
    [
      "Hamburg",
      "Gamburg",
      "Гамбург"
    ],
    [
      "Rhineland-Palatinate",
      "Reynland-Pfalz",
      "Рейнланд-Пфальц"
    ],
    [
      "Saarland",
      "Saar",
      "Саар"
    ],
    [
      "Aachen",
      "Axen",
      "Ахен"
    ],
    [
      "Augsburg",
      "Augsburg",
      "Аугсбург"
    ],
    [
      "Bamberg",
      "Bamberg",
      "Бамберг"
    ],
    [
      "Bayreuth",
      "Bayroyt",
      "Байройт"
    ],
    [
      "Bielefeld",
      "Bilefeld",
      "Билефельд"
    ],
    [
      "Bochum",
      "Boxum",
      "Бохум"
    ],
    [
      "Bonn",
      "Bonn",
      "Бонн"
    ],
    [
      "Braunschweig",
      "Braunshveyg",
      "Брауншвейг"
    ],
    [
      "Chemnitz",
      "Xemnits",
      "Хемниц"
    ],
    [
      "Clausthal-Zellerfeld",
      "Klaustal-Tsellerfeld",
      "Клаусталь-Целлерфельд"
    ],
    [
      "Cologne",
      "Kyoln",
      "Кёльн"
    ],
    [
      "Cottbus",
      "Kotbus",
      "Котбус"
    ],
    [
      "Darmstadt",
      "Darmshtadt",
      "Дармштадт"
    ],
    [
      "Dortmund",
      "Dortmund",
      "Дортмунд"
    ],
    [
      "Dresden",
      "Drezden",
      "Дрезден"
    ],
    [
      "Düsseldorf",
      "Dyusseldorf",
      "Дюссельдорф"
    ],
    [
      "Erfurt",
      "Erfurt",
      "Эрфурт"
    ],
    [
      "Erlangen",
      "Erlangen",
      "Эрланген"
    ],
    [
      "Essen",
      "Essen",
      "Эссен"
    ],
    [
      "Flensburg",
      "Flensburg",
      "Фленсбург"
    ],
    [
      "Frankfurt (Oder)",
      "Frankfurt (Oder)",
      "Франкфурт-на-Одере"
    ],
    [
      "Frankfurt am Main",
      "Frankfurt-Mayn",
      "Франкфурт-на-Майне"
    ],
    [
      "Freiberg",
      "Frayberg",
      "Фрайберг"
    ],
    [
      "Freiburg",
      "Frayburg",
      "Фрайбург"
    ],
    [
      "Göttingen",
      "Gyottingen",
      "Гёттинген"
    ],
    [
      "Greifswald",
      "Grayfsvald",
      "Грайфсвальд"
    ],
    [
      "Halle (Saale)",
      "Halle (Saale)",
      "Галле (Заале)"
    ],
    [
      "Hannover",
      "Gannover",
      "Ганновер"
    ],
    [
      "Heidelberg",
      "Gaydelberg",
      "Гейдельберг"
    ],
    [
      "Hildesheim",
      "Xildesxaym",
      "Хильдесхайм"
    ],
    [
      "Ilmenau",
      "Ilmenau",
      "Ильменау"
    ],
    [
      "Jena",
      "Yena",
      "Йена"
    ],
    [
      "Kaiserslautern",
      "Kayzerslautern",
      "Кайзерслаутерн"
    ],
    [
      "Karlsruhe",
      "Karlsrue",
      "Карлсруэ"
    ],
    [
      "Kiel",
      "Kil",
      "Киль"
    ],
    [
      "Koblenz",
      "Koblens",
      "Кобленц"
    ],
    [
      "Konstanz",
      "Konstans",
      "Констанц"
    ],
    [
      "Leipzig",
      "Leypsig",
      "Лейпциг"
    ],
    [
      "Lübeck",
      "Lyubek",
      "Любек"
    ],
    [
      "Magdeburg",
      "Magdeburg",
      "Магдебург"
    ],
    [
      "Mainz",
      "Mayns",
      "Майнц"
    ],
    [
      "Mannheim",
      "Mannxaym",
      "Мангейм"
    ],
    [
      "Munich",
      "Myunxen",
      "Мюнхен"
    ],
    [
      "Münster",
      "Myunster",
      "Мюнстер"
    ],
    [
      "Oldenburg",
      "Oldenburg",
      "Ольденбург"
    ],
    [
      "Osnabrück",
      "Osnabryuk",
      "Оснабрюк"
    ],
    [
      "Paderborn",
      "Paderborn",
      "Падерборн"
    ],
    [
      "Passau",
      "Passau",
      "Пассау"
    ],
    [
      "Potsdam",
      "Potsdam",
      "Потсдам"
    ],
    [
      "Regensburg",
      "Regensburg",
      "Регенсбург"
    ],
    [
      "Rostock",
      "Rostok",
      "Росток"
    ],
    [
      "Saarbrücken",
      "Saarbryukken",
      "Саарбрюккен"
    ],
    [
      "Siegen",
      "Zigen",
      "Зиген"
    ],
    [
      "Stuttgart",
      "Shtutgart",
      "Штутгарт"
    ],
    [
      "Trier",
      "Trir",
      "Трир"
    ],
    [
      "Tübingen",
      "Tyubingen",
      "Тюбинген"
    ],
    [
      "Ulm",
      "Ulm",
      "Ульм"
    ],
    [
      "Weimar",
      "Vaymar",
      "Веймар"
    ],
    [
      "Wuppertal",
      "Vuppertal",
      "Вупперталь"
    ],
    [
      "Würzburg",
      "Vyurtsburg",
      "Вюрцбург"
    ]
  ],
  "notes": [
    [
      "€0 standard tuition for regular degree programmes; certain continuing-education and special programmes charge fees.",
      "Odatiy daraja beruvchi ta’lim dasturlarida o‘qish to‘lovi €0; ayrim malaka oshirish va maxsus dasturlar pulli.",
      "Стандартная плата за обучение по обычным программам получения степени — €0; некоторые программы дополнительного образования и специальные программы платные."
    ],
    [
      "At many public universities, non-EU/EEA degree students pay €1,500 tuition per semester (statutory exceptions apply); EU/EEA students generally pay no standard tuition. Special programmes may charge additional tuition. Confirm with the university.",
      "Ko‘plab davlat universitetlarida Yevropa Ittifoqi/Yevropa iqtisodiy hududidan tashqaridagi daraja oluvchi talabalar har semestr uchun €1 500 o‘qish to‘lovi to‘laydi (qonunda belgilangan istisnolar mavjud); YI/YIH talabalari odatda standart o‘qish to‘lovi to‘lamaydi. Maxsus dasturlarda qo‘shimcha to‘lov bo‘lishi mumkin. Universitetdan aniqlang.",
      "Во многих государственных университетах студенты из стран за пределами ЕС/ЕЭЗ платят €1 500 за семестр (предусмотрены законодательные исключения); студенты из ЕС/ЕЭЗ обычно не платят стандартную плату за обучение. Специальные программы могут быть платными. Уточняйте в университете."
    ],
    [
      "Many regular public-university programmes have no standard tuition, but Bavarian universities can charge non-EU students; programme-specific exceptions apply. Check the university fee schedule.",
      "Davlat universitetlarining ko‘plab odatiy dasturlarida standart o‘qish to‘lovi yo‘q, lekin Bavariya universitetlari YIga kirmaydigan mamlakatlar talabalaridan to‘lov olishi mumkin. Dasturga xos istisnolar mavjud. Universitetning to‘lov jadvalini tekshiring.",
      "По многим обычным программам государственных университетов стандартная плата за обучение отсутствует, но университеты Баварии могут взимать плату со студентов из стран вне ЕС. Действуют исключения для отдельных программ. Проверьте тарифы университета."
    ],
    [
      "Most regular degree programmes at German public universities have no standard tuition; some international, continuing-education or special programmes charge tuition. Confirm the exact programme.",
      "Germaniyadagi davlat universitetlarining aksariyat odatiy daraja beruvchi dasturlarida standart o‘qish to‘lovi yo‘q; ayrim xalqaro, malaka oshirish yoki maxsus dasturlar pulli. Tanlangan dastur shartlarini tekshiring.",
      "По большинству обычных программ получения степени в государственных университетах Германии стандартная плата за обучение отсутствует; отдельные международные, специальные программы и программы дополнительного образования платные. Уточняйте условия выбранной программы."
    ],
    [
      "A semester contribution is payable. DAAD reports roughly €70–€430 per semester across Germany; the exact amount for this university and term must be checked on its official website.",
      "Semestr badali to‘lanadi. DAAD ma’lumotiga ko‘ra, Germaniyada u har semestr uchun taxminan €70–€430 ni tashkil etadi. Ushbu universitet va semestr uchun aniq miqdorni rasmiy saytidan tekshirish kerak.",
      "Семестровый взнос обязателен. По данным DAAD, в Германии он составляет примерно €70–€430 за семестр; точную сумму для этого университета и семестра нужно уточнить на официальном сайте."
    ],
    [
      "€182.10 per semester (winter 2026/27); €187.80 from summer 2027. Subject to change.",
      "Har semestr uchun €182,10 (2026/27-yil qishki semestr); 2027-yil yozgi semestridan €187,80. Miqdor o‘zgarishi mumkin.",
      "€182,10 за семестр (зимний семестр 2026/27); €187,80 с летнего семестра 2027 года. Суммы могут измениться."
    ],
    [
      "Application deadlines depend on the degree, semester, nationality and admissions route. Check the official admissions page for the selected programme; no single university-wide deadline applies.",
      "Ariza topshirish muddati daraja, semestr, fuqarolik va qabul tartibiga bog‘liq. Tanlangan dastur bo‘yicha rasmiy qabul sahifasini tekshiring; butun universitet uchun yagona muddat mavjud emas.",
      "Сроки подачи заявлений зависят от степени, семестра, гражданства и порядка поступления. Проверьте официальную страницу приёма выбранной программы; единого срока для всего университета нет."
    ],
    [
      "For many international undergraduate/restricted-admission programmes: 15 July (winter) / 15 January (summer). Medicine, dentistry, pharmacy and individual Master’s programmes may have different procedures or deadlines; check the programme.",
      "Ko‘plab xalqaro bakalavriat yoki qabuli cheklangan dasturlar uchun: 15-iyul (qishki semestr) / 15-yanvar (yozgi semestr). Tibbiyot, stomatologiya, farmatsiya va ayrim magistratura dasturlarida qabul tartibi yoki muddatlar boshqacha bo‘lishi mumkin; dastur shartlarini tekshiring.",
      "Для многих международных программ бакалавриата или программ с ограничением приёма: 15 июля (зимний семестр) / 15 января (летний семестр). Для медицины, стоматологии, фармации и отдельных магистерских программ порядок или сроки могут отличаться; уточняйте условия программы."
    ]
  ],
  "descriptions": [
    [
      "Public university offering a wide range of fields.",
      "Turli ta’lim yo‘nalishlarini taklif qiluvchi davlat universiteti.",
      "Государственный университет с широким выбором направлений обучения."
    ],
    [
      "Public university offering engineering, sciences, and humanities.",
      "Muhandislik, tabiiy va gumanitar fanlar bo‘yicha ta’lim beruvchi davlat universiteti.",
      "Государственный университет с программами по инженерным, естественным и гуманитарным наукам."
    ],
    [
      "Public university offering nearly 200 degree fields.",
      "Qariyb 200 ta ta’lim yo‘nalishini taklif qiluvchi davlat universiteti.",
      "Государственный университет, предлагающий около 200 направлений обучения."
    ],
    [
      "Public university offering sciences and engineering.",
      "Tabiiy fanlar va muhandislik bo‘yicha ta’lim beruvchi davlat universiteti.",
      "Государственный университет с программами по естественным и инженерным наукам."
    ],
    [
      "Public university with study areas including economics, business, and data science.",
      "Iqtisodiyot, biznes va ma’lumotlar tahlili kabi yo‘nalishlar mavjud davlat universiteti.",
      "Государственный университет с направлениями, в том числе экономикой, бизнесом и наукой о данных."
    ],
    [
      "Public university with study areas including economics, law, and medicine.",
      "Iqtisodiyot, huquq va tibbiyot kabi yo‘nalishlar mavjud davlat universiteti.",
      "Государственный университет с направлениями, в том числе экономикой, правом и медициной."
    ],
    [
      "Public university with study areas including humanities and sciences.",
      "Gumanitar va tabiiy fanlar bo‘yicha ta’lim yo‘nalishlari mavjud davlat universiteti.",
      "Государственный университет с гуманитарными и естественно-научными направлениями."
    ],
    [
      "Public university with study areas including humanities and social sciences.",
      "Gumanitar va ijtimoiy fanlar bo‘yicha ta’lim yo‘nalishlari mavjud davlat universiteti.",
      "Государственный университет с гуманитарными и социальными направлениями."
    ],
    [
      "Public university with study areas including medicine, humanities, and law.",
      "Tibbiyot, gumanitar fanlar va huquq kabi ta’lim yo‘nalishlari mavjud davlat universiteti.",
      "Государственный университет с направлениями, в том числе медициной, гуманитарными науками и правом."
    ],
    [
      "Public university with study areas including sciences and humanities.",
      "Tabiiy va gumanitar fanlar bo‘yicha ta’lim yo‘nalishlari mavjud davlat universiteti.",
      "Государственный университет с естественно-научными и гуманитарными направлениями."
    ],
    [
      "Public university with study areas including sciences and medicine.",
      "Tabiiy fanlar va tibbiyot bo‘yicha ta’lim yo‘nalishlari mavjud davlat universiteti.",
      "Государственный университет с естественно-научными и медицинскими направлениями."
    ],
    [
      "Sample profile: a research university offering technical and interdisciplinary programs across multiple faculties.",
      "Namunaviy profil: bir nechta fakultetlarda texnik va fanlararo dasturlarni taklif qiluvchi tadqiqot universiteti.",
      "Пример профиля: исследовательский университет с техническими и междисциплинарными программами на нескольких факультетах."
    ],
    [
      "Sample profile: a research university with a range of technical and interdisciplinary study options.",
      "Namunaviy profil: turli texnik va fanlararo ta’lim yo‘nalishlari mavjud tadqiqot universiteti.",
      "Пример профиля: исследовательский университет с выбором технических и междисциплинарных направлений."
    ],
    [
      "Sample profile: a research university with programs in engineering, technology, natural sciences, and other disciplines.",
      "Namunaviy profil: muhandislik, texnologiya, tabiiy fanlar va boshqa fanlar bo‘yicha dasturlarga ega tadqiqot universiteti.",
      "Пример профиля: исследовательский университет с программами по инженерным наукам, технологиям, естественным наукам и другим дисциплинам."
    ],
    [
      "Sample profile: a research university with programs spanning engineering, information technology, and natural sciences.",
      "Namunaviy profil: muhandislik, axborot texnologiyalari va tabiiy fanlar bo‘yicha dasturlarga ega tadqiqot universiteti.",
      "Пример профиля: исследовательский университет с программами по инженерным наукам, информационным технологиям и естественным наукам."
    ],
    [
      "Sample profile: a research university with study options in engineering, architecture, natural sciences, and related fields.",
      "Namunaviy profil: muhandislik, arxitektura, tabiiy fanlar va turdosh sohalar bo‘yicha ta’lim yo‘nalishlari mavjud tadqiqot universiteti.",
      "Пример профиля: исследовательский университет с направлениями по инженерным наукам, архитектуре, естественным наукам и смежным областям."
    ],
    [
      "Sample profile: a research university with study options in engineering, computing, natural sciences, and other fields. Check each program page for admissions requirements.",
      "Namunaviy profil: muhandislik, hisoblash texnikasi, tabiiy fanlar va boshqa sohalarda ta’lim yo‘nalishlari mavjud tadqiqot universiteti. Qabul talablarini har bir dastur sahifasidan tekshiring.",
      "Пример профиля: исследовательский университет с направлениями по инженерным наукам, вычислительным технологиям, естественным наукам и другим областям. Проверяйте требования к поступлению на странице каждой программы."
    ],
    [
      "Sample profile: a technical university in Berlin offering programs across engineering, computing, and natural sciences.",
      "Namunaviy profil: Berlindagi muhandislik, hisoblash texnikasi va tabiiy fanlar bo‘yicha dasturlarni taklif qiluvchi texnika universiteti.",
      "Пример профиля: технический университет в Берлине с программами по инженерным наукам, вычислительным технологиям и естественным наукам."
    ],
    [
      "Sample profile: a technical university with a broad range of engineering and science programs. Check the official university site for current course information.",
      "Namunaviy profil: muhandislik va tabiiy fanlar bo‘yicha keng ko‘lamli dasturlarni taklif qiluvchi texnika universiteti. Joriy kurs ma’lumotlarini universitetning rasmiy saytidan tekshiring.",
      "Пример профиля: технический университет с широким выбором инженерных и естественно-научных программ. Актуальные сведения о курсах уточняйте на официальном сайте."
    ],
    [
      "Sample profile: a technical university with a broad range of engineering, computing, and natural-science programs.",
      "Namunaviy profil: muhandislik, hisoblash texnikasi va tabiiy fanlar bo‘yicha keng ko‘lamli dasturlarni taklif qiluvchi texnika universiteti.",
      "Пример профиля: технический университет с широким выбором инженерных, вычислительных и естественно-научных программ."
    ]
  ]
};
  const subjects = new Map(entries.subjects.map(([key,uz,ru])=>[key,{uz,ru}]));
  const places = new Map(entries.places.map(([key,uz,ru])=>[key,{uz,ru}]));
  const notes = new Map(entries.notes.map(([key,uz,ru])=>[key,{uz,ru}]));
  const descriptions = new Map(entries.descriptions.map(([key,uz,ru])=>[key,{uz,ru}]));
  const supported = lang => lang === "uz" || lang === "ru";
  function place(value, lang) {
    if (!value || !supported(lang)) return value;
    return places.get(value)?.[lang] ?? value;
  }
  function programs(value, lang) {
    const suffix = " (examples; consult full degree catalogue)";
    const hasSuffix = value.endsWith(suffix);
    const base = hasSuffix ? value.slice(0,-suffix.length) : value;
    const localized = base.split(/([,;]\s*)/).map((part,index) => {
      if (index % 2 === 1) return part;
      return subjects.get(part.trim().toLowerCase())?.[lang] ?? part;
    }).join("");
    const localizedSuffix = lang === "uz" ? " (misollar; ta’lim yo‘nalishlarining to‘liq katalogini tekshiring)" : " (примеры; смотрите полный каталог программ)";
    return localized + (hasSuffix ? localizedSuffix : "");
  }
  function text(field, value, lang) {
    if (typeof value !== "string" || !value || !supported(lang)) return value;
    if (field === "programs") return programs(value,lang);
    if (field === "description") {
      const exact = descriptions.get(value)?.[lang];
      if (exact) return exact;
      const match = /^Public university in (.+?), Germany\. Explore programs and check the official university website for current admissions, tuition, and deadlines\.$/.exec(value);
      if (match) {
        const city = place(match[1],lang);
        return lang === "uz"
          ? `Germaniyaning ${city} shahridagi davlat universiteti. Ta’lim yo‘nalishlarini ko‘rib chiqing, joriy qabul shartlari, o‘qish to‘lovlari va muddatlarni universitetning rasmiy saytidan tekshiring.`
          : `Государственный университет. Местоположение: ${city}, Германия. Изучите программы и уточняйте актуальные условия поступления, плату за обучение и сроки на официальном сайте университета.`;
      }
      return value;
    }
    return notes.get(value)?.[lang] ?? value;
  }
  window.universityCatalog = Object.freeze({place,text});
}());
