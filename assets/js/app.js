(() => {
  "use strict";

  function setupNavigation() {
    const menu = document.querySelector(".mobile-menu");
    const nav = document.querySelector("#primary-nav");
    const header = menu?.closest(".site-header");
    if (!header || !nav) return;

    const isOpen = () => menu.getAttribute("aria-expanded") === "true";
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }

    menu.addEventListener("click", () => setOpen(!isOpen()));
    nav.addEventListener("click", (event) => {
      if (isOpen() && event.target.closest("a")) {
        setOpen(false);
        menu.focus();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        menu.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (isOpen() && !header.contains(event.target)) {
        const needsFocus = nav.contains(document.activeElement);
        setOpen(false);
        if (needsFocus) menu.focus();
      }
    });
    document.addEventListener("focusin", (event) => {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });
    window.addEventListener("resize", () => {
      if (isOpen() && !menu.getClientRects().length) setOpen(false);
    });
  }

  function hashId() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch {
      return "";
    }
  }

  function setupTabs(list, selector, onSelect = () => {}) {
    if (!list) return;
    const tabs = [...list.querySelectorAll(selector)];
    const panels = tabs.map((tab) => {
      const href = tab.getAttribute("href");
      return href?.startsWith("#") ? document.getElementById(href.slice(1)) : null;
    });
    if (!tabs.length || panels.some((panel) => !panel)) return;

    let selected = -1;
    // Match the career strip's CSS breakpoint without forcing layout on startup.
    const compact = list.matches(".role-tabs") ? matchMedia("(max-width: 41rem)") : null;
    let vertical = false;
    list.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
    });

    function setOrientation() {
      vertical = Boolean(compact && !compact.matches);
      list.setAttribute("aria-orientation", vertical ? "vertical" : "horizontal");
      revealSelectedTab();
    }

    function isScrollable() {
      return compact?.matches === true;
    }

    function revealSelectedTab() {
      if (selected < 0 || !isScrollable()) return;
      if (selected === 0) {
        list.scrollLeft = 0;
        return;
      }
      const bounds = list.getBoundingClientRect();
      const tab = tabs[selected].getBoundingClientRect();
      const left = bounds.left + list.clientLeft;
      const right = left + list.clientWidth;
      if (tab.left < left) list.scrollLeft -= Math.ceil(left - tab.left);
      else if (tab.right > right) list.scrollLeft += Math.ceil(tab.right - right);
    }

    function select(index, { focus = false, source = "sync" } = {}) {
      if (index < 0 || index >= tabs.length) return;
      const initialFirstTab = selected === -1 && index === 0;
      if (index !== selected) {
        selected = index;
        tabs.forEach((tab, i) => {
          const active = i === index;
          tab.classList.toggle("selected", active);
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
          panels[i].hidden = !active;
        });
      }
      if (focus) tabs[index].focus({ preventScroll: isScrollable() });
      if (!initialFirstTab) revealSelectedTab();
      onSelect(tabs[index], index, tabs.length, source);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        select(index, { focus: true, source: "activate" });
      });
      tab.addEventListener("keydown", (event) => {
        let target;
        if (event.key === (vertical ? "ArrowDown" : "ArrowRight")) {
          target = (index + 1) % tabs.length;
        }
        if (event.key === (vertical ? "ArrowUp" : "ArrowLeft")) {
          target = (index - 1 + tabs.length) % tabs.length;
        }
        if (event.key === "Home") target = 0;
        if (event.key === "End") target = tabs.length - 1;
        if (event.key === " ") target = index;
        if (target === undefined) return;
        event.preventDefault();
        select(target, { focus: true, source: event.key === " " ? "activate" : "keyboard" });
      });
    });

    setOrientation();
    if (compact) window.addEventListener("resize", setOrientation);
    return { tabs, panels, select };
  }

  function setupCareer() {
    const previous = document.querySelector("[data-role-prev]");
    const next = document.querySelector("[data-role-next]");
    const position = document.querySelector("#role-position");
    let activeIndex = 0;

    const career = setupTabs(document.querySelector(".role-tabs"), "[data-role]", (tab, index, total, source) => {
      activeIndex = index;
      const focusedPager = document.activeElement;
      if (previous) previous.disabled = index === 0;
      if (next) next.disabled = index === total - 1;
      if ((focusedPager === previous || focusedPager === next) && focusedPager?.disabled) {
        const otherPager = focusedPager === previous ? next : previous;
        (otherPager?.disabled === false ? otherPager : tab).focus({ preventScroll: true });
      }
      if (position) position.textContent = `Role ${index + 1} of ${total}`;

      if (source !== "sync" && hashId() !== tab.dataset.role) {
        const hash = `#${encodeURIComponent(tab.dataset.role)}`;
        if (source === "keyboard") history.replaceState(history.state, "", hash);
        else history.pushState(history.state, "", hash);
      }
    });
    if (!career) return;

    function syncHash(initial = false) {
      const id = hashId();
      const index = career.tabs.findIndex((tab, i) =>
        id === tab.dataset.role || id === career.panels[i].id,
      );
      if (index >= 0) career.select(index);
      else if (initial || !id) career.select(0);
    }

    syncHash(true);
    window.addEventListener("hashchange", () => syncHash());
    previous?.addEventListener("click", () => career.select(activeIndex - 1, { source: "activate" }));
    next?.addEventListener("click", () => career.select(activeIndex + 1, { source: "activate" }));
  }

  function setupArchitecture() {
    for (const figure of document.querySelectorAll("[data-architecture]")) {
      const list = figure.querySelector("[data-architecture-tabs]");
      const architecture = setupTabs(list, "[data-architecture-tab]");
      if (!architecture) continue;
      function syncHash(initial = false) {
        const index = architecture.panels.findIndex((panel) => panel.id === hashId());
        if (index >= 0) architecture.select(index);
        else if (initial) architecture.select(0);
      }
      syncHash(true);
      window.addEventListener("hashchange", () => syncHash());
    }
  }

  function revealProject() {
    const target = document.getElementById(hashId());
    const project = target?.closest(".project-card");
    const details = target?.closest("details") || project?.querySelector(".project-details");
    if (details) details.open = true;
  }

  function setupTerminal() {
    const dialog = document.querySelector("#terminal-dialog");
    const input = document.querySelector("#terminal-input");
    const output = document.querySelector("#terminal-output");
    const form = document.querySelector("#terminal-form");
    const launchers = document.querySelectorAll("[data-open-terminal]");
    if (!launchers.length) return;
    if (!input || !output || !form || typeof dialog?.showModal !== "function") {
      for (const launcher of launchers) launcher.hidden = true;
      return;
    }

    let opener;
    for (const launcher of launchers) {
      launcher.addEventListener("click", () => {
        opener = launcher;
        dialog.showModal();
        input.focus();
      });
    }
    dialog.querySelector("[data-close-terminal]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom
      ) dialog.close();
    });
    dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

    const commands = {
      about: {
        summary: "Kevin Dsouza\nSenior Application Security Engineer and Vice President at Citi.\nSecure code review, API security, penetration testing, and DevSecOps.",
        link: ["/about.html", "Read Kevin's profile"],
      },
      skills: {
        summary: "Application security: Threat modeling, secure code review, web and API security, risk prioritization\nAI security: AI security tooling and LLM application security\nDevSecOps: Burp Suite, Semgrep, Checkmarx, Snyk, Jenkins\nEngineering: Java / Spring, Python, Node.js, Bash, PowerShell\nGIAC certifications: GAIPS, GWEB, GWAPT\nGAIPS badge: https://www.credly.com/badges/3f108892-73cf-44f4-a2f4-f4421c11cd26\nVerify all three GIAC credentials on the About page.",
        link: ["/about.html#skills", "Explore security skills"],
      },
      projects: {
        summary: "SAGE / Open-source security scanner / Security pipelines / Burp Suite tooling / Network and wireless research / Job portal",
        link: ["/projects.html", "Browse security projects"],
      },
      experience: {
        summary: "Citi: Vice President and Assistant Vice President (Feb 2023–Present)\nNetBrain: Application Security Engineer Co-op (Jan–Aug 2022)\nNortheastern: Security research capstone (Sep–Dec 2022) and graduate teaching (Jun 2021–Dec 2022)\nScoutflo: Security Intern (Jun 2018–Apr 2020)",
        link: ["/experience.html", "Explore the experience timeline"],
      },
      research: {
        summary: "Technical reports on open-source security scanning, network traffic analysis, and wireless security.",
        link: ["/blogs.html", "Read the security research"],
      },
      resume: {
        summary: "Open Kevin's resume as a PDF.",
        link: ["/assets/files/kevin-dsouza-resume.pdf", "Open resume (PDF)"],
      },
      contact: {
        summary: "Find Kevin's email, LinkedIn, and GitHub.",
        link: ["#contact", "View contact links"],
      },
      help: {
        summary: "about       Profile\nskills      Security skills\nprojects    Project collection\nexperience  Career timeline\nresearch    Technical reports\nresume      Resume PDF\ncontact     Contact links\nclear       Clear terminal output\nhelp        Available commands\n\nUse Up and Down to recall commands.",
      },
    };
    const historyItems = [];
    let historyIndex = 0;
    let draft = "";

    function message(text) {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    }

    function run(value) {
      const entry = value.trim().slice(0, 200);
      if (!entry) return;
      historyItems.push(entry);
      if (historyItems.length > 50) historyItems.shift();
      historyIndex = historyItems.length;
      draft = "";
      input.value = "";

      const command = entry.toLowerCase();
      if (command === "clear") output.replaceChildren();
      else {
        const response = Object.hasOwn(commands, command) ? commands[command] : undefined;
        const echo = message(`guest $ ${entry}`);
        echo.className = "terminal-echo";
        echo.setAttribute("aria-hidden", "true");
        output.append(echo, message(response?.summary || "Unknown command. Enter help to see available commands."));
        if (response?.link) {
          const [href, label] = response.link;
          const paragraph = document.createElement("p");
          const anchor = document.createElement("a");
          anchor.href = href;
          anchor.textContent = label;
          if (href.startsWith("#")) {
            anchor.addEventListener("click", () => {
              dialog.close();
              // The link's fragment is navigated after the click event.
              requestAnimationFrame(() => document.getElementById(href.slice(1))?.focus({ preventScroll: true }));
            });
          }
          paragraph.append(anchor);
          output.append(paragraph);
        }
      }

      while (output.children.length > 100) output.firstElementChild.remove();
      output.scrollTop = output.scrollHeight;
      input.focus();
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      run(input.value);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      if (!historyItems.length) return;
      event.preventDefault();
      if (historyIndex === historyItems.length) draft = input.value;
      const direction = event.key === "ArrowUp" ? -1 : 1;
      historyIndex = Math.max(0, Math.min(historyItems.length, historyIndex + direction));
      input.value = historyItems[historyIndex] ?? draft;
    });
  }

  document.documentElement.classList.add("js");
  setupNavigation();
  setupCareer();
  setupArchitecture();
  revealProject();
  window.addEventListener("hashchange", revealProject);
  setupTerminal();
})();
