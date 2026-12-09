(function () {
  "use strict";

  const PROJECT_DETAILS = {
    contentforge: {
      status: "Продакшен-конвейер",
      statusClass: "badge-live",
      scale: "66 файлов / ~25 500 строк",
      title: "ContentForge",
      subtitle: "Локальный контент-завод для игровых новостей и 9:16 роликов",
      problem:
        "Ручной выпуск ежедневных Shorts/TikTok/Reels занимает часы: мониторинг RSS и Reddit, отсев слабых тем, написание текста без шаблонов, озвучка, нарезка яркого 4K-геймплея и контроль субтитров.",
      solution:
        "Собран модульный конвейер на FastAPI + SQLite WAL (9 таблиц) с радаром тем, анти-AI-слоп аудитом сценария, ротацией LLM (Groq -> Gemini -> AnyModel -> DeepSeek), TTS через Lumean/Gemini, индексацией 4K-медиатеки по движению и яркости, отбором сцен через контакт-лист 4x3 и композитингом FFmpeg в 1080x1920.",
      results: [
        "Сквозной боевой прогон проекта #30 (Render #103): ролик 29.7с (37.17 МБ), Quality Gate PASS (0 ошибок).",
        "Озвучка подтверждена faster-whisper: 66 из 66 слов (100% покрытие), 0.000с пустых пауз в ASS-субтитрах.",
        "13 видеосегментов из 3 разных 2K-источников в круговом режиме (0 повторов сцен внутри ролика).",
        "Управление через веб-панель (Jinja2/HTMX + Safe-Zones сетка) и Telegram-пульт."
      ],
      stack: ["Python", "FastAPI", "SQLite WAL", "FFmpeg", "faster-whisper", "Lumean API", "Gemini Vision", "Telegram Bot"]
    },
    tourscout: {
      status: "Готовый веб-сервис",
      statusClass: "badge-ready",
      scale: "18 файлов / ~11 860 строк",
      title: "TourScout v2",
      subtitle: "Умный подбор отелей и категорий номеров с потоковым фактчекингом",
      problem:
        "Стандартные агрегаторы плохо отрабатывают детальные требования к отелю и номеру, а поиск через один API часто ломается из-за квот или устаревших описаний.",
      solution:
        "Реализован FastAPI-бэкенд с парсером анкеты (текст и голос через Groq Whisper), 3-уровневым фолбэком поиска (Serper -> Tavily -> DuckDuckGo), каскадом LLM (Gemini -> AnyModel -> Groq с json_repair), многопоточным фактчекингом через Semaphore(4) в 2 волны и живой доставкой карточек в браузер через SSE.",
      results: [
        "Эволюция от v1 (OSM Overpass для расчёта дистанции до пляжа и аптек) к v2 с кэшированием и мультивалютой.",
        "Учёт квот по каждому провайдеру, трассировка шагов и лидерборд скорости LLM в /api/debug.",
        "Лёгкий деплой: один статический HTML + локальные JSON-файлы в data/, без Node.js и Docker."
      ],
      stack: ["Python", "FastAPI", "Uvicorn", "SSE", "Serper/Tavily/DDG", "Gemini/Groq", "Pydantic", "Vanilla JS"]
    },
    feedforge: {
      status: "Готовый сервис v2.0",
      statusClass: "badge-ready",
      scale: "5 000 строк за 7.7 с",
      title: "FeedForge v2: Avito и Kaspi XML",
      subtitle: "Очистка грязных прайсов поставщиков и генерация валидных XML-фидов с QA-отчётами",
      problem:
        "Прайсы от поставщиков приходят в разных кодировках (UTF-8 / CP1251), со сдвинутыми шапками, объединёнными строками-разделителями, дублями SKU, 4 валютами, HTML-мусором и битыми ссылками на фото.",
      solution:
        "Реализован модульный пайплайн v2: потоковый парсер openpyxl (read_only=True + mergeCells из XML) и CSV, санитаризация HTML/XML, пересчёт цен по курсам с наценкой, экспортёры на lxml.etree, строгий валидатор (recover=False), веб-интерфейс FastAPI с bundle.zip и автономный интерактивный qa_report.html.",
      results: [
        "Стресс-тест 5 000 грязных строк: 7.7 с (7.69 с), пиковая память 20.18 МБ tracemalloc.",
        "Выход: 3 100 объявлений Avito XML v3 и 3 550 позиций Kaspi XML (0 ошибок валидации).",
        "Асинхронная проверка фото по HTTP (httpx.AsyncClient), цветной qa_report.xlsx и qa_report.html.",
        "Покрыто 19 автотестами pytest (ядро, валидаторы, 5k-интеграция и FastAPI TestClient)."
      ],
      stack: ["Python", "FastAPI", "lxml", "openpyxl", "httpx", "pytest"]
    },
    invoice_1c_bridge: {
      status: "Готовый веб-сервис",
      statusClass: "badge-ready",
      scale: "FastAPI + 18 тестов",
      title: "invoice_1c_bridge",
      subtitle: "Шлюз авторазбора B2B-заявок и счетов в CommerceML 2.08 для 1С",
      problem:
        "В отделах продаж и снабжения заявки и счета приходят в хаотичных таблицах Excel, CSV, PDF и свободных письмах, из-за чего менеджеры вручную переносят позиции в 1С и ошибаются в ИНН и суммах.",
      solution:
        "Создан шлюз на FastAPI: автоопределение формата и кодировки, извлечение через OpenAI-compatible LLM с оффлайн-фолбэком (DeterministicMockExtractor), строгие бизнес-валидаторы Pydantic v2 (контрольная сумма ИНН/БИН, арифметика строк и НДС), экспорт CommerceML 2.08 XML, журнал SQLite и уведомления в Telegram.",
      results: [
        "Автоматический разбор .xlsx, .xlsm, .csv (UTF-8/CP1251), .pdf и неформальных .txt/.eml писем.",
        "Блокировка некорректных документов до попадания в 1С с детальной диагностикой ошибок.",
        "Полная контейнеризация (Dockerfile + docker-compose) и 18 автотестов pytest (юнит + E2E)."
      ],
      stack: ["Python", "FastAPI", "Pydantic v2", "LLM API", "CommerceML 2.08", "SQLite", "Telegram Bot API", "Docker"]
    },
    netfix: {
      status: "Windows GUI .exe",
      statusClass: "badge-ready",
      scale: "35 файлов / ~6 700 строк",
      title: "NetFix",
      subtitle: "Диагностика сети и управление стратегиями обхода DPI на Windows",
      problem:
        "Ручной запуск консольных скриптов неудобен, не диагностирует реальный сбой (подмена DNS, включённый VPN, блокировка UDP) и даёт ложный сигнал успеха при провайдерских заглушках.",
      solution:
        "Собран GUI-клиент на CustomTkinter с 3 экранами без мерцания, модулем прямого тестирования HTTP/HTTPS без системного прокси, реальным обменом UDP STUN-пакетами для голоса Discord, проверкой 15 AWS-серверов R6S, детектором VPN/прокси и автоподбором из 21 стратегии (включая гибридный режим --new).",
      results: [
        "Исключены ложные срабатывания: валидируется статус-код, минимальный размер ответа и финальный домен после редиректов.",
        "Устойчивый жизненный цикл winws.exe: UAC-запуск, SingleInstance Mutex, контроль poll() через 2.5с, системный трей и автозапуск через schtasks.",
        "Упакован в переносимый .exe через PyInstaller (netfix.spec)."
      ],
      stack: ["Python", "CustomTkinter", "WinDivert", "winws.exe", "UDP STUN", "psutil", "pystray", "PyInstaller"]
    },
    medauto: {
      status: "Внедрено в работу",
      statusClass: "badge-ready",
      scale: "2 прикладных инструмента",
      title: "calls_parser и AutomatorMIS",
      subtitle: "Реальная автоматизация отчётности АТС и рутины в веб-интерфейсе МИС",
      problem:
        "Ежедневная сводка по выгрузкам АТС Ростелеком с нестандартными форматами времени и перенос сотен записей из Excel в медленный веб-интерфейс МИС вручную отнимали часы.",
      solution:
        "Для АТС создан calls_parser (ros.py) на Tkinter + openpyxl со строгим регэксп-парсингом дат/длительностей и динамическим выделением операторов. Для МИС разработан AutomatorMIS (web_bot_studio.py, 838 строк) на Selenium Firefox + openpyxl + pynput с конструктором шагов и перехватом всплывающих предупреждений.",
      results: [
        "calls_parser: расчёт входящих, принятых, пропущенных, % дозвона и средней длительности в заданном окне рабочего дня.",
        "AutomatorMIS: Smart Error Recovery перехватывает плашки builtinNotify и лоадеры, фиксирует статус каждой строки обратно в Excel.",
        "Горячие клавиши F8 (старт/пауза) и F7 (жёсткий стоп), корректная работа процессов Firefox на Альт Линукс и Windows."
      ],
      stack: ["Python", "Tkinter", "openpyxl", "Selenium Firefox", "pynput", "re", "threading"]
    },
    leadscout: {
      status: "Рабочий демон",
      statusClass: "badge-ready",
      scale: "12 файлов / ~1 480 строк",
      title: "Lead Scout",
      subtitle: "Мониторинг фриланс-заказов Kwork и Telegram-чатов с защитой от дублей",
      problem:
        "Хорошие заказы по автоматизации, парсингу и товарным фидам быстро закрываются первыми откликнувшимися, а ручной мониторинг отнимает время.",
      solution:
        "Реализован скрапер 7 категорий Kwork и опциональный watcher Telegram-чатов (Telethon) с двухступенчатыми регулярками (TECH_HOT + TECH_CONTEXT), локальной SQLite-базой уже просмотренных ID и генератором черновиков откликов через Gemini или автономные шаблоны.",
      results: [
        "Безопасный тестовый режим --dry-run, разовый прогон --once и фоновый цикл опроса каждые 10 минут.",
        "Исключение дублей уведомлений за счёт таблицы seen_leads.db.",
        "Мгновенная доставка карточки заказа и черновика отклика в Telegram Bot API."
      ],
      stack: ["Python", "httpx", "BeautifulSoup4", "SQLite", "Gemini API", "Telethon", "Telegram Bot API"]
    },
    fragcut: {
      status: "В разработке: Этап 2/4",
      statusClass: "badge-wip",
      scale: "17 файлов / ~1 200 строк",
      title: "FragCut (MVP)",
      subtitle: "Оффлайн-поиск игровых хайлайтов по аудиопикам и FCP7 XML-экспорт",
      problem:
        "Многочасовые игровые записи с несколькими аудиодорожками неудобно отсматривать вручную, а тяжёлые ML-инструменты требуют лишних зависимостей и долгого перекодирования.",
      solution:
        "Выбрана лёгкая архитектура без OpenCV и PyTorch: GUI на CustomTkinter, чтение метаданных и аудиодорожек через локальный ffprobe с флагом CREATE_NO_WINDOW и дальнейший потоковый анализ PCM-потока в numpy.",
      results: [
        "Готово на текущий момент: каркас приложения, резолв путей для PyInstaller (_MEIPASS), config.json в UTF-8.",
        "Готово: рекурсивный сканер .mp4/.mkv с разбором FPS, длительности и списка аудиодорожек в фоновом потоке.",
        "Готово: панели настроек (SettingsPanel) и таблица результатов (ResultsTable).",
        "В плане Этапов 3 и 4: потоковый RMS-анализ пиков (audio_analyzer.py), lossless-нарезка (-c copy) и экспорт FCP7 XML."
      ],
      stack: ["Python", "CustomTkinter", "ffprobe", "FFmpeg", "numpy", "PyInstaller"]
    }
  };

  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });

      cards.forEach(function (card) {
        const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
        const visible = target === "all" || cats.includes(target);
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalStatus = document.getElementById("modal-status");
  const modalScale = document.getElementById("modal-scale");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalProblem = document.getElementById("modal-problem");
  const modalSolution = document.getElementById("modal-solution");
  const modalResults = document.getElementById("modal-results");
  const modalStack = document.getElementById("modal-stack");

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) {
      return;
    }

    modalStatus.textContent = data.status;
    modalStatus.className = "badge " + data.statusClass;
    modalScale.textContent = data.scale;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;

    modalResults.innerHTML = "";
    data.results.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      modalResults.appendChild(li);
    });

    modalStack.innerHTML = "";
    data.stack.forEach(function (tech) {
      const span = document.createElement("span");
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeProjectModal() {
    if (!modal) {
      return;
    }
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openProjectModal(trigger.getAttribute("data-open-modal"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-copy") || "";
      const original = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          btn.textContent = "Скопировано";
          setTimeout(function () {
            btn.textContent = original;
          }, 1400);
        }).catch(function () {
          btn.textContent = value;
        });
      }
    });
  });
})();
