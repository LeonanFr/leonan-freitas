import { POEMS, STORIES, SECRET_ARCHIVES } from "../data/works.js";
import { storage } from "./storage.js";
import { backgrounds } from "./backgrounds.js";
import { audioPlayer } from "./audio.js";
import { renderQuoteCardCanvas, downloadQuoteCard } from "./quoteCard.js";
import * as UI from "./ui.js";

const appView = document.getElementById("app-view");
const progressTrack = document.getElementById("reading-progress-track");
const progressBar = document.getElementById("reading-progress-bar");
const selectionPopover = document.getElementById("selection-popover");

const DEFAULT_META = {
  title: document.title || "Leonan Freitas",
  description:
    document
      .querySelector('meta[name="description"]')
      ?.getAttribute("content") || "",
};

const state = {
  route: "salao",
  activeStoryId: null,
  poemFilter: "Todos",
  poemViewMode: "deck",
  deckOrder: POEMS.map((p) => p.id),
  pendingQuote: { quote: "", source: "" },
  cardTheme: "wine",
  selectedSnippet: { quote: "", source: "" },
  universe: {
    tab: "degustacao",
    selectedSedeId: "sede-brasileira",
    placeFilter: "Todos",
    archiveSection: "todos",
    nodeKey: localStorage.getItem("limiar_initiation_node") || "start",
    stepCount: 1,
  },
};

function setMetaTag(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function syncDocumentMeta(story = null) {
  if (story) {
    const title = `${story.title} — Leonan Freitas`;
    const desc = story.excerpt || story.subtitle || DEFAULT_META.description;
    document.title = title;
    setMetaTag("name", "description", desc);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:type", "article");
    return;
  }

  document.title = DEFAULT_META.title;
  setMetaTag("name", "description", DEFAULT_META.description);
  setMetaTag("property", "og:title", DEFAULT_META.title);
  setMetaTag("property", "og:description", DEFAULT_META.description);
  setMetaTag("property", "og:type", "website");
}

function buildShareUrl(route, storyId = null) {
  const url = new URL(window.location.href);
  url.searchParams.delete("conto");
  if (route === "story-reader" && storyId) {
    url.hash = `#conto/${encodeURIComponent(storyId)}`;
  } else {
    url.hash = `#${route}`;
  }
  return url.toString();
}

function syncUrl(route, storyId = null, replace = false) {
  const targetUrl = buildShareUrl(route, storyId);
  if (window.location.href === targetUrl) return;
  if (replace) {
    window.history.replaceState({ route, storyId }, "", targetUrl);
  } else {
    window.history.pushState({ route, storyId }, "", targetUrl);
  }
}

function parseLocation() {
  const validRoutes = [
    "salao",
    "contos",
    "poemas",
    "obras",
    "universo",
    "arquivo",
    "caderno",
    "sobre",
  ];

  const params = new URLSearchParams(window.location.search);
  const queryStory = params.get("conto");
  if (queryStory) {
    const found = STORIES.find((s) => String(s.id) === String(queryStory));
    if (found) {
      return { route: "story-reader", storyId: found.id };
    }
  }

  const rawHash = window.location.hash.replace(/^#/, "");
  const [prefix, slug] = rawHash.split("/");

  if (prefix === "conto" && slug) {
    const decoded = decodeURIComponent(slug);
    const found = STORIES.find((s) => String(s.id) === decoded);
    if (found) {
      return { route: "story-reader", storyId: found.id };
    }
    return { route: "contos", storyId: null };
  }

  if (validRoutes.includes(prefix)) {
    return { route: prefix, storyId: null };
  }

  return { route: "salao", storyId: null };
}

function showToast(text) {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = text;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 280);
  }, 3400);
}

audioPlayer.setOnError(() => {
  showToast("Áudio indisponível no momento.");
  syncAudioUI("mute", "Mudo");
});

function syncAudioUI(activeKey, label) {
  document.querySelectorAll("[data-audio]").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.getAttribute("data-audio") === activeKey,
    );
  });
  const statusEl = document.getElementById("audio-status-text");
  const labelEl = document.getElementById("dock-current-label");
  const barsEl = document.getElementById("sound-bars");
  if (statusEl) statusEl.textContent = label;
  if (labelEl) labelEl.textContent = activeKey === "mute" ? "Ambiente" : label;
  if (barsEl) barsEl.classList.toggle("playing", activeKey !== "mute");
}

function syncBackgroundUI(mode) {
  document.querySelectorAll("[data-bg]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-bg") === mode);
  });
}

function updateBadges() {
  const saved = storage.get();
  const unlockedCount = SECRET_ARCHIVES.filter(
    (item) =>
      (item.requirement.specificWorkId &&
        saved.storiesCompleted.includes(item.requirement.specificWorkId)) ||
      (item.requirement.minWorksRead &&
        saved.worksRead.length >= item.requirement.minWorksRead),
  ).length;

  const archBadge = document.getElementById("nav-archive-badge");
  const notesBadge = document.getElementById("nav-notes-badge");
  if (archBadge)
    archBadge.textContent = `${unlockedCount}/${SECRET_ARCHIVES.length}`;
  if (notesBadge) notesBadge.textContent = String(saved.marginalia.length);
}

function setupScrollReveal() {
  const paras = document.querySelectorAll(".story-para");
  if (!paras.length) return;

  if (!("IntersectionObserver" in window)) {
    paras.forEach((p) => p.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
  );

  paras.forEach((p) => observer.observe(p));
}

function render() {
  hideSelectionPopover();
  const isUniverseSample =
    state.route === "universo" && state.universe.tab === "degustacao";
  progressTrack.classList.toggle(
    "visible",
    state.route === "story-reader" || isUniverseSample,
  );

  document.querySelectorAll(".nav-link").forEach((link) => {
    const r = link.getAttribute("data-route");
    const active =
      r === state.route ||
      (r === "contos" && state.route === "story-reader") ||
      (r === "obras" && state.route === "universo");
    link.classList.toggle("active", active);
  });

  if (state.route === "salao") {
    syncDocumentMeta(null);
    backgrounds.setMode("stars");
    syncBackgroundUI("stars");
    appView.innerHTML = UI.renderSalao();
  } else if (state.route === "contos") {
    syncDocumentMeta(null);
    backgrounds.setMode("stars");
    syncBackgroundUI("stars");
    appView.innerHTML = UI.renderContosList();
  } else if (state.route === "story-reader") {
    const story =
      STORIES.find((s) => String(s.id) === String(state.activeStoryId)) ||
      STORIES[0];
    state.activeStoryId = story.id;
    syncDocumentMeta(story);
    backgrounds.setMode(story.bgMode || "rain");
    syncBackgroundUI(story.bgMode || "rain");
    appView.innerHTML = UI.renderStoryReader(story.id);
    setupScrollReveal();
    updateReadingProgress();
  } else if (state.route === "poemas") {
    syncDocumentMeta(null);
    const topPoem = POEMS.find((p) => p.id === state.deckOrder[0]) || POEMS[0];
    backgrounds.setMode(topPoem.bgMode || "stars");
    syncBackgroundUI(topPoem.bgMode || "stars");
    appView.innerHTML = UI.renderPoemas({
      filter: state.poemFilter,
      viewMode: state.poemViewMode,
      deckOrder: state.deckOrder,
    });
  } else if (state.route === "obras") {
    syncDocumentMeta(null);
    backgrounds.setMode("embers");
    syncBackgroundUI("embers");
    appView.innerHTML = UI.renderObras();
  } else if (state.route === "universo") {
    syncDocumentMeta(null);
    backgrounds.setMode("embers");
    syncBackgroundUI("embers");
    appView.innerHTML = UI.renderUniverso(state.universe);
    if (state.universe.tab === "degustacao") {
      updateReadingProgress();
    }
  } else if (state.route === "arquivo") {
    syncDocumentMeta(null);
    backgrounds.setMode("nebula");
    syncBackgroundUI("nebula");
    appView.innerHTML = UI.renderArquivoPerdido();
  } else if (state.route === "caderno") {
    syncDocumentMeta(null);
    backgrounds.setMode("stars");
    syncBackgroundUI("stars");
    appView.innerHTML = UI.renderCaderno();
  } else if (state.route === "sobre") {
    syncDocumentMeta(null);
    backgrounds.setMode("stars");
    syncBackgroundUI("stars");
    appView.innerHTML = UI.renderSobreContato();
  }

  updateBadges();
}

function navigate(route, extra = {}) {
  state.route = route;
  if (extra.storyId) {
    state.activeStoryId = extra.storyId;
  } else if (route !== "story-reader") {
    state.activeStoryId = null;
  }

  if (!extra.skipHistory) {
    syncUrl(state.route, state.activeStoryId, Boolean(extra.replace));
  }

  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("menu-toggle");
  if (nav) nav.classList.remove("open");
  if (toggle) {
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateReadingProgress() {
  const isUniSample =
    state.route === "universo" && state.universe.tab === "degustacao";
  if (state.route !== "story-reader" && !isUniSample) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct =
    docHeight > 0
      ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
      : 100;
  progressBar.style.width = `${pct}%`;

  if (pct >= 88 && state.activeStoryId) {
    const prevStories = storage.get().storiesCompleted.length;
    const updated = storage.markWorkRead(state.activeStoryId, true);
    if (updated.storiesCompleted.length > prevStories) {
      updateBadges();
      showToast(
        "Conto concluído! Os bastidores dele foram liberados no Arquivo Perdido.",
      );
    }
  }
}

function hideSelectionPopover() {
  if (selectionPopover) selectionPopover.hidden = true;
}

function checkTextSelection() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) {
    hideSelectionPopover();
    return;
  }

  const text = sel.toString().trim();
  if (text.length < 8) {
    hideSelectionPopover();
    return;
  }

  const anchorEl =
    sel.anchorNode && sel.anchorNode.nodeType === 3
      ? sel.anchorNode.parentElement
      : sel.anchorNode;

  const proseContainer = anchorEl
    ? anchorEl.closest(".selectable-prose")
    : null;
  if (!proseContainer) {
    hideSelectionPopover();
    return;
  }

  const range = sel.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  if (!rect || (rect.width === 0 && rect.height === 0)) {
    hideSelectionPopover();
    return;
  }

  state.selectedSnippet = {
    quote: text,
    source:
      proseContainer.getAttribute("data-source-title") || "Leonan Freitas",
  };

  const left = Math.min(
    window.innerWidth - 130,
    Math.max(130, rect.left + rect.width / 2),
  );
  const top = Math.max(76, rect.top - 10);

  selectionPopover.style.left = `${left}px`;
  selectionPopover.style.top = `${top}px`;
  selectionPopover.hidden = false;
}

document.addEventListener("mouseup", () => setTimeout(checkTextSelection, 20));
document.addEventListener("touchend", () => setTimeout(checkTextSelection, 60));

function openQuoteModal(quote, source) {
  state.pendingQuote = { quote, source };
  document.getElementById("marginalia-note-input").value = "";
  document.getElementById("quote-modal").hidden = false;
  renderQuoteCardCanvas(quote, source, state.cardTheme);
}

function closeQuoteModal() {
  document.getElementById("quote-modal").hidden = true;
}

async function copyStoryLink(storyId) {
  const shareUrl = buildShareUrl("story-reader", storyId);
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("Link direto do conto copiado.");
  } catch {
    showToast(shareUrl);
  }
}

document.addEventListener("click", (e) => {
  if (e.target.closest("#menu-toggle")) {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    return;
  }

  if (e.target.closest("#btn-quote-selection")) {
    storage.addMarginalia(
      state.selectedSnippet.quote,
      state.selectedSnippet.source,
      "",
    );
    updateBadges();
    hideSelectionPopover();
    window.getSelection()?.removeAllRanges();
    showToast("Frase guardada no seu Caderno.");
    return;
  }

  if (e.target.closest("#btn-card-selection")) {
    const { quote, source } = state.selectedSnippet;
    hideSelectionPopover();
    window.getSelection()?.removeAllRanges();
    openQuoteModal(quote, source);
    return;
  }

  if (e.target.closest("#dock-toggle")) {
    const toggle = document.getElementById("dock-toggle");
    const panel = document.getElementById("dock-panel");
    const nextOpen = panel.hidden;
    panel.hidden = !nextOpen;
    toggle.setAttribute("aria-expanded", String(nextOpen));
    return;
  }

  const audioBtn = e.target.closest("[data-audio]");
  if (audioBtn) {
    const key = audioBtn.getAttribute("data-audio");
    audioPlayer.select(key, syncAudioUI);
    return;
  }

  const bgBtn = e.target.closest("[data-bg]");
  if (bgBtn) {
    const mode = bgBtn.getAttribute("data-bg");
    backgrounds.setMode(mode);
    syncBackgroundUI(mode);
    return;
  }

  const cardThemeBtn = e.target.closest("[data-card-theme]");
  if (cardThemeBtn) {
    state.cardTheme = cardThemeBtn.getAttribute("data-card-theme");
    document.querySelectorAll("[data-card-theme]").forEach((b) => {
      b.classList.toggle(
        "active",
        b.getAttribute("data-card-theme") === state.cardTheme,
      );
    });
    renderQuoteCardCanvas(
      state.pendingQuote.quote,
      state.pendingQuote.source,
      state.cardTheme,
    );
    return;
  }

  const routeEl = e.target.closest("[data-route]");
  if (routeEl) {
    e.preventDefault();
    navigate(routeEl.getAttribute("data-route"));
    return;
  }

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;

  const action = actionEl.getAttribute("data-action");

  if (action === "open-story") {
    navigate("story-reader", { storyId: actionEl.getAttribute("data-id") });
  } else if (action === "copy-story-link") {
    const storyId = actionEl.getAttribute("data-id") || state.activeStoryId;
    if (storyId) copyStoryLink(storyId);
  } else if (action === "set-surface") {
    storage.setReaderPrefs({ surface: actionEl.getAttribute("data-surface") });
    render();
  } else if (action === "set-width") {
    storage.setReaderPrefs({ width: actionEl.getAttribute("data-width") });
    render();
  } else if (action === "font-inc" || action === "font-dec") {
    const cur = storage.get().readerFontSize;
    const next =
      action === "font-inc"
        ? Math.min(1.42, cur + 0.08)
        : Math.max(0.95, cur - 0.08);
    storage.setReaderPrefs({ fontSize: Number(next.toFixed(2)) });
    render();
  } else if (action === "react-work") {
    storage.setReaction(
      actionEl.getAttribute("data-id"),
      actionEl.getAttribute("data-reaction"),
    );
    showToast("Impressão registrada.");
    render();
  } else if (action === "follow-connection") {
    const type = actionEl.getAttribute("data-conn-type");
    const id = actionEl.getAttribute("data-conn-id");
    if (type === "story") {
      navigate("story-reader", { storyId: id });
    } else {
      state.deckOrder = [id, ...state.deckOrder.filter((x) => x !== id)];
      state.poemFilter = "Todos";
      state.poemViewMode = "deck";
      navigate("poemas");
    }
  } else if (action === "filter-poems") {
    state.poemFilter = actionEl.getAttribute("data-filter");
    render();
  } else if (action === "poem-view-mode") {
    state.poemViewMode = actionEl.getAttribute("data-mode");
    render();
  } else if (action === "flip-top-card") {
    const topCard = document.querySelector('.stack-card[data-stack-pos="0"]');
    if (topCard) {
      topCard.classList.toggle("is-flipped");
      const poemId = topCard.getAttribute("data-poem-id");
      if (topCard.classList.contains("is-flipped") && poemId) {
        storage.markWorkRead(poemId, false);
        updateBadges();
      }
    }
  } else if (action === "shuffle-top-card") {
    const topCard = document.querySelector('.stack-card[data-stack-pos="0"]');
    if (!topCard) return;
    topCard.classList.add("is-shuffling");
    setTimeout(() => {
      const visibleIds = Array.from(
        document.querySelectorAll(".stack-card"),
      ).map((c) => c.getAttribute("data-poem-id"));
      if (visibleIds.length > 1) {
        const topId = visibleIds[0];
        state.deckOrder = [
          ...state.deckOrder.filter((id) => id !== topId),
          topId,
        ];
      }
      render();
    }, 340);
  } else if (action === "toggle-fav") {
    const added = storage.toggleFavorite(actionEl.getAttribute("data-id"));
    showToast(
      added ? "Adicionado à Minha Antologia." : "Removido da Minha Antologia.",
    );
    render();
  } else if (action === "open-quote") {
    openQuoteModal(
      actionEl.getAttribute("data-quote"),
      actionEl.getAttribute("data-source"),
    );
  } else if (action === "uni-tab") {
    state.universe.tab = actionEl.getAttribute("data-tab") || "degustacao";
    render();
  } else if (action === "uni-select-sede") {
    state.universe.selectedSedeId = actionEl.getAttribute("data-id");
    render();
    if (actionEl.getAttribute("data-scroll-atlas") === "true") {
      document
        .querySelector(".atlas-card")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } else if (action === "uni-filter-places") {
    state.universe.placeFilter =
      actionEl.getAttribute("data-filter") || "Todos";
    render();
  } else if (action === "uni-archive-section") {
    state.universe.archiveSection =
      actionEl.getAttribute("data-section") || "todos";
    render();
  } else if (action === "uni-init-choice") {
    const nextKey = actionEl.getAttribute("data-next");
    if (nextKey) {
      state.universe.nodeKey = nextKey;
      state.universe.stepCount += 1;
      try {
        localStorage.setItem("limiar_initiation_node", nextKey);
      } catch {}
      render();
      document
        .querySelector(".initiation-box")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  } else if (action === "uni-init-reset") {
    state.universe.nodeKey = "start";
    state.universe.stepCount = 1;
    try {
      localStorage.removeItem("limiar_initiation_node");
    } catch {}
    render();
  } else if (action === "delete-marginalia") {
    storage.removeMarginalia(actionEl.getAttribute("data-id"));
    showToast("Trecho removido.");
    render();
  }
});

document.getElementById("ambient-volume")?.addEventListener("input", (e) => {
  audioPlayer.setVolume(e.target.value);
});

document
  .getElementById("quote-modal-close")
  ?.addEventListener("click", closeQuoteModal);
document.getElementById("quote-modal")?.addEventListener("click", (e) => {
  if (e.target.id === "quote-modal") closeQuoteModal();
});

document
  .getElementById("btn-save-marginalia")
  ?.addEventListener("click", () => {
    const note = document.getElementById("marginalia-note-input").value;
    storage.addMarginalia(
      state.pendingQuote.quote,
      state.pendingQuote.source,
      note,
    );
    updateBadges();
    closeQuoteModal();
    showToast("Trecho guardado no Caderno.");
  });

document.getElementById("btn-download-card")?.addEventListener("click", () => {
  downloadQuoteCard(
    state.pendingQuote.quote,
    state.pendingQuote.source,
    state.cardTheme,
  );
  showToast("Cartão PNG baixado.");
});

window.addEventListener("scroll", updateReadingProgress, { passive: true });

window.addEventListener("popstate", () => {
  const parsed = parseLocation();
  state.route = parsed.route;
  state.activeStoryId = parsed.storyId;
  render();
});

window.addEventListener("hashchange", () => {
  const parsed = parseLocation();
  state.route = parsed.route;
  state.activeStoryId = parsed.storyId;
  render();
});

const initialLocation = parseLocation();
state.route = initialLocation.route;
state.activeStoryId = initialLocation.storyId;
syncUrl(state.route, state.activeStoryId, true);
render();
