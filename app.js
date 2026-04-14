/* ============================================================
   MI ANALYSIS — Main Application JavaScript
   © Raj Designing | MI Analysis by RJ
   ============================================================ */

"use strict";

// ── Initialization ──────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initParticles();
  initNavbar();
  initScrollReveal();
  initCounters();
  initAboutSection();
  initOwnershipSection();
  initTrophiesSection();
  initPlayersSection();
  initStatsSection();
  initSeasonsSection();
  initSquadsSection();
  initMatchesSection();
  initRecordsSection();
  initFunFacts();
  initStadiumSection();
  initBackToTop();
  initModalClose();
  initMobileNav();
  initPlayerFilters();
  initMatchFilters();
  initRecordsTabs();
});

// ── Loader ──────────────────────────────────────────────────
function initLoader() {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.style.overflow = "";
  }, 2400);
  document.body.style.overflow = "hidden";
}

// ── Particles ───────────────────────────────────────────────
function initParticles() {
  const container = document.getElementById("heroParticles");
  if (!container) return;
  const count = 28;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 14 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ── Navbar ──────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    // Back to top button
    const btn = document.getElementById("backToTop");
    if (window.scrollY > 500) btn.classList.add("visible");
    else btn.classList.remove("visible");

    // Active nav link via IntersectionObserver replacement
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY + 100 >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle("active", l.dataset.section === current);
    });
  });

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = document.getElementById(link.dataset.section);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
        document.getElementById("navMenu").classList.remove("open");
        document.getElementById("hamburger").classList.remove("open");
      }
    });
  });
}

// ── Mobile Nav ──────────────────────────────────────────────
function initMobileNav() {
  const ham = document.getElementById("hamburger");
  const menu = document.getElementById("navMenu");
  ham.addEventListener("click", () => {
    ham.classList.toggle("open");
    menu.classList.toggle("open");
  });
}

// ── Scroll Reveal ───────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  document.querySelectorAll(".section > .container").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// ── Counter Animation ───────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll("[data-target]");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ── Back to Top ─────────────────────────────────────────────
function initBackToTop() {
  document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ── Modal Close ─────────────────────────────────────────────
function initModalClose() {
  const overlay = document.getElementById("playerModal");
  document.getElementById("modalClose").addEventListener("click", closeModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

function closeModal() {
  document.getElementById("playerModal").classList.remove("open");
  document.body.style.overflow = "";
}

function openModal(player) {
  const modal = document.getElementById("playerModal");
  const body = document.getElementById("modalBody");

  const isLegend = player.category === "legend";
  const initials = player.name.split(" ").map(n => n[0]).join("").slice(0, 2);
  const st = player.miStats;

  const achievHtml = (player.achievements || []).map(a => `<div class="modal-achievement">${a}</div>`).join("");

  let statsHtml = "";
  if (st.runs !== undefined) {
    statsHtml = `
      <div class="modal-stat-box"><div class="modal-stat-val">${st.runs.toLocaleString()}</div><div class="modal-stat-lbl">Runs</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.matches}</div><div class="modal-stat-lbl">Matches</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.avg}</div><div class="modal-stat-lbl">Average</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.sr}</div><div class="modal-stat-lbl">Strike Rate</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.hs}</div><div class="modal-stat-lbl">Highest Score</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.fifties}</div><div class="modal-stat-lbl">Fifties</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.hundreds}</div><div class="modal-stat-lbl">Centuries</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.sixes}</div><div class="modal-stat-lbl">Sixes</div></div>
      <div class="modal-stat-box"><div class="modal-stat-val">${st.fours}</div><div class="modal-stat-lbl">Fours</div></div>
    `;
  }
  if (st.wickets !== undefined && st.wickets > 0) {
    statsHtml += `
      <div class="modal-stat-box"><div class="modal-stat-val">${st.wickets}</div><div class="modal-stat-lbl">Wickets</div></div>
      ${st.economy ? `<div class="modal-stat-box"><div class="modal-stat-val">${st.economy}</div><div class="modal-stat-lbl">Economy</div></div>` : ""}
      ${st.bbi ? `<div class="modal-stat-box"><div class="modal-stat-val">${st.bbi}</div><div class="modal-stat-lbl">Best Bowling</div></div>` : ""}
    `;
  }

  body.innerHTML = `
    <div class="modal-header">
      <div class="modal-player-avatar">${initials}</div>
      <div class="modal-player-info">
        <div class="modal-player-name">${player.name}</div>
        <div class="modal-player-role">${player.role}</div>
        <div class="modal-player-meta">
          ${player.nationality ? `<span class="modal-meta-chip">🌍 ${player.nationality}</span>` : ""}
          ${player.dob ? `<span class="modal-meta-chip">📅 ${player.dob}</span>` : ""}
          ${player.jerseyNo ? `<span class="modal-meta-chip"># ${player.jerseyNo}</span>` : ""}
          ${player.battingStyle ? `<span class="modal-meta-chip">🏏 ${player.battingStyle}</span>` : ""}
          ${player.miSince ? `<span class="modal-meta-chip">MI: ${player.miSince}–${player.miUntil}</span>` : ""}
          <span class="modal-meta-chip">${isLegend ? "🌟 MI Legend" : "💪 Current"}</span>
        </div>
      </div>
    </div>
    <div class="modal-body-content">
      <div class="modal-section">
        <div class="modal-section-title">📊 MI Career Statistics</div>
        <div class="modal-stats-grid">${statsHtml}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">📖 Player Profile</div>
        <p class="modal-bio">${player.bio}</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">🏅 Achievements</div>
        <div class="modal-achievements">${achievHtml}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">💡 Fun Fact</div>
        <div class="modal-funfact">${player.funFact}</div>
      </div>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

// ── About Section ───────────────────────────────────────────
function initAboutSection() {
  const d = MI_DATA;
  const f = d.franchise;

  // Bio
  const bio = document.getElementById("about-bio");
  if (bio) bio.textContent = f.bio;

  // Quick Facts
  const factsEl = document.getElementById("aboutFacts");
  if (factsEl) {
    const facts = [
      { label: "Founded", value: f.founded },
      { label: "Home Ground", value: f.homeGround.split(",")[0] },
      { label: "Owner", value: "Reliance Industries" },
      { label: "Captains", value: "Sachin→Rohit→Hardik" },
      { label: "IPL Titles", value: f.titles },
      { label: "Net Worth", value: "~$1.3 Billion USD" },
    ];
    factsEl.innerHTML = facts.map(f => `
      <div class="fact-pill">
        <div class="fact-pill-label">${f.label}</div>
        <div class="fact-pill-value">${f.value}</div>
      </div>
    `).join("");
  }

  // Title Years
  const tyEl = document.getElementById("titleYears");
  if (tyEl) {
    tyEl.innerHTML = d.trophies.filter(t => t.title === "IPL Champion")
      .map(t => `<div class="title-year-badge">${t.year}</div>`).join("");
  }

  // Achievement chips
  const achEl = document.getElementById("achievementChips");
  if (achEl) {
    const achievements = [
      "5x IPL Champions — record in franchise history",
      "7 IPL Finals appearances — most ever",
      "Home at Wankhede — 62+ wins in 94 home matches",
      "100M+ fan base — most followed IPL franchise",
      "50M+ social media followers — largest in IPL",
      "1 Champions League T20 title (2010)",
    ];
    achEl.innerHTML = achievements.map(a => `<div class="achievement-chip">${a}</div>`).join("");
  }
}

// ── Ownership Section ───────────────────────────────────────
function initOwnershipSection() {
  const ow = MI_DATA.ownership;

  const owGrid = document.getElementById("ownershipGrid");
  if (owGrid) {
    const icons = ["👸", "👑"];
    owGrid.innerHTML = ow.ownerPersons.map((o, i) => `
      <div class="owner-card reveal">
        <div class="owner-avatar">${icons[i] || "⭐"}</div>
        <div class="owner-name">${o.name}</div>
        <div class="owner-role">${o.role}</div>
        <p class="owner-fact">${o.fact}</p>
      </div>
    `).join("");
  }

  const mgGrid = document.getElementById("managementGrid");
  if (mgGrid) {
    const icons = ["🏏", "🎯", "⚾", "🏆", "🦁"];
    mgGrid.innerHTML = ow.management.map((m, i) => `
      <div class="mgmt-card reveal">
        <div class="mgmt-icon">${icons[i] || "🌟"}</div>
        <div class="mgmt-name">${m.name}</div>
        <div class="mgmt-role">${m.role}</div>
        <p class="mgmt-fact">${m.fact}</p>
      </div>
    `).join("");
  }
}

// ── Trophies Section ──────────────────────────────────────
function initTrophiesSection() {
  const grid = document.getElementById("trophiesGrid");
  if (!grid) return;

  grid.innerHTML = MI_DATA.trophies.map(t => {
    const isIpl = t.title === "IPL Champion";
    const resultCls = isIpl ? "ipl-title" : "other-title";
    return `
      <div class="trophy-card ${resultCls} reveal">
        <div class="trophy-card-header">
          <div class="trophy-year-badge">${t.year}</div>
          <div class="trophy-header-info">
            <div class="trophy-title-text">${t.title}</div>
            <div class="trophy-vs">vs ${t.opponent}</div>
          </div>
          <div class="trophy-emoji-big">${isIpl ? "🏆" : "🥇"}</div>
        </div>
        <div class="trophy-card-body">
          <span class="trophy-result-badge">${t.result}</span>
          <div class="trophy-detail-row">
            <span class="trophy-detail-label">🏟 Venue</span>
            <span class="trophy-detail-val">${t.venue}</span>
          </div>
          <div class="trophy-detail-row">
            <span class="trophy-detail-label">🏅 MOM</span>
            <span class="trophy-detail-val">${t.momFinal}</span>
          </div>
          <p class="trophy-description">${t.highlights}</p>
        </div>
      </div>
    `;
  }).join("");
}

// ── Players Section ──────────────────────────────────────
function initPlayersSection() {
  const grid = document.getElementById("playersGrid");
  if (!grid) return;

  const players = MI_DATA.players;
  grid.innerHTML = players.map(p => {
    const st = p.miStats;
    const initials = p.name.split(" ").map(n => n[0]).join("").slice(0, 2);

    // Determine country flag emoji
    const flagMap = {
      "Indian": "🇮🇳", "Sri Lankan": "🇱🇰", "West Indian": "🇹🇹",
      "South African": "🇿🇦", "New Zealand": "🇳🇿", "Australian": "🇦🇺",
    };
    const flag = flagMap[p.nationality] || "🌍";

    let stat1Val, stat1Lbl, stat2Val, stat2Lbl, stat3Val, stat3Lbl;
    if (st.runs !== undefined) {
      stat1Val = st.runs.toLocaleString(); stat1Lbl = "Runs";
      stat2Val = st.avg; stat2Lbl = "Average";
      stat3Val = st.sixes; stat3Lbl = "Sixes";
    } else {
      stat1Val = st.wickets; stat1Lbl = "Wickets";
      stat2Val = st.economy; stat2Lbl = "Economy";
      stat3Val = st.bbi; stat3Lbl = "Best";
    }

    return `
      <div class="player-card reveal" data-category="${p.category}" data-id="${p.id}">
        <div class="player-card-header">
          <div class="player-number">${p.jerseyNo || ""}</div>
          <div class="player-header-info">
            <div class="player-name">${p.name}</div>
            <span class="player-role-badge">${p.role}</span>
          </div>
          <div class="player-flag">${flag}</div>
        </div>
        <div class="player-card-body">
          <div class="player-mini-stats">
            <div class="player-mini-stat">
              <div class="player-mini-stat-val">${stat1Val}</div>
              <div class="player-mini-stat-lbl">${stat1Lbl}</div>
            </div>
            <div class="player-mini-stat">
              <div class="player-mini-stat-val">${stat2Val}</div>
              <div class="player-mini-stat-lbl">${stat2Lbl}</div>
            </div>
            <div class="player-mini-stat">
              <div class="player-mini-stat-val">${stat3Val}</div>
              <div class="player-mini-stat-lbl">${stat3Lbl}</div>
            </div>
          </div>
          <button class="view-profile-btn" onclick="openPlayerModal(${p.id})">
            View Full Profile →
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function openPlayerModal(id) {
  const player = MI_DATA.players.find(p => p.id === id);
  if (player) openModal(player);
}
window.openPlayerModal = openPlayerModal;

// ── Player Filter ────────────────────────────────────────
function initPlayerFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".player-card").forEach(card => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });
}

// ── Stats Section ────────────────────────────────────────
let currentStatsTab = "runs";

function initStatsSection() {
  renderStatsTable("runs");

  document.querySelectorAll(".stats-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".stats-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentStatsTab = tab.dataset.tab;
      renderStatsTable(currentStatsTab);
    });
  });
}

function getRankBadgeClass(rank) {
  if (rank === 1) return "gold";
  if (rank === 2) return "silver";
  if (rank === 3) return "bronze";
  return "";
}

function renderStatsTable(tab) {
  const wrap = document.getElementById("statsTableWrap");
  if (!wrap) return;

  let headers = [], rows = [];

  if (tab === "runs") {
    headers = ["#", "Player", "M", "Runs", "Avg", "SR", "HS", "50s", "100s", "6s", "4s"];
    rows = MI_DATA.allTimeRunscorers.map(p => `
      <tr>
        <td><span class="rank-badge ${getRankBadgeClass(p.rank)}">${p.rank}</span></td>
        <td class="player-name-cell">${p.name}</td>
        <td>${p.matches}</td>
        <td class="highlight-val">${p.runs.toLocaleString()}</td>
        <td>${p.avg}</td>
        <td>${p.sr}</td>
        <td>${p.hs}</td>
        <td>${p.fifties}</td>
        <td>${p.hundreds}</td>
        <td>${p.sixes}</td>
        <td>${p.fours}</td>
      </tr>
    `);
  } else if (tab === "wickets") {
    headers = ["#", "Player", "M", "Wickets", "Avg", "Econ", "SR", "Best"];
    rows = MI_DATA.allTimeWicketTakers.map(p => `
      <tr>
        <td><span class="rank-badge ${getRankBadgeClass(p.rank)}">${p.rank}</span></td>
        <td class="player-name-cell">${p.name}</td>
        <td>${p.matches}</td>
        <td class="highlight-val">${p.wickets}</td>
        <td>${p.avg}</td>
        <td>${p.economy}</td>
        <td>${p.sr}</td>
        <td>${p.bbi}</td>
      </tr>
    `);
  } else if (tab === "sixes") {
    headers = ["#", "Player", "Matches", "Sixes", "Avg Sixes/Match"];
    rows = MI_DATA.sixHitters.map(p => `
      <tr>
        <td><span class="rank-badge ${getRankBadgeClass(p.rank)}">${p.rank}</span></td>
        <td class="player-name-cell">${p.name}</td>
        <td>${p.matches}</td>
        <td class="highlight-val">${p.sixes}</td>
        <td>${(p.sixes / p.matches).toFixed(2)}</td>
      </tr>
    `);
  } else if (tab === "fours") {
    headers = ["#", "Player", "Matches", "Fours", "Avg Fours/Match"];
    rows = MI_DATA.fourHitters.map(p => `
      <tr>
        <td><span class="rank-badge ${getRankBadgeClass(p.rank)}">${p.rank}</span></td>
        <td class="player-name-cell">${p.name}</td>
        <td>${p.matches}</td>
        <td class="highlight-val">${p.fours}</td>
        <td>${(p.fours / p.matches).toFixed(2)}</td>
      </tr>
    `);
  }

  wrap.innerHTML = `
    <table class="stats-table">
      <thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.join("")}</tbody>
    </table>
  `;
}

// ── Seasons Section ──────────────────────────────────────
function initSeasonsSection() {
  const seasons = MI_DATA.seasonRecords;
  const select = document.getElementById("seasonSelect");

  seasons.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.year;
    opt.textContent = `IPL ${s.year}`;
    select.appendChild(opt);
  });

  select.addEventListener("change", () => renderSeasons(select.value));
  renderSeasons("all");
}

function renderSeasons(filter) {
  const grid = document.getElementById("seasonsGrid");
  if (!grid) return;

  const seasons = filter === "all"
    ? MI_DATA.seasonRecords
    : MI_DATA.seasonRecords.filter(s => s.year == filter);

  grid.innerHTML = seasons.map(s => {
    const isChamp = s.winner.includes("Mumbai Indians");
    const resultCls = isChamp ? "champion"
      : s.miResult.includes("Finalist") ? "runner" : "other";

    const badgeCls = isChamp ? "champion"
      : s.miResult.includes("Finalist") || s.miResult.includes("Runner") ? "runner" : "other";

    return `
      <div class="season-card ${isChamp ? "champions" : ""} reveal">
        <div class="season-card-header">
          <div class="season-year">${s.year}</div>
          <span class="season-result-badge ${badgeCls}">${isChamp ? "🏆 Champions" : s.miResult}</span>
        </div>
        <div class="season-card-body">
          <div class="season-stats-row">
            <div class="season-stat-box">
              <div class="season-stat-val">${s.wins}</div>
              <div class="season-stat-lbl">Wins</div>
            </div>
            <div class="season-stat-box">
              <div class="season-stat-val">${s.losses}</div>
              <div class="season-stat-lbl">Losses</div>
            </div>
            <div class="season-stat-box">
              <div class="season-stat-val">${s.points}</div>
              <div class="season-stat-lbl">Points</div>
            </div>
          </div>
          <div class="season-top-performers">
            <div class="season-performer">
              <div>
                <div class="season-performer-name">🏏 ${s.topBatsman.name}</div>
                <div class="season-performer-role">Top Batsman</div>
              </div>
              <div class="season-performer-stat">${s.topBatsman.runs} runs</div>
            </div>
            <div class="season-performer">
              <div>
                <div class="season-performer-name">🎯 ${s.topBowler.name}</div>
                <div class="season-performer-role">Top Bowler</div>
              </div>
              <div class="season-performer-stat">${s.topBowler.wickets} wkts</div>
            </div>
            <div class="season-performer">
              <div>
                <div class="season-performer-name">⚡ ${s.topSixer.name}</div>
                <div class="season-performer-role">Top Six Hitter</div>
              </div>
              <div class="season-performer-stat">${s.topSixer.sixes} sixes</div>
            </div>
          </div>
          <div class="season-notable">${s.notable}</div>
        </div>
      </div>
    `;
  }).join("");
}

// ── Squads Section ────────────────────────────────────────
function initSquadsSection() {
  const squads = MI_DATA.squads;
  const years = Object.keys(squads).sort((a, b) => b - a);
  const tabsEl = document.getElementById("squadYearTabs");

  tabsEl.innerHTML = years.map((yr, i) => `
    <button class="squad-year-tab ${i === 0 ? "active" : ""}" data-yr="${yr}">${yr}</button>
  `).join("");

  tabsEl.querySelectorAll(".squad-year-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll(".squad-year-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSquad(btn.dataset.yr);
    });
  });

  renderSquad(years[0]);
}

function renderSquad(year) {
  const squad = MI_DATA.squads[year];
  if (!squad) return;
  const el = document.getElementById("squadDisplay");

  const isTitleYear = MI_DATA.franchise.titleYears.includes(+year);

  el.innerHTML = `
    <div class="squad-header">
      <div class="squad-header-text">
        <h3>IPL ${year} Squad ${isTitleYear ? "🏆" : ""}</h3>
        <p>Captain: <strong style="color:var(--mi-gold)">${squad.captain}</strong> | Coach: ${squad.coach}</p>
      </div>
      <div class="squad-meta">
        <div class="squad-meta-item">
          <div class="squad-meta-val">${squad.players.length}</div>
          <div class="squad-meta-lbl">Players</div>
        </div>
        <div class="squad-meta-item">
          <div class="squad-meta-val">${squad.foreignPlayers.length}</div>
          <div class="squad-meta-lbl">Overseas</div>
        </div>
        <div class="squad-meta-item">
          <div class="squad-meta-val">${squad.players.length - squad.foreignPlayers.length}</div>
          <div class="squad-meta-lbl">Indians</div>
        </div>
      </div>
    </div>
    <div class="squad-body">
      <p style="margin-bottom:16px;font-size:0.82rem;color:var(--text-muted);font-weight:600;letter-spacing:1px;text-transform:uppercase">
        🟦 = Overseas Player
      </p>
      <div class="squad-players-grid">
        ${squad.players.map(pl => {
          const isF = squad.foreignPlayers.includes(pl);
          return `<span class="squad-player-pill ${isF ? "foreign" : ""}">${isF ? "🌍 " : ""}${pl}</span>`;
        }).join("")}
      </div>
    </div>
  `;
}

// ── Matches Section ────────────────────────────────────────
function initMatchesSection() {
  const grid = document.getElementById("matchesGrid");
  if (!grid) return;

  grid.innerHTML = MI_DATA.iconicMatches.map(m => {
    const typeLabels = {
      final: "IPL Final", thriller: "Thriller",
      record: "Record Breaker", milestone: "Milestone"
    };
    return `
      <div class="match-card reveal" data-mtype="${m.type}">
        <div class="match-card-header">
          <div class="match-type-emoji">${m.emoji}</div>
          <div class="match-header-info">
            <div class="match-title">${m.title}</div>
            <div class="match-date">📅 ${m.date} | 🏟 ${m.venue.split(",")[0]}</div>
          </div>
          <span class="match-result-ribbon">${typeLabels[m.type] || m.type}</span>
        </div>
        <div class="match-card-body">
          <div class="match-score-display">
            <div class="match-score-box">
              <div class="match-score-val">${m.miScore}</div>
              <div class="match-score-lbl">MI Score</div>
            </div>
            <div class="match-vs-badge">vs</div>
            <div class="match-score-box">
              <div class="match-score-val">${m.opponentScore}</div>
              <div class="match-score-lbl">${m.opponent}</div>
            </div>
          </div>
          <div class="match-mom">
            <span class="match-mom-label">🏅 MOM: </span>
            <span class="match-mom-val">${m.momPlayer} — ${m.momScore}</span>
          </div>
          <div class="match-heroes">
            ${m.heroesOfMatch.map(h => `<span class="match-hero-chip">${h}</span>`).join("")}
          </div>
          <div class="match-result-ribbon" style="display:inline-block;margin-bottom:10px;font-size:0.8rem;padding:4px 14px;border-radius:20px;background:var(--mi-sky);color:var(--mi-blue);font-weight:700">
            📊 Result: ${m.result}
          </div>
          <p class="match-description">${m.description}</p>
        </div>
      </div>
    `;
  }).join("");
}

// ── Match Filters ────────────────────────────────────────
function initMatchFilters() {
  document.querySelectorAll(".match-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".match-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.mfilter;
      document.querySelectorAll(".match-card").forEach(card => {
        const match = f === "all" || card.dataset.mtype === f;
        card.classList.toggle("hidden", !match);
      });
    });
  });
}

// ── Records Section ────────────────────────────────────────
let currentRecordTab = "batting";

function initRecordsSection() {
  renderRecords("batting");
  document.querySelectorAll(".rec-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".rec-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentRecordTab = tab.dataset.rtab;
      renderRecords(currentRecordTab);
    });
  });
}

function renderRecords(tab) {
  const grid = document.getElementById("recordsGrid");
  if (!grid) return;

  const records = MI_DATA.records[tab] || [];
  const icons = {
    batting: ["🏏", "📊", "🎯", "🌟", "⚡", "💯", "⚾", "🔥", "🤝"],
    bowling: ["🎯", "📈", "💨", "🔁", "⚡", "🛡"],
    team: ["🏆", "🥇", "💪", "📅", "🌟"]
  };

  grid.innerHTML = records.map((r, i) => `
    <div class="record-card reveal">
      <div class="record-icon">${(icons[tab] || [])[i] || "🌟"}</div>
      <div class="record-info">
        <div class="record-name">${r.record}</div>
        <div class="record-value">${r.value}</div>
        <div class="record-player">${r.player}</div>
        <div class="record-context">${r.vs}</div>
      </div>
    </div>
  `).join("");
}

// ── Fun Facts ─────────────────────────────────────────────
function initFunFacts() {
  const grid = document.getElementById("factsGrid");
  if (!grid) return;

  grid.innerHTML = MI_DATA.funFacts.map((fact, i) => `
    <div class="fact-card reveal">
      <div class="fact-number">${String(i + 1).padStart(2, "0")}</div>
      <div class="fact-text">${fact}</div>
    </div>
  `).join("");
}

// ── Stadium Section ────────────────────────────────────────
function initStadiumSection() {
  const el = document.getElementById("stadiumLayout");
  if (!el) return;
  const s = MI_DATA.stadium;

  el.innerHTML = `
    <div class="stadium-visual reveal">
      <div class="stadium-icon">🏟</div>
      <div class="stadium-name-display">${s.name}</div>
      <div class="stadium-location">📍 ${s.location}</div>
      <div class="stadium-capacity-badge">⛟ ${s.capacity.toLocaleString()} Capacity</div>
    </div>
    <div class="stadium-facts">
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">📅</div>
        <div>
          <div class="stadium-fact-label">Established</div>
          <div class="stadium-fact-val">${s.established}</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">🌿</div>
        <div>
          <div class="stadium-fact-label">Pitch Surface</div>
          <div class="stadium-fact-val">${s.surface}</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">🏏</div>
        <div>
          <div class="stadium-fact-label">Pitch Type</div>
          <div class="stadium-fact-val">${s.pitchType}</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">📊</div>
        <div>
          <div class="stadium-fact-label">Highest IPL Score</div>
          <div class="stadium-fact-val">${s.highestScore}</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">💪</div>
        <div>
          <div class="stadium-fact-label">MI Home Record</div>
          <div class="stadium-fact-val">${s.miRecord}</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">🌟</div>
        <div>
          <div class="stadium-fact-label">Avg 1st Innings Score</div>
          <div class="stadium-fact-val">${s.avgFirstInningsScore} runs</div>
        </div>
      </div>
      <div class="stadium-fact-row reveal">
        <div class="stadium-fact-icon">🎺</div>
        <div>
          <div class="stadium-fact-label">Famous For</div>
          <div class="stadium-fact-val">${s.famousFor.join(", ")}</div>
        </div>
      </div>
      <div class="stadium-desc-card reveal">${s.description}</div>
    </div>
  `;
}

// ── Scroll Spy (re-init on DOM changes) ──────────────────
document.addEventListener("scroll", () => {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) el.classList.add("visible");
  });
}, { passive: true });
