(function(){
  const main = document.getElementById('mainContent');
  const tocInner = document.getElementById('tocInner');

  // ---- Build TOC ----
  LECTURES.forEach(lec => {
    const a = document.createElement('a');
    a.href = '#lec-' + lec.num;
    a.className = 'toc-pill';
    a.innerHTML = `<span class="n">${lec.num}</span> ${lec.title.replace('المحاضرة ','')}`;
    tocInner.appendChild(a);
  });

  // ---- Build lecture sections ----
  LECTURES.forEach(lec => {
    const section = document.createElement('section');
    section.className = 'lecture';
    section.id = 'lec-' + lec.num;

    const tagsHtml = lec.tags.map(t => {
      const cls = t === 'نظري' ? 'theory' : 'practice';
      return `<span class="tag ${cls}">${t}</span>`;
    }).join('');

    let topicsHtml = '';
    lec.topics.forEach(topic => {
      topicsHtml += `
        <div class="topic">
          <div class="topic-title">${topic.title}</div>
          ${topic.html}
        </div>`;
    });

    let reviewHtml = '';
    if (lec.review && lec.review.length) {
      reviewHtml = `
        <div class="quick-review">
          <div class="qr-title">⚡ مراجعة سريعة قبل الامتحان</div>
          <ul>${lec.review.map(r => `<li>${r}</li>`).join('')}</ul>
        </div>`;
    }

    section.innerHTML = `
      <div class="lecture-head">
        <div class="lecture-num">${lec.num}</div>
        <div>
          <div class="lecture-title">${lec.title}</div>
          <div class="lecture-tags">${tagsHtml}</div>
        </div>
      </div>
      ${topicsHtml}
      ${reviewHtml}
    `;

    main.appendChild(section);
  });

  // ---- Scroll progress bar ----
  const progressBar = document.getElementById('progressBar');
  function updateProgress(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ---- Back to top ----
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) backTop.classList.add('show');
    else backTop.classList.remove('show');
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // ---- Highlight active TOC pill ----
  const sections = Array.from(document.querySelectorAll('.lecture'));
  const pills = Array.from(document.querySelectorAll('.toc-pill'));
  function highlightActive(){
    let activeIdx = 0;
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec, i) => {
      if (sec.offsetTop <= scrollPos) activeIdx = i;
    });
    pills.forEach((p, i) => {
      if (i === activeIdx){
        p.style.borderColor = 'var(--violet)';
        p.style.color = '#fff';
        p.style.background = 'var(--panel2)';
      } else {
        p.style.borderColor = 'var(--line)';
        p.style.color = 'var(--sub)';
        p.style.background = 'var(--panel)';
      }
    });
  }
  window.addEventListener('scroll', highlightActive, { passive: true });
  highlightActive();

  // ---- Exam countdown timer (2 hours from page load) ----
  const timerEl = document.getElementById('examTimer');
  const STORAGE_KEY = 'examEndTime';
  let endTime = null;
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) endTime = parseInt(saved, 10);
  } catch(e) {}

  if (!endTime || endTime < Date.now()) {
    endTime = Date.now() + (2 * 60 * 60 * 1000);
    try { sessionStorage.setItem(STORAGE_KEY, endTime); } catch(e) {}
  }

  function pad(n){ return n.toString().padStart(2,'0'); }

  function tick(){
    const remaining = endTime - Date.now();
    if (remaining <= 0){
      timerEl.textContent = '00:00:00';
      timerEl.style.color = 'var(--danger)';
      return;
    }
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    timerEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    if (remaining < 10*60*1000) timerEl.style.color = 'var(--danger)';
    else if (remaining < 30*60*1000) timerEl.style.color = 'var(--amber)';
  }
  tick();
  setInterval(tick, 1000);

})();
