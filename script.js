const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const countEl = document.getElementById('count');
const toolChipsEl = document.getElementById('tool-chips');
const categoryChipsEl = document.getElementById('category-chips');
const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

let activeTool = null;
let activeCategory = null;
let query = '';

const tools = [...new Set(PROMPTS.map(p => p.tool))].sort();
const categories = [...new Set(PROMPTS.map(p => p.category))].sort();

function buildChips(container, items, type) {
  items.forEach(item => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = item;
    chip.addEventListener('click', () => {
      if (type === 'tool') {
        activeTool = activeTool === item ? null : item;
      } else {
        activeCategory = activeCategory === item ? null : item;
      }
      render();
    });
    chip.dataset.value = item;
    chip.dataset.type = type;
    container.appendChild(chip);
  });
}

buildChips(toolChipsEl, tools, 'tool');
buildChips(categoryChipsEl, categories, 'category');

function syncChipStates() {
  [...toolChipsEl.children].forEach(c => {
    c.classList.toggle('active', c.dataset.value === activeTool);
  });
  [...categoryChipsEl.children].forEach(c => {
    c.classList.toggle('active', c.dataset.value === activeCategory);
  });
}

function getFiltered() {
  const q = query.trim().toLowerCase();
  return PROMPTS.filter(p => {
    const matchesQuery = !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tool.toLowerCase().includes(q);
    const matchesTool = !activeTool || p.tool === activeTool;
    const matchesCategory = !activeCategory || p.category === activeCategory;
    return matchesQuery && matchesTool && matchesCategory;
  });
}

function cardTemplate(p, index) {
  return `
    <article class="card" data-id="${p.id}">
      <span class="stamp">${p.tool}</span>
      <span class="card-index">№ ${String(index + 1).padStart(2, '0')}</span>
      <h3>${p.title}</h3>
      <p class="desc">${p.description}</p>
      <div class="tag-row">
        <span class="tag category">${p.category}</span>
      </div>
      <div class="card-actions">
        <button class="copy-btn" data-copy="${p.id}">Copy prompt</button>
        <a class="view-link" data-view="${p.id}">View full →</a>
      </div>
    </article>
  `;
}

function render() {
  syncChipStates();
  const filtered = getFiltered();
  countEl.textContent = `${filtered.length} / ${PROMPTS.length} prompts`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No prompts match that search. Try clearing a filter.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => cardTemplate(p, i)).join('');

  grid.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      copyPrompt(btn.dataset.copy, btn);
    });
  });

  grid.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(link.dataset.view);
    });
  });

  grid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

function copyPrompt(id, btnEl) {
  const prompt = PROMPTS.find(p => p.id == id);
  if (!prompt) return;
  navigator.clipboard.writeText(prompt.text).then(() => {
    const original = btnEl.textContent;
    btnEl.textContent = 'Copied!';
    btnEl.classList.add('copied');
    setTimeout(() => {
      btnEl.textContent = original;
      btnEl.classList.remove('copied');
    }, 1600);
  });
}

function openModal(id) {
  const p = PROMPTS.find(x => x.id == id);
  if (!p) return;
  modalBody.innerHTML = `
    <h2>${p.title}</h2>
    <div class="tag-row">
      <span class="tag">${p.tool}</span>
      <span class="tag category">${p.category}</span>
    </div>
    <pre>${p.text}</pre>
    <button class="copy-btn" id="modal-copy">Copy prompt</button>
  `;
  document.getElementById('modal-copy').addEventListener('click', (e) => {
    copyPrompt(p.id, e.target);
  });
  modalOverlay.classList.add('open');
}

function closeModal() {
  modalOverlay.classList.remove('open');
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

searchInput.addEventListener('input', (e) => {
  query = e.target.value;
  render();
});

render();
