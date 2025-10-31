// Simple data-driven rendering to make editing content easy.
// Later you can move these arrays to a JSON file or backend.

const tips = [
  {
    id: 1,
    date: "2025-09-30",
    match: "Rapid București – FCSB",
    tip: "1X & sub 3.5",
    odds: "1.90",
    note: "Analiză formă și statistici head-to-head."
  },
  {
    id: 2,
    date: "2025-09-30",
    match: "CFR Cluj – Universitatea Craiova",
    tip: "GG (ambele marchează)",
    odds: "1.75",
    note: "Ambele echipe au atac puternic fără apărare compactă."
  }
];

const articles = [
  {
    id: 1,
    date: "2025-09-30",
    title: "Cum funcționează modelul AI din spatele Pontul Zilei",
    excerpt: "Prezentăm pe scurt elementele-cheie ale modelului nostru: date, antrenare și validare.",
    url: "#"
  },
  {
    id: 2,
    date: "2025-09-29",
    title: "Top 5 meciuri interesante de urmărit în weekend",
    excerpt: "Analizăm meciurile cu potențial mare pentru pariuri și spectacol.",
    url: "#"
  }
];

// Utility to format date nicely (ro)
function formatDate(iso){
  try{
    const d = new Date(iso);
    return d.toLocaleDateString('ro-RO', {year:'numeric', month:'short', day:'numeric'});
  }catch(e){ return iso }
}

/* RENDERING FUNCTIONS */
function renderDailyTip(){
  const container = document.getElementById('daily-tip');
  if(!container) return;
  // Use the first tip as "Pontul Zilei"
  const tip = tips[0];
  if(!tip){
    container.innerHTML = '<p class="muted">Nu există ponturi pentru astăzi.</p>';
    return;
  }
  container.innerHTML = `
    <div class="tip">
      <div>
        <div class="match">${tip.match}</div>
        <div class="meta">${formatDate(tip.date)} · ${tip.note}</div>
      </div>
      <div style="text-align:right">
        <div class="pred">${tip.tip}</div>
        <div class="meta">${tip.odds}</div>
      </div>
    </div>
  `;
}

function renderLatestNews(limit = 3){
  const container = document.getElementById('latest-news');
  if(!container) return;
  const list = articles.slice(0, limit);
  container.innerHTML = list.map(a => `
    <div class="news-item">
      <h3>${a.title}</h3>
      <p class="muted">${formatDate(a.date)} • ${a.excerpt}</p>
    </div>
  `).join('');
}

function renderTipsList(){
  const container = document.getElementById('tips-list');
  if(!container) return;
  container.innerHTML = tips.map(t => `
    <div class="tip-full">
      <div class="top">
        <h3>${t.match}</h3>
        <div class="meta">${formatDate(t.date)}</div>
      </div>
      <p><strong>Pont:</strong> ${t.tip} · <strong>Cotă:</strong> ${t.odds}</p>
      <p class="muted">${t.note}</p>
    </div>
  `).join('');
}

function renderArticlesList(){
  const container = document.getElementById('articles-list');
  if(!container) return;
  container.innerHTML = articles.map(a => `
    <article class="article-card">
      <h3>${a.title}</h3>
      <p class="muted">${formatDate(a.date)}</p>
      <p>${a.excerpt}</p>
      <p><a href="${a.url}" class="link-more">Citește mai mult →</a></p>
    </article>
  `).join('');
}

/* small DOM helpers */
function setYears(){
  const y = new Date().getFullYear();
  const e1 = document.getElementById('year');
  const e2 = document.getElementById('year2');
  const e3 = document.getElementById('year3');
  if(e1) e1.textContent = y;
  if(e2) e2.textContent = y;
  if(e3) e3.textContent = y;
}

/* responsive menu toggle (mobile) */
function initMenu(){
  const btn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if(!btn || !nav) return;
  btn.addEventListener('click', () => {
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? 'none' : 'flex';
  });
}

/* INIT */
document.addEventListener('DOMContentLoaded', () => {
  renderDailyTip();
  renderLatestNews();
  renderTipsList();
  renderArticlesList();
  setYears();
  initMenu();
});
