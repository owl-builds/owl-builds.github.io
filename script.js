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

  /* Toast Helper */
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

  function toggleOverdrive(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !document.body.classList.contains("overdrive");
    document.body.classList.toggle("overdrive", next);
    showToast(next ? "Neon Overdrive: ВКЛ" : "Neon Overdrive: ВЫКЛ");
    return next;
  }

  /* 1. Interactive Constellation / Neural Graph Canvas */
  const bgCanvas = document.getElementById("bg-grid-canvas");
  if (bgCanvas && bgCanvas.getContext) {
    const ctx = bgCanvas.getContext("2d");
    const PALETTE = [
      [56, 189, 248],
      [16, 185, 129],
      [129, 140, 248]
    ];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pointerX = -9999;
    let pointerY = -9999;
    let graphRaf = 0;

    function createNodes() {
      const count = width >= 768 ? 72 : 30;
      nodes = [];
      for (let i = 0; i < count; i += 1) {
        const c = PALETTE[i % PALETTE.length];
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.4 + Math.random() * 1.4,
          color: c
        });
      }
    }

    function resizeGraph() {
      const prevW = width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      bgCanvas.style.width = width + "px";
      bgCanvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length || Math.abs(prevW - width) > 160) {
        createNodes();
      }
      if (prefersReducedMotion) {
        drawGraph(false);
      }
    }

    function drawGraph(stepMotion) {
      ctx.clearRect(0, 0, width, height);
      const isOverdrive = document.body.classList.contains("overdrive");
      const linkDist = (width >= 768 ? 138 : 110) + (isOverdrive ? 22 : 0);
      const linkDistSq = linkDist * linkDist;
      const cursorRadius = 200;
      const cursorRadiusSq = cursorRadius * cursorRadius;
      const activePointer = hasFinePointer && !prefersReducedMotion && pointerX > -1000;

      if (activePointer) {
        const glow = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, cursorRadius);
        glow.addColorStop(0, isOverdrive ? "rgba(56, 189, 248, 0.2)" : "rgba(56, 189, 248, 0.12)");
        glow.addColorStop(0.55, "rgba(16, 185, 129, 0.05)");
        glow.addColorStop(1, "rgba(6, 9, 17, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, cursorRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (stepMotion) {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          if (activePointer) {
            const dx = pointerX - n.x;
            const dy = pointerY - n.y;
            const dSq = dx * dx + dy * dy;
            if (dSq > 16 && dSq < cursorRadiusSq) {
              const pull = (1 - Math.sqrt(dSq) / cursorRadius) * 0.018;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) { n.vx *= -1; n.x = Math.max(0, Math.min(width, n.x)); }
          if (n.y < 0 || n.y > height) { n.vy *= -1; n.y = Math.max(0, Math.min(height, n.y)); }
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const t = 1 - Math.sqrt(dSq) / linkDist;
            const alpha = t * (isOverdrive ? 0.36 : 0.24);
            ctx.strokeStyle =
              "rgba(" + a.color[0] + "," + a.color[1] + "," + a.color[2] + "," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        let boost = 0;
        if (activePointer) {
          const dx = pointerX - n.x;
          const dy = pointerY - n.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cursorRadiusSq) {
            boost = 1 - Math.sqrt(dSq) / cursorRadius;
            const lineAlpha = boost * (isOverdrive ? 0.62 : 0.44);
            ctx.strokeStyle = "rgba(56, 189, 248," + lineAlpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointerX, pointerY);
            ctx.stroke();
          }
        }

        const nodeAlpha = (isOverdrive ? 0.55 : 0.4) + boost * 0.55;
        const radius = n.r + boost * 1.4;
        if (boost > 0.2) {
          ctx.fillStyle = "rgba(56, 189, 248," + (boost * 0.24).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius * 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle =
          "rgba(" + n.color[0] + "," + n.color[1] + "," + n.color[2] + "," + Math.min(1, nodeAlpha).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loopGraph() {
      graphRaf = 0;
      if (document.hidden || prefersReducedMotion) {
        return;
      }
      drawGraph(true);
      graphRaf = window.requestAnimationFrame(loopGraph);
    }

    if (hasFinePointer && !prefersReducedMotion) {
      window.addEventListener("pointermove", function (event) {
        pointerX = event.clientX;
        pointerY = event.clientY;
      }, { passive: true });
      document.addEventListener("pointerleave", function () {
        pointerX = -9999;
        pointerY = -9999;
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !prefersReducedMotion && !graphRaf) {
        graphRaf = window.requestAnimationFrame(loopGraph);
      }
    });

    window.addEventListener("resize", resizeGraph, { passive: true });
    resizeGraph();
    if (!prefersReducedMotion) {
      graphRaf = window.requestAnimationFrame(loopGraph);
    } else {
      drawGraph(false);
    }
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
      curPx += (targetPx - curPx) * 0.18;
      curPy += (targetPy - curPy) * 0.18;
      pupilLeft.setAttribute("cx", (13.4 + curPx).toFixed(2));
      pupilLeft.setAttribute("cy", (18.6 + curPy).toFixed(2));
      pupilRight.setAttribute("cx", (22.6 + curPx).toFixed(2));
      pupilRight.setAttribute("cy", (18.6 + curPy).toFixed(2));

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
        const dist = Math.min(1, Math.hypot(event.clientX - cx, event.clientY - cy) / 240);
        const maxShift = 1.8 * dist;
        targetPx = Math.cos(angle) * maxShift;
        targetPy = Math.sin(angle) * maxShift;
        if (!owlRaf && !document.hidden) {
          owlRaf = window.requestAnimationFrame(tickOwl);
        }
      }, { passive: true });
    }

    function scheduleBlink() {
      const delay = 4500 + Math.floor(Math.random() * 2000);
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

  /* 4. Spotlight, 6deg 3D Foil Tilt, Specular Glare & Magnetic Buttons */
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
          const rx = ((0.5 - py) * 12).toFixed(2);
          const ry = ((px - 0.5) * 12).toFixed(2);
          const angle = (110 + (px - 0.5) * 55).toFixed(1);
          card.classList.add("is-tilting");
          card.style.setProperty("--rx", rx + "deg");
          card.style.setProperty("--ry", ry + "deg");
          card.style.setProperty("--ty", "-3px");
          card.style.setProperty("--g-angle", angle + "deg");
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

    document.querySelectorAll(".btn-primary, .nav-cta, .cmdk-trigger").forEach(function (btn) {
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

  /* 5. Real Interactive Hero Console */
  const terminalOutput = document.getElementById("terminal-output");
  const terminalBody = document.getElementById("hero-terminal");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalChips = Array.from(document.querySelectorAll(".t-chip"));

  if (terminalOutput && terminalBody) {
    const cmdHistory = [];
    let historyPos = 0;
    let printToken = 0;

    function scrollTerminalBottom() {
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function appendPromptLine(cmdText) {
      const row = document.createElement("div");
      row.className = "t-line";
      const p = document.createElement("span");
      p.className = "t-prompt";
      p.textContent = "$ ";
      const c = document.createElement("span");
      c.className = "t-cmd";
      c.textContent = cmdText;
      row.appendChild(p);
      row.appendChild(c);
      terminalOutput.appendChild(row);
      scrollTerminalBottom();
    }

    function appendOutputLine(tag, tagClass, text) {
      const row = document.createElement("div");
      row.className = "t-line";
      if (tag) {
        const t = document.createElement("span");
        t.className = tagClass || "t-ok";
        t.textContent = tag + " ";
        row.appendChild(t);
      }
      const m = document.createElement("span");
      m.className = "t-muted";
      m.textContent = text;
      row.appendChild(m);
      terminalOutput.appendChild(row);
      scrollTerminalBottom();
    }

    function appendAsciiOwl() {
      const pre = document.createElement("pre");
      pre.className = "t-ascii";
      pre.textContent =
        "  ,___,\n" +
        "  (O,O)   owl-builds :: Artem Efimenko\n" +
        "  (   )   Python · FastAPI · AI Pipelines\n" +
        "  -\"-\"-";
      terminalOutput.appendChild(pre);
      scrollTerminalBottom();
    }

    function streamLines(lines) {
      printToken += 1;
      const myToken = printToken;
      if (prefersReducedMotion) {
        lines.forEach(function (ln) {
          appendOutputLine(ln.tag, ln.cls, ln.text);
        });
        return;
      }
      let idx = 0;
      function next() {
        if (myToken !== printToken || idx >= lines.length) {
          return;
        }
        const ln = lines[idx];
        appendOutputLine(ln.tag, ln.cls, ln.text);
        idx += 1;
        setTimeout(next, 95);
      }
      next();
    }

    function executeTerminalCommand(rawCmd) {
      const trimmed = rawCmd.trim();
      if (!trimmed) {
        return;
      }
      const cmd = trimmed.toLowerCase();
      cmdHistory.push(trimmed);
      historyPos = cmdHistory.length;

      if (cmd === "clear" || cmd === "cls") {
        printToken += 1;
        terminalOutput.innerHTML = "";
        return;
      }

      appendPromptLine(trimmed);

      if (cmd === "help") {
        streamLines([
          { tag: "CMD", cls: "t-cyan", text: "run 1c | run feed | run forge | run tour" },
          { tag: "INFO", cls: "t-ok", text: "stack | contact | owl | overdrive | clear" }
        ]);
      } else if (cmd === "run 1c") {
        streamLines([
          { tag: "PARSE", cls: "t-cyan", text: "samples/03_invoice_supplier.pdf -> 14 positions" },
          { tag: "VALID", cls: "t-ok", text: "Pydantic v2 ИНН/БИН + НДС OK -> CommerceML 2.08" },
          { tag: "DONE", cls: "t-ok", text: "SQLite audit #42 · pytest 18/18 passed" }
        ]);
      } else if (cmd === "run feed") {
        streamLines([
          { tag: "READ", cls: "t-cyan", text: "price_dirty_5000.xlsx (read_only + mergeCells)" },
          { tag: "OK", cls: "t-ok", text: "7.7s · 20.18 MB RAM · lxml recover=False" },
          { tag: "XML", cls: "t-ok", text: "3 100 Avito v3 / 3 550 Kaspi (0 errors) · pytest 19/19" }
        ]);
      } else if (cmd === "run forge") {
        streamLines([
          { tag: "PIPE", cls: "t-cyan", text: "Radar -> Anti-slop LLM -> Lumean TTS -> 4K index" },
          { tag: "PASS", cls: "t-ok", text: "Render #103 · 29.7s · 66/66 ASS words · 0 repeats" }
        ]);
      } else if (cmd === "run tour") {
        streamLines([
          { tag: "SSE", cls: "t-cyan", text: "Serper -> Tavily -> DDG | Semaphore(4) fact-check" },
          { tag: "OK", cls: "t-ok", text: "Groq Whisper + json_repair · 94% match score" }
        ]);
      } else if (cmd === "stack") {
        streamLines([
          { tag: "BACK", cls: "t-cyan", text: "Python 3.11+, FastAPI, Pydantic v2, lxml, SQLite WAL, Docker" },
          { tag: "AI/OPS", cls: "t-ok", text: "Gemini/Groq, FFmpeg, Whisper, AD, Alt Linux, Windows" }
        ]);
      } else if (cmd === "contact") {
        streamLines([
          { tag: "TG", cls: "t-cyan", text: "https://t.me/artemhlbk (@artemhlbk)" },
          { tag: "MAIL", cls: "t-ok", text: "efimenko2002@gmail.com | github.com/owl-builds" }
        ]);
      } else if (cmd === "owl") {
        appendAsciiOwl();
      } else if (cmd === "overdrive") {
        const active = toggleOverdrive();
        streamLines([
          { tag: "MODE", cls: active ? "t-ok" : "t-amber", text: active ? "Neon Overdrive ENABLED" : "Neon Overdrive DISABLED" }
        ]);
      } else {
        streamLines([
          { tag: "ERR", cls: "t-amber", text: "Unknown command '" + trimmed + "'. Type 'help'." }
        ]);
      }
    }

    if (terminalForm && terminalInput) {
      terminalForm.addEventListener("submit", function (event) {
        event.preventDefault();
        executeTerminalCommand(terminalInput.value);
        terminalInput.value = "";
      });

      terminalInput.addEventListener("keydown", function (event) {
        if (event.key === "ArrowUp" && cmdHistory.length) {
          event.preventDefault();
          historyPos = Math.max(0, historyPos - 1);
          terminalInput.value = cmdHistory[historyPos];
        } else if (event.key === "ArrowDown" && cmdHistory.length) {
          event.preventDefault();
          historyPos = Math.min(cmdHistory.length, historyPos + 1);
          terminalInput.value = cmdHistory[historyPos] || "";
        }
      });
    }

    terminalChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const cmd = chip.getAttribute("data-cmd") || "";
        executeTerminalCommand(cmd);
        if (terminalInput) {
          terminalInput.focus();
        }
      });
    });

    /* Welcome auto-run */
    if (!prefersReducedMotion) {
      terminalOutput.innerHTML = "";
      appendPromptLine("owl-builds --status --latest");
      streamLines([
        { tag: "1C", cls: "t-ok", text: "invoice-1c-bridge -> CommerceML 2.08 OK (18/18 pytest)" },
        { tag: "FEED", cls: "t-ok", text: "feed-forge -> 5 000 rows / 7.7s / 0 XML errors" },
        { tag: "TIP", cls: "t-cyan", text: "Нажмите чип сверху или введите 'help' / 'owl' ниже" }
      ]);
    }
  }

  /* 6. Interactive Mini-Demos on 4 Featured Cards */
  const btn1c = document.querySelector('[data-demo="1c"]');
  if (btn1c) {
    let running1c = false;
    btn1c.addEventListener("click", function () {
      if (running1c) { return; }
      running1c = true;
      const segs = Array.from(document.querySelectorAll("[data-xml-step]"));
      const validBadge = document.getElementById("demo-1c-valid");
      const statusEl = document.getElementById("demo-1c-status");
      const labels = ["Проверка ИНН...", "Сверка суммы...", "Схема XSD OK!"];
      let step = 0;

      segs.forEach(function (s) { s.classList.remove("is-flash"); });
      if (validBadge) { validBadge.classList.remove("is-burst"); }

      function stepNext() {
        segs.forEach(function (s) { s.classList.remove("is-flash"); });
        if (step < segs.length) {
          segs[step].classList.add("is-flash");
          if (statusEl) { statusEl.textContent = labels[step]; }
          step += 1;
          setTimeout(stepNext, 340);
        } else {
          if (validBadge) { validBadge.classList.add("is-burst"); }
          if (statusEl) { statusEl.textContent = "VALID · 18/18"; }
          setTimeout(function () {
            if (validBadge) { validBadge.classList.remove("is-burst"); }
            running1c = false;
          }, 900);
        }
      }
      stepNext();
    });
  }

  const btnFeed = document.querySelector('[data-demo="feed"]');
  if (btnFeed) {
    let runningFeed = false;
    btnFeed.addEventListener("click", function () {
      if (runningFeed) { return; }
      runningFeed = true;
      const rowsEl = document.getElementById("ff-rows-count");
      const statusEl = document.getElementById("ff-xml-status");
      const barA = document.getElementById("ff-bar-avito");
      const barK = document.getElementById("ff-bar-kaspi");
      const valA = document.getElementById("ff-val-avito");
      const valK = document.getElementById("ff-val-kaspi");

      if (barA && barK) {
        barA.classList.add("is-instant");
        barK.classList.add("is-instant");
        void barA.offsetWidth;
        barA.classList.remove("is-instant");
        barK.classList.remove("is-instant");
      }
      if (statusEl) {
        statusEl.textContent = "running...";
        statusEl.classList.remove("status-flash");
      }

      const duration = 1200;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        if (rowsEl) { rowsEl.textContent = Math.round(5000 * eased).toLocaleString("ru-RU"); }
        if (valA) { valA.textContent = Math.round(3100 * eased).toLocaleString("ru-RU"); }
        if (valK) { valK.textContent = Math.round(3550 * eased).toLocaleString("ru-RU"); }

        if (t < 1) {
          window.requestAnimationFrame(tick);
        } else {
          if (statusEl) {
            statusEl.textContent = "0 XML errors";
            statusEl.classList.add("status-flash");
            setTimeout(function () { statusEl.classList.remove("status-flash"); }, 900);
          }
          runningFeed = false;
        }
      }
      window.requestAnimationFrame(tick);
    });
  }

  const btnTour = document.querySelector('[data-demo="tour"]');
  if (btnTour) {
    const packets = [
      '{"match": 94, "room": "sea_view", "checks": 4}',
      '{"match": 97, "beach_m": 85, "llm": "gemini"}',
      '{"match": 91, "quiet_floor": true, "fx": "RUB"}',
      '{"match": 96, "whisper": "ok", "source": "tavily"}'
    ];
    let pIdx = 0;
    let typingTour = false;
    btnTour.addEventListener("click", function () {
      if (typingTour) { return; }
      typingTour = true;
      pIdx = (pIdx + 1) % packets.length;
      const targetStr = packets[pIdx];
      const payloadEl = document.getElementById("tour-sse-payload");
      const lineEl = document.getElementById("tour-sse-line");
      if (!payloadEl) { typingTour = false; return; }

      if (prefersReducedMotion) {
        payloadEl.textContent = targetStr;
        typingTour = false;
        return;
      }

      if (lineEl) { lineEl.classList.add("sse-flash"); }
      let pos = 0;
      function stepChar() {
        pos += 2;
        payloadEl.textContent = targetStr.slice(0, pos);
        if (pos < targetStr.length) {
          setTimeout(stepChar, 18);
        } else {
          if (lineEl) {
            setTimeout(function () { lineEl.classList.remove("sse-flash"); }, 500);
          }
          typingTour = false;
        }
      }
      stepChar();
    });
  }

  /* 7. Kinetic Typography: Text Scramble + Hero Counters */
  const SCRAMBLE_CHARS = "0123456789ABCDEF#%*+";
  function scrambleElement(el, finalStr, durationMs) {
    if (prefersReducedMotion) {
      el.textContent = finalStr;
      return;
    }
    const start = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - start) / durationMs);
      const locked = Math.floor(progress * finalStr.length);
      let out = "";
      for (let i = 0; i < finalStr.length; i += 1) {
        const ch = finalStr[i];
        if (i < locked || ch === " " || ch === "~") {
          out += ch;
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      el.textContent = out;
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = finalStr;
      }
    }
    window.requestAnimationFrame(frame);
  }

  document.querySelectorAll("[data-count]").forEach(function (el) {
    const finalText = el.getAttribute("data-scramble") || el.textContent;
    scrambleElement(el, finalText, 780);
  });

  const sectionScrambles = Array.from(document.querySelectorAll("[data-scramble]:not([data-count])"));
  if (sectionScrambles.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    const scrambleObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const target = entry.target;
            const txt = target.getAttribute("data-scramble") || target.textContent;
            scrambleElement(target, txt, 520);
            scrambleObserver.unobserve(target);
          }
        });
      },
      { threshold: 0.25 }
    );
    sectionScrambles.forEach(function (el) { scrambleObserver.observe(el); });
  }

  /* 8. Scroll Reveal (IntersectionObserver) */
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

  /* 9. Mobile Nav */
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a, button").forEach(function (item) {
      item.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 10. Sliding Pill Filters & Smooth Card Filtering */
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

  /* 11. Modal Dialog */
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

  /* 12. Copy Helper */
  function copyText(value, btn) {
    const original = btn ? btn.textContent : "";
    const done = function () {
      if (btn) {
        btn.textContent = "Скопировано";
        setTimeout(function () { btn.textContent = original; }, 1400);
      }
      showToast("Скопировано: " + value);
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
      copyText(btn.getAttribute("data-copy") || "", btn);
    });
  });

  /* 13. Raycast-style Command Palette (Ctrl + K) */
  const cmdkModal = document.getElementById("cmdk-modal");
  const cmdkTrigger = document.getElementById("cmdk-trigger");
  const cmdkClose = document.getElementById("cmdk-close");
  const cmdkInput = document.getElementById("cmdk-input");
  const cmdkList = document.getElementById("cmdk-list");

  if (cmdkModal && cmdkInput && cmdkList) {
    const projectItems = Object.keys(PROJECT_DETAILS).map(function (id) {
      const p = PROJECT_DETAILS[id];
      return {
        group: "Проекты",
        label: p.title,
        sub: p.scale,
        keywords: (p.title + " " + p.subtitle + " " + p.stack.join(" ")).toLowerCase(),
        run: function () {
          const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
          if (allBtn && !allBtn.classList.contains("is-active")) {
            allBtn.click();
          }
          const cardEl = document.querySelector('.project-card[data-id="' + id + '"]');
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
          }
          openProjectModal(id, cmdkTrigger);
        }
      };
    });

    const actionItems = [
      {
        group: "Действия",
        label: "Переключить режим Neon Overdrive",
        sub: "усиление свечения и частиц",
        keywords: "overdrive neon glow режим неон",
        run: function () { toggleOverdrive(); }
      },
      {
        group: "Действия",
        label: "Скопировать Telegram (@artemhlbk)",
        sub: "буфер обмена",
        keywords: "telegram tg @artemhlbk контакт",
        run: function () { copyText("@artemhlbk", null); }
      },
      {
        group: "Действия",
        label: "Скопировать Email (efimenko2002@gmail.com)",
        sub: "буфер обмена",
        keywords: "email mail почта efimenko2002",
        run: function () { copyText("efimenko2002@gmail.com", null); }
      },
      {
        group: "Действия",
        label: "Открыть профиль GitHub (owl-builds)",
        sub: "новая вкладка",
        keywords: "github git owl-builds профиль",
        run: function () { window.open("https://github.com/owl-builds", "_blank", "noopener,noreferrer"); }
      },
      {
        group: "Навигация",
        label: "Перейти к Инженерному стеку",
        sub: "#stack",
        keywords: "stack стек технологии",
        run: function () {
          const sec = document.getElementById("stack");
          if (sec) { sec.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" }); }
        }
      },
      {
        group: "Навигация",
        label: "Перейти к Контактам",
        sub: "#contacts",
        keywords: "contacts контакты связь",
        run: function () {
          const sec = document.getElementById("contacts");
          if (sec) { sec.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" }); }
        }
      }
    ];

    const allCmdItems = projectItems.concat(actionItems);
    let filteredCmds = allCmdItems.slice();
    let selectedCmdIdx = 0;

    function renderCmdkList() {
      cmdkList.innerHTML = "";
      if (!filteredCmds.length) {
        const empty = document.createElement("div");
        empty.className = "cmdk-empty";
        empty.textContent = "Ничего не найдено";
        cmdkList.appendChild(empty);
        return;
      }

      let lastGroup = "";
      filteredCmds.forEach(function (item, idx) {
        if (item.group !== lastGroup) {
          lastGroup = item.group;
          const grp = document.createElement("div");
          grp.className = "cmdk-group-label";
          grp.textContent = lastGroup;
          cmdkList.appendChild(grp);
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmdk-item" + (idx === selectedCmdIdx ? " is-selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === selectedCmdIdx));

        const titleSpan = document.createElement("span");
        titleSpan.textContent = item.label;
        const subSpan = document.createElement("span");
        subSpan.className = "cmdk-item-sub";
        subSpan.textContent = item.sub;

        btn.appendChild(titleSpan);
        btn.appendChild(subSpan);
        btn.addEventListener("click", function () {
          closeCmdk();
          item.run();
        });
        btn.addEventListener("mousemove", function () {
          if (selectedCmdIdx !== idx) {
            selectedCmdIdx = idx;
            updateSelectedItemUI();
          }
        });
        cmdkList.appendChild(btn);
      });
    }

    function updateSelectedItemUI() {
      const els = cmdkList.querySelectorAll(".cmdk-item");
      els.forEach(function (el, idx) {
        const sel = idx === selectedCmdIdx;
        el.classList.toggle("is-selected", sel);
        el.setAttribute("aria-selected", String(sel));
        if (sel) {
          el.scrollIntoView({ block: "nearest" });
        }
      });
    }

    function openCmdk() {
      if (!cmdkModal.hidden) { return; }
      if (modal && !modal.hidden) { closeProjectModal(); }
      cmdkInput.value = "";
      filteredCmds = allCmdItems.slice();
      selectedCmdIdx = 0;
      renderCmdkList();

      cmdkModal.hidden = false;
      cmdkModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      window.requestAnimationFrame(function () {
        cmdkModal.classList.add("is-open");
        cmdkInput.focus();
      });
    }

    function closeCmdk() {
      if (cmdkModal.hidden) { return; }
      cmdkModal.classList.remove("is-open");
      cmdkModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      const done = function () { cmdkModal.hidden = true; };
      if (prefersReducedMotion) {
        done();
      } else {
        setTimeout(done, 160);
      }
    }

    cmdkInput.addEventListener("input", function () {
      const q = cmdkInput.value.trim().toLowerCase();
      filteredCmds = q
        ? allCmdItems.filter(function (it) { return it.keywords.indexOf(q) !== -1; })
        : allCmdItems.slice();
      selectedCmdIdx = 0;
      renderCmdkList();
    });

    cmdkInput.addEventListener("keydown", function (event) {
      if (!filteredCmds.length) { return; }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % filteredCmds.length;
        updateSelectedItemUI();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
        updateSelectedItemUI();
      } else if (event.key === "Enter") {
        event.preventDefault();
        const chosen = filteredCmds[selectedCmdIdx];
        if (chosen) {
          closeCmdk();
          chosen.run();
        }
      }
    });

    if (cmdkTrigger) {
      cmdkTrigger.addEventListener("click", openCmdk);
    }
    if (cmdkClose) {
      cmdkClose.addEventListener("click", closeCmdk);
    }
    cmdkModal.addEventListener("click", function (event) {
      if (event.target === cmdkModal) {
        closeCmdk();
      }
    });

    document.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (cmdkModal.hidden) {
          openCmdk();
        } else {
          closeCmdk();
        }
        return;
      }
      if (event.key === "Escape") {
        if (!cmdkModal.hidden) {
          closeCmdk();
        } else if (modal && !modal.hidden) {
          closeProjectModal();
        }
      }
    });
  } else {
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal && !modal.hidden) {
        closeProjectModal();
      }
    });
  }
})();
