(function () {
  "use strict";

  const PROJECT_DETAILS = {
    invoice_1c_bridge: {
      status: "Public Repo · Готовый веб-сервис",
      statusClass: "badge-ready",
      scale: "FastAPI + 18 тестов pytest",
      title: "invoice_1c_bridge",
      subtitle: "Шлюз авторазбора B2B-заявок и счетов в CommerceML 2.08 для 1С",
      repoUrl: "https://github.com/owl-builds/invoice-1c-bridge",
      repoLabel: "Открыть на GitHub",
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
    feedforge: {
      status: "Public Repo · Готовый сервис v2.0",
      statusClass: "badge-ready",
      scale: "5 000 строк за 7.7 с",
      title: "FeedForge v2: Avito и Kaspi XML",
      subtitle: "Очистка грязных прайсов поставщиков и генерация валидных XML-фидов с QA-отчётами",
      repoUrl: "https://github.com/owl-builds/feed-forge",
      repoLabel: "Открыть на GitHub",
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
    contentforge: {
      status: "Продакшен-конвейер",
      statusClass: "badge-live",
      scale: "66 модулей / 9 таблиц SQLite",
      title: "ContentForge",
      subtitle: "Локальный контент-завод для игровых новостей и 9:16 роликов",
      repoUrl: null,
      repoLabel: "Private repo / Демо по запросу",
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
      status: "Public Repo · Готовый веб-сервис",
      statusClass: "badge-ready",
      scale: "18 файлов / SSE + Fallback",
      title: "TourScout v2",
      subtitle: "Умный подбор отелей и категорий номеров с потоковым фактчекингом",
      repoUrl: "https://github.com/owl-builds/tourscout-v2",
      repoLabel: "Открыть на GitHub",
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
    netfix: {
      status: "Windows GUI .exe",
      statusClass: "badge-ready",
      scale: "35 файлов / ~6 700 строк",
      title: "NetFix",
      subtitle: "Диагностика сети и управление стратегиями обхода DPI на Windows",
      repoUrl: null,
      repoLabel: "Private repo / Демо по запросу",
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
      subtitle: "Автоматизация отчётности АТС и рутины в веб-интерфейсе МИС",
      repoUrl: null,
      repoLabel: "Private repo / Демо по запросу",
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
      repoUrl: null,
      repoLabel: "Private repo / Демо по запросу",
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
      repoUrl: null,
      repoLabel: "Private repo / Демо по запросу",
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

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. Interactive Canvas Dot Grid */
  const bgCanvas = document.getElementById("bg-grid-canvas");
  if (bgCanvas && bgCanvas.getContext) {
    const ctx = bgCanvas.getContext("2d");
    const spacing = 24;
    const radius = 160;
    const radiusSq = radius * radius;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let gridRaf = 0;

    function resizeGrid() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      bgCanvas.style.width = width + "px";
      bgCanvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid();
    }

    function drawGrid() {
      ctx.clearRect(0, 0, width, height);
      const centerX = width * 0.5;
      const centerY = height * 0.28;
      const maxFadeDist = Math.max(width, height) * 0.72;
      const interactive = hasFinePointer && !prefersReducedMotion && smoothX > -1000;

      for (let y = spacing * 0.5; y < height; y += spacing) {
        for (let x = spacing * 0.5; x < width; x += spacing) {
          const cdx = x - centerX;
          const cdy = y - centerY;
          const vignette = Math.max(0.18, 1 - Math.hypot(cdx, cdy) / maxFadeDist);
          let alpha = 0.14 * vignette;
          let dotSize = 1;
          let r = 148;
          let g = 163;
          let b = 184;

          if (interactive) {
            const dx = x - smoothX;
            const dy = y - smoothY;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const t = 1 - Math.sqrt(distSq) / radius;
              const smoothT = t * t;
              alpha = Math.min(0.82, alpha + smoothT * 0.62);
              dotSize = 1 + smoothT * 1.15;
              const mix = (x + y) % 48 === 0 ? 1 : 0;
              r = mix ? 16 : 56;
              g = mix ? 185 : 189;
              b = mix ? 129 : 248;

              if (smoothT > 0.28) {
                ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + (smoothT * 0.15).toFixed(3) + ")";
                ctx.beginPath();
                ctx.arc(x, y, dotSize * 2.5, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + alpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function tickGrid() {
      gridRaf = 0;
      if (document.hidden) {
        return;
      }
      if (pointerX < -1000) {
        smoothX = -9999;
        smoothY = -9999;
        drawGrid();
        return;
      }
      if (smoothX < -1000) {
        smoothX = pointerX;
        smoothY = pointerY;
      } else {
        smoothX += (pointerX - smoothX) * 0.22;
        smoothY += (pointerY - smoothY) * 0.22;
      }
      drawGrid();
      if (Math.abs(pointerX - smoothX) > 0.4 || Math.abs(pointerY - smoothY) > 0.4) {
        gridRaf = window.requestAnimationFrame(tickGrid);
      }
    }

    if (hasFinePointer && !prefersReducedMotion) {
      window.addEventListener("pointermove", function (event) {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!gridRaf && !document.hidden) {
          gridRaf = window.requestAnimationFrame(tickGrid);
        }
      }, { passive: true });

      document.addEventListener("pointerleave", function () {
        pointerX = -9999;
        pointerY = -9999;
        if (!gridRaf && !document.hidden) {
          gridRaf = window.requestAnimationFrame(tickGrid);
        }
      });
    }

    window.addEventListener("resize", resizeGrid, { passive: true });
    resizeGrid();
  }

  /* 2. Live SVG Owl Logo (Pupil tracking + Blinking) */
  const owlEyes = document.getElementById("owl-eyes");
  const pupilLeft = document.getElementById("owl-pupil-left");
  const pupilRight = document.getElementById("owl-pupil-right");

  if (owlEyes && pupilLeft && pupilRight && !prefersReducedMotion) {
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let owlRaf = 0;

    function tickOwl() {
      owlRaf = 0;
      if (document.hidden) {
        return;
      }
      curPx += (targetPx - curPx) * 0.16;
      curPy += (targetPy - curPy) * 0.16;
      pupilLeft.setAttribute("cx", (13.8 + curPx).toFixed(2));
      pupilLeft.setAttribute("cy", (18.2 + curPy).toFixed(2));
      pupilRight.setAttribute("cx", (22.2 + curPx).toFixed(2));
      pupilRight.setAttribute("cy", (18.2 + curPy).toFixed(2));

      if (Math.abs(targetPx - curPx) > 0.02 || Math.abs(targetPy - curPy) > 0.02) {
        owlRaf = window.requestAnimationFrame(tickOwl);
      }
    }

    if (hasFinePointer) {
      window.addEventListener("pointermove", function (event) {
        const rect = owlEyes.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const angle = Math.atan2(event.clientY - cy, event.clientX - cx);
        const dist = Math.min(1, Math.hypot(event.clientX - cx, event.clientY - cy) / 260);
        const maxShift = 1.35 * dist;
        targetPx = Math.cos(angle) * maxShift;
        targetPy = Math.sin(angle) * maxShift;
        if (!owlRaf && !document.hidden) {
          owlRaf = window.requestAnimationFrame(tickOwl);
        }
      }, { passive: true });
    }

    function scheduleBlink() {
      const delay = 5000 + Math.floor(Math.random() * 2200);
      setTimeout(function () {
        if (!document.hidden) {
          owlEyes.classList.add("is-blinking");
          setTimeout(function () {
            owlEyes.classList.remove("is-blinking");
          }, 160);
        }
        scheduleBlink();
      }, delay);
    }
    scheduleBlink();
  }

  /* 3. Scroll Progress, Compact Header & Scroll-Spy */
  const progressBar = document.getElementById("scroll-progress");
  const siteHeader = document.getElementById("site-header");
  const spyLinks = Array.from(document.querySelectorAll(".main-nav a[data-nav-target]"));
  const spySections = spyLinks
    .map(function (link) {
      return {
        link: link,
        section: document.getElementById(link.getAttribute("data-nav-target"))
      };
    })
    .filter(function (entry) { return Boolean(entry.section); });

  let scrollTicking = false;
  function updateOnScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;

    if (progressBar) {
      const docEl = document.documentElement;
      const scrollMax = docEl.scrollHeight - window.innerHeight;
      const ratio = scrollMax > 0 ? Math.min(1, Math.max(0, scrollY / scrollMax)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (spySections.length) {
      const offsetLine = scrollY + 140;
      let activeEntry = null;
      spySections.forEach(function (entry) {
        if (entry.section.offsetTop <= offsetLine) {
          activeEntry = entry;
        }
      });
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        activeEntry = spySections[spySections.length - 1];
      }
      spySections.forEach(function (entry) {
        entry.link.classList.toggle("is-current", entry === activeEntry);
      });
    }
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  /* 4. Spotlight, Micro-3D Tilt & Magnetic Buttons */
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      const isFeatured = card.classList.contains("project-card--featured");
      card.addEventListener("pointermove", function (event) {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--x", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--y", (py * 100).toFixed(1) + "%");

        if (isFeatured) {
          const rx = ((0.5 - py) * 5.2).toFixed(2);
          const ry = ((px - 0.5) * 5.2).toFixed(2);
          card.classList.add("is-tilting");
          card.style.setProperty("--rx", rx + "deg");
          card.style.setProperty("--ry", ry + "deg");
          card.style.setProperty("--ty", "-2px");
        }
      }, { passive: true });

      if (isFeatured) {
        card.addEventListener("pointerleave", function () {
          card.classList.remove("is-tilting");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          card.style.setProperty("--ty", "0px");
        });
      }
    });

    document.querySelectorAll(".btn-primary, .nav-cta").forEach(function (btn) {
      btn.addEventListener("pointermove", function (event) {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5);
        const dy = (event.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5);
        btn.classList.add("is-magnet-active");
        btn.style.setProperty("--mx", (dx * 4.5).toFixed(2) + "px");
        btn.style.setProperty("--my", (dy * 4.5).toFixed(2) + "px");
      }, { passive: true });

      btn.addEventListener("pointerleave", function () {
        btn.classList.remove("is-magnet-active");
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  /* 5. Interactive Hero Terminal with 4 Clickable Tabs */
  const terminalOutput = document.getElementById("terminal-output");
  const terminalTabs = Array.from(document.querySelectorAll(".t-tab"));
  if (terminalOutput && terminalTabs.length) {
    const scenarios = [
      {
        cmd: "invoice-1c-bridge parse samples/03_invoice_supplier.pdf",
        lines: [
          { tag: "VALID", tagClass: "t-ok", text: "Pydantic v2 ИНН/БИН OK -> CommerceML 2.08 XML" },
          { tag: "DONE", tagClass: "t-cyan", text: "SQLite audit #42 · Telegram dry_run · pytest 18/18" }
        ]
      },
      {
        cmd: "feed-forge --stress 5000 --format both",
        lines: [
          { tag: "OK", tagClass: "t-ok", text: "7.7s · 20.18 MB RAM · lxml recover=False" },
          { tag: "XML", tagClass: "t-cyan", text: "3 100 Avito v3 / 3 550 Kaspi (0 errors) · pytest 19/19" }
        ]
      },
      {
        cmd: "contentforge render --project 30 --target 9:16",
        lines: [
          { tag: "PASS", tagClass: "t-ok", text: "Render #103 · 29.7s · 66/66 ASS whisper verified" },
          { tag: "QA", tagClass: "t-cyan", text: "13 2K clips round-robin · 0 scene repeats" }
        ]
      },
      {
        cmd: "tourscout-v2 stream --fallback serper,tavily,ddg",
        lines: [
          { tag: "SSE", tagClass: "t-cyan", text: "Semaphore(4) fact-check wave 1/2 streaming" },
          { tag: "OK", tagClass: "t-ok", text: "Groq Whisper + json_repair · 94% match score" }
        ]
      }
    ];

    let activeTab = 0;
    let runToken = 0;
    let typeTimer = null;
    let cycleTimer = null;

    function setActiveTabUI(idx) {
      terminalTabs.forEach(function (tab, i) {
        const active = i === idx;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    }

    function createCmdLine(text) {
      const row = document.createElement("div");
      row.className = "t-line";
      const p = document.createElement("span");
      p.className = "t-prompt";
      p.textContent = "$ ";
      const c = document.createElement("span");
      c.className = "t-cmd";
      c.textContent = text;
      row.appendChild(p);
      row.appendChild(c);
      return row;
    }

    function createOutLine(line) {
      const row = document.createElement("div");
      row.className = "t-line";
      const t = document.createElement("span");
      t.className = line.tagClass;
      t.textContent = line.tag + " ";
      const m = document.createElement("span");
      m.className = "t-muted";
      m.textContent = line.text;
      row.appendChild(t);
      row.appendChild(m);
      return row;
    }

    function renderInstant(idx) {
      const sc = scenarios[idx];
      setActiveTabUI(idx);
      terminalOutput.innerHTML = "";
      terminalOutput.appendChild(createCmdLine(sc.cmd));
      sc.lines.forEach(function (ln) {
        terminalOutput.appendChild(createOutLine(ln));
      });
    }

    function playScenario(idx, autoAdvance) {
      activeTab = idx;
      runToken += 1;
      const token = runToken;
      if (typeTimer) { clearTimeout(typeTimer); }
      if (cycleTimer) { clearTimeout(cycleTimer); }

      if (prefersReducedMotion) {
        renderInstant(idx);
        return;
      }

      const sc = scenarios[idx];
      setActiveTabUI(idx);
      terminalOutput.innerHTML = "";
      const cmdRow = createCmdLine("");
      const cmdSpan = cmdRow.querySelector(".t-cmd");
      terminalOutput.appendChild(cmdRow);

      let charPos = 0;
      function typeChar() {
        if (token !== runToken) { return; }
        if (charPos <= sc.cmd.length) {
          cmdSpan.textContent = sc.cmd.slice(0, charPos);
          charPos += 1;
          typeTimer = setTimeout(typeChar, 22);
        } else {
          let lineIdx = 0;
          function appendNextLine() {
            if (token !== runToken) { return; }
            if (lineIdx < sc.lines.length) {
              terminalOutput.appendChild(createOutLine(sc.lines[lineIdx]));
              lineIdx += 1;
              typeTimer = setTimeout(appendNextLine, 160);
            } else if (autoAdvance) {
              cycleTimer = setTimeout(function () {
                if (token === runToken && !document.hidden) {
                  playScenario((idx + 1) % scenarios.length, true);
                }
              }, 2800);
            }
          }
          typeTimer = setTimeout(appendNextLine, 140);
        }
      }
      typeChar();
    }

    terminalTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const idx = Number(tab.getAttribute("data-tab") || "0");
        playScenario(idx, true);
      });
    });

    if (prefersReducedMotion) {
      renderInstant(0);
    } else {
      playScenario(0, true);
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !prefersReducedMotion) {
        playScenario(activeTab, true);
      }
    });
  }

  /* 6. Hero Metric Counters */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && !prefersReducedMotion) {
    counters.forEach(function (el) {
      const target = Number(el.getAttribute("data-count") || "0");
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      if (!target) {
        el.textContent = prefix + "0" + suffix;
        return;
      }
      const duration = 850;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(target * eased);
        el.textContent = prefix + String(val) + suffix;
        if (t < 1) {
          window.requestAnimationFrame(tick);
        }
      }
      window.requestAnimationFrame(tick);
    });
  }

  /* 7. Scroll Reveal (IntersectionObserver) */
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length) {
    revealItems.forEach(function (el, idx) {
      const delay = (idx % 4) * 55;
      el.style.setProperty("--delay", delay + "ms");
    });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
      revealItems.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* 8. Mobile Nav */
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

  /* 9. Sliding Pill Filters & Smooth Card Filtering */
  const filterBar = document.querySelector(".filter-bar");
  const filterPill = document.getElementById("filter-pill-bg");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".project-card"));

  function moveFilterPill(btn) {
    if (!filterBar || !filterPill || !btn) {
      return;
    }
    filterPill.style.width = btn.offsetWidth + "px";
    filterPill.style.height = btn.offsetHeight + "px";
    filterPill.style.transform =
      "translate3d(" + btn.offsetLeft + "px, " + btn.offsetTop + "px, 0)";
    filterPill.classList.add("is-ready");
  }

  const activeFilterBtn = filterButtons.find(function (b) {
    return b.classList.contains("is-active");
  });
  if (activeFilterBtn) {
    moveFilterPill(activeFilterBtn);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        const currentActive = filterButtons.find(function (b) {
          return b.classList.contains("is-active");
        });
        if (currentActive) { moveFilterPill(currentActive); }
      });
    }
    window.addEventListener("resize", function () {
      const currentActive = filterButtons.find(function (b) {
        return b.classList.contains("is-active");
      });
      if (currentActive) { moveFilterPill(currentActive); }
    }, { passive: true });
  }

  let filterTimer = null;
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      moveFilterPill(btn);

      if (filterTimer) { clearTimeout(filterTimer); }

      const applyVisibility = function () {
        cards.forEach(function (card) {
          const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
          const visible = target === "all" || cats.includes(target);
          card.classList.remove("is-leaving");
          card.classList.toggle("is-hidden", !visible);
          if (visible) {
            card.classList.add("is-visible");
            if (!prefersReducedMotion) {
              card.classList.remove("is-entering");
              void card.offsetWidth;
              card.classList.add("is-entering");
            }
          }
        });
      };

      if (prefersReducedMotion) {
        applyVisibility();
      } else {
        cards.forEach(function (card) {
          if (!card.classList.contains("is-hidden")) {
            card.classList.add("is-leaving");
          }
        });
        filterTimer = setTimeout(applyVisibility, 110);
      }
    });
  });

  /* 10. Modal Dialog */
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
  const modalActions = document.getElementById("modal-actions");
  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) {
      return;
    }
    lastTrigger = triggerEl || document.activeElement;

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

    if (modalActions) {
      modalActions.innerHTML = "";
      if (data.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.className = "btn btn-primary";
        repoLink.href = data.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.textContent = data.repoLabel || "Открыть на GitHub";
        modalActions.appendChild(repoLink);
      } else {
        const badge = document.createElement("span");
        badge.className = "repo-badge-private";
        badge.textContent = data.repoLabel || "Private repo / Демо по запросу";
        modalActions.appendChild(badge);

        const tgLink = document.createElement("a");
        tgLink.className = "btn btn-secondary";
        tgLink.href = "https://t.me/artemhlbk";
        tgLink.target = "_blank";
        tgLink.rel = "noopener noreferrer";
        tgLink.textContent = "Запросить демо в Telegram";
        modalActions.appendChild(tgLink);
      }
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) {
      return;
    }
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    const finalize = function () {
      modal.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    };
    if (prefersReducedMotion) {
      finalize();
    } else {
      setTimeout(finalize, 180);
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openProjectModal(trigger.getAttribute("data-open-modal"), trigger);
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

  /* 11. Copy Contacts + Toast */
  const toastEl = document.getElementById("copy-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      return;
    }
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.requestAnimationFrame(function () {
      toastEl.classList.add("is-visible");
    });
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
      setTimeout(function () {
        if (!toastEl.classList.contains("is-visible")) {
          toastEl.hidden = true;
        }
      }, 200);
    }, 2200);
  }

  function copyFallback(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(area);
    }
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-copy") || "";
      const original = btn.textContent;
      const done = function () {
        btn.textContent = "Скопировано";
        showToast("Скопировано: " + value);
        setTimeout(function () {
          btn.textContent = original;
        }, 1400);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          copyFallback(value);
          done();
        });
      } else {
        copyFallback(value);
        done();
      }
    });
  });
})();
