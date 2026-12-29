(() => {
  'use strict';
  const projects = window.PORTFOLIO_PROJECTS || [];
  const media = projects.flatMap((project) => (project.images || []).map((image) => ({
    ...image,
    projectId: project.id,
    projectTitle: project.title,
  })));
  const category = document.querySelector('#categoryFilter');
  const project = document.querySelector('#projectFilter');
  const search = document.querySelector('#archiveSearch');
  const grid = document.querySelector('#archiveGrid');
  const count = document.querySelector('#archiveCount');
  const dialog = document.querySelector('#lightbox');
  const largeImage = document.querySelector('#lightboxImage');
  const caption = document.querySelector('#lightboxCaption');
  const position = document.querySelector('#lightboxCount');
  let visibleItems = [];
  let selectedIndex = 0;
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

  [...new Set(media.map((item) => item.category).filter(Boolean))].sort().forEach((value) => category.add(new Option(value, value)));
  projects.forEach((item) => project.add(new Option(item.title, item.id)));

  function render() {
    const query = search.value.trim().toLowerCase();
    visibleItems = media.filter((item) => (category.value === 'all' || item.category === category.value)
      && (project.value === 'all' || item.projectId === project.value)
      && (!query || `${item.caption} ${item.projectTitle} ${item.category}`.toLowerCase().includes(query)));
    count.textContent = `Showing ${visibleItems.length} of ${media.length} visuals`;
    grid.innerHTML = visibleItems.map((item, index) => `<figure class="archive-item"><button type="button" data-index="${index}" aria-label="Open image: ${escapeHtml(item.caption)}"><img src="../${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" width="800" height="600" loading="lazy" decoding="async"><figcaption><strong>${escapeHtml(item.projectTitle)}</strong>${escapeHtml(item.caption)} · ${escapeHtml(item.category)}</figcaption></button></figure>`).join('');
  }

  function showImage(index) {
    if (!visibleItems.length) return;
    selectedIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[selectedIndex];
    largeImage.src = `../${item.src}`;
    largeImage.alt = item.caption;
    caption.textContent = `${item.projectTitle} — ${item.caption}`;
    position.textContent = `${selectedIndex + 1} / ${visibleItems.length}`;
  }
  function close() {
    dialog.hidden = true;
    document.body.style.overflow = '';
  }

  [category, project].forEach((select) => select.addEventListener('change', render));
  search.addEventListener('input', render);
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-index]');
    if (!button) return;
    dialog.hidden = false;
    document.body.style.overflow = 'hidden';
    showImage(Number(button.dataset.index));
    document.querySelector('#lightboxClose').focus();
  });
  document.querySelector('#lightboxClose').addEventListener('click', close);
  document.querySelector('#lightboxPrev').addEventListener('click', () => showImage(selectedIndex - 1));
  document.querySelector('#lightboxNext').addEventListener('click', () => showImage(selectedIndex + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  document.addEventListener('keydown', (event) => {
    if (dialog.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') showImage(selectedIndex - 1);
    if (event.key === 'ArrowRight') showImage(selectedIndex + 1);
  });
  render();
})();
