const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = [...document.querySelectorAll(".mobile-nav a")];
const navLinks = [...document.querySelectorAll("[data-nav]")];
const progressBar = document.querySelector("#reading-progress-bar");
const sections = [...document.querySelectorAll("[data-section]")];
const revealItems = [...document.querySelectorAll(".reveal")];
const tagline = document.querySelector("#tagline-words");
const legalDialog = document.querySelector("#legal-dialog");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

function polishChinesePunctuation() {
  const root = document.body;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!/[，。]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (node.parentElement.closest("script, style, noscript")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];

  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    let offset = 0;

    for (const match of node.nodeValue.matchAll(/[，。]/g)) {
      if (match.index > offset) {
        fragment.append(node.nodeValue.slice(offset, match.index));
      }

      const punctuation = document.createElement("span");
      punctuation.className = "cjk-punct";
      punctuation.textContent = match[0];
      fragment.append(punctuation);
      offset = match.index + match[0].length;
    }

    if (offset < node.nodeValue.length) {
      fragment.append(node.nodeValue.slice(offset));
    }

    node.parentNode.replaceChild(fragment, node);
  });
}

polishChinesePunctuation();

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "關閉章節選單" : "開啟章節選單",
  );
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.width = `${Math.min(progress, 1) * 100}%`;
}

let progressFrame = null;

window.addEventListener(
  "scroll",
  () => {
    if (progressFrame !== null) return;
    progressFrame = window.requestAnimationFrame(() => {
      updateProgress();
      progressFrame = null;
    });
  },
  { passive: true },
);

updateProgress();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -8% 0px",
  },
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.section;
      navLinks.forEach((link) => {
        const isCurrent = link.dataset.nav === id;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  {
    threshold: 0,
    rootMargin: "-35% 0px -55% 0px",
  },
);

sections.forEach((section) => sectionObserver.observe(section));

function splitTagline() {
  if (!tagline || tagline.dataset.split === "true") return;
  const lines = [...tagline.querySelectorAll("span")];
  const words = [];

  lines.forEach((line) => {
    const text = line.textContent.trim();
    const chars = [...text];
    line.textContent = "";
    chars.forEach((char) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = char;
      line.appendChild(span);
      words.push(span);
    });
  });

  tagline.dataset.split = "true";
}

splitTagline();

if (tagline && !prefersReducedMotion.matches) {
  const words = [...tagline.querySelectorAll(".word")];
  const taglineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        words.forEach((word, index) => {
          window.setTimeout(() => word.classList.add("visible"), index * 36);
        });
        taglineObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.35,
    },
  );

  taglineObserver.observe(tagline);
}

document.querySelectorAll("[data-dialog-open]").forEach((button) => {
  button.addEventListener("click", () => {
    legalDialog.showModal();
  });
});

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => {
    legalDialog.close();
  });
});

legalDialog.addEventListener("click", (event) => {
  if (event.target !== legalDialog) return;
  const rect = legalDialog.getBoundingClientRect();
  const clickedInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!clickedInside) legalDialog.close();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && mobileMenu.classList.contains("open")) {
    setMenu(false);
  }
  updateProgress();
});
