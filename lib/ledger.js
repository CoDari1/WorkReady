// Multi-industry learning content and courses
import { DATA_REGISTRY } from './industries_data.js';

export function initializeWorkReady() {
  const $ = s => document.querySelector(s), app = $('#app');
  let S = { xp: 0, streak: 0, last: '', done: {}, currentIndustry: 'all' };
  
  try {
    const r = localStorage.getItem('workready_ai') || localStorage.getItem('ledgerai');
    if (r) S = Object.assign(S, JSON.parse(r));
  } catch(e) {}

  const save = () => {
    try {
      localStorage.setItem('workready_ai', JSON.stringify(S));
      localStorage.setItem('ledgerai', JSON.stringify(S)); // backward compatibility
    } catch(e) {}
  };

  const day = d => d.toISOString().slice(0, 10);
  const shuf = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.random() * (i + 1) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fix = s => String(s || '').replace(/(\w)'(\w)/g, '$1’$2');

  function bump() {
    const t = day(new Date()), y = day(new Date(Date.now() - 864e5));
    if (S.last === t) return;
    S.streak = S.last === y ? S.streak + 1 : 1;
    S.last = t;
    save();
  }
  if (S.last && S.last !== day(new Date()) && S.last !== day(new Date(Date.now() - 864e5))) {
    S.streak = 0;
  }

  function getActiveDataset() {
    return DATA_REGISTRY;
  }

  function home() {
    app.className = '';
    const currentInd = S.currentIndustry || 'all';
    const allModules = DATA_REGISTRY.modules;
    const filteredModules = currentInd === 'all'
      ? allModules.slice().sort((a, b) => a.order - b.order)
      : allModules.filter(m => m.industry === currentInd).sort((a, b) => a.order - b.order);

    const totalMods = filteredModules.length;
    const completedCount = filteredModules.filter(m => S.done[m.id]).length;
    const totalAllCompleted = allModules.filter(m => S.done[m.id]).length;
    const pct = totalMods ? Math.round((completedCount / totalMods) * 100) : 0;
    const nextUncompleted = filteredModules.find(m => !S.done[m.id]);
    const firstMod = filteredModules[0] || allModules[0];
    const goMod = nextUncompleted || firstMod;

    const nq = id => DATA_REGISTRY.questions.filter(q => q.module_id === id).length;
    const totalQuestions = currentInd === 'all' 
      ? DATA_REGISTRY.questions.length 
      : DATA_REGISTRY.questions.filter(q => {
          const mod = allModules.find(m => m.id === q.module_id);
          return mod && mod.industry === currentInd;
        }).length;

    // Industry descriptions
    const currentMeta = DATA_REGISTRY.industries.find(i => i.id === currentInd) || {
      id: 'all',
      name: 'All Industries',
      emoji: '🌐',
      eyebrow: 'Universal Responsible AI Learning',
      heroTitle: 'Master Responsible AI across Every Industry.',
      lead: 'Interactive lessons and real-world scenarios on prompting, ethics, privacy, verification, and compliance tailored for professionals across multiple fields.'
    };

    app.innerHTML = `
      <header class="nav">
        <div class="wrap">
          <div class="logo">WorkReady<b>AI</b></div>
          <nav class="links">
            <a href="#industries">Industries</a>
            <a href="#modules">Modules</a>
            <a href="#how">How it works</a>
            <a href="#sources">Sources</a>
          </nav>
          <div class="pills">
            <span class="pill" title="Current Day Streak">🔥 ${S.streak}</span>
            <span class="pill" title="Total XP Earned">⚡ ${S.xp} XP</span>
          </div>
          <button class="ib" id="th" aria-label="Toggle theme">◐</button>
        </div>
      </header>

      <main>
        <section class="wrap hero2">
          <div>
            <span class="eyebrow">${esc(currentMeta.eyebrow || 'Microlearning for modern professionals')}</span>
            <h1>${esc(currentMeta.heroTitle || 'Use AI responsibly in your career.')}</h1>
            <p class="lead">${esc(currentMeta.lead || 'Interactive lessons and real-world scenarios on prompting, ethics, privacy, verification, and compliance across diverse industries.')}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
              <button class="btn" id="go" data-m="${goMod ? goMod.id : ''}" style="max-width:280px">
                ${completedCount === 0 ? 'Start learning' : nextUncompleted ? 'Continue: ' + esc(nextUncompleted.title) : 'Replay: ' + esc(firstMod.title)}
              </button>
              <a href="#industries" class="ghost" style="margin:0;padding:12px 18px;border:1px solid var(--line);border-radius:14px;background:var(--card);text-decoration:none;display:inline-block;font-size:15px;color:var(--ink)">
                Explore tracks ↓
              </a>
            </div>
          </div>
          <div class="pc">
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">
              <h3 style="margin:0">${completedCount === totalMods ? 'Track complete! 🎉' : 'Your progress'}</h3>
              <span style="font-size:13px;font-weight:700;color:var(--pri)">${currentMeta.name}</span>
            </div>
            <p class="sec-sub" style="margin:2px 0 14px">${completedCount} of ${totalMods} modules complete (${totalAllCompleted} total unlocked)</p>
            <div class="bar"><i style="width:${pct}%"></i></div>
            <div class="kp">
              <div><b>${totalMods}</b><span>Modules</span></div>
              <div><b>${totalQuestions}</b><span>Questions</span></div>
              <div><b>${S.xp}</b><span>XP earned</span></div>
            </div>
          </div>
        </section>

        <section class="wrap" id="industries">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <div>
              <h2>Choose Your Industry Track</h2>
              <p class="sec-sub" style="margin-bottom:0">Learn domain-specific safeguards, prompt patterns, regulations, and risk controls.</p>
            </div>
          </div>
          <div class="ind-grid">
            <button class="ind-chip ${currentInd === 'all' ? 'active' : ''}" data-ind="all">
              <span class="ind-ico">🌐</span>
              <div class="ind-body">
                <b>All Industries</b>
                <span>Comprehensive library (${allModules.length} modules)</span>
              </div>
            </button>
            ${DATA_REGISTRY.industries.map(ind => {
              const indMods = allModules.filter(m => m.industry === ind.id);
              const doneMods = indMods.filter(m => S.done[m.id]).length;
              return `
                <button class="ind-chip ${currentInd === ind.id ? 'active' : ''}" data-ind="${ind.id}">
                  <span class="ind-ico">${ind.emoji}</span>
                  <div class="ind-body">
                    <b>${esc(ind.name)}</b>
                    <span>${indMods.length} modules · ${doneMods}/${indMods.length} complete</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="wrap" id="modules">
          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">
            <div>
              <h2>${esc(currentMeta.name)} Modules</h2>
              <p class="sec-sub">Finish modules sequentially to unlock next levels and earn mastery stars.</p>
            </div>
            ${currentInd !== 'all' ? `<button class="ghost" id="show-all-btn" style="margin:0;font-size:14px;color:var(--pri)">Show all tracks</button>` : ''}
          </div>
          <div class="mg">
            ${filteredModules.map((m, idx) => {
              const d = S.done[m.id];
              // First uncompleted module in list is unlocked
              const prevCompleted = idx === 0 || S.done[filteredModules[idx - 1].id];
              const lk = !d && !prevCompleted;
              const indInfo = DATA_REGISTRY.industries.find(i => i.id === m.industry);
              return `
                <button class="mc ${d ? 'done' : lk ? 'lock' : 'cur'}" data-m="${m.id}" ${lk ? 'disabled aria-disabled="true"' : ''}>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <div class="badge">${d ? '✓' : lk ? '🔒' : m.order}</div>
                    ${indInfo && currentInd === 'all' ? `<span class="ind-tag">${indInfo.emoji} ${esc(indInfo.name)}</span>` : ''}
                  </div>
                  <h3>${esc(m.title)}</h3>
                  <p>${esc(m.objective)}</p>
                  <div class="meta">
                    <span>${(DATA_REGISTRY.learn[m.id] || []).length} cards · ${nq(m.id)} questions</span>
                    ${d ? `<span class="st">${'★'.repeat(d)}${'☆'.repeat(3 - d)}</span>` : lk ? '<span>Locked</span>' : '<span class="gt">Start →</span>'}
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="wrap" id="how">
          <h2>How it works</h2>
          <p class="sec-sub">Each microlearning module takes only 3–5 minutes. Built for busy practitioners and students.</p>
          <div class="g3">
            <div class="hw">📖<b>Learn</b><span>Quick visual concept cards clarify key rules, guardrails, and before/after prompt examples.</span></div>
            <div class="hw">✏️<b>Practice</b><span>Realistic scenario questions test judgment, extraction, privacy decisions, and verification.</span></div>
            <div class="hw">🔁<b>Master</b><span>Interactive review loops ensure mistakes turn into permanent professional competence.</span></div>
          </div>
        </section>

        <section class="wrap" id="sources">
          <h2>Standards & Authorities</h2>
          <p class="sec-sub">Content is grounded in authoritative guidelines from government and professional bodies.</p>
          <ul class="src">
            ${Object.values(DATA_REGISTRY.sources).map(s => `
              <li>
                <a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)}</a>
                <span>${esc(s.organization)} ${s.industry ? '· ' + esc(s.industry) : ''}</span>
              </li>
            `).join('')}
          </ul>
        </section>
      </main>

      <footer class="ft">
        WorkReady AI — Multi-Industry Responsible AI Education. Content covers general US professional practice; not official legal, financial, or medical advice.
      </footer>
    `;

    // Bind event listeners
    app.querySelectorAll('.mc').forEach(b => b.onclick = () => start(b.dataset.m));
    const g = $('#go');
    if (g && g.dataset.m) g.onclick = () => start(g.dataset.m);
    
    app.querySelectorAll('.ind-chip').forEach(btn => {
      btn.onclick = () => {
        S.currentIndustry = btn.dataset.ind;
        save();
        home();
        const el = document.getElementById('modules');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      };
    });

    const showAll = $('#show-all-btn');
    if (showAll) {
      showAll.onclick = () => {
        S.currentIndustry = 'all';
        save();
        home();
      };
    }

    const th = $('#th');
    if (th) {
      th.onclick = () => {
        const r = document.documentElement;
        const dk = matchMedia('(prefers-color-scheme:dark)').matches;
        r.dataset.theme = (r.dataset.theme || (dk ? 'dark' : 'light')) === 'dark' ? 'light' : 'dark';
      };
    }
  }

  let L;
  function start(id) {
    const m = DATA_REGISTRY.modules.find(x => x.id === id);
    if (!m) return home();
    app.className = 'l';
    window.scrollTo(0, 0);
    L = {
      m,
      q: shuf(DATA_REGISTRY.questions.filter(q => q.module_id === id)),
      i: 0,
      hearts: 3,
      miss: 0,
      xp: 0,
      total: 0,
      retry: []
    };
    L.total = L.q.length;
    L.c = 0;
    (DATA_REGISTRY.learn[id] || []).length ? learn() : turn();
  }

  function learn() {
    const cs = DATA_REGISTRY.learn[L.m.id] || [];
    if (!cs.length) return turn();
    const c = cs[L.c], last = L.c === cs.length - 1;
    app.innerHTML = `
      <div class="lh">
        <button class="x" id="qt" aria-label="Exit">×</button>
        <div class="prog"><i style="width:${(L.c + 1) / cs.length * 100}%"></i></div>
        <span class="tag">Learn · ${L.c + 1}/${cs.length}</span>
      </div>
      <div class="lc">
        <div class="em">${c.e || '💡'}</div>
        <h2>${esc(c.t)}</h2>
        <p>${esc(c.b)}</p>
        ${c.x ? `<div class="ex bad"><b>Avoid</b>${esc(c.x)}</div>` : ''}
        ${c.g ? `<div class="ex good"><b>Better</b>${esc(c.g)}</div>` : ''}
      </div>
      <button class="hint" id="sk">Skip to quiz</button>
      <div class="dock">
        <div>
          ${L.c ? '<button class="ghost" id="bk" style="margin:0 0 8px">← Back</button>' : ''}
          <button class="btn" id="nx">${last ? 'Start quiz' : 'Next card →'}</button>
        </div>
      </div>
    `;
    $('#qt').onclick = home;
    $('#sk').onclick = turn;
    const b = $('#bk');
    if (b) b.onclick = () => { L.c--; learn(); };
    $('#nx').onclick = () => {
      if (last) turn();
      else { L.c++; learn(); }
    };
  }

  function turn() {
    if (L.i >= L.q.length) return finish(true);
    const q = L.q[L.i];
    L.order = q.interaction === 'short_answer' ? [] : shuf(q.choices.map((_, i) => i));
    L.sel = [];
    L.done = false;
    L.hint = false;
    draw();
  }

  function draw() {
    const q = L.q[L.i], t = q.interaction;
    const sub = {
      single_choice: 'Choose one answer',
      multi_select: 'Select all that apply',
      sequence: 'Tap the steps in the correct order',
      short_answer: 'Type your answer'
    }[t] || 'Choose an answer';

    let body = '';
    if (t === 'short_answer') {
      body = `<input type="text" id="sa" placeholder="Your answer" autocomplete="off" ${L.done ? 'disabled' : ''} value="${esc(L.sel[0] || '')}">`;
    } else if (t === 'sequence') {
      body = `
        <div class="slots">
          ${L.sel.length ? L.sel.map((c, k) => `
            <button class="opt ${L.done ? (c === q.correct[k] ? 'ok' : 'bad') : 'sel'}" data-r="${k}" ${L.done ? 'disabled' : ''}>
              <span class="n">${k + 1}</span>${esc(fix(q.choices[c]))}
            </button>
          `).join('') : '<span class="sub" style="margin:auto">Tap the choices below to arrange them</span>'}
        </div>
        <div class="opts">
          ${L.order.filter(c => !L.sel.includes(c)).map(c => `
            <button class="opt" data-c="${c}" ${L.done ? 'disabled' : ''}>
              ${esc(fix(q.choices[c]))}
            </button>
          `).join('')}
        </div>
      `;
    } else {
      body = `
        <div class="opts">
          ${L.order.map(c => {
            let cls = '';
            const on = L.sel.includes(c);
            if (L.done) {
              const ok = t === 'single_choice' ? c === q.correct : q.correct.includes(c);
              if (ok) cls = 'ok';
              else if (on) cls = 'bad';
            } else if (on) cls = 'sel';
            return `
              <button class="opt ${cls}" data-c="${c}" ${L.done ? 'disabled' : ''}>
                <span class="n">${on ? '✓' : ''}</span>${esc(fix(q.choices[c]))}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const ready = t === 'sequence' ? L.sel.length === q.choices.length : t === 'short_answer' ? (L.sel[0] || '').trim().length > 0 : L.sel.length > 0;
    let dock;
    if (L.done) {
      const ok = L.ok;
      const src = (q.source_ids || []).map(s => DATA_REGISTRY.sources[s]).filter(Boolean).slice(0, 2);
      dock = `
        <div class="dock ${ok ? 'ok' : 'bad'}">
          <div>
            <div class="fb">
              <b>${ok ? 'Correct!' : 'Not quite'}</b>${esc(fix(q.explanation))}
              ${ok ? '' : q.interaction === 'short_answer' ? `<small>Accepted: ${esc(q.correct[0])}</small>` : ''}
              ${src.length ? `<small>Source: ${src.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.organization)}</a>`).join(', ')}</small>` : ''}
            </div>
            <button class="btn ${ok ? 'g' : 'r'}" id="nx">Continue</button>
          </div>
        </div>
      `;
    } else {
      dock = `
        <div class="dock">
          <div>
            <button class="btn" id="ck" ${ready ? '' : 'disabled'}>Check</button>
          </div>
        </div>
      `;
    }

    app.innerHTML = `
      <div class="lh">
        <button class="x" id="qt" aria-label="Quit">×</button>
        <div class="prog"><i style="width:${(L.i / L.q.length) * 100}%"></i></div>
        <span class="hearts">♥ ${L.hearts}</span>
      </div>
      <div class="tag">${esc(q.lesson)}</div>
      <div class="q">${esc(fix(q.prompt))}</div>
      <div class="sub">${sub}</div>
      ${body}
      ${L.done ? '' : `<button class="hint" id="hb">${L.hint ? '' : 'Need a hint?'}</button><div class="hinttxt">${L.hint ? '💡 ' + esc(fix(q.hint)) : ''}</div>`}
      ${dock}
    `;

    $('#qt').onclick = home;
    if (!L.done) {
      const hb = $('#hb');
      if (hb) hb.onclick = () => { L.hint = true; draw(); };
      const sa = $('#sa');
      if (sa) {
        sa.oninput = () => {
          L.sel = [sa.value];
          const ck = $('#ck');
          if (ck) ck.disabled = !sa.value.trim();
        };
        sa.onkeydown = e => { if (e.key === 'Enter' && sa.value.trim()) check(); };
        setTimeout(() => sa.focus(), 50);
      }
      app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        const c = +b.dataset.c;
        if (t === 'single_choice') L.sel = [c];
        else if (t === 'multi_select') L.sel = L.sel.includes(c) ? L.sel.filter(x => x !== c) : [...L.sel, c];
        else L.sel.push(c);
        draw();
      });
      app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        L.sel.splice(+b.dataset.r, 1);
        draw();
      });
      const ck = $('#ck');
      if (ck) ck.onclick = check;
    } else {
      const nx = $('#nx');
      if (nx) nx.onclick = next;
    }
  }

  function check() {
    const q = L.q[L.i], t = q.interaction;
    let ok;
    if (t === 'single_choice') ok = L.sel[0] === q.correct;
    else if (t === 'multi_select') ok = L.sel.length === q.correct.length && q.correct.every(c => L.sel.includes(c));
    else if (t === 'sequence') ok = q.correct.every((c, k) => L.sel[k] === c);
    else {
      const v = (L.sel[0] || '').trim().toLowerCase();
      if (!v) return;
      ok = q.correct.some(a => String(a).toLowerCase() === v || String(a).toLowerCase().replace(/[$,\s\-]/g, '') === v.replace(/[$,\s\-]/g, ''));
    }
    L.ok = ok;
    L.done = true;
    if (ok) {
      L.xp += (q.difficulty || 1) * 10;
    } else {
      L.hearts--;
      L.miss++;
      L.retry.push(q);
    }
    draw();
  }

  function next() {
    if (!L.ok && L.hearts <= 0) return finish(false);
    L.i++;
    if (L.i >= L.q.length && L.retry.length && !L.round2) {
      L.round2 = true;
      L.q = L.q.concat(L.retry);
      L.retry = [];
    }
    turn();
  }

  function finish(win) {
    const stars = win ? (L.miss === 0 ? 3 : L.miss <= 1 ? 2 : 1) : 0;
    if (win) {
      bump();
      const bonus = stars * 10;
      S.xp += L.xp + bonus;
      S.done[L.m.id] = Math.max(S.done[L.m.id] || 0, stars);
      save();
    }
    app.innerHTML = `
      <div class="res">
        <div class="big">${win ? '🎉' : '💪'}</div>
        <h2>${win ? 'Module complete!' : 'Out of hearts'}</h2>
        <p class="sub">${win ? esc(L.m.title) + ': ' + esc(L.m.objective) : 'Review the explanations and try again. Mistakes are how this sticks.'}</p>
        ${win ? `<div class="stars" style="font-size:34px;color:var(--gold);letter-spacing:6px">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>` : ''}
        <div class="stats">
          <div class="stat"><b>+${win ? L.xp + stars * 10 : 0}</b><span>XP earned</span></div>
          <div class="stat"><b>${L.miss}</b><span>Missed</span></div>
          <div class="stat"><b>🔥 ${S.streak}</b><span>Day streak</span></div>
        </div>
        <button class="btn" id="a">${win ? 'Back to modules' : 'Try again'}</button><br>
        <button class="ghost" id="b">${win ? 'Replay for more stars' : 'Back to modules'}</button>
      </div>
    `;
    $('#a').onclick = () => win ? home() : start(L.m.id);
    $('#b').onclick = () => win ? start(L.m.id) : home();
  }

  home();
  return () => app.replaceChildren();
}
