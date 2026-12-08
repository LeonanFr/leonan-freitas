const STORAGE_KEY = "leonan_gabinete_v2";

const defaultState = {
  worksRead: [],
  storiesCompleted: [],
  favorites: [],
  marginalia: [],
  reactions: {},
  readerSurface: "wine",
  readerFontSize: 1.12,
  readerWidth: "medium" // 'narrow' | 'medium' | 'wide'
};

export const storage = {
  get() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  },

  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignora erro de quota
    }
  },

  markWorkRead(id, isStory = false) {
    const s = this.get();
    if (!s.worksRead.includes(id)) {
      s.worksRead.push(id);
    }
    if (isStory && !s.storiesCompleted.includes(id)) {
      s.storiesCompleted.push(id);
    }
    this.save(s);
    return s;
  },

  toggleFavorite(id) {
    const s = this.get();
    const idx = s.favorites.indexOf(id);
    if (idx >= 0) {
      s.favorites.splice(idx, 1);
    } else {
      s.favorites.push(id);
    }
    this.save(s);
    return s.favorites.includes(id);
  },

  isFavorite(id) {
    return this.get().favorites.includes(id);
  },

  addMarginalia(quote, sourceTitle, note) {
    const s = this.get();
    s.marginalia.unshift({
      id: "m_" + Date.now(),
      quote: quote.trim(),
      sourceTitle,
      note: (note || "").trim(),
      createdAt: new Date().toLocaleDateString("pt-BR")
    });
    this.save(s);
    return s.marginalia;
  },

  removeMarginalia(id) {
    const s = this.get();
    s.marginalia = s.marginalia.filter((item) => item.id !== id);
    this.save(s);
    return s.marginalia;
  },

  setReaction(workId, reaction) {
    const s = this.get();
    if (s.reactions[workId] === reaction) {
      delete s.reactions[workId];
    } else {
      s.reactions[workId] = reaction;
    }
    this.save(s);
    return s.reactions[workId] || null;
  },

  setReaderPrefs({ surface, fontSize, width }) {
    const s = this.get();
    if (surface) s.readerSurface = surface;
    if (fontSize) s.readerFontSize = fontSize;
    if (width) s.readerWidth = width;
    this.save(s);
  }
};
