// Contents list for posts and notes with two or more headings
const toc = document.querySelector('.toc');
if (toc) {
  const heads = document.querySelectorAll('.prose h2[id], .prose h3[id]');
  if (heads.length > 1) {
    const title = document.createElement('p');
    title.textContent = 'Contents';
    const ul = document.createElement('ul');
    heads.forEach(h => {
      const li = document.createElement('li'), a = document.createElement('a');
      li.className = h.tagName.toLowerCase();
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      li.append(a); ul.append(li);
    });
    toc.append(title, ul);
    toc.hidden = false;
  }
}

// Search page: every word must appear; title matches come first
const box = document.getElementById('results');
const q = (new URLSearchParams(location.search).get('q') || '').trim();
if (box && q) {
  document.querySelector('input[name=q]').value = q;
  const words = q.toLowerCase().split(/\s+/);
  const say = t => { const p = document.createElement('p'); p.textContent = t; box.replaceChildren(p); };
  fetch(box.dataset.index).then(r => r.json()).then(docs => {
    const has = (t, w) => t.toLowerCase().includes(w);
    const hits = docs.filter(d => words.every(w => has(d.title + ' ' + d.text, w)));
    const score = d => words.filter(w => has(d.title, w)).length;
    hits.sort((a, b) => score(b) - score(a));
    if (!hits.length) return say(`No posts or notes match “${q}”.`);
    box.replaceChildren(...hits.map(d => {
      const el = document.createElement('article'); el.className = 'entry';
      const h = document.createElement('h2'), a = document.createElement('a');
      a.href = d.url; a.textContent = d.title; h.append(a);
      const p = document.createElement('p'); p.textContent = d.summary;
      const k = document.createElement('p'); k.className = 'meta'; k.textContent = d.kind;
      el.append(h, p, k); return el;
    }));
  }).catch(() => say('Search could not load. Reload the page to try again.'));
}
