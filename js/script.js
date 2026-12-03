"use strict";
/* Данные тем: генерация меню и секций (36 тем) */
const TOPICS = [{"t": "Основные понятия аппаратного обеспечения. Устройства ПК", "d": "Аппаратное обеспечение (hardware) — все физические устройства компьютера. Оно делится на внутренние (процессор, память, плата) и внешние (монитор, клавиатура, принтер).", "k": ["Hardware", "Внутренние устройства", "Внешние устройства", "Шина данных"], "u": "ms"}, {"t": "Классификация компьютеров и их компонентов", "d": "Компьютеры классифицируют по назначению, мощности и форм-фактору: суперкомпьютеры, серверы, ПК, ноутбуки, планшеты, встраиваемые системы.", "k": ["Сервер", "Настольный ПК", "Ноутбук", "Встраиваемая система"], "u": "intel"}, {"t": "Архитектура ПК: принципы фон Неймана", "d": "Архитектура фон Неймана описывает ЭВМ с общей памятью для программ и данных. Её основа — последовательное выполнение команд.", "k": ["Память", "АЛУ", "Устройство управления", "Ввод/вывод"], "u": "wiki"}, {"t": "Системный блок: состав и назначение устройств", "d": "Системный блок — корпус с основными узлами ПК. Он обеспечивает крепление, питание, охлаждение и защиту компонентов.", "k": ["Корпус", "Материнская плата", "Блок питания", "Накопители"], "u": "ms"}, {"t": "Материнская плата: назначение, структура, интерфейсы", "d": "Материнская плата объединяет все компоненты и обеспечивает обмен данными между ними. На ней расположены сокет, слоты ОЗУ, PCIe, SATA, M.2 и чипсет.", "k": ["Сокет CPU", "Чипсет", "Слоты PCIe", "Разъёмы SATA/M.2"], "u": "pci"}, {"t": "Процессор: характеристики и роль в вычислениях", "d": "Процессор (CPU) выполняет команды программ и управляет работой системы. Его скорость зависит от ядер, потоков, частоты и кэша.", "k": ["Ядра и потоки", "Тактовая частота", "Кэш", "TDP"], "u": "intel"}, {"t": "Оперативная память и накопители данных (HDD, SSD, NVMe)", "d": "ОЗУ хранит данные работающих программ, а накопители — постоянные данные. HDD механический, SSD на флеш-памяти, NVMe работает по шине PCIe и быстрее всех.", "k": ["DDR4/DDR5", "HDD", "SSD SATA", "NVMe M.2"], "u": "sam"}, {"t": "Блок питания и периферийные устройства", "d": "Блок питания преобразует сеть 220 В в постоянные напряжения для узлов ПК. К периферии относятся устройства ввода, вывода и хранения.", "k": ["Мощность (Вт)", "Сертификат 80 Plus", "Разъёмы 24-pin/EPS", "Периферия"], "u": "ms"}, {"t": "Средства охлаждения и их обслуживание", "d": "Охлаждение отводит тепло от CPU и GPU, предотвращая перегрев и троттлинг. Обслуживание — чистка от пыли и замена термопасты.", "k": ["Кулер и радиатор", "Термопаста", "Корпусные вентиляторы", "Жидкостное СО"], "u": "amd"}, {"t": "Жизненный цикл компьютера и его сопровождение", "d": "Жизненный цикл ПК: планирование, закупка, ввод в эксплуатацию, обслуживание, модернизация и утилизация. Сопровождение продлевает срок службы техники.", "k": ["Закупка", "Эксплуатация", "Модернизация", "Утилизация"], "u": "ms"}, {"t": "Сборка и разборка системного блока", "d": "Сборку выполняют по порядку: CPU, охлаждение, ОЗУ, плата в корпус, накопители, питание, видеокарта. Разборка идёт в обратном порядке с отключением питания.", "k": ["Антистатика", "Установка CPU", "Кабель-менеджмент", "Первый запуск"], "u": "amd"}, {"t": "Аппаратное обеспечение ПК: основные устройства и обслуживание", "d": "Обслуживание аппаратной части включает чистку, проверку контактов, обновление компонентов и контроль температур. Регулярность снижает число отказов.", "k": ["Чистка от пыли", "Проверка кабелей", "Замена термопасты", "Журнал ТО"], "u": "intel"}, {"t": "Понятие программного обеспечения: системное и прикладное", "d": "ПО — набор программ и данных. Системное ПО управляет оборудованием (ОС, драйверы), прикладное решает задачи пользователя (офис, браузер).", "k": ["Системное ПО", "Прикладное ПО", "Утилиты", "Лицензия"], "u": "ms"}, {"t": "Функции и роль операционной системы", "d": "ОС управляет ресурсами, запускает программы и обеспечивает интерфейс пользователя. Основные функции: процессы, память, файлы, устройства, безопасность.", "k": ["Ядро", "Управление процессами", "Файловая система", "Интерфейс"], "u": "win"}, {"t": "Драйверы и служебные программы", "d": "Драйвер — программа, позволяющая ОС работать с устройством. Служебные программы обслуживают систему: диспетчер устройств, дефрагментация, очистка диска.", "k": ["Драйвер", "Диспетчер устройств", "Обновление драйверов", "Цифровая подпись"], "u": "ms"}, {"t": "Утилиты для диагностики компьютера", "d": "Диагностические утилиты проверяют состояние железа и ОС. Они выявляют ошибки памяти, диска, температуры и нагрузки.", "k": ["MemTest86", "CrystalDiskInfo", "Windows Memory Diagnostic", "SMART"], "u": "ms"}, {"t": "Средства мониторинга температуры и производительности", "d": "Мониторинг показывает температуру, частоты, нагрузку и скорость вентиляторов в реальном времени. Это помогает вовремя заметить перегрев.", "k": ["HWMonitor", "Диспетчер задач", "Температура CPU", "Нагрузка GPU"], "u": "amd"}, {"t": "Антивирусные программы и средства защиты", "d": "Антивирус обнаруживает и блокирует вредоносное ПО. В Windows встроен Microsoft Defender, а защиту дополняют брандмауэр и обновления.", "k": ["Microsoft Defender", "Сигнатуры", "Брандмауэр", "Эвристика"], "u": "win"}, {"t": "Архиваторы и менеджеры файлов", "d": "Архиваторы сжимают файлы и объединяют их в архивы (ZIP, 7z, RAR). Менеджеры файлов упрощают копирование и поиск.", "k": ["ZIP/7z", "Степень сжатия", "Проводник", "Двухпанельный менеджер"], "u": "ms"}, {"t": "Программы для резервного копирования", "d": "Резервное копирование создаёт копии данных на случай потери. Различают полное, инкрементное и дифференциальное копирование.", "k": ["Полная копия", "Инкрементная", "Правило 3-2-1", "История файлов"], "u": "ms"}, {"t": "Средства оптимизации работы операционной системы", "d": "Оптимизация ускоряет ОС: отключение лишних служб, очистка диска, обновления и настройка электропитания. Для SSD включают TRIM, а HDD дефрагментируют.", "k": ["Автозагрузка", "TRIM", "Электропитание", "Обновления"], "u": "ms"}, {"t": "Подготовка компьютера к установке операционной системы", "d": "Перед установкой ОС проверяют требования, делают резервную копию и готовят носитель. Также проверяют драйверы и режим загрузки.", "k": ["Системные требования", "Резервная копия", "Драйверы", "Ключ активации"], "u": "win"}, {"t": "Установка Windows: этапы и особенности", "d": "Установка Windows включает загрузку с носителя, выбор раздела, копирование файлов и первичную настройку. Требования Windows 11: TPM 2.0 и UEFI.", "k": ["Загрузка с USB", "Выбор раздела", "OOBE", "TPM 2.0"], "u": "win"}, {"t": "Установка и настройка ОС", "d": "После установки настраивают язык, обновления, драйверы и параметры системы. Затем ставят необходимые программы.", "k": ["Обновления", "Драйверы", "Параметры", "Приложения"], "u": "win"}, {"t": "Настройка пользовательских учетных записей", "d": "Учётные записи разделяют права пользователей. Администратор управляет системой, обычный пользователь работает с ограничениями.", "k": ["Администратор", "Стандартный", "Пароль", "Microsoft-аккаунт"], "u": "ms"}, {"t": "Управление автозагрузкой приложений", "d": "Автозагрузка запускает программы вместе с системой. Лишние записи замедляют старт, и их отключают в диспетчере задач.", "k": ["Диспетчер задач", "Влияние на запуск", "Планировщик", "Службы"], "u": "ms"}, {"t": "Очистка системы от временных файлов и мусора", "d": "Временные файлы и кэш занимают место на диске. Для очистки применяют «Контроль памяти» и «Очистку диска».", "k": ["Temp", "Кэш", "Корзина", "Контроль памяти"], "u": "ms"}, {"t": "Восстановление системы после сбоев", "d": "При сбоях помогают безопасный режим, среда восстановления WinRE и откат системы. Эти средства возвращают ОС к рабочему состоянию.", "k": ["Безопасный режим", "WinRE", "Сброс ПК", "SFC /scannow"], "u": "win"}, {"t": "Настройка сетевых параметров и подключения к интернету", "d": "Сеть настраивают через IP-адрес, маску, шлюз и DNS. Подключение возможно по Ethernet или Wi-Fi, адреса выдаёт DHCP.", "k": ["IP и маска", "Шлюз", "DNS", "DHCP"], "u": "ms"}, {"t": "Создание загрузочных носителей и работа с BIOS/UEFI", "d": "Загрузочный носитель создаётся из ISO-образа. BIOS/UEFI задаёт порядок загрузки, режим Secure Boot и параметры оборудования.", "k": ["ISO-образ", "Rufus", "Boot menu", "Secure Boot"], "u": "uefi"}, {"t": "Разделение и форматирование жесткого диска", "d": "Диск делят на разделы и форматируют в файловую систему (NTFS, FAT32, exFAT). Стиль разделов — MBR или GPT, для UEFI нужен GPT.", "k": ["MBR/GPT", "NTFS", "exFAT", "Управление дисками"], "u": "ms"}, {"t": "Создание и восстановление точек восстановления системы", "d": "Точка восстановления сохраняет состояние системных файлов и реестра. Через неё можно откатить неудачное обновление или драйвер.", "k": ["Защита системы", "Создание точки", "Откат", "Дисковое место"], "u": "ms"}, {"t": "Контроль безопасности и резервное копирование данных", "d": "Безопасность включает обновления, антивирус, шифрование BitLocker и резервные копии. Вместе они защищают от потери данных и атак.", "k": ["BitLocker", "Обновления", "Резервные копии", "Права доступа"], "u": "win"}, {"t": "Работа с реестром и системными службами", "d": "Реестр Windows хранит настройки системы и программ. Службы — фоновые процессы, управляются через services.msc.", "k": ["regedit", "Ветки HKLM/HKCU", "Службы", "Тип запуска"], "u": "ms"}, {"t": "Комплексное техническое обслуживание ПК", "d": "Комплексное ТО объединяет чистку, обновление ПО, проверку дисков, бэкап и мониторинг. Его выполняют по графику.", "k": ["График ТО", "Чистка", "Проверка дисков", "Бэкап"], "u": "ms"}, {"t": "Контрольный урок по настройке ПО и работе с утилитами", "d": "Контрольный урок проверяет умение настраивать ПО и использовать утилиты. Нужно выбирать подходящий инструмент под задачу.", "k": ["Диагностика", "Настройка", "Защита", "Восстановление"], "u": "ms"}];
const LINKS = {"ms": ["https://learn.microsoft.com/ru-ru/windows/", "Microsoft Learn: Windows"], "win": ["https://www.microsoft.com/ru-ru/windows/", "Windows — официальный сайт Microsoft"], "intel": ["https://www.intel.com/content/www/us/en/support.html", "Intel Support"], "amd": ["https://www.amd.com/en/support", "AMD Support"], "sam": ["https://semiconductor.samsung.com/consumer-storage/", "Samsung SSD"], "pci": ["https://pcisig.com/", "PCI-SIG"], "uefi": ["https://uefi.org/specifications", "UEFI Specifications"], "wiki": ["https://ru.wikipedia.org/wiki/Архитектура_фон_Неймана", "Архитектура фон Неймана (Википедия)"]};
const GROUPS = [[1,12,"Аппаратное обеспечение"],[13,22,"Программное обеспечение и ОС"],[23,30,"Установка и настройка ОС"],[31,36,"Обслуживание, безопасность, диагностика"]];
const MEDIA = {7:{a:["hdd","Звук работы жёсткого диска: гул шпинделя и щелчки головок"]},11:{v:["sborka","Видео: сборка ПК"]},23:{v:["windows","Видео: установка Windows"]},30:{v:["bios","Видео: работа с BIOS/UEFI"],a:["beep","Сигнал POST: одиночный короткий — тест пройден"]}};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* недоступно */ } }
};

/* Меню */
const nav = $("#nav");
GROUPS.forEach(([from, to, name]) => {
  nav.insertAdjacentHTML("beforeend", `<p class="nav__group">${name}</p>`);
  for (let i = from; i <= to; i++) nav.insertAdjacentHTML("beforeend", `<a class="nav__link" href="#tema-${i}" data-id="tema-${i}">${i}. ${TOPICS[i - 1].t}</a>`);
});

/* Секции тем */
const likes = store.get("likes", {});
const topics = $("#topics");
TOPICS.forEach((tp, idx) => {
  const n = idx + 1, { t, d, k, u } = tp, [href, label] = LINKS[u], m = MEDIA[n] || {};
  const items = k.map(x => `<li>${x}</li>`).join("");
  const media = (m.v ? `<figure><video controls preload="none" poster="media/img/tema-${n}.svg"><source src="media/video/${m.v[0]}.mp4" type="video/mp4"></video><figcaption>${m.v[1]}. Источник: авторский материал студента.</figcaption></figure>` : "")
    + (m.a ? `<figure><audio controls preload="none"><source src="media/audio/${m.a[0]}.mp3" type="audio/mpeg"></audio><figcaption>${m.a[1]}. Источник: синтезировано автором.</figcaption></figure>` : "");
  topics.insertAdjacentHTML("beforeend", `
  <section class="topic" id="tema-${n}" aria-labelledby="h-${n}" data-title="${t.toLowerCase()}">
    <h2 id="h-${n}"><span class="topic__num">${n}</span>${t}</h2>
    <div class="tabs" role="tablist" aria-label="Разделы темы ${n}">
      <button class="tab" role="tab" id="tab-${n}-0" aria-controls="pan-${n}-0" aria-selected="true">Описание</button>
      <button class="tab" role="tab" id="tab-${n}-1" aria-controls="pan-${n}-1" aria-selected="false">Ключевые понятия</button>
    </div>
    <div class="panel" role="tabpanel" id="pan-${n}-0" aria-labelledby="tab-${n}-0"><p>${d}</p></div>
    <div class="panel" role="tabpanel" id="pan-${n}-1" aria-labelledby="tab-${n}-1" hidden><ul>${items}</ul></div>
    <button class="btn acc" aria-expanded="false" aria-controls="acc-${n}"><span>Подробнее: пример и применение</span><span aria-hidden="true">＋</span></button>
    <div class="acc__body" id="acc-${n}" role="region"><p>Пример: изучите тему «${t}» на практике — найдите соответствующие настройки или устройство на своём ПК и сравните с понятиями: ${k.join(", ")}.</p></div>
    <figure><img src="media/img/tema-${n}.svg" alt="Схема ключевых понятий темы ${n}: ${k.join(", ")}" width="800" height="300" loading="lazy" data-zoom><figcaption>Рис. ${n}. Схема по теме «${t}». Источник: авторская иллюстрация.</figcaption></figure>
    ${media}
    <div class="topic__foot">
      <a href="${href}" target="_blank" rel="noopener">Источник: ${label} (проверено 2025)</a>
      <button class="btn like" data-like="${n}" aria-pressed="${!!likes[n]}">${likes[n] ? "❤" : "🤍"} Полезно</button>
    </div>
  </section>`);
});
$("#fTopic").innerHTML = `<option value="">— выберите тему —</option>` + TOPICS.map((x, i) => `<option value="${i + 1}">${i + 1}. ${x.t}</option>`).join("");

/* Вкладки, аккордеон */
topics.addEventListener("click", e => {
  const tab = e.target.closest(".tab");
  if (tab) {
    const sec = tab.closest(".topic");
    $$(".tab", sec).forEach(b => b.setAttribute("aria-selected", String(b === tab)));
    $$(".panel", sec).forEach(p => { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
  }
  const acc = e.target.closest(".acc");
  if (acc) {
    const body = $("#" + acc.getAttribute("aria-controls")), open = acc.getAttribute("aria-expanded") === "true";
    acc.setAttribute("aria-expanded", String(!open));
    body.style.maxHeight = open ? "0" : body.scrollHeight + "px";
    acc.lastElementChild.textContent = open ? "＋" : "−";
  }
  const like = e.target.closest(".like");
  if (like) {
    const id = like.dataset.like; likes[id] = !likes[id]; if (!likes[id]) delete likes[id];
    store.set("likes", likes);
    like.setAttribute("aria-pressed", String(!!likes[id])); like.textContent = likes[id] ? "❤ Полезно" : "🤍 Полезно";
    countLikes();
  }
  const img = e.target.closest("[data-zoom]");
  if (img) openModal(`<img src="${img.src}" alt="${img.alt}">`);
});
const countLikes = () => { $("#likesTotal").textContent = Object.keys(likes).length; };
countLikes();

/* Тема оформления */
const themeBtn = $("#themeBtn");
const applyTheme = th => { document.documentElement.dataset.theme = th; themeBtn.setAttribute("aria-pressed", String(th === "dark")); themeBtn.textContent = th === "dark" ? "☀ Светлая" : "🌙 Тёмная"; };
applyTheme(store.get("theme", "light"));
themeBtn.addEventListener("click", () => { const th = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; applyTheme(th); store.set("theme", th); });

/* Гамбургер */
const burger = $("#burger"), sidebar = $("#sidebar");
const toggleMenu = open => { sidebar.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); };
burger.addEventListener("click", () => toggleMenu(!sidebar.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest(".nav__link")) toggleMenu(false); });

/* Поиск */
$("#search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  $$(".nav__link").forEach(a => a.classList.toggle("hide", q && !a.textContent.toLowerCase().includes(q)));
});

/* Активный пункт + появление секций */
const links = Object.fromEntries($$(".nav__link").map(a => [a.dataset.id, a]));
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) {
    en.target.classList.add("visible");
    if (links[en.target.id]) { $$(".nav__link.active").forEach(a => a.classList.remove("active")); links[en.target.id].classList.add("active"); links[en.target.id].scrollIntoView({ block: "nearest" }); }
  }
}), { rootMargin: "-30% 0px -60% 0px" });
$$(".topic").forEach(s => io.observe(s));
const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) en.target.classList.add("visible"); }), { threshold: 0.05 });
$$(".topic").forEach(s => io2.observe(s));

/* Прогресс чтения и кнопка «Наверх» */
const bar = $("#progress"), toTop = $("#toTop");
addEventListener("scroll", () => {
  const h = document.documentElement, p = Math.round(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100);
  bar.style.width = p + "%"; bar.setAttribute("aria-valuenow", p); toTop.hidden = h.scrollTop < 400;
}, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* Модальное окно */
const modal = $("#modal"); let lastFocus = null;
function openModal(html) { lastFocus = document.activeElement; $("#mBody").innerHTML = html; modal.hidden = false; $("#mClose").focus(); }
function closeModal() { modal.hidden = true; $("#mBody").innerHTML = ""; if (lastFocus) lastFocus.focus(); }
$("#mClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* Карусель */
let cur = 0;
const showSlide = i => { cur = (i + 36) % 36; const s = $("#slideImg"); s.src = `media/img/tema-${cur + 1}.svg`; s.alt = `Схема темы ${cur + 1}: ${TOPICS[cur].t}`; $("#slideCap").textContent = `Рис. ${cur + 1}/36. ${TOPICS[cur].t}`; };
$("#prev").addEventListener("click", () => showSlide(cur - 1));
$("#next").addEventListener("click", () => showSlide(cur + 1));
showSlide(0);

/* Форма с валидацией */
const form = $("#form");
const rules = {
  fName: v => v.trim().length < 2 ? "Введите имя (минимум 2 символа)" : "",
  fEmail: v => !v.trim() ? "Введите email" : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Неверный формат email" : "",
  fTopic: v => v ? "" : "Выберите тему",
  fMsg: v => v.trim().length < 10 ? "Сообщение слишком короткое (минимум 10 символов)" : ""
};
const check = id => { const el = $("#" + id), err = rules[id](el.value); $("#e" + id.slice(1)).textContent = err; el.closest(".field").classList.toggle("invalid", !!err); el.setAttribute("aria-invalid", String(!!err)); return !err; };
Object.keys(rules).forEach(id => $("#" + id).addEventListener("input", () => check(id)));
form.addEventListener("submit", e => {
  e.preventDefault();
  const ok = Object.keys(rules).map(check).every(Boolean);
  $("#ok").hidden = !ok;
  if (ok) form.reset();
});

/* Счётчик посещений, даты */
const visits = store.get("visits", 0) + 1; store.set("visits", visits); $("#visits").textContent = visits;
$("#year").textContent = new Date().getFullYear();
$("#updated").textContent = new Date().toLocaleDateString("ru-RU");
