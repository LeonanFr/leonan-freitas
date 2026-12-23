import {
  UNIVERSE_META,
  BOOK_SAMPLE,
  ATLAS_SEDES,
  WORLD_PLACES,
  ARCHIVE_TIMELINE,
  ARCHIVE_BESTIARY,
  ARCHIVE_GLOSSARY,
  ARCHIVE_RELICS,
  INITIATION_NODES,
} from "../data/universe.js";
import {
  AUTHOR_PROFILE,
  PUBLISHED_BOOK,
  UNIVERSES,
  POEMS,
  STORIES,
  SECRET_ARCHIVES,
} from "../data/works.js";
import { storage } from "./storage.js";

function estimateReadTime(paragraphs) {
  const words = paragraphs.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatStoryParagraph(str) {
  const content = str.replace(/^<noindent>/, "").replace(/<\/noindent>$/, "");

  return escapeHtml(content)
    .replace(/&lt;em&gt;/g, "<em>")
    .replace(/&lt;\/em&gt;/g, "</em>")
    .replace(/&lt;br\s*\/?&gt;/g, "<br />");
}

export function renderSalao() {
  const state = storage.get();
  return `
    <section class="home-hero">
      <span class="eyebrow">Autor &middot; Fantasia, Drama &amp; Poesia</span>
      <h1>${escapeHtml(AUTHOR_PROFILE.name)}:<br><em>tecendo histórias além do real</em></h1>
      <p class="home-lead">${escapeHtml(AUTHOR_PROFILE.manifesto)}</p>
      <div class="home-actions">
        <button type="button" class="btn btn-primary" data-route="contos">Ler Contos</button>
        <button type="button" class="btn btn-outline" data-route="poemas">Explorar Poemas</button>
        <button type="button" class="btn btn-outline" data-route="obras">A Profecia do Herdeiro</button>
      </div>
    </section>

    <section class="home-grid" aria-label="Seções do site">
      <article class="home-card">
        <div>
          <span class="home-card-kicker">Narrativas</span>
          <h2>Contos</h2>
          <p>Histórias que partem do cotidiano, da memória e das pequenas rupturas que mudam a maneira de olhar um dia.</p>
        </div>
        <a href="#contos" data-route="contos" class="home-card-link">Ler ${STORIES.length} contos &rarr;</a>
      </article>

      <article class="home-card">
        <div>
          <span class="home-card-kicker">Antologia</span>
          <h2>Poemas</h2>
          <p>Sonetos, canções e versos livres, entre formas fixas, experimentações e diferentes maneiras de dizer.</p>
        </div>
        <a href="#poemas" data-route="poemas" class="home-card-link">Abrir ${POEMS.length} poemas &rarr;</a>
      </article>

      <article class="home-card">
        <div>
          <span class="home-card-kicker">Obra Publicada</span>
          <h2>Livros &amp; Universos</h2>
          <p>Conheça A Profecia do Herdeiro, leia as impressões de quem já acompanhou a história e explore outros mundos em desenvolvimento.</p>
        </div>
        <a href="#obras" data-route="obras" class="home-card-link">Ver livro e universos &rarr;</a>
      </article>

      <article class="home-card">
        <div>
          <span class="home-card-kicker">Conteúdo Extra</span>
          <h2>Arquivo Perdido</h2>
          <p>Notas de leitura, fragmentos e conteúdos complementares ligados às obras (${state.worksRead.length} textos lidos).</p>
        </div>
        <a href="#arquivo" data-route="arquivo" class="home-card-link">Abrir arquivo &rarr;</a>
      </article>
    </section>
  `;
}

export function renderContosList() {
  const state = storage.get();
  return `
    <section>
      <span class="eyebrow">Narrativas</span>
      <h1 class="page-title">Contos</h1>
      <p class="page-desc">
        Algumas histórias começam muito antes da primeira palavra,<br>outras continuam depois da última.
        <br>Aqui, deixo algumas delas.
      </p>

      <div class="stories-grid">
        ${STORIES.map((story) => {
          const readTime = estimateReadTime(story.paragraphs);
          const isRead = state.storiesCompleted.includes(story.id);
          return `
            <article class="story-card">
              <div>
                <div class="story-meta">
                  <span>~${readTime} min de leitura</span>
                  ${isRead ? `<span class="badge-pill done">Lido</span>` : `<span class="badge-pill">Não lido</span>`}
                </div>
                <h2>${escapeHtml(story.title)}</h2>
                <p class="story-subtitle">${escapeHtml(story.subtitle)}</p>
                <p class="story-excerpt">"${escapeHtml(story.excerpt)}"</p>
              </div>

              <div style="display:flex; flex-direction:column; gap:0.9rem;">
                ${story.contentWarning ? `<div class="story-note-box">${escapeHtml(story.contentWarning)}</div>` : ""}
                <div>
                  <button type="button" class="btn btn-primary" data-action="open-story" data-id="${story.id}">
                    Ler conto &rarr;
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function hasNoIndentTag(str) {
  return str.startsWith("<noindent>");
}

export function renderStoryReader(storyId) {
  const story = STORIES.find((s) => s.id === storyId);
  if (!story) return renderContosList();

  const state = storage.get();
  const readTime = estimateReadTime(story.paragraphs);
  const currentReaction = state.reactions[story.id] || "";

  const widthMap = {
    narrow: "58ch",
    medium: "72ch",
    wide: "92%",
  };
  const wrapperMap = {
    narrow: "780px",
    medium: "940px",
    wide: "100%",
  };
  const wrapperMaxWidth = wrapperMap[state.readerWidth] || "940px";
  const proseMaxWidth = widthMap[state.readerWidth] || "72ch";

  return `
    <section class="reader-wrapper"
      data-reader-surface="${state.readerSurface}"
      data-reader-width="${state.readerWidth}"
      style="max-width: ${wrapperMaxWidth}; --reader-font-size: ${state.readerFontSize}rem; --reader-max-width: ${proseMaxWidth};">
      <div class="reader-toolbar">
        <button type="button" class="btn btn-outline btn-sm" style="color:inherit; border-color:var(--reader-border);" data-route="contos">
          &larr; Contos
        </button>
        <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" style="color:inherit; border-color:var(--reader-border);" data-route="contos">
            &larr; Contos
          </button>
          <button type="button" class="btn btn-outline btn-sm" style="color:inherit; border-color:var(--reader-border);" data-action="copy-story-link" data-id="${story.id}">
            Copiar link
          </button>
        </div>

        <div class="reader-control-groups">
          <!-- Superfície -->
          <div class="ctrl-group" role="group" aria-label="Cor de fundo">
            <button type="button" class="ctrl-btn ${state.readerSurface === "wine" ? "active" : ""}" data-action="set-surface" data-surface="wine">Vinho</button>
            <button type="button" class="ctrl-btn ${state.readerSurface === "paper" ? "active" : ""}" data-action="set-surface" data-surface="paper">Papel</button>
            <button type="button" class="ctrl-btn ${state.readerSurface === "ebony" ? "active" : ""}" data-action="set-surface" data-surface="ebony">Ébano</button>
          </div>

          <!-- Largura horizontal -->
          <div class="ctrl-group" role="group" aria-label="Largura do texto">
            <button type="button" class="ctrl-btn ${state.readerWidth === "narrow" ? "active" : ""}" data-action="set-width" data-width="narrow">Estreita</button>
            <button type="button" class="ctrl-btn ${state.readerWidth === "medium" ? "active" : ""}" data-action="set-width" data-width="medium">Média</button>
            <button type="button" class="ctrl-btn ${state.readerWidth === "wide" ? "active" : ""}" data-action="set-width" data-width="wide">Ampla</button>
          </div>

          <!-- Fonte -->
          <div class="ctrl-group" role="group" aria-label="Tamanho da letra">
            <button type="button" class="ctrl-btn" data-action="font-dec" title="Diminuir fonte">A-</button>
            <button type="button" class="ctrl-btn" data-action="font-inc" title="Aumentar fonte">A+</button>
          </div>
        </div>
      </div>

      <header class="reader-head">
        <span class="eyebrow">~${readTime} min de leitura &middot; Selecione qualquer frase para criar um cartão</span>
        <h1>${escapeHtml(story.title)}</h1>
        <p>${escapeHtml(story.subtitle)}</p>
      </header>

      <div class="reader-body selectable-prose" id="reader-prose-body" data-source-title="${escapeHtml(story.title)}">
        ${story.paragraphs
          .map(
            (p, idx) => `
            <p class="story-para ${hasNoIndentTag(p) ? "story-para-no-indent" : ""}" data-story-id="${story.id}" data-para-index="${idx}">            ${formatStoryParagraph(p)}
            <button type="button" class="para-action-btn"
              title="Guardar parágrafo ou gerar cartão PNG"
              data-action="open-quote"
              data-quote="${escapeHtml(p.replace(/^<noindent>/, "").replace(/<\/noindent>$/, ""))}"
              data-source="${formatStoryParagraph(story.title)}">&#10078;</button>
          </p>
        `,
          )
          .join("")}
      </div>

      <div class="reader-footer-box">
        <span class="eyebrow">Fim da leitura</span>
        <h3 style="font-family:var(--font-display); font-size:1.55rem; font-weight:500;">O que ficou depois da última linha?</h3>

        <div class="reaction-row">
          <button type="button" class="reaction-btn ${currentReaction === "silencio" ? "active" : ""}"
            data-action="react-work" data-id="${story.id}" data-reaction="silencio">Silêncio</button>
          <button type="button" class="reaction-btn ${currentReaction === "arrepio" ? "active" : ""}"
            data-action="react-work" data-id="${story.id}" data-reaction="arrepio">Arrepio</button>
          <button type="button" class="reaction-btn ${currentReaction === "pertencimento" ? "active" : ""}"
            data-action="react-work" data-id="${story.id}" data-reaction="pertencimento">Pertencimento</button>
        </div>

        <h4 style="font-family:var(--font-display); font-size:1.25rem; font-weight:500;">Continuar lendo</h4>
        <div class="next-links-grid">
          <button type="button" class="next-link-card"
            data-action="follow-connection"
            data-conn-type="${story.connections.sameMood.type}"
            data-conn-id="${story.connections.sameMood.id}">
            <span>Mesma atmosfera</span>
            <strong>${escapeHtml(story.connections.sameMood.label)} &rarr;</strong>
          </button>

          <button type="button" class="next-link-card"
            data-action="follow-connection"
            data-conn-type="${story.connections.contrast.type}"
            data-conn-id="${story.connections.contrast.id}">
            <span>Por contraste</span>
            <strong>${escapeHtml(story.connections.contrast.label)} &rarr;</strong>
          </button>
        </div>
      </div>
    </section>
  `;
}

export function renderPoemas({
  filter = "Todos",
  viewMode = "deck",
  deckOrder = null,
}) {
  const forms = [
    "Todos",
    ...new Set(POEMS.map((p) => p.form)),
    "Minha Antologia",
  ];
  const favs = storage.get().favorites;

  const baseFiltered = POEMS.filter((p) => {
    if (filter === "Todos") return true;
    if (filter === "Minha Antologia") return favs.includes(p.id);
    return p.form === filter;
  });

  // Mantém a ordem do baralho mas calcula o índice real (1 de N, 2 de N...) sem travar em 1/6
  let ordered = baseFiltered;
  if (deckOrder && deckOrder.length) {
    ordered = deckOrder
      .map((id) => baseFiltered.find((p) => p.id === id))
      .filter(Boolean);
  }

  const topPoem = ordered[0] || null;
  const currentCardPosition = topPoem
    ? baseFiltered.findIndex((p) => p.id === topPoem.id) + 1
    : 0;

  return `
    <section>
      <span class="eyebrow">Poesia</span>
      <h1 class="page-title">Poemas</h1>
      <p class="page-desc">
        Algumas coisas não precisam de uma história inteira. Às vezes, bastam alguns versos.
      </p>

      <div class="poetry-toolbar">
        <div class="pill-group" role="group" aria-label="Filtrar por forma">
          ${forms
            .map(
              (f) => `
            <button type="button" class="filter-pill ${filter === f ? "active" : ""}" data-action="filter-poems" data-filter="${f}">
              ${f}${f === "Minha Antologia" ? ` (${favs.length})` : ""}
            </button>
          `,
            )
            .join("")}
        </div>

        <div class="pill-group" role="group" aria-label="Modo de exibição">
          <button type="button" class="filter-pill ${viewMode === "deck" ? "active" : ""}" data-action="poem-view-mode" data-mode="deck">
            Baralho
          </button>
          <button type="button" class="filter-pill ${viewMode === "grid" ? "active" : ""}" data-action="poem-view-mode" data-mode="grid">
            Estante
          </button>
        </div>
      </div>

      ${
        ordered.length === 0
          ? `<div class="home-card" style="text-align:center; max-width:480px; margin:2rem auto;">
               <p>Nenhum poema nesta seleção. Marque os poemas que gostar com &#9733; para reuni-los aqui.</p>
             </div>`
          : viewMode === "deck"
            ? renderPoemDeck(ordered, currentCardPosition, baseFiltered.length)
            : renderPoemGrid(ordered)
      }
    </section>
  `;
}

function renderPoemDeck(poems, currentPosition, totalCount) {
  return `
    <div class="deck-stage">
      <div class="deck-counter-pill">Carta ${currentPosition} de ${totalCount}</div>

      <div class="card-stack-wrapper" id="card-stack-wrapper">
        ${poems
          .map((poem, index) => {
            const pos = index < 3 ? String(index) : "hidden";
            const isFav = storage.isFavorite(poem.id);
            return `
              <article class="stack-card" data-stack-pos="${pos}" data-poem-id="${poem.id}">
                <!-- Verso da Carta -->
                <div class="card-face card-back" data-action="flip-top-card">
                  <div class="card-back-inner">
                    <span class="card-back-form">${escapeHtml(poem.form)}</span>
                    <div>
                      <h2 class="card-back-title">${escapeHtml(poem.title)}</h2>
                      <p style="font-size:0.86rem; color:var(--text-muted); margin-top:0.65rem; font-style:italic;">
                        ${escapeHtml(poem.note)}
                      </p>
                    </div>
                    <span class="card-back-hint">Toque para ler</span>
                  </div>
                </div>

                <!-- Frente da Carta (Hierarquia vertical limpa) -->
                <div class="card-face card-front">
                  <div class="card-front-header">
                    <h3>${escapeHtml(poem.title)}</h3>
                    <span class="card-front-form-tag">${escapeHtml(poem.form)}</span>
                  </div>

                  <div class="card-front-poem selectable-prose" data-source-title="${escapeHtml(poem.title)}">${escapeHtml(poem.stanzas)}</div>

                  <div class="card-front-footer">
                    <div style="display:flex; gap:0.4rem;">
                      <button type="button" class="icon-circle-btn ${isFav ? "active" : ""}"
                        style="color:#211815; border-color:rgba(33,24,21,0.25);"
                        data-action="toggle-fav" data-id="${poem.id}" title="Favoritar poema">
                        ${isFav ? "&#9733;" : "&#9734;"}
                      </button>
                      <button type="button" class="icon-circle-btn"
                        style="color:#211815; border-color:rgba(33,24,21,0.25);"
                        data-action="open-quote"
                        data-quote="${escapeHtml(poem.stanzas)}"
                        data-source="${escapeHtml(poem.title)}"
                        title="Guardar ou baixar cartão PNG">
                        &#10078;
                      </button>
                    </div>

                    <button type="button" class="btn btn-primary btn-sm" data-action="shuffle-top-card">
                      Próxima carta &rarr;
                    </button>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>

      <div class="deck-controls">
        <button type="button" class="btn btn-outline btn-sm" data-action="flip-top-card">Virar carta</button>
        <button type="button" class="btn btn-outline btn-sm" data-action="shuffle-top-card">Passar para o fundo &rarr;</button>
      </div>
    </div>
  `;
}

function renderPoemGrid(poems) {
  return `
    <div class="poetry-shelf-grid">
      ${poems
        .map((poem) => {
          const isFav = storage.isFavorite(poem.id);
          return `
            <article class="poem-tile">
              <div>
                <div class="poem-tile-head">
                  <div>
                    <h3 class="poem-tile-title">${escapeHtml(poem.title)}</h3>
                    <span class="poem-form-badge">${escapeHtml(poem.form)}</span>
                  </div>
                  <div class="poem-tile-actions">
                    <button type="button" class="icon-circle-btn ${isFav ? "active" : ""}"
                      data-action="toggle-fav" data-id="${poem.id}" title="Favoritar poema">
                      ${isFav ? "&#9733;" : "&#9734;"}
                    </button>
                    <button type="button" class="icon-circle-btn"
                      data-action="open-quote"
                      data-quote="${escapeHtml(poem.stanzas)}"
                      data-source="${escapeHtml(poem.title)}"
                      title="Guardar ou baixar cartão PNG">
                      &#10078;
                    </button>
                  </div>
                </div>

                <div class="poem-verses selectable-prose" data-source-title="${escapeHtml(poem.title)}">${escapeHtml(poem.stanzas)}</div>
              </div>
              <div class="poem-whisper">${escapeHtml(poem.note)}</div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

export function renderObras() {
  return `
    <section>
      <span class="eyebrow">Obras &amp; Mundos</span>
      <h1 class="page-title">Livros &amp; Universos</h1>
      <p class="page-desc">
        O romance publicado, as impressões de quem já leu e os territórios narrativos em desenvolvimento.
      </p>

      <!-- Destaque fiel ao livro publicado -->
      <div class="book-showcase">
        <div class="book-cover-box">
          <img src="assets/mockup.png" alt="Capa do livro ${escapeHtml(PUBLISHED_BOOK.title)}" class="book-mockup">
        </div>

        <div class="book-info">
          <span class="eyebrow">Romance Publicado</span>
          <h2>${escapeHtml(PUBLISHED_BOOK.title)}</h2>
          <p class="book-tagline">${escapeHtml(PUBLISHED_BOOK.tagline)}</p>
          <p class="book-synopsis">${escapeHtml(PUBLISHED_BOOK.synopsis)}</p>

          <div class="book-stats">
            <span>&#128214; ${PUBLISHED_BOOK.pages} páginas</span>
            <span>&#11088; ${PUBLISHED_BOOK.rating}</span>
          </div>

          <div class="book-cta-row">
            <a href="${PUBLISHED_BOOK.buyUrl}" target="_blank" rel="noopener" class="btn btn-primary">Compre agora</a>
            <button type="button" class="btn btn-outline" data-route="universo">Conheça o universo</button>
            <a href="${PUBLISHED_BOOK.amazonUrl}" target="_blank" rel="noopener" class="btn btn-outline">Ver na Amazon</a>
          </div>
        </div>
      </div>

      <!-- Avaliações + Marcador de Página -->
      <div class="reviews-block">
        <div class="bookmark-wrap">
          <img src="assets/bookmark.png" alt="Marcador de página de A Profecia do Herdeiro" class="bookmark-photo">
        </div>

        <div class="reviews-list">
          ${PUBLISHED_BOOK.reviews
            .map(
              (rev) => `
            <article class="review-item">
              <p>"${escapeHtml(rev.quote)}"</p>
              <span>&mdash; ${escapeHtml(rev.author)}</span>
            </article>
          `,
            )
            .join("")}
        </div>
      </div>

      <!-- Universos & Projetos Futuros -->
      <div class="universes-section">
        <span class="eyebrow">Territórios</span>
        <h2 style="font-family:var(--font-display); font-size:1.85rem; font-weight:500;">Universos &amp; Próximas Obras</h2>

        <div class="universes-grid">
          ${UNIVERSES.map(
            (u) => `
            <article class="universe-card">
              <div>
                <span class="home-card-kicker">${escapeHtml(u.tag)}</span>
                <h3>${escapeHtml(u.title)}</h3>
                <p>${escapeHtml(u.description)}</p>
              </div>
              <div>
                ${
                  u.href
                    ? `<a href="${u.href}" class="home-card-link">${escapeHtml(u.linkLabel)} &rarr;</a>`
                    : `<a href="#${u.route}" data-route="${u.route}" class="home-card-link">${escapeHtml(u.linkLabel)} &rarr;</a>`
                }
              </div>
            </article>
          `,
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderArquivoPerdido() {
  const state = storage.get();
  const totalWorksRead = state.worksRead.length;

  return `
   <section>
      <span class="eyebrow">Notas &amp; Fragmentos</span>
      <h1 class="page-title">Arquivo Perdido</h1>
      <p class="page-desc">
        Conteúdos complementares sobre contos e poemas: notas de leitura, relações entre textos e fragmentos. Alguns arquivos são liberados conforme você conclui as leituras.
      </p>

      <div class="archive-grid">
        ${SECRET_ARCHIVES.map((item) => {
          const unlocked =
            (item.requirement.specificWorkId &&
              state.storiesCompleted.includes(
                item.requirement.specificWorkId,
              )) ||
            (item.requirement.minWorksRead &&
              totalWorksRead >= item.requirement.minWorksRead);

          if (unlocked) {
            return `
              <article class="archive-card">
                <span class="eyebrow">${escapeHtml(item.context)} &middot; Liberado</span>
                <h2 style="font-family:var(--font-display); font-size:1.65rem; font-weight:500; margin-bottom:0.85rem;">
                  ${escapeHtml(item.title)}
                </h2>
                ${
                  item.image
                    ? `<img src="${item.image}" alt="Manuscrito de ${escapeHtml(item.title)}" class="archive-manuscript-img" onerror="this.style.display='none'">`
                    : ""
                }
                <div style="font-family:var(--font-serif); font-size:0.96rem; line-height:1.8; color:var(--text-muted);">
                  ${item.paragraphs.map((p) => `<p style="margin-bottom:0.9rem;">${escapeHtml(p)}</p>`).join("")}
                </div>
              </article>
            `;
          }

          return `
            <article class="archive-card">
              <div class="archive-blurred" aria-hidden="true">
                <span class="eyebrow">Arquivo Selado</span>
                <h2 style="font-family:var(--font-display); font-size:1.65rem; margin-bottom:0.85rem;">${escapeHtml(item.title)}</h2>
                <p>Notas de leitura, relações entre textos e comentários sobre a construção da narrativa.</p>
              </div>
              <div class="archive-lock-overlay">
                <span class="eyebrow">Bloqueado</span>
                <h3 style="font-family:var(--font-display); font-size:1.45rem; font-weight:500; margin-bottom:0.45rem;">
                  ${escapeHtml(item.title)}
                </h3>
                <p style="font-size:0.88rem; color:var(--text-muted); max-width:34ch; margin-bottom:1.15rem;">
                  ${escapeHtml(item.unlockHint)}
                </p>
                <div style="display:flex; gap:0.55rem; flex-wrap:wrap; justify-content:center;">
                  ${
                    item.requirement.specificWorkId
                      ? `<button type="button" class="btn btn-primary btn-sm" data-action="open-story" data-id="${item.requirement.specificWorkId}">Ler conto agora</button>`
                      : `<button type="button" class="btn btn-primary btn-sm" data-route="poemas">Ler poemas</button>`
                  }
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

export function renderCaderno() {
  const state = storage.get();
  const favPoems = POEMS.filter((p) => state.favorites.includes(p.id));

  return `
    <section>
      <span class="eyebrow">Suas Anotações</span>
      <h1 class="page-title">Caderno de Leitura</h1>
      <p class="page-desc">
        Frases sublinhadas, anotações pessoais e poemas favoritados. Tudo fica salvo apenas neste navegador.
      </p>

      <div style="margin-top:2.25rem;">
        <h2 style="font-family:var(--font-display); font-size:1.55rem; font-weight:500;">
          Trechos guardados (${state.marginalia.length})
        </h2>

        ${
          state.marginalia.length === 0
            ? `<div class="home-card" style="margin-top:1rem; max-width:540px;">
                 <p>Nenhum trecho guardado ainda. Selecione qualquer frase dentro de um conto ou poema para salvá-la aqui ou gerar um cartão PNG.</p>
               </div>`
            : `<div class="marginalia-stack">
                ${state.marginalia
                  .map(
                    (m) => `
                  <article class="marginalia-card">
                    <blockquote>"${escapeHtml(m.quote)}"</blockquote>
                    <div style="font-size:0.8rem; color:var(--accent);">${escapeHtml(m.sourceTitle)} &middot; ${m.createdAt}</div>
                    ${m.note ? `<div class="marginalia-note-pill"><strong>Nota:</strong> ${escapeHtml(m.note)}</div>` : ""}
                    <div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-top:0.85rem;">
                      <button type="button" class="btn btn-outline btn-sm"
                        data-action="open-quote"
                        data-quote="${escapeHtml(m.quote)}"
                        data-source="${escapeHtml(m.sourceTitle)}">
                        Gerar Cartão PNG
                      </button>
                      <button type="button" class="btn btn-outline btn-sm"
                        style="color:#F2A2A2; border-color:rgba(242,162,162,0.3);"
                        data-action="delete-marginalia"
                        data-id="${m.id}">
                        Remover
                      </button>
                    </div>
                  </article>
                `,
                  )
                  .join("")}
               </div>`
        }
      </div>

      <div style="margin-top:3rem;">
        <h2 style="font-family:var(--font-display); font-size:1.55rem; font-weight:500;">
          Poemas favoritados (${favPoems.length})
        </h2>
        ${
          favPoems.length === 0
            ? `<p style="color:var(--text-muted); margin-top:0.5rem; font-size:0.92rem;">Você ainda não favoritou nenhum poema.</p>`
            : `<div class="poetry-shelf-grid" style="margin-top:1.15rem;">
                ${favPoems
                  .map(
                    (p) => `
                  <article class="poem-tile">
                    <div>
                      <h3 class="poem-tile-title">${escapeHtml(p.title)}</h3>
                      <span class="poem-form-badge">${escapeHtml(p.form)}</span>
                      <div class="poem-verses">${escapeHtml(p.stanzas)}</div>
                    </div>
                  </article>
                `,
                  )
                  .join("")}
               </div>`
        }
      </div>
    </section>
  `;
}

export function renderSobreContato() {
  return `
    <section>
      <span class="eyebrow">Autor</span>
      <h1 class="page-title">Sobre &amp; Contato</h1>

      <div class="about-layout">
        <div class="about-text">
          ${AUTHOR_PROFILE.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          <div style="font-family:var(--font-script); font-size:2.75rem; color:var(--accent); margin-top:0.75rem;">
            ${escapeHtml(AUTHOR_PROFILE.name)}
          </div>
        </div>

        <div class="author-photo-card">
          <img src="assets/perfil.jpeg" alt="Foto de ${escapeHtml(AUTHOR_PROFILE.name)}">
        </div>
      </div>

      <div class="contact-box" id="contato">
        <div>
          <span class="eyebrow">Mensagem</span>
          <h2 style="font-family:var(--font-display); font-size:1.9rem; font-weight:500; margin-bottom:0.75rem;">
            Fale comigo
          </h2>
          <p style="color:var(--text-muted); font-size:0.92rem; line-height:1.7; margin-bottom:1.25rem;">
            Para conversar sobre livros, contos, poesia ou colaborações, envie uma mensagem pelo formulário ou pelas redes.
          </p>

          <div style="display:flex; flex-direction:column; gap:0.65rem; font-size:0.9rem; color:var(--accent);">
            <a href="mailto:${AUTHOR_PROFILE.email}">${AUTHOR_PROFILE.email}</a>
            <a href="${AUTHOR_PROFILE.socials.instagram.url}" target="_blank" rel="noopener">Instagram: ${AUTHOR_PROFILE.socials.instagram.handle}</a>
            <a href="${AUTHOR_PROFILE.socials.tiktok.url}" target="_blank" rel="noopener">TikTok: ${AUTHOR_PROFILE.socials.tiktok.handle}</a>
          </div>
        </div>

        <form action="${AUTHOR_PROFILE.formspree}" method="POST" class="contact-form">
          <input type="text" name="name" class="field-input" placeholder="Seu nome" required>
          <input type="email" name="email" class="field-input" placeholder="Seu e-mail" required>
          <textarea name="message" rows="4" class="field-input" placeholder="Escreva sua mensagem..." required></textarea>
          <button type="submit" class="btn btn-primary" style="align-self:flex-start;">Enviar mensagem</button>
        </form>
      </div>
    </section>
  `;
}

function renderArcanePlaceholderSvg() {
  return `
    <div class="bestiary-placeholder" aria-label="Criatura sem registro visual">
      <svg viewBox="0 0 120 120" class="arcane-q-svg" role="img" aria-hidden="true">
        <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(197, 164, 114, 0.25)" stroke-width="1" stroke-dasharray="3 4"/>
        <circle cx="60" cy="60" r="40" fill="none" stroke="rgba(197, 164, 114, 0.45)" stroke-width="1"/>
        <polygon points="60,12 63,18 60,24 57,18" fill="#C5A472" opacity="0.7"/>
        <polygon points="60,96 63,102 60,108 57,102" fill="#C5A472" opacity="0.7"/>
        <polygon points="12,60 18,57 24,60 18,63" fill="#C5A472" opacity="0.7"/>
        <polygon points="96,60 102,57 108,60 102,63" fill="#C5A472" opacity="0.7"/>
        <text x="60" y="74" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="48" fill="#C5A472">?</text>
      </svg>
      <span>Registro visual não catalogado</span>
    </div>
  `;
}

export function renderUniverso(uniState) {
  const activeTab = uniState.tab || "degustacao";

  return `
    <section class="universe-shell">
      <div class="universe-top-bar">
        <button type="button" class="btn btn-outline btn-sm" data-route="obras">
          &larr; Livros &amp; Universos
        </button>
        <span class="universe-motto">"${escapeHtml(UNIVERSE_META.motto)}"</span>
      </div>

      <header class="universe-header">
        <span class="eyebrow">Universo Literário &middot; ${escapeHtml(UNIVERSE_META.bookTitle)}</span>
        <h1 class="page-title">${escapeHtml(UNIVERSE_META.title)}</h1>
        <p class="page-desc">${escapeHtml(UNIVERSE_META.subtitle)}</p>

        <blockquote class="universe-epigraph">
          ${UNIVERSE_META.epigraph.map((line) => `<span>${escapeHtml(line)}</span>`).join("<br>")}
        </blockquote>
      </header>

      <nav class="universe-tabs" role="tablist" aria-label="Seções do universo">
        <button type="button" role="tab" aria-selected="${activeTab === "degustacao"}"
          class="filter-pill ${activeTab === "degustacao" ? "active" : ""}"
          data-action="uni-tab" data-tab="degustacao">
          Degustação do Livro
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === "explorar"}"
          class="filter-pill ${activeTab === "explorar" ? "active" : ""}"
          data-action="uni-tab" data-tab="explorar">
          Explorar (Atlas &amp; Lugares)
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === "arquivo"}"
          class="filter-pill ${activeTab === "arquivo" ? "active" : ""}"
          data-action="uni-tab" data-tab="arquivo">
          Arquivo da Ordem
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === "iniciacao"}"
          class="filter-pill ${activeTab === "iniciacao" ? "active" : ""}"
          data-action="uni-tab" data-tab="iniciacao">
          Iniciação Interativa
        </button>
      </nav>

      <div class="universe-stage">
        ${
          activeTab === "degustacao"
            ? renderUniverseSample()
            : activeTab === "explorar"
              ? renderUniverseExplore(uniState)
              : activeTab === "arquivo"
                ? renderUniverseArchive(uniState)
                : renderUniverseInitiation(uniState)
        }
      </div>
    </section>
  `;
}

function renderUniverseSample() {
  const prefs = storage.get();
  const widthMap = {
    narrow: "58ch",
    medium: "72ch",
    wide: "92%",
  };
  const wrapperMap = {
    narrow: "780px",
    medium: "940px",
    wide: "100%",
  };
  const wrapperMaxWidth = wrapperMap[prefs.readerWidth] || "940px";
  const proseMaxWidth = widthMap[prefs.readerWidth] || "72ch";

  return `
    <div class="reader-wrapper"
      data-reader-surface="${prefs.readerSurface}"
      data-reader-width="${prefs.readerWidth}"
      style="max-width: ${wrapperMaxWidth}; --reader-font-size: ${prefs.readerFontSize}rem; --reader-max-width: ${proseMaxWidth};">

      <div class="reader-toolbar">
        <span class="eyebrow" style="margin:0;">${escapeHtml(BOOK_SAMPLE.readTimeNote)}</span>

        <div class="reader-control-groups">
          <div class="ctrl-group" role="group" aria-label="Cor de fundo">
            <button type="button" class="ctrl-btn ${prefs.readerSurface === "wine" ? "active" : ""}" data-action="set-surface" data-surface="wine">Vinho</button>
            <button type="button" class="ctrl-btn ${prefs.readerSurface === "paper" ? "active" : ""}" data-action="set-surface" data-surface="paper">Papel</button>
            <button type="button" class="ctrl-btn ${prefs.readerSurface === "ebony" ? "active" : ""}" data-action="set-surface" data-surface="ebony">Ébano</button>
          </div>

          <div class="ctrl-group" role="group" aria-label="Largura do texto">
            <button type="button" class="ctrl-btn ${prefs.readerWidth === "narrow" ? "active" : ""}" data-action="set-width" data-width="narrow">Estreita</button>
            <button type="button" class="ctrl-btn ${prefs.readerWidth === "medium" ? "active" : ""}" data-action="set-width" data-width="medium">Média</button>
            <button type="button" class="ctrl-btn ${prefs.readerWidth === "wide" ? "active" : ""}" data-action="set-width" data-width="wide">Ampla</button>
          </div>

          <div class="ctrl-group" role="group" aria-label="Tamanho da letra">
            <button type="button" class="ctrl-btn" data-action="font-dec" title="Diminuir fonte">A-</button>
            <button type="button" class="ctrl-btn" data-action="font-inc" title="Aumentar fonte">A+</button>
          </div>
        </div>
      </div>

      <header class="reader-head">
        <span class="eyebrow">Amostra de Leitura &middot; Selecione qualquer frase para criar um cartão</span>
        <h1>${escapeHtml(BOOK_SAMPLE.title)}</h1>
        <p>${escapeHtml(BOOK_SAMPLE.subtitle)}</p>
      </header>

      <div class="reader-body selectable-prose" data-source-title="${escapeHtml(UNIVERSE_META.bookTitle)}">
        ${BOOK_SAMPLE.paragraphs
          .map(
            (p) => `
          <p class="story-para revealed">
            ${escapeHtml(p)}
            <button type="button" class="para-action-btn"
              title="Guardar parágrafo ou gerar cartão PNG"
              data-action="open-quote"
              data-quote="${escapeHtml(p)}"
              data-source="${escapeHtml(UNIVERSE_META.bookTitle)}">&#10078;</button>
          </p>
        `,
          )
          .join("")}
      </div>

      <div class="reader-footer-box">
        <span class="eyebrow">Continue a história</span>
        <h3 style="font-family:var(--font-display); font-size:1.55rem; font-weight:500; margin-bottom:1rem;">
          Quer descobrir o que acontece quando Peter e James completam dezoito anos?
        </h3>
        <div class="book-cta-row">
          <a href="${UNIVERSE_META.buyUrl}" target="_blank" rel="noopener" class="btn btn-primary">Adquirir o Livro Físico</a>
          <a href="${UNIVERSE_META.amazonUrl}" target="_blank" rel="noopener" class="btn btn-outline" style="color:inherit; border-color:var(--reader-border);">Ver na Amazon</a>
          <button type="button" class="btn btn-outline" style="color:inherit; border-color:var(--reader-border);" data-action="uni-tab" data-tab="explorar">
            Explorar o Atlas &rarr;
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderUniverseExplore(uniState) {
  const selectedSede =
    ATLAS_SEDES.find((s) => s.id === uniState.selectedSedeId) || ATLAS_SEDES[0];
  const placeFilter = uniState.placeFilter || "Todos";
  const filteredPlaces = WORLD_PLACES.filter((p) => {
    if (placeFilter === "Todos") return true;
    return p.tipo === placeFilter;
  });

  return `
    <div class="uni-explore-wrap">
      <!-- Atlas SVG sem chave de API -->
      <div class="atlas-card">
        <div class="atlas-head">
          <div>
            <span class="eyebrow">Cartografia da Ordem &middot; Sem dependência externa</span>
            <h2 style="font-family:var(--font-display); font-size:1.75rem; font-weight:500;">Atlas das Sedes</h2>
          </div>
          <div class="atlas-legend">
            <span><i class="dot-status active"></i> Sede Ativa</span>
            <span><i class="dot-status inoperante"></i> Inoperante</span>
          </div>
        </div>

        <div class="atlas-layout">
       <div class="atlas-board">
            <svg viewBox="0 0 800 420" class="atlas-svg" role="img" aria-label="Mapa-múndi estilizado das Sedes da Ordem">
              <defs>
                <pattern id="atlasGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(197,164,114,0.06)" stroke-width="1"/>
                </pattern>
              </defs>
              <rect width="800" height="420" fill="url(#atlasGrid)" rx="12"/>

              <!-- Paralelos e Meridianos de referência -->
              <line x1="0" y1="305" x2="800" y2="305" stroke="rgba(197,164,114,0.18)" stroke-dasharray="4 4"/>
              <line x1="0" y1="198" x2="800" y2="198" stroke="rgba(197,164,114,0.07)"/>
              <line x1="400" y1="0" x2="400" y2="420" stroke="rgba(197,164,114,0.07)"/>

              <!-- Continentes e Ilhas -->
              <path fill="rgba(197,164,114,0.11)" stroke="rgba(197,164,114,0.34)" stroke-width="0.85" stroke-linejoin="round"
                d="M470,345 462,344 456,337 466,333 473,335 472,343ZM473,321 474,330 460,337 452,336 449,328 453,328 453,324 466,328 463,321 472,321ZM470,345 471,352 468,354 473,354 467,363 459,368 444,371 437,358 444,357 444,350 448,354 468,345ZM518,274 496,280 496,272 516,270 517,273ZM640,265 635,270 642,276 643,283 633,289 632,285 639,282 639,277 627,263 634,261 639,265ZM267,289 265,295 257,297 259,300 253,303 249,299 250,293 240,291 238,285 242,283 242,288 244,282 249,285 261,285 265,289ZM558,221 556,222 562,224 554,225 550,228 551,232 548,232 530,219 524,223 524,214 530,212 538,218 544,217 552,224 556,221ZM87,128 87,168 95,173 99,170 111,186 102,175 74,165 63,172 65,164 57,176 38,186 50,175 41,174 39,168 33,167 31,162 35,157 42,156 42,151 31,151 26,147 34,143 44,144 36,140 31,132 52,119 86,128ZM192,204 213,210 217,213 217,222 249,208 251,214 244,217 244,222 235,225 230,229 232,236 220,243 221,258 214,248 208,247 189,249 182,256 175,248 171,250 163,244 140,243 132,238 125,228 123,205 128,206 127,203 192,205ZM281,368 278,371 270,369 272,361 281,367ZM485,208 477,211 481,214 475,215 471,209 463,213 466,209 461,205 449,205 454,195 475,194 479,199 488,202 488,206 485,207ZM475,306 466,306 469,297 476,298 475,304ZM475,306 487,313 490,323 481,325 466,316 468,306 472,306ZM492,222 500,227 499,232 480,235 480,233 461,233 459,225 474,221 491,223ZM426,241 421,247 417,240 422,232 425,233 422,239 425,241ZM548,232 539,237 527,230 520,232 517,225 522,224 517,222 527,223 530,219 548,231ZM558,225 554,226 564,227 566,232 560,233 558,230 551,233 550,228 556,225ZM622,267 624,272 631,271 635,276 627,280 629,283 622,280 620,287 625,294 618,289 621,283 617,270 622,267ZM451,285 434,291 430,278 434,273 436,261 453,269 453,276 449,281 451,284ZM494,233 491,238 480,242 481,233 494,232ZM454,146 448,148 446,154 440,159 438,167 442,170 437,175 436,182 430,185 425,176 429,164 427,157 431,154 432,145 439,136 446,131 453,136 453,143ZM280,295 280,299 276,301 271,297 273,293 280,294ZM445,211 450,216 448,221 443,217 443,211ZM492,307 491,299 507,290 495,285 514,283 507,296 493,306ZM373,277 375,282 363,282 366,280 362,278 364,274 371,277ZM476,287 473,290 478,294 471,298 463,296 454,289 457,285 469,287 474,282 475,286ZM482,264 486,271 476,287 474,282 469,287 457,285 454,289 449,281 453,276 456,264 476,264ZM503,250 517,262 524,264 522,268 504,273 495,274 477,252 487,243 503,250ZM381,253 381,256 373,256 371,265 362,266 371,253ZM717,188 721,202 717,206 718,210 715,210 717,191ZM614,43 617,46 616,52 609,54 603,51 613,40ZM617,53 622,57 621,66 607,59 611,53ZM629,62 634,69 625,71 623,67 626,61ZM0,131 22,144 16,153 2,146 0,149 0,131ZM800,149 794,151 798,161 786,163 778,169 763,170 760,176 763,182 748,198 747,180 764,166 765,159 757,166 756,163 750,163 742,172 733,170 716,173 701,186 705,190 710,188 714,191 711,205 700,217 690,220 691,214 695,214 699,205 691,207 675,190 667,193 668,195 662,202 654,200 641,202 620,195 616,201 604,199 594,203 585,198 578,198 569,188 563,190 553,185 536,189 535,199 513,196 508,201 505,200 504,205 509,210 504,215 508,222 505,223 483,214 489,203 479,199 475,194 471,195 470,191 473,191 461,178 465,168 462,167 470,158 467,155 467,138 463,134 469,127 491,138 492,142 487,145 472,141 477,146 477,152 483,155 482,149 488,151 488,147 494,143 498,144 498,134 502,134 504,137 500,139 504,142 520,131 520,135 531,131 533,134 536,127 552,135 549,119 555,110 559,110 562,111 560,118 563,133 559,142 554,143 560,144 566,137 566,133 573,132 564,130 564,116 574,113 584,117 580,112 579,106 592,104 595,95 623,85 631,75 635,77 633,80 647,84 653,90 652,94 637,108 644,106 645,103 663,106 666,109 674,110 676,105 686,108 685,115 691,122 695,116 705,119 710,117 710,112 716,111 732,114 739,122 751,121 759,129 773,128 777,132 780,131 779,126 791,127 800,131 800,149ZM551,87 536,94 527,107 519,104 527,94 550,81 553,85ZM711,90 723,92 720,96 707,98 704,95 708,88ZM523,107 525,108 523,116 527,123 515,118 519,107ZM463,213 466,213 464,217 457,217 445,211 452,206 459,205 462,211ZM271,341 271,345 279,349 276,355 270,355 272,351 261,345 263,340 271,340ZM384,232 379,229 380,221 386,222 383,231ZM690,220 683,226 685,230 677,230 676,226 689,219ZM444,187 452,188 454,198 450,203 433,198 432,189 441,188ZM713,321 713,309 721,311 734,323 721,318 714,321ZM245,312 238,313 236,318 247,327 245,337 231,331 219,312 224,313 233,304 244,311ZM573,236 564,238 566,246 555,254 558,259 550,260 548,257 537,258 540,253 535,248 547,248 561,233 572,236ZM525,258 533,263 528,270 518,274 516,270 522,268 525,258ZM785,385 787,387 784,392 777,399 771,398 784,384ZM785,371 791,377 797,377 795,380 788,385 788,375 785,372ZM446,52 460,53 453,62 446,60 441,54ZM437,55 448,67 444,68 437,85 432,80 433,76 426,67 424,56 430,60 435,58ZM596,252 594,255 584,253 578,250 581,247 594,252ZM469,127 464,131 465,128 459,127 455,133 448,130 444,134 441,133 432,145 431,154 427,157 426,172 416,176 411,172 411,163 422,155 441,129 461,120 469,125 466,128ZM215,277 214,285 205,281 214,277ZM430,279 432,283 426,292 415,296 406,293 409,280 430,279ZM433,262 434,273 428,281 412,279 408,283 400,277 408,276 409,269 427,261 432,263ZM452,336 447,338 443,358 435,356 426,336 448,337ZM661,297 658,296 655,302 644,301 659,292 665,294 663,296ZM373,277 368,274 363,275 362,266 371,265 373,256 381,256 381,253 389,258 385,258 388,276 374,277ZM473,354 470,345 473,335 467,331 476,330 478,335 477,325 490,323 491,331 477,340 479,349 473,353ZM659,201 657,206 663,206 666,210 649,214 645,219 632,222 614,219 612,216 602,213 596,202 604,199 616,201 620,195 641,202 658,201ZM625,265 617,270 621,283 619,286 617,274 609,275 605,265 617,251 619,255 617,260 623,265ZM409,269 408,276 395,278 388,285 375,283 374,276 388,276 385,258 408,270ZM184,256 183,263 187,270 197,270 199,266 207,265 205,271 198,272 199,275 195,278 183,275 167,269 165,263 149,245 145,244 145,247 156,262 144,252 147,251 140,243 163,244 184,256ZM510,327 512,332 505,350 498,350 498,336 509,326ZM395,237 397,243 381,253 371,253 377,250 387,236 394,237ZM461,178 463,182 459,184 447,182 448,178 459,178ZM459,184 452,189 447,182 455,181ZM456,244 456,268 423,259 421,248 426,241 442,247 448,242 455,244ZM627,263 639,275 635,279 631,271 624,272 622,267 626,263ZM685,229 687,237 681,238 680,233 685,230ZM632,285 628,281 629,278 639,278 639,282 633,285ZM578,221 564,227 555,227 562,224 556,222 558,219 577,220ZM493,297 492,307 487,313 475,306 478,301 476,297 478,294 492,297ZM594,203 588,209 584,209 583,213 578,214 578,221 565,218 552,224 544,217 538,218 530,212 524,214 524,223 517,222 512,215 518,210 508,210 504,205 505,200 508,201 513,196 536,198 533,195 538,192 536,189 557,185 563,190 569,188 578,198 585,198 592,202ZM714,223 712,237 702,240 691,239 702,236 714,224ZM720,216 723,218 711,222 715,213 717,214ZM430,210 428,216 441,226 438,225 435,231 435,226 415,213 428,209ZM365,144 369,150 359,156 351,153 351,148 346,148 350,143 353,148 364,143ZM499,232 508,248 503,250 486,241 491,238 492,234 498,233ZM502,229 507,227 514,233 525,230 536,234 535,248 540,255 536,258 528,257 507,247 498,231 498,227 501,228ZM386,189 385,194 380,196 377,195 378,188 384,185 384,189ZM575,244 580,248 578,250 593,255 597,252 604,254 610,249 616,251 607,264 603,262 605,258 597,255 598,264 578,276 577,286 572,290 563,275 561,263 557,266 551,260 558,259 555,254 567,243 564,238 573,236 574,243ZM614,295 630,303 636,310 632,315 614,295ZM713,309 713,321 709,319 707,314 695,312 694,310 698,308 692,306 698,306 700,310 706,307 712,309ZM678,302 667,304 668,307 673,306 670,308 673,312 668,309 666,314 664,309 667,302 678,301ZM661,297 664,302 658,311 648,311 645,309 642,302 655,302 660,296ZM449,205 447,210 440,212 436,209 438,206 448,205ZM273,294 271,297 274,301 269,302 264,294 267,289 273,293ZM333,9 352,23 344,31 353,30 353,35 362,38 365,33 374,39 363,48 363,52 357,52 355,56 358,63 354,74 359,83 351,85 355,87 357,100 353,102 350,115 345,113 351,117 352,123 338,121 337,124 349,127 341,133 329,134 323,143 311,147 302,169 291,164 284,152 280,140 288,127 280,124 286,124 286,121 276,118 278,110 270,91 259,87 252,89 246,87 243,80 246,78 238,71 253,63 256,54 251,54 251,50 260,41 263,42 264,35 270,30 283,27 287,33 291,26 299,34 302,27 297,18 327,8ZM458,224 450,225 453,230 450,233 444,227 447,224 459,223ZM375,282 381,284 383,289 380,291 375,286 370,288 367,284 373,282ZM400,284 403,293 396,296 393,295 394,284 398,284ZM430,300 431,309 428,308 425,311 421,308 421,302 429,300ZM413,202 418,203 413,210 417,217 407,220 397,219 397,210 390,205 397,204 396,201 400,202 406,197 411,201ZM464,131 467,155 470,158 462,167 453,169 448,167 447,159 456,148 453,136 446,131 455,133 459,127 465,128ZM494,282 493,284 497,287 507,290 500,295 485,298 473,290 481,278 493,280ZM462,171 461,178 452,174 460,171ZM396,218 407,221 402,223 398,231 388,235 383,231 386,222 379,219 395,218ZM486,271 496,281 481,278 485,272ZM393,174 391,176 396,178 393,182 404,193 402,198 392,200 388,200 393,197 389,195 394,190 387,181 390,174ZM476,245 476,252 473,250 482,264 456,264 456,244 475,245ZM233,304 224,313 220,308 222,303 231,304ZM419,233 417,240 422,250 421,256 427,261 408,270 381,253 381,250 397,243 395,237 418,233ZM422,186 432,190 433,197 428,200 431,204 428,207 423,208 417,207 418,203 413,198 419,186ZM433,198 442,202 431,204 427,200 432,198ZM242,283 237,288 240,291 250,293 251,302 245,301 245,312 244,309 225,302 229,297 228,289 242,282ZM441,298 435,311 427,313 426,308 432,308 430,300 440,298ZM461,295 469,301 464,308 468,319 463,321 464,328 450,324 448,317 439,319 436,315 427,315 435,311 442,295 460,295ZM434,291 433,296 436,301 422,300 419,296 426,292 432,283 431,281 434,290ZM388,285 394,287 394,295 383,296 382,286 387,286ZM690,220 670,229 672,225 669,224 662,228 665,233 672,232 665,237 670,243 670,251 659,262 645,267 634,261 626,263 626,265 620,264 617,259 619,253 613,249 598,253 578,247 574,243 575,239 566,233 564,227 578,221 578,214 583,213 585,208 588,209 595,203 601,207 602,213 612,216 614,219 643,220 649,217 649,214 666,210 663,206 657,206 659,201 665,200 667,193 675,190 691,207 699,205 690,219ZM251,346 243,363 245,369 240,388 242,394 237,407 240,413 248,415 242,419 241,416 236,415 233,410 235,400 232,399 239,393 236,377 241,366 244,338 246,337 249,346ZM208,121 212,120 209,115 211,107 216,105 222,111 220,114 233,112 246,122 252,130 249,134 264,142 259,149 252,144 248,146 256,154 255,159 250,157 253,162 234,151 227,152 228,148 237,147 235,145 240,140 234,131 230,133 232,130 224,123 224,127 217,127 203,123 201,120 205,120 200,118 202,109 211,104 207,110 211,119ZM178,103 184,105 185,116 181,119 172,111 177,111 176,104ZM193,102 199,104 191,115 188,115 189,103ZM134,102 139,101 143,107 126,120 121,114 125,104 123,101 130,99ZM183,86 183,95 177,96 172,93 177,84ZM159,89 166,91 165,95 150,100 139,94 143,86 158,93 155,86 159,83ZM190,82 197,84 204,93 217,90 223,93 223,97 218,100 196,98 193,86 188,87 185,84 187,81ZM143,79 142,84 134,90 129,89 135,79ZM170,61 179,68 180,74 172,70 166,61ZM196,42 210,59 203,71 194,70 189,61 185,53 188,43ZM246,17 259,20 263,25 262,31 241,57 233,60 231,64 235,67 231,73 227,74 224,80 226,85 221,88 220,85 201,85 207,80 204,76 207,66 213,64 208,51 222,49 202,46 199,33 222,19 245,16ZM234,214 253,203 257,204 254,205 257,211 264,213 254,217 257,213 250,213 246,207 241,214ZM277,196 274,200 281,203 281,209 268,206 276,196ZM211,149 222,155 214,153 210,157 206,155 211,146ZM234,214 217,222 217,213 204,205 127,203 119,199 110,190 111,183 99,170 95,173 87,168 87,128 98,132 117,125 120,129 123,126 125,129 131,128 146,133 144,137 155,136 161,141 159,133 164,132 174,138 184,134 188,140 192,134 186,126 188,116 197,125 194,128 204,132 206,140 211,131 210,127 216,128 219,131 217,134 219,141 212,145 207,143 206,148 201,146 206,150 197,156 190,168 190,173 195,179 216,185 217,192 223,197 226,194 223,187 230,182 226,174 228,169 227,160 236,160 245,167 245,171 250,175 257,168 263,181 276,191 276,194 266,200 252,200 236,213ZM146,112 149,109 158,112 161,107 163,108 168,120 176,128 173,127 174,131 170,132 163,129 149,134 140,126 151,124 139,123 136,115 145,107 146,110ZM451,285 461,295 443,295 436,300 433,296 434,291 450,284ZM456,337 465,345 448,354 444,350 447,338 454,337ZM274,301 286,297 289,302 285,307 295,305 311,309 321,313 323,317 314,327 309,345 294,350 292,358 281,368 281,365 272,361 281,353 276,345 271,345 270,334 256,326 255,322 243,324 236,318 238,313 245,312 245,301 255,303 259,300 257,297 266,295 267,301 274,301ZM271,341 263,340 261,345 249,346 245,324 255,322 256,326 270,334 271,340ZM463,182 469,184 473,191 470,191 471,195 452,196 452,189 461,183ZM464,217 462,221 451,223 450,216 460,216ZM606,264 605,266 601,262 598,264 596,259 597,255 605,258 603,261 606,262ZM400,277 404,284 390,287 390,280 399,277ZM508,222 511,225 509,230 507,227 503,228 500,223 506,223ZM438,204 435,209 421,208 437,204ZM718,326 726,339 740,352 740,364 733,377 724,380 714,379 707,369 704,372 706,367 701,371 698,366 691,364 659,371 656,370 653,344 669,340 682,329 688,331 695,325 703,326 701,331 712,336 717,325ZM261,345 272,351 270,355 276,355 280,351 280,355 271,362 272,378 262,380 260,385 255,384 258,389 250,397 254,402 247,409 248,415 240,413 237,407 242,394 240,388 244,359 252,345 260,345ZM453,324 453,328 449,328 452,336 426,336 431,324 427,315 436,315 439,319 448,317 450,323 453,324ZM566,232 559,234 558,239 547,248 535,248 536,236 558,230 560,233 565,232Z" />

              <!-- Arcos de conexão mágica entre as Sedes (coordenadas exatas) -->
              <path d="M 292,325 Q 336,245 400,198" fill="none" stroke="rgba(197,164,114,0.28)" stroke-width="1.1" stroke-dasharray="3 4"/>
              <path d="M 400,198 Q 315,182 236,226" fill="none" stroke="rgba(197,164,114,0.22)" stroke-width="1.1" stroke-dasharray="3 4"/>
              <path d="M 236,226 Q 192,212 164,184" fill="none" stroke="rgba(197,164,114,0.22)" stroke-width="1.1" stroke-dasharray="3 4"/>

              <!-- Rosa dos ventos minimalista -->
              <g transform="translate(56, 364)" opacity="0.45" stroke="#C5A472" fill="none">
                <circle cx="0" cy="0" r="18" stroke-width="0.7"/>
                <circle cx="0" cy="0" r="14" stroke-width="0.4" stroke-dasharray="2 2"/>
                <polygon points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3" fill="rgba(197,164,114,0.16)" stroke-width="0.7"/>
              </g>
            </svg>
            
            ${ATLAS_SEDES.map((sede) => {
              const isSelected = sede.id === selectedSede.id;
              return `
                <button type="button"
                  class="atlas-pin ${sede.status} ${isSelected ? "selected" : ""}"
                  style="left: ${sede.x}%; top: ${sede.y}%;"
                  data-action="uni-select-sede"
                  data-id="${sede.id}"
                  aria-label="${escapeHtml(sede.nome)}"
                  title="${escapeHtml(sede.nome)}">
                  <span class="pin-pulse"></span>
                  <span class="pin-core"></span>
                </button>
              `;
            }).join("")}
          </div>

          <aside class="atlas-dossier">
            <div class="dossier-top">
              <span class="badge-pill ${selectedSede.status === "active" ? "done" : ""}">
                ${escapeHtml(selectedSede.statusLabel)}
              </span>
              <span style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(selectedSede.coordsText)}</span>
            </div>

            <h3>${escapeHtml(selectedSede.nome)}</h3>
            <p class="dossier-desc">${escapeHtml(selectedSede.descricao)}</p>
            <p class="dossier-sub">${escapeHtml(selectedSede.detalhes)}</p>

            <div class="dossier-meta-row">
              <strong>Último contato:</strong> ${escapeHtml(selectedSede.ultimoContato)}
            </div>

            <div class="dossier-members">
              <span class="eyebrow" style="margin-bottom:0.4rem;">Membros Notáveis</span>
              <div class="pill-group">
                ${selectedSede.membros.map((m) => `<span class="badge-pill">${escapeHtml(m)}</span>`).join("")}
              </div>
            </div>

            <div class="dossier-switcher">
              ${ATLAS_SEDES.map(
                (s) => `
                <button type="button"
                  class="filter-pill ${s.id === selectedSede.id ? "active" : ""}"
                  data-action="uni-select-sede"
                  data-id="${s.id}">
                  ${escapeHtml(s.nome.split("—")[0].replace("Sede ", "").replace("Castelo Abandonado do ", ""))}
                </button>
              `,
              ).join("")}
            </div>
          </aside>
        </div>
      </div>

      <!-- Lugares do Livro -->
      <div style="margin-top: 3rem;">
        <div class="uni-section-header">
          <div>
            <span class="eyebrow">Cenários &amp; Dimensões</span>
            <h2 style="font-family:var(--font-display); font-size:1.85rem; font-weight:500;">Lugares do Livro</h2>
          </div>

          <div class="pill-group" role="group" aria-label="Filtrar lugares">
            ${["Todos", "Real", "Fictício"]
              .map(
                (f) => `
              <button type="button" class="filter-pill ${placeFilter === f ? "active" : ""}"
                data-action="uni-filter-places" data-filter="${f}">
                ${f}
              </button>
            `,
              )
              .join("")}
          </div>
        </div>

        <div class="places-grid">
          ${filteredPlaces
            .map(
              (place) => `
            <article class="place-card">
              <div class="place-thumb">
                <img src="${place.imagem}" alt="${escapeHtml(place.nome)}" loading="lazy"
                  onerror="this.parentElement.innerHTML='<div class=\\'place-fallback\\'>⌘</div>'">
                <span class="place-badge">${escapeHtml(place.tipo)} &middot; ${escapeHtml(place.categoria)}</span>
              </div>
              <div class="place-body">
                <h3>${escapeHtml(place.nome)}</h3>
                <p class="place-lead">${escapeHtml(place.descricao)}</p>
                <p class="place-detail">${escapeHtml(place.detalhes)}</p>
                ${
                  place.sedeId
                    ? `<button type="button" class="home-card-link" style="background:none; border:none; padding:0; margin-top:0.65rem;"
                        data-action="uni-select-sede" data-id="${place.sedeId}" data-scroll-atlas="true">
                        Destacar região no Atlas &uarr;
                      </button>`
                    : ""
                }
              </div>
            </article>
          `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderUniverseArchive(uniState) {
  const section = uniState.archiveSection || "todos";

  return `
    <div class="uni-archive-wrap">
      <div class="uni-section-header">
        <div>
          <span class="eyebrow">Registros Essenciais</span>
          <h2 style="font-family:var(--font-display); font-size:1.85rem; font-weight:500;">Arquivo da Ordem</h2>
        </div>

        <div class="pill-group" role="group" aria-label="Filtrar arquivo">
          ${[
            { id: "todos", label: "Visão Completa" },
            { id: "timeline", label: "Linha do Tempo" },
            { id: "bestiario", label: "Bestiário" },
            { id: "glossario", label: "Glossário" },
            { id: "reliquias", label: "Relíquias" },
          ]
            .map(
              (tab) => `
            <button type="button" class="filter-pill ${section === tab.id ? "active" : ""}"
              data-action="uni-archive-section" data-section="${tab.id}">
              ${tab.label}
            </button>
          `,
            )
            .join("")}
        </div>
      </div>

      ${
        section === "todos" || section === "timeline"
          ? `
        <div class="uni-block">
          <span class="eyebrow">Cronologia</span>
          <h3 class="uni-block-title">Linha do Tempo das Cinco Eras</h3>
          <div class="timeline-list">
            ${ARCHIVE_TIMELINE.map(
              (item, i) => `
              <article class="timeline-row ${i === ARCHIVE_TIMELINE.length - 1 ? "current" : ""}">
                <div class="timeline-era">${escapeHtml(item.era)}</div>
                <div class="timeline-card">
                  <h4>${escapeHtml(item.title)}</h4>
                  <p>${escapeHtml(item.description)}</p>
                </div>
              </article>
            `,
            ).join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        section === "todos" || section === "bestiario"
          ? `
        <div class="uni-block">
          <span class="eyebrow">Criaturas &amp; Espécies</span>
          <h3 class="uni-block-title">Bestiário</h3>
          <div class="bestiary-grid">
            ${ARCHIVE_BESTIARY.map(
              (c) => `
              <article class="bestiary-card">
                <div class="bestiary-visual">
                  ${
                    c.image
                      ? `<img src="${c.image}" alt="${escapeHtml(c.name)}" loading="lazy"
                          onerror="this.outerHTML=\`${renderArcanePlaceholderSvg().replace(/"/g, "&quot;")}\`">`
                      : renderArcanePlaceholderSvg()
                  }
                </div>
                <div class="bestiary-body">
                  <div class="bestiary-meta">
                    <span class="home-card-kicker">${escapeHtml(c.category)}</span>
                    <span class="danger-dots" title="Nível de perigo: ${c.danger}/5">
                      ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= c.danger ? "on" : ""}"></i>`).join("")}
                    </span>
                  </div>
                  <h4>${escapeHtml(c.name)}</h4>
                  <p>${escapeHtml(c.description)}</p>
                  <div class="bestiary-loc">Habitat: ${escapeHtml(c.location)}</div>
                </div>
              </article>
            `,
            ).join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        section === "todos" || section === "glossario"
          ? `
        <div class="uni-block">
          <span class="eyebrow">Língua Antiga &amp; Fundamentos</span>
          <h3 class="uni-block-title">Glossário Rúnico</h3>
          <div class="glossary-grid">
            ${ARCHIVE_GLOSSARY.map(
              (g) => `
              <article class="glossary-card">
                <div class="rune-seal" aria-hidden="true">${escapeHtml(g.rune)}</div>
                <div>
                  <span class="home-card-kicker">${escapeHtml(g.origin)}</span>
                  <h4>${escapeHtml(g.name)}</h4>
                  <p>${escapeHtml(g.definition)}</p>
                  <blockquote>"${escapeHtml(g.usage)}"</blockquote>
                </div>
              </article>
            `,
            ).join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        section === "todos" || section === "reliquias"
          ? `
        <div class="uni-block">
          <span class="eyebrow">Artefatos</span>
          <h3 class="uni-block-title">Relíquias da Ordem</h3>
          <div class="relics-grid">
            ${ARCHIVE_RELICS.map(
              (r) => `
              <article class="relic-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <h4>${escapeHtml(r.name)}</h4>
                  <span class="badge-pill ${r.status === "Ativa" || r.status === "Com o Herdeiro" ? "done" : ""}">
                    ${escapeHtml(r.status)}
                  </span>
                </div>
                <p>${escapeHtml(r.description)}</p>
                <div class="bestiary-loc">Portador: ${escapeHtml(r.holder)}</div>
              </article>
            `,
            ).join("")}
          </div>
        </div>
      `
          : ""
      }
    </div>
  `;
}

function renderUniverseInitiation(uniState) {
  const nodeKey = INITIATION_NODES[uniState.nodeKey]
    ? uniState.nodeKey
    : "start";
  const node = INITIATION_NODES[nodeKey];
  const stepCount = uniState.stepCount || 1;

  return `
    <div class="initiation-box">
      <div class="initiation-bar">
        <span class="eyebrow" style="margin:0;">Travessia Interativa &middot; Cena ${stepCount}</span>
        <button type="button" class="btn btn-outline btn-sm" data-action="uni-init-reset">
          Recomeçar Jornada
        </button>
      </div>

      <div class="initiation-prose">
        ${node.text}
      </div>

      <div class="initiation-choices">
        ${
          node.choices && node.choices.length > 0
            ? node.choices
                .map(
                  (c) => `
                <button type="button" class="choice-card-btn" data-action="uni-init-choice" data-next="${c.next}">
                  <span>&rarr;</span>
                  <span>${escapeHtml(c.text)}</span>
                </button>
              `,
                )
                .join("")
            : `
              <div class="book-cta-row" style="margin-top:1rem;">
                <button type="button" class="btn btn-primary" data-action="uni-tab" data-tab="degustacao">
                  Ler Degustação do Livro
                </button>
                <a href="${UNIVERSE_META.buyUrl}" target="_blank" rel="noopener" class="btn btn-outline">
                  Adquirir o Livro Físico
                </a>
              </div>
            `
        }
      </div>
    </div>
  `;
}
