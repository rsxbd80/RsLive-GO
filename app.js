(function () {
  try {
    if (!document.getElementById('rsliveDisplayFont')) {
      var l = document.createElement('link');
      l.id = 'rsliveDisplayFont';
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
      document.head.appendChild(l);
    }
  } catch (e) {}
})();

/* Rs Live Go v108 - Clean & Crash-Safe Initialization + Full Admin Sync + Worker Config */
(function () {
  try {
    if (window.top !== window.self) {
      document.documentElement.innerHTML = '';
      location.replace('about:blank');
      return;
    }
  } catch (e) {}
  document.addEventListener('contextmenu', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    e.preventDefault();
  }, true);
})();

window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  window._deferredPrompt = e;
});

function mountRsLiveApp() {
  var appRoot = document.getElementById('app');
  if (!appRoot) {
    appRoot = document.createElement('div');
    appRoot.id = 'app';
    document.body.appendChild(appRoot);
  }
  if (appRoot.dataset.rsliveMounted === '1') return;
  appRoot.dataset.rsliveMounted = '1';

  appRoot.innerHTML = `
<style>
:root{
  --bg-main:#090C10;
  --bg-elev:#11161D;
  --bg-card:#141A22;
  --bg-card-2:#19202A;
  --bg-pill:#1A212B;
  --border-subtle:#222A35;
  --border-strong:#2E3846;
  --text-primary:#F3F6FA;
  --text-secondary:#9AA6B8;
  --text-muted:#6E7A8C;
  --accent:#FF7A00;
  --accent-soft:rgba(255,122,0,.14);
  --live:#EF4444;
}
*{margin:0;padding:0;box-sizing:border-box;user-select:none;-webkit-user-select:none}
*:not(.live-dot):not(.head-live-dot):not(.live-badge-dot):not(.notif-bell-highlight):not(.notif-pulse-ring){animation:none!important;transition:none!important}
@keyframes liveDotPulse{
  0%{transform:scale(.9);box-shadow:0 0 0 0 rgba(248,113,113,.75)}
  70%{transform:scale(1.15);box-shadow:0 0 0 6px rgba(248,113,113,0)}
  100%{transform:scale(.9);box-shadow:0 0 0 0 rgba(248,113,113,0)}
}
@keyframes notifRing{
  0%,100%{transform:rotate(0deg) scale(1)}
  15%{transform:rotate(12deg) scale(1.06)}
  30%{transform:rotate(-10deg) scale(1.06)}
  45%{transform:rotate(7deg) scale(1.03)}
  60%{transform:rotate(-4deg) scale(1.01)}
  75%{transform:rotate(2deg) scale(1)}
}
.card,.match-card,.cat-box{box-shadow:none!important}
#grid img{content-visibility:auto}
#grid{content-visibility:auto;contain-intrinsic-size:1000px}
html,body{height:100%;width:100%;background:var(--bg-main);color:var(--text-primary);font-family:Poppins,system-ui,-apple-system,sans-serif;overflow-x:hidden}
body{display:flex;flex-direction:column}
#app{display:flex;flex-direction:column;flex:1;min-height:0}
.sticky{flex-shrink:0;z-index:100}

/* HEADER */
header{background:rgba(9,12,16,.96);padding:12px 12px 10px;border-bottom:1px solid #171D25}
.header-top{display:flex;align-items:center;gap:10px;min-height:42px}
.logo{display:flex;align-items:center;gap:9px;cursor:pointer;min-width:0}
.logo img#headerLogoImg{width:34px;height:34px;border-radius:10px;object-fit:contain;display:none;background:var(--bg-card);padding:3px;border:1px solid var(--border-subtle);flex-shrink:0}
.logo-text .name{font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;font-size:24px;font-weight:900;letter-spacing:.3px;line-height:1.02;white-space:nowrap;color:#FFFFFF!important}
.logo-text .name i{font-style:normal;color:var(--accent)!important;font-weight:800;letter-spacing:.5px}
.logo-text .tag{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:8.5px;letter-spacing:2.6px;color:var(--text-secondary)!important;font-weight:700;margin-top:4px;white-space:nowrap;text-transform:uppercase}
.top-actions{margin-left:auto;display:flex;gap:7px;flex-shrink:0}
.icon-btn{width:40px;height:40px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:var(--text-primary);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;flex-shrink:0}
.icon-btn:active{transform:scale(.94);background:var(--bg-card-2)}
.icon-btn svg{width:20px;height:20px;fill:none;stroke:var(--text-primary);stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}

/* Notification Bell Button & Badge */
#headerBellBtn.has-notis{
  background:var(--bg-elev);
  border-color:var(--border-subtle);
  box-shadow:none;
}
#headerBellBtn.has-notis svg{
  stroke:var(--text-primary);
  animation:notifRing 2.6s ease-in-out infinite;
  transform-origin:top center;
}
#notifBadge{
  position:absolute;
  top:-6px;
  right:-6px;
  background:#FF3B30;
  color:#FFFFFF;
  font-size:10px;
  font-weight:900;
  min-width:19px;
  height:19px;
  border-radius:999px;
  display:none;
  align-items:center;
  justify-content:center;
  padding:0 5px;
  border:2px solid #F3F6FA;
  box-shadow:0 3px 10px rgba(255,59,48,.55);
  letter-spacing:.1px;
  z-index:2;
}

/* LIVE & UPCOMING SUB-PAGES BAR UNDER HEADER */
#subPageBar{
  display:none;
  background:linear-gradient(180deg,rgba(12,16,22,.98),rgba(9,12,16,.98));
  border-bottom:1px solid #1A222E;
  padding:8px 12px;
  gap:8px;
  align-items:center;
}
#subPageBar.show{display:grid;grid-template-columns:1fr 1fr}
.subpage-btn{
  position:relative;
  overflow:hidden;
  height:38px;
  border-radius:12px;
  border:1px solid #222B38;
  background:linear-gradient(165deg,#141A23 0%,#0E131A 100%);
  color:#9AA6B8;
  font-size:12px;
  font-weight:700;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:7px;
  cursor:pointer;
  letter-spacing:.2px;
}
.subpage-btn:active{transform:scale(.98)}
.subpage-btn .sp-dot{width:6.5px;height:6.5px;border-radius:999px;flex-shrink:0}
.subpage-btn .sp-cnt{
  font-size:10.5px;
  font-weight:800;
  padding:2px 7.5px;
  border-radius:999px;
  background:#171E28;
  color:#9AA6B8;
  border:1px solid #253040;
}
.subpage-btn[data-page="live"] .sp-dot{background:#E05252}
.subpage-btn.active[data-page="live"]{
  background:linear-gradient(180deg,#1A1517 0%,#12151C 100%);
  border-color:rgba(248,113,113,.38);
  color:#FFFFFF;
}
.subpage-btn.active[data-page="live"] .sp-dot{
  background:#FF5A5F;
  animation:liveDotPulse 1.5s infinite;
}
.subpage-btn.active[data-page="live"] .sp-cnt{
  background:rgba(239,68,68,.18);
  color:#FCA5A5;
  border-color:rgba(248,113,113,.34);
}
.subpage-btn[data-page="upcoming"] .sp-dot{background:#34B384}
.subpage-btn.active[data-page="upcoming"]{
  background:linear-gradient(180deg,#121C19 0%,#11161D 100%);
  border-color:rgba(52,211,153,.36);
  color:#FFFFFF;
}
.subpage-btn.active[data-page="upcoming"] .sp-dot{background:#34D399}
.subpage-btn.active[data-page="upcoming"] .sp-cnt{
  background:rgba(16,185,129,.16);
  color:#6EE7B7;
  border-color:rgba(52,211,153,.32);
}

/* DYNAMIC SPORT FILTER BAR */
#sportFilterBar{
  display:flex;
  align-items:center;
  gap:7px;
  overflow-x:auto;
  padding:2px 2px 10px;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
}
#sportFilterBar::-webkit-scrollbar{display:none}
.sport-pill{
  display:inline-flex;
  align-items:center;
  gap:5px;
  height:31px;
  padding:0 12px;
  border-radius:999px;
  border:1px solid #222B38;
  background:linear-gradient(165deg,#141A23 0%,#0E131B 100%);
  color:#9AA6B8;
  font-size:11.5px;
  font-weight:700;
  cursor:pointer;
  white-space:nowrap;
  flex-shrink:0;
  letter-spacing:.15px;
}
.sport-pill:active{transform:scale(.97)}
.sport-pill .sp-pill-cnt{
  font-size:10px;
  font-weight:800;
  padding:1px 6px;
  border-radius:999px;
  background:#18202C;
  color:#8FA0B5;
  border:1px solid #253041;
}
.sport-pill.active{
  background:linear-gradient(165deg,#1E2736 0%,#151C27 100%);
  border-color:#3B4C66;
  color:#FFFFFF;
}
.sport-pill.active .sp-pill-cnt{
  background:rgba(255,122,0,.16);
  color:#FFB36B;
  border-color:rgba(255,122,0,.35);
}

/* SEARCH BAR */
#searchOverlay{display:none;position:fixed;top:0;left:0;right:0;z-index:6000;background:var(--bg-main);height:64px;padding:10px 12px;align-items:center;gap:8px;border-bottom:1px solid var(--border-subtle)}
#searchOverlay.open{display:flex}
#searchBack{width:40px;height:40px;min-width:40px;border:1px solid var(--border-subtle);background:var(--bg-elev);border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
#searchBack svg{width:19px;height:19px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#searchPill{flex:1;position:relative;display:flex;align-items:center}
#search{width:100%;padding:11px 42px 11px 15px;border-radius:14px;border:1px solid var(--border-strong)!important;background:var(--bg-elev)!important;color:#fff;font-size:14px;font-weight:600;outline:none!important;user-select:text;-webkit-user-select:text;box-shadow:none!important}
#search::placeholder{color:var(--text-muted);font-weight:500}
#searchClear{width:28px;height:28px;min-width:28px;border:0;background:#26303E;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;position:absolute;right:8px;top:50%;transform:translateY(-50%);z-index:2}
#searchClear svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round}
body.search-open .sticky{display:none!important}
body.search-open #scrollArea{padding-top:64px!important;padding-bottom:84px}
body.search-open #grid{padding-top:4px!important;margin-top:0!important}
body.search-open #featured{display:none!important}
body.search-open #homeEmpty{display:none!important}
body.search-open #bottomNav{display:flex!important}
body.search-open #matchesSection{display:none!important}
body.search-open #searchCountBar{padding:4px 12px 2px!important;margin:0!important}

/* MAIN LAYOUT & BANNERS */
.desktop-wrap{display:flex;flex-direction:column;flex:1;min-height:0}
#mainCol{flex:1;min-height:0;display:flex;flex-direction:column}
#scrollArea{flex:1;overflow-y:auto;padding-bottom:86px;background:var(--bg-main)}
#noticeBar{display:none;background:#1A1510;color:#FFB36B;border-bottom:1px solid rgba(255,122,0,.3);font-size:11.5px;font-weight:700;padding:8px 12px;text-align:center}
#heroBanner{display:none;margin:10px 12px 2px;background:linear-gradient(135deg,#171F2B 0%,#0E131A 100%);border:1px solid #263141;border-radius:16px;padding:15px;color:#fff;overflow:hidden}
#heroBanner.show{display:block}
#heroBanner b{font-size:16px;font-weight:800;line-height:1.3;display:block;color:#fff}
#heroBanner span{font-size:12px;font-weight:500;display:block;margin-top:4px;color:var(--text-secondary)}
#featured{display:none;margin:10px 12px 4px;background:linear-gradient(135deg,#1A1512 0%,#121720 100%);border:1px solid rgba(255,122,0,.32);border-radius:16px;padding:12px 14px;cursor:pointer}
#featured b{font-size:14px;color:#fff;font-weight:800;display:block;margin-top:2px}
#adsBanner{display:none;margin:10px 12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;overflow:hidden;cursor:pointer}
#adsBanner.show{display:block}
#adsBanner img{width:100%;display:block;max-height:120px;object-fit:cover}
#adsBanner small{display:block;text-align:center;font-size:9px;letter-spacing:2px;color:var(--text-muted);padding:5px;background:#0D1116}

/* EVENTS MATCH CARDS */
#matchesSection{display:none;padding:10px 10px 6px}
.matches-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;padding:0 2px;flex-wrap:nowrap}
.matches-head strong{font-size:13px;letter-spacing:.75px;color:#E2E8F0;font-weight:800;display:inline-flex;align-items:center;gap:7px;white-space:nowrap;flex-shrink:0;border:none!important;background:none!important;padding:0!important;border-radius:0!important;box-shadow:none!important}
.matches-head > span{background:linear-gradient(145deg,#161D28,#11161E);color:#B8C4D6;border:1px solid #263140;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;flex-shrink:0}
#matchesGrid{display:grid;grid-template-columns:1fr;gap:10px}
.match-card{
  position:relative;
  background:linear-gradient(170deg,#161D27 0%,#10151D 55%,#0C1016 100%);
  border:1px solid #242E3C;
  border-radius:16px;
  padding:11px 12px;
  cursor:pointer;
  overflow:hidden;
  min-width:0;
  box-shadow:0 8px 22px rgba(0,0,0,.35)!important;
}
.match-card::before{
  content:"";
  position:absolute;
  top:0;left:14px;right:14px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.11),transparent);
  pointer-events:none;
}
.match-card.is-live{border-color:rgba(248,113,113,.26)}
.match-card:hover{border-color:#324054}
.matches-head .head-live-dot{
  width:6.5px!important;
  height:6.5px!important;
  min-width:6.5px!important;
  max-width:6.5px!important;
  min-height:6.5px!important;
  max-height:6.5px!important;
  padding:0!important;
  border:0!important;
  border-radius:999px!important;
  background:#FF5A5F!important;
  display:inline-block!important;
  flex-shrink:0!important;
  animation:liveDotPulse 1.5s infinite!important;
  will-change:transform,box-shadow!important;
}
.match-card:active{transform:scale(.99)}
.match-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;min-width:0}
.match-top-left{display:flex;align-items:center;gap:6px;flex:1;min-width:0;overflow:hidden}
.sport-badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;color:#A6B4C8}
.match-event-title{font-size:10.5px;font-weight:700;color:#8A96A8;text-align:left;margin:0;line-height:1.2;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Live Badge */
.match-badge{
  display:inline-flex;
  align-items:center;
  gap:6px;
  border-radius:999px;
  padding:4px 10px 4px 8px;
  font-size:9.5px;
  font-weight:900;
  letter-spacing:.65px;
  flex-shrink:0;
  white-space:nowrap;
  border:1px solid transparent;
  line-height:1;
}
.match-badge .live-dot{
  width:6.5px;
  height:6.5px;
  min-width:6.5px;
  border-radius:999px;
  background:#FF5A5F;
  display:inline-block;
  animation:liveDotPulse 1.5s infinite;
}
.match-badge.live{
  background:linear-gradient(135deg,rgba(239,68,68,.22) 0%,rgba(153,27,27,.24) 100%);
  color:#FFECEE;
  border-color:rgba(248,113,113,.45);
  box-shadow:0 0 14px rgba(239,68,68,.22),inset 0 1px 0 rgba(255,255,255,.10);
}
.match-badge.upcoming{background:rgba(16,185,129,.12);color:#34D399;border-color:rgba(16,185,129,.25)}
.match-badge.soon{background:rgba(244,63,94,.14);color:#FDA4AF;border-color:rgba(244,63,94,.26)}
.match-badge.today{background:rgba(245,158,11,.13);color:#FCD34D;border-color:rgba(245,158,11,.25)}
.match-badge.tomorrow{background:rgba(56,189,248,.12);color:#7DD3FC;border-color:rgba(56,189,248,.24)}

.match-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px;padding:4px 2px}
.match-team{min-width:0;display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}
.team-logo-wrap{width:42px;height:42px;min-width:42px;min-height:42px;border-radius:999px;background:linear-gradient(145deg,#1C2430,#131922);border:1px solid #2C3747;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;position:relative}
.team-logo-wrap img{width:100%;height:100%;object-fit:contain;padding:3px;display:block;content-visibility:visible!important}
.team-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1E2632;color:#E2E8F0;font-weight:800;font-size:12px}
.match-team b{font-size:12px;letter-spacing:.15px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#F8FAFC;font-weight:700;max-width:100%}
.match-vs{display:flex;align-items:center;justify-content:center;align-self:center}
.match-vs .vs-txt{font-size:9.5px;font-weight:800;letter-spacing:.7px;background:#181F29;color:#8A96A8;border:1px solid #26303D;padding:2px 7px;border-radius:999px}
.match-venue-line{font-size:10px;color:#8390A2;text-align:center;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.match-bottom{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:7px;padding-top:7px;border-top:1px solid #1E2530;min-width:0;flex-wrap:nowrap}
.match-time{font-size:11px;color:#94A3B8;font-weight:600;min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#161C24;border:1px solid #202834;padding:5px 9px;border-radius:9px}
.match-action{border:1px solid #2F3B4C;border-radius:999px;padding:6px 14px;font-size:11px;font-weight:700;color:#F8FAFC;background:linear-gradient(180deg,#1C2430,#141A23);cursor:pointer;flex-shrink:0;white-space:nowrap}
.match-action:hover:not(:disabled){border-color:#44546B;background:#222C3B}
.match-action:disabled{opacity:.4;cursor:not-allowed}
.match-countdown{color:#E2E8F0;font-size:11.5px;font-weight:800;text-align:right;white-space:nowrap;flex-shrink:0;background:linear-gradient(145deg,#171F2A,#121821);border:1px solid #283342;padding:5px 10px;border-radius:10px;line-height:1.25}
.match-countdown small{display:block;font-size:8px;color:#8B98AB;font-weight:800;letter-spacing:1px}
.subpage-empty{padding:26px 16px;text-align:center;color:var(--text-secondary);background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px}
.subpage-empty b{display:block;color:#fff;font-size:14px;margin-bottom:5px}
.subpage-empty span{font-size:12px;color:var(--text-muted)}

/* CHANNEL & CATEGORY GRID */
#grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:9px 12px}
.card{
  position:relative;
  background:linear-gradient(165deg,#151C26 0%,#10151C 100%);
  border:1px solid #222C3A;
  border-radius:15px;
  min-height:70px;
  height:70px;
  width:100%;
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:flex-start;
  gap:10px;
  padding:10px 12px;
}
.card::before{
  content:"";
  position:absolute;
  top:0;left:12px;right:12px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);
  pointer-events:none;
}
.card:hover{border-color:#303D50}
.card:active{transform:scale(.98);background:var(--bg-card-2)}
.card img{width:46px;height:46px;min-width:46px;object-fit:contain;background:#FFFFFF!important;border:1px solid #DCE2EA!important;border-radius:11px;padding:3px;pointer-events:none;flex-shrink:0}
.card .c-txt{flex:1;min-width:0;display:flex;align-items:center;justify-content:flex-start;text-align:left;pointer-events:none}
.card p{font-size:13.5px;letter-spacing:.1px;line-height:1.25;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;font-weight:700;color:#F1F5F9;pointer-events:none}
body.view-list #grid{grid-template-columns:1fr!important;gap:9px}
body.view-list .card{min-height:70px;height:70px;padding:10px 14px}
body.view-list .card img{width:48px;height:48px;min-width:48px}
body.view-list .card p{font-size:14px}
body.view-compact #grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}
body.view-compact .card{min-height:60px;height:60px;padding:8px 10px;flex-direction:row;gap:9px;text-align:left}
body.view-compact .card img{width:36px;height:36px;min-width:36px}
body.view-compact .card .c-txt{justify-content:flex-start}
body.view-compact .card p{font-size:12px;text-align:left;-webkit-line-clamp:1}
.fav-pop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:26px;pointer-events:none;z-index:5;background:rgba(0,0,0,.5);border-radius:14px}

.cat-box{
  position:relative;
  background:linear-gradient(165deg,#151C26 0%,#10151C 100%);
  border:1px solid #222C3A;
  border-radius:15px;
  min-height:66px;
  height:66px;
  width:100%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:10px 14px;
  cursor:pointer;
}
.cat-box::before{
  content:"";
  position:absolute;
  top:0;left:12px;right:12px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);
  pointer-events:none;
}
.cat-box:hover{border-color:#303D50}
.cat-box:active{transform:scale(.98);background:var(--bg-card-2)}
.cat-box .cat-name{font-size:14px;letter-spacing:.1px;line-height:1.25;font-weight:700;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text-primary);pointer-events:none}
.cat-box .cat-name.fav{color:#FACC15;font-weight:800}
.cat-box .cat-count{font-size:11.5px;font-weight:700;color:#B4C0D2;background:#18202B;border:1px solid #283344;padding:3px 9px;border-radius:999px;flex-shrink:0;pointer-events:none}

/* TOAST & MISC */
#toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);background:#161D27;border:1px solid var(--border-strong);color:#fff;padding:9px 16px;border-radius:999px;font-size:12px;font-weight:700;z-index:99999;opacity:0;pointer-events:none;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
#toast.show{opacity:1}
#homeEmpty{display:none;text-align:center;padding:28px 16px;color:var(--text-secondary)}
#homeEmpty b{color:#fff;font-size:14px;display:block;margin-bottom:4px}
#homeEmpty button{margin-top:12px;padding:9px 20px;border-radius:999px;border:1px solid var(--border-strong);background:var(--bg-elev);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer}
#loadMoreWrap{text-align:center;padding:6px 12px 18px;display:none}
#loadMoreBtn{width:100%;max-width:320px;padding:11px 16px;border-radius:13px;background:var(--bg-elev);color:var(--text-primary);font-size:12px;font-weight:700;border:1px solid var(--border-strong);cursor:pointer}
#siteFooter{padding:14px 12px 18px;text-align:center;color:var(--text-muted);font-size:11px;line-height:1.6}

/* SETTINGS OVERLAY */
#settingsOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:2000;flex-direction:column;overflow-y:auto}
#settingsOverlay.open{display:flex}
.set-head{display:flex;align-items:center;gap:12px;padding:14px;position:sticky;top:0;background:rgba(9,12,16,.96);border-bottom:1px solid #171D25;z-index:2}
.set-back{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.set-back svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.set-head h2{font-size:19px;font-weight:800;color:#fff}
.set-body{padding:8px 12px 28px;display:flex;flex-direction:column;gap:8px}
.set-label{font-size:10.5px;letter-spacing:1.6px;color:var(--text-muted);font-weight:800;padding:12px 4px 2px;text-transform:uppercase}
.set-row{display:flex;align-items:center;gap:12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;padding:13px 14px;cursor:pointer}
.set-row:active{background:var(--bg-card-2)}
.set-row .ico{width:34px;height:34px;min-width:34px;border-radius:10px;background:var(--bg-pill);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:center;color:var(--accent)!important;flex-shrink:0}
.set-row .ico svg{width:18px;height:18px;fill:none;stroke:var(--accent)!important;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#adminPanelRow{display:flex!important}
#adminPanelRow .ico{background:var(--accent-soft)!important;border-color:rgba(255,122,0,.35)!important}
.set-row span{flex:1;font-size:14.5px;font-weight:600;color:var(--text-primary);line-height:1.3}
.set-row .arrow{color:var(--text-muted);font-size:18px;flex:none}
.toggle{width:46px;height:26px;border-radius:999px;background:#1A212B;position:relative;flex-shrink:0;cursor:pointer;border:1px solid var(--border-strong)}
.toggle:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#7D899C}
.toggle.on{border-color:var(--accent)!important;background:var(--accent)!important}
.toggle.on:after{left:23px;background:#090C10!important}
.set-expand{display:none;padding:4px 2px}.set-expand.open{display:block}
.set-input{width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--border-strong);background:var(--bg-elev);color:#fff;font-size:13.5px;outline:none;margin:4px 0;user-select:text;-webkit-user-select:text}
.set-btn{width:100%;padding:11px;border:0;border-radius:12px;background:var(--accent)!important;color:#090C10!important;font-weight:800;font-size:13.5px;cursor:pointer;margin-top:4px}
.pl-item{display:flex;align-items:center;gap:6px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:12px;padding:10px 12px;margin-top:6px;flex-wrap:wrap}
.pl-item b{flex:1;min-width:0;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0;color:#fff}
.pl-item button{border:0;padding:6px 10px;border-radius:999px;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0}
.pl-item .view{background:#F3F6FA!important;color:#090C10!important}
.pl-item .edit{background:var(--bg-pill)!important;color:var(--accent)!important;border:1px solid var(--border-subtle)}
.pl-item .del{background:#2A1417;color:#FF7370;border:1px solid #4A2227}
.edit-box{width:100%;display:flex;flex-direction:column;gap:6px;margin-top:8px}

/* ABOUT OVERLAY */
#aboutOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:3000;flex-direction:column;overflow-y:auto}
#aboutOverlay.open{display:flex}
.about-head{display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid #171D25}
.about-head button{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer}
.about-head button svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.about-head h2{font-size:19px;font-weight:800;color:#fff}
.about-body{padding:18px 18px 28px;text-align:center;display:flex;flex-direction:column;align-items:center}
.about-logo{width:92px;height:92px;border-radius:22px;background:var(--bg-card);display:flex;align-items:center;justify-content:center;border:1px solid var(--border-strong);margin:4px 0 14px;overflow:hidden;padding:8px}
.about-logo img{width:100%;height:100%;object-fit:contain;display:block}
.about-body h1{font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;font-size:26px;font-weight:900;letter-spacing:.3px;line-height:1.05;color:#FFFFFF!important}.about-body h1 i{font-style:normal;color:var(--accent)!important;font-weight:800;letter-spacing:.5px}
.about-body .ver{color:var(--text-secondary);font-size:13px;margin-top:4px;font-weight:600}
.about-info{margin-top:18px;width:100%;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;padding:14px;text-align:center}
.about-info b{font-size:14.5px;display:block;line-height:1.65;color:#fff}
.about-info span{font-size:13px;color:var(--text-secondary);display:block;line-height:1.6}
.about-thanks{margin-top:18px}
.about-thanks b{font-size:14.5px;color:#fff}
.about-thanks p{font-size:13px;color:var(--text-secondary);line-height:1.6;margin-top:6px}
.about-btn{width:100%;max-width:360px;padding:12px 14px;border:0;border-radius:13px;background:var(--accent)!important;color:#090C10!important;font-weight:800;font-size:13.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px}
.about-copy{margin-top:20px;color:var(--text-muted);font-size:12px}

/* POPUPS & MODALS */
#telePopup{display:none;position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:99999;align-items:center;justify-content:center;padding:20px}
#telePopup.open{display:flex}
.tele-card{background:var(--bg-card);border:1px solid var(--border-strong);border-radius:20px;padding:22px 18px;width:100%;max-width:340px;text-align:center;position:relative}
#telePopupCloseX{position:absolute;top:12px;right:12px;width:30px;height:30px;border-radius:999px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2}
.tele-card .t-ico{width:60px;height:60px;margin:0 auto 12px;border-radius:18px;background:#229ED9;display:flex;align-items:center;justify-content:center}
.tele-card .t-ico svg{width:30px;height:30px;fill:#fff}
.tele-card b{font-size:17px;display:block;color:#fff}
.tele-card p{font-size:12.5px;color:var(--text-secondary);margin:6px 0 14px;line-height:1.55}
.tele-card .t-join{width:100%;padding:12px;border:0;border-radius:12px;background:var(--accent);color:#090C10;font-weight:800;font-size:13.5px;cursor:pointer}
.tele-card .t-close{width:100%;padding:10px;border:1px solid var(--border-subtle);border-radius:12px;background:var(--bg-elev);color:var(--text-secondary);font-weight:700;font-size:12.5px;cursor:pointer;margin-top:8px}

#notifOverlay{display:none;position:fixed;inset:0;background:rgba(4,6,10,.76);backdrop-filter:blur(6px);z-index:99999;align-items:flex-start;justify-content:center;padding:14px 12px 18px}
#notifOverlay.open{display:flex}
.notif-sheet{background:linear-gradient(180deg,#151C26 0%,#0E131A 100%);width:100%;max-width:460px;max-height:78vh;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--border-strong);box-shadow:0 18px 44px rgba(0,0,0,.65)}
.notif-head{display:flex;align-items:center;gap:10px;padding:13px 15px;border-bottom:1px solid var(--border-subtle);background:rgba(16,22,30,.95)}
.notif-bell-ico{width:34px;height:34px;min-width:34px;border-radius:11px;background:var(--accent-soft);border:1px solid rgba(255,122,0,.35);display:flex;align-items:center;justify-content:center;color:var(--accent);font-size:15px}
.notif-head h3{font-size:16px;font-weight:800;flex:1;color:#fff;line-height:1.2}
.notif-head h3 small{display:block;font-size:11px;font-weight:500;color:var(--text-secondary);margin-top:2px}
.notif-head button{background:var(--bg-elev);color:#fff;border:1px solid var(--border-subtle);width:32px;height:32px;border-radius:999px;cursor:pointer;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.notif-list{overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px}
.notif-item{background:var(--bg-card);border:1px solid var(--border-subtle);border-left:3px solid var(--accent);border-radius:14px;padding:12px 13px}
.notif-item b{font-size:13.5px;line-height:1.35;display:block;color:#fff;font-weight:700}
.notif-item p{font-size:12px;color:var(--text-secondary);line-height:1.55;margin-top:4px;white-space:pre-line}
.notif-item small{display:block;font-size:10px;color:var(--text-muted);margin-top:6px}

#adminOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:99999;flex-direction:column}
#adminOverlay.open{display:flex}
#adminTop{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--bg-elev);border-bottom:1px solid var(--border-subtle);flex-shrink:0}
#adminTop b{flex:1;font-size:14.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#adminCloseBtn{border:0;background:var(--live);color:#fff;padding:8px 15px;border-radius:999px;font-weight:800;cursor:pointer;font-size:12px;flex-shrink:0}
#adminFrame{flex:1;width:100%;border:0;background:#090C10;display:block}
#searchCountBar{display:none;padding:8px 12px 2px;font-size:12px;color:var(--text-secondary);font-weight:700}
#searchCountBar b{color:var(--accent)}

/* BOTTOM NAVIGATION */
#bottomNav{position:fixed;bottom:0;left:0;right:0;z-index:500;background:rgba(9,12,16,.97);border-top:1px solid #1C2430;display:flex;gap:6px;padding:6px 10px calc(6px + env(safe-area-inset-bottom))}
.bnav{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:6px 4px;border-radius:12px;cursor:pointer;border:1px solid transparent;background:transparent;color:var(--text-muted);min-height:48px}
.bnav .b-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.bnav .b-txt{font-size:11px;font-weight:700}
.bnav.active{color:#FFFFFF!important;background:linear-gradient(180deg,#18202C 0%,#121720 100%)!important;border-color:#2A3546!important}
.bnav.active .b-ico svg{stroke:var(--accent)!important}
.tele{display:none!important}

@media(min-width:768px){
  #subPageBar{padding:8px 16px;gap:10px;max-width:520px}
  #grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;padding:10px 16px}
  .card{min-height:74px;height:74px;padding:10px 14px;gap:12px}
  .card img{width:50px;height:50px;min-width:50px}
  .card p{font-size:14px}
  .cat-box{min-height:68px;height:68px;padding:10px 15px}
  .cat-box .cat-name{font-size:14.5px}
  .cat-box .cat-count{font-size:12px;padding:3px 10px}
  #matchesGrid{grid-template-columns:repeat(2,1fr);gap:11px}
}
@media(min-width:1024px){
  #grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:12px;padding:12px 18px}
  .card{min-height:78px;height:78px;padding:11px 15px;gap:13px}
  .card img{width:54px;height:54px;min-width:54px}
  .card p{font-size:14.5px}
  .cat-box{min-height:72px;height:72px;padding:11px 16px}
  .cat-box .cat-name{font-size:15px}
  body.view-compact #grid{grid-template-columns:repeat(6,minmax(0,1fr))!important}
}
</style>
<div id="searchOverlay"><button id="searchBack"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><div id="searchPill"><input id="search" placeholder="Search Channel..." autocomplete="off"><button id="searchClear"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div></div>
<div id="searchCountBar"><span id="searchCount"></span></div>
<div id="noticeBar"></div>
<div class="sticky">
  <header><div class="header-top"><div class="logo" id="logoTap"><img id="headerLogoImg" src="" alt=""><div class="logo-text"><div class="name" id="siteTitleEl">RS <i>LIVE</i> GO</div><div class="tag" id="taglineEl">LIVE TV • BANGLADESH</div></div></div><div class="top-actions"><button class="icon-btn" id="searchBtn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button class="icon-btn" id="viewBtn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></button><button class="icon-btn" id="headerBellBtn"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span id="notifBadge">0</span></button><button class="icon-btn" id="settingsBtn"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l-.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg></button></div></div></header>
  <div id="subPageBar">
    <button class="subpage-btn active" id="subPageLive" data-page="live" onclick="switchMatchSubPage('live')"><span class="sp-dot"></span><span>Live</span><span class="sp-cnt" id="livePageCount">0</span></button>
    <button class="subpage-btn" id="subPageUpcoming" data-page="upcoming" onclick="switchMatchSubPage('upcoming')"><span class="sp-dot"></span><span>Upcoming</span><span class="sp-cnt" id="upcomingPageCount">0</span></button>
  </div>
</div>
<div class="desktop-wrap"><div id="cats"></div><div id="mainCol"><div id="scrollArea"><div id="heroBanner"><b id="heroTitleEl"></b><span id="heroSubEl"></span></div><section id="matchesSection">
  <div class="matches-head"><strong id="matchesHeadingTitle">LIVE MATCHES</strong><span id="matchesCount"></span></div>
  <div id="sportFilterBar"></div>
  <div id="matchesGrid"></div>
</section><div id="homeEmpty"><b>No Live / Upcoming Match Right Now</b><span>Showing all channels below</span><br><button onclick="switchTab('home')">All TV</button></div><div id="featured"><div style="font-size:11px;color:#fff;font-weight:800">FEATURED LIVE</div><b id="featName"></b><br><span style="font-size:11px;color:#C8CBD6">Watch Now →</span></div><div id="grid"></div><div id="adsBanner" onclick="if(window._adLink) window.open(window._adLink,'_blank')"><img id="adsImg" src=""><small>ADVERTISEMENT</small></div><div id="loadMoreWrap"><button id="loadMoreBtn" onclick="loadMore()">Load More ↓</button></div><div id="siteFooter"></div></div></div></div>
<div id="toast"></div>
<div id="telePopup"><div class="tele-card"><button id="telePopupCloseX">✕</button><div class="t-ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><b id="telePopupTitle">Telegram এ জয়েন করো</b><p id="telePopupDesc">নতুন ম্যাচ আর আপডেট সবার আগে পেতে Telegram এ জয়েন করো</p><button class="t-join" id="telePopupJoin">Join Now →</button><button class="t-close" id="telePopupLater">পরে দেখবো</button></div></div>

<div id="notifOverlay"><div class="notif-sheet"><div class="notif-head"><div class="notif-bell-ico">🔔</div><h3>Notifications<small>Latest updates & live matches</small></h3><button id="notifCloseBtn" onclick="document.getElementById('notifOverlay').classList.remove('open')">✕</button></div><div class="notif-list" id="notifList"></div></div></div>
<div id="adminOverlay"><div id="adminTop"><b>🛡️ Admin Panel</b><button id="adminCloseBtn">✕ Close</button></div><iframe id="adminFrame" allow="clipboard-write"></iframe></div>
<div id="settingsOverlay"><div class="set-head"><button class="set-back" id="settingsBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>Settings</h2></div><div class="set-body">
<div class="set-label">PLAYLIST</div>
<div class="set-row" id="adminPanelRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 2.5l7.5 3v6.2c0 4.8-3.2 8.3-7.5 9.8-4.3-1.5-7.5-5-7.5-9.8V5.5l7.5-3z"/><path d="M9 11.5l2 2 4-4.5"/></svg></div><span>Admin Panel</span><span class="arrow">›</span></div>
<div class="set-row" id="addPlRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></div><span>Add New Playlist</span><span class="arrow">›</span></div>
<div class="set-expand" id="addPlBox"><input class="set-input" id="newPlName" placeholder="Playlist Name"><input class="set-input" id="newPlUrl" placeholder="M3U URL - https://.../playlist.m3u"><button class="set-btn" id="addPlBtn">+ Add Playlist</button></div>
<div class="set-row" id="myPlRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></div><span>My Playlists</span><span class="arrow">›</span></div>
<div class="set-expand" id="myPlBox"><div id="myPlList"></div></div>
<div class="set-label">PLAYER</div>
<div class="set-row" id="networkStreamRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg></div><span>Network Stream</span><span class="arrow">›</span></div>
<div class="set-expand" id="networkStreamBox"><input class="set-input" id="directUrl" placeholder="Paste channel link - https://.../channel.m3u8"><button class="set-btn" id="playDirectBtn">▶ Play Now</button></div>
<div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/></svg></div><span>TV Mode</span><button class="toggle" id="tvModeToggle"></button></div>
<div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><path d="M6 2h12v4a6 6 0 01-12 0V2z"/><path d="M6 4H3v2a5 5 0 005 5M18 4h3v2a5 5 0 01-5 5"/><path d="M12 12v4"/><path d="M8 20h8"/><path d="M10 16h4v4h-4z"/></svg></div><span>Events Mode</span><button class="toggle" id="eventsModeToggle"></button></div>
<div class="set-label">APP</div>
<div class="set-row" id="checkUpdateRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 11-2.64-6.36"/><path d="M21 3v6h-6"/></svg></div><span>Check for Update</span></div>
<div class="set-row" id="settingsInstallBtn"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/></svg></div><span>Install App</span><span class="arrow">›</span></div>
<div class="set-row" id="teleRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><span>Telegram</span></div>
<div class="set-row" id="whatsappRow" style="display:none"><div class="ico"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg></div><span>WhatsApp</span></div>
<div class="set-row" id="aboutRow"><div class="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.5" r="1" fill="#fff" stroke="none"/></svg></div><span>About</span><span class="arrow">›</span></div>
</div></div>
<div id="aboutOverlay"><div class="about-head"><button class="set-back" id="aboutBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>About</h2></div><div class="about-body"><div class="about-logo"><img id="aboutLogoImg" src="https://i.postimg.cc/8zt8qftS/rslivego.png" alt="Rs Live Go Logo" onerror="this.onerror=null;this.src='https://i.postimg.cc/hvk9Sqqf/rsgo.png';"></div><h1 id="aboutSiteName">RS <i>LIVE</i> GO</h1><div class="ver">Version 2.3</div><div class="about-info"><b>Developed By : Rs Live Team</b><span id="aboutCustomText">App : Rs Live Go</span><span>Dhaka, Bangladesh</span></div><div class="about-thanks"><b>Thanks for using Rs Live Go.</b><p>Join Telegram for updates & support.</p></div><button class="about-btn" id="aboutTeleBtn">Join our Telegram</button><button class="about-btn" id="aboutShareBtn">Share this app</button><div class="about-copy" id="aboutCopyText">© 2026 Rs Live Go. All rights reserved.</div></div></div>
<a class="tele" id="teleBtn" href="https://t.me/RsLiveGo" target="_blank" rel="noopener"></a>
<nav id="bottomNav"><button class="bnav active" id="navEvents" onclick="switchTab('events')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H5a3 3 0 003 5M16 6h3a3 3 0 01-3 5"/><path d="M12 13v4M8 20h8M10 17h4"/></svg></span><span class="b-txt">Events</span></button><button class="bnav" id="navHome" onclick="switchTab('home')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg></span><span class="b-txt">Home</span></button><button class="bnav" id="navCategory" onclick="switchTab('category')"><span class="b-ico"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span class="b-txt">Categories</span></button></nav>
`;

  /* Hide splash / loader elements from host index.html */
  try {
    ['splash', 'loader', 'loading', 'preloader', 'splashScreen', 'loadingScreen'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    document.querySelectorAll('.splash,.loader,.loading-screen,.preloader,#splash-screen').forEach(function (el) {
      el.style.display = 'none';
    });
  } catch (e) {}
}

const ABOUT_LOGO_URL = 'https://i.postimg.cc/8zt8qftS/rslivego.png';
const ADMIN_PANEL_URL = 'https://rsgoadmin.bestiptv-pro.workers.dev/';
const SITE_URL = 'https://rslivego.pages.dev';
const DEFAULT = {
  siteName: 'RS LIVE GO',
  tagline: 'LIVE TV • BANGLADESH',
  telegram: 'https://t.me/RsLiveGo',
  whatsapp: '',
  searchPh: 'Search Channel...',
  searchOn: true,
  proxyUrl: '',
  notice: '',
  showNotice: false,
  featName: '',
  featUrl: '',
  featDrm: '',
  featLicense: '',
  featKeyId: '',
  featKey: '',
  featToken: '',
  showFeat: false,
  playlists: [],
  eventsMode: true,
  tvMode: false,
  autoQuality: true,
  quality: 'auto',
  autoPlay: true,
  fullBtn: true,
  themeColor: '#FF7A00',
  bgColor: '#090C10',
  logoUrl: '',
  aboutText: '',
  footerText: '',
  heroTitle: '',
  heroSub: '',
  showHero: true,
  showLiveSec: true,
  showChanSec: true,
  showTrend: true,
  adsOn: false,
  adImg: '',
  adLink: '',
  telePopup: true,
  popupTitle: 'Telegram এ জয়েন করো',
  popupBtn: 'Join Now →',
  waterMark: true,
  waterText: 'RS LIVE GO',
  seoTitle: '',
  seoDesc: '',
  seoKey: '',
  gaId: 'G-WFG156QL5T'
};
const DEFAULT_CAT_LOGO = 'https://i.postimg.cc/hvk9Sqqf/rsgo.png';
const PROXY_BASE_FALLBACK = 'https://api.allorigins.win/raw?url=';
const WORKER_BASE = 'https://rslive.bestiptv-pro.workers.dev/';
const CONFIG_URL = WORKER_BASE;
const SPORTS_DATA_URL = WORKER_BASE + 'sports';

let saved = null;
try { saved = JSON.parse(localStorage.getItem('rslive_config') || 'null'); } catch (e) {}
if (!saved || !Array.isArray(saved.playlists)) saved = null;
const CFG = Object.assign({}, DEFAULT, saved || {});

let _cloudLoaded = false;
let _cloudPromise = null;

async function fetchWithTimeout(url, ms) {
  ms = ms || 9000;
  const c = new AbortController();
  const t = setTimeout(function () { c.abort(); }, ms);
  try {
    const r = await fetch(url, { signal: c.signal, cache: 'no-store' });
    clearTimeout(t);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r;
  } catch (e) {
    clearTimeout(t);
    throw e;
  }
}

async function loadCloudConfig(force) {
  if (_cloudLoaded && !force) return true;
  if (_cloudPromise && !force) return _cloudPromise;
  _cloudPromise = (async function () {
    try {
      const sep = CONFIG_URL.includes('?') ? '&' : '?';
      const r = await fetchWithTimeout(CONFIG_URL + sep + 't=' + Date.now(), 12000);
      const cloud = await r.json();
      if (!cloud || typeof cloud !== 'object' || Array.isArray(cloud)) throw new Error('Invalid Worker Config');
      if (Array.isArray(cloud.playlists)) {
        CFG.playlists = cloud.playlists.filter(function (p) {
          return p && typeof p.url === 'string' && p.url.trim();
        });
      }
      if (Array.isArray(cloud.matches)) window._cloudMatches = cloud.matches;
      if (Array.isArray(cloud.autoMatches)) window._workerAutoMatches = cloud.autoMatches;
      if (Array.isArray(cloud.notis)) window._cloudNotis = cloud.notis;
      else if (Array.isArray(cloud.notifications)) window._cloudNotis = cloud.notifications;

      const keys = [
        'siteName', 'tagline', 'telegram', 'whatsapp', 'searchPh', 'searchOn',
        'proxyUrl', 'notice', 'showNotice', 'featName', 'featUrl', 'featDrm',
        'featLicense', 'featKeyId', 'featKey', 'featToken', 'showFeat',
        'eventsMode', 'tvMode', 'autoQuality', 'quality', 'autoPlay', 'fullBtn',
        'themeColor', 'bgColor', 'logoUrl', 'aboutText', 'footerText', 'heroTitle',
        'heroSub', 'showHero', 'showLiveSec', 'showChanSec', 'showTrend', 'adsOn',
        'adImg', 'adLink', 'telePopup', 'popupTitle', 'popupBtn', 'waterMark',
        'waterText', 'seoTitle', 'seoDesc', 'seoKey', 'gaId'
      ];
      keys.forEach(function (k) {
        if (cloud[k] !== undefined && cloud[k] !== null) {
          if (typeof cloud[k] === 'boolean' || cloud[k] !== '') CFG[k] = cloud[k];
        }
      });
      ['showNotice', 'showFeat', 'adsOn', 'showHero', 'eventsMode', 'tvMode', 'searchOn', 'waterMark'].forEach(function (bk) {
        if (cloud[bk] === false) CFG[bk] = false;
      });

      try { localStorage.setItem('rslive_config', JSON.stringify(CFG)); } catch (e) {}
      _cloudLoaded = true;
      return true;
    } catch (e) {
      return false;
    } finally {
      _cloudPromise = null;
    }
  })();
  return _cloudPromise;
}

function applyTheme() {
  try {
    const c = CFG.themeColor || '#FF7A00';
    const bg = CFG.bgColor || '#090C10';
    let st = document.getElementById('themeStyle');
    if (!st) {
      st = document.createElement('style');
      st.id = 'themeStyle';
      document.head.appendChild(st);
    }
    st.textContent = ':root{--accent:' + c + ';--bg-main:' + bg + '} body,#scrollArea,#settingsOverlay,#aboutOverlay,#adminOverlay{background:' + bg + '!important} .logo-text .name i{color:' + c + '!important} .about-body h1 i{color:' + c + '!important} .toggle.on{border-color:' + c + '!important;background:' + c + '!important}';
  } catch (e) {}
}

function renderSiteBrand(name) {
  const raw = (name || 'RS LIVE GO').trim();
  const titleEl = document.getElementById('siteTitleEl');
  const aboutTitleEl = document.getElementById('aboutSiteName');
  const parts = raw.split(/\s+/);
  let html = raw;
  if (parts.length >= 3) {
    html = parts[0] + ' <i>' + parts[1] + '</i> ' + parts.slice(2).join(' ');
  } else if (parts.length === 2) {
    html = parts[0] + ' <i>' + parts[1] + '</i>';
  }
  if (titleEl) titleEl.innerHTML = html;
  if (aboutTitleEl) aboutTitleEl.innerHTML = html;
}

function applySEO() {
  try {
    if (CFG.seoTitle) document.title = CFG.seoTitle;
    else if (CFG.siteName) document.title = CFG.siteName;
    if (CFG.seoDesc) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement('meta');
        m.name = 'description';
        document.head.appendChild(m);
      }
      m.content = CFG.seoDesc;
    }
    if (CFG.seoKey) {
      let mk = document.querySelector('meta[name="keywords"]');
      if (!mk) {
        mk = document.createElement('meta');
        mk.name = 'keywords';
        document.head.appendChild(mk);
      }
      mk.content = CFG.seoKey;
    }
  } catch (e) {}
}

function applyCloudUI() {
  try {
    renderSiteBrand(CFG.siteName);
    var tagEl = document.getElementById('taglineEl');
    if (tagEl) tagEl.textContent = CFG.tagline || 'LIVE TV • BANGLADESH';
    var teleBtn = document.getElementById('teleBtn');
    if (teleBtn) teleBtn.href = CFG.telegram || 'https://t.me/RsLiveGo';

    var attachLogoFallback = function (imgEl, primaryUrl, fallbackUrl) {
      if (!imgEl) return;
      var target = primaryUrl || fallbackUrl || ABOUT_LOGO_URL;
      imgEl.referrerPolicy = 'no-referrer';
      imgEl.onerror = function () {
        if (!this.dataset.fb1 && fallbackUrl && this.src !== fallbackUrl) {
          this.dataset.fb1 = '1';
          this.src = fallbackUrl;
          return;
        }
        if (!this.dataset.fb2 && target) {
          this.dataset.fb2 = '1';
          this.src = 'https://wsrv.nl/?url=' + encodeURIComponent(target) + '&w=180&h=180&fit=contain';
          return;
        }
        this.onerror = null;
        if (imgEl.id === 'headerLogoImg') imgEl.style.display = 'none';
      };
      imgEl.src = target;
    };

    var hLogo = document.getElementById('headerLogoImg');
    if (hLogo) {
      if (CFG.logoUrl) {
        hLogo.style.display = 'block';
        attachLogoFallback(hLogo, CFG.logoUrl, ABOUT_LOGO_URL);
      } else {
        hLogo.style.display = 'none';
      }
    }
    var aLogo = document.getElementById('aboutLogoImg');
    if (aLogo) {
      aLogo.style.display = 'block';
      attachLogoFallback(aLogo, CFG.logoUrl || ABOUT_LOGO_URL, DEFAULT_CAT_LOGO);
    }

    if (CFG.aboutText) {
      var ac = document.getElementById('aboutCustomText');
      if (ac) ac.textContent = CFG.aboutText;
    }
    var ft = document.getElementById('siteFooter');
    if (ft) {
      ft.textContent = CFG.footerText || '';
      ft.style.display = CFG.footerText ? 'block' : 'none';
    }
    var acp = document.getElementById('aboutCopyText');
    if (acp && CFG.footerText) acp.textContent = CFG.footerText;

    var sBtn = document.getElementById('searchBtn');
    if (sBtn) sBtn.style.display = (CFG.searchOn === false) ? 'none' : 'flex';
    var sInp = document.getElementById('search');
    if (sInp) sInp.placeholder = CFG.searchPh || 'Search Channel...';

    var waRow = document.getElementById('whatsappRow');
    if (waRow) {
      waRow.style.display = CFG.whatsapp ? 'flex' : 'none';
      waRow.onclick = function () { window.open(CFG.whatsapp, '_blank'); };
    }

    var n = document.getElementById('noticeBar');
    if (n) {
      if (CFG.showNotice && CFG.notice) {
        n.textContent = CFG.notice;
        n.style.display = 'block';
      } else {
        n.style.display = 'none';
      }
    }

    var feat = document.getElementById('featured');
    if (feat) {
      if (CFG.showFeat && CFG.featName && CFG.featUrl) {
        feat.style.display = 'block';
        var fn = document.getElementById('featName');
        if (fn) fn.textContent = CFG.featName;
      } else {
        feat.style.display = 'none';
      }
    }

    var hero = document.getElementById('heroBanner');
    if (hero) {
      if (CFG.showHero !== false && CFG.heroTitle) {
        hero.classList.add('show');
        var ht = document.getElementById('heroTitleEl');
        var hs = document.getElementById('heroSubEl');
        if (ht) ht.textContent = CFG.heroTitle;
        if (hs) hs.textContent = CFG.heroSub || '';
      } else {
        hero.classList.remove('show');
      }
    }

    var ads = document.getElementById('adsBanner');
    if (ads) {
      if (CFG.adsOn && CFG.adImg) {
        ads.classList.add('show');
        var aImg = document.getElementById('adsImg');
        if (aImg) aImg.src = CFG.adImg;
        window._adLink = CFG.adLink || CFG.telegram;
      } else {
        ads.classList.remove('show');
      }
    }

    if (localStorage.getItem('rslive_events_mode_user') !== '1' && typeof CFG.eventsMode === 'boolean') {
      eventsMode = CFG.eventsMode;
    }
    if (localStorage.getItem('rslive_tv_mode_user') !== '1' && typeof CFG.tvMode === 'boolean') {
      tvMode = CFG.tvMode;
    }

    var _tc = parseInt(localStorage.getItem('rslive_tele_closed') || '0', 10);
    if (CFG.telePopup !== false && CFG.popupTitle && !sessionStorage.getItem('rslive_tele_shown') && Date.now() - _tc > 86400000) {
      var tpTitle = document.getElementById('telePopupTitle');
      var tpJoin = document.getElementById('telePopupJoin');
      if (tpTitle) tpTitle.textContent = CFG.popupTitle;
      if (tpJoin) tpJoin.textContent = CFG.popupBtn || 'Join Now →';
      sessionStorage.setItem('rslive_tele_shown', '1');
      setTimeout(function () {
        var tp = document.getElementById('telePopup');
        if (tp) tp.classList.add('open');
      }, 2500);
    }

    applyTheme();
    applySEO();
    applyModes();
    renderNotis();
  } catch (e) {}
}

let all = [];
let cat = 'All';
let currentTab = 'events';
let matchSubPage = 'live';
let _catCache = null;
let visibleCount = 60;
let currentFiltered = [];
let allMatches = [];
let categoryHomeMode = false;
let currentGroupFilter = null;
let selectedPlaylistName = 'All';
let isPlaylistLoading = true;
let currentView = localStorage.getItem('rslive_view') || 'grid';
let tvMode = (localStorage.getItem('rslive_tv_mode_user') === '1') ? (localStorage.getItem('rslive_tv_mode') === '1') : !!CFG.tvMode;
let eventsMode = (localStorage.getItem('rslive_events_mode_user') === '1') ? (localStorage.getItem('rslive_events_mode') !== '0') : (CFG.eventsMode !== false);

function getInitialTab() {
  try {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    const p = new URLSearchParams(location.search).get('tab');
    const t = (p || h || '').toLowerCase();
    if (t === 'home' || t === 'tv' || t === 'channels') return 'home';
    if (t === 'category' || t === 'categories') return 'category';
  } catch (e) {}
  return eventsMode ? 'events' : 'home';
}
currentTab = getInitialTab();
categoryHomeMode = (currentTab === 'category');

function isSearchOpen() {
  var el = document.getElementById('searchOverlay');
  return !!(el && el.classList.contains('open'));
}
function getSearchQ() {
  var el = document.getElementById('search');
  return (el && el.value ? el.value : '').trim().toLowerCase();
}
let _toastT = null;
function showToast(m) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(_toastT);
  _toastT = setTimeout(function () { t.classList.remove('show'); }, 2800);
}
function applyView() {
  document.body.classList.remove('view-grid', 'view-list', 'view-compact');
  document.body.classList.add('view-' + currentView);
  localStorage.setItem('rslive_view', currentView);
}
function applyModes() {
  var tvEl = document.getElementById('tvModeToggle');
  var evEl = document.getElementById('eventsModeToggle');
  if (tvEl) tvEl.classList.toggle('on', tvMode);
  if (evEl) evEl.classList.toggle('on', eventsMode);
  const ev = document.getElementById('navEvents');
  if (ev) ev.style.display = eventsMode ? 'flex' : 'none';
  if (!eventsMode && currentTab === 'events') {
    switchTab('home');
  }
  if (tvMode) document.body.classList.add('view-list');
  else applyView();
  syncSubPageBar();
}
function getFav() {
  try { return JSON.parse(localStorage.getItem('rslive_fav') || '[]'); } catch (e) { return []; }
}
function isFav(u) {
  return getFav().some(function (x) { return x.url === u; });
}
function toggleFav(ch) {
  try {
    let f = getFav();
    if (f.some(function (x) { return x.url === ch.url; })) {
      f = f.filter(function (x) { return x.url !== ch.url; });
    } else {
      f.unshift({ url: ch.url, name: ch.name, logo: ch.logo || '', source: ch.source || '', group: ch.group || '' });
    }
    localStorage.setItem('rslive_fav', JSON.stringify(f));
    return true;
  } catch (e) {
    return false;
  }
}
function getRecent() {
  try { return JSON.parse(localStorage.getItem('rslive_recent') || '[]'); } catch (e) { return []; }
}
function saveRecent(ch) {
  try {
    let r = getRecent().filter(function (x) { return x.url !== ch.url; });
    r.unshift({ url: ch.url, name: ch.name, logo: ch.logo || '', source: ch.source || '', group: ch.group || '' });
    localStorage.setItem('rslive_recent', JSON.stringify(r.slice(0, 50)));
  } catch (e) {}
}
function getCustomPl() {
  try { return JSON.parse(localStorage.getItem('rslive_custom_playlists') || '[]'); } catch (e) { return []; }
}
function saveCustomPl(l) {
  localStorage.setItem('rslive_custom_playlists', JSON.stringify(l));
}

let _backNavStack = [];
let _handlingPopState = false;
function registerBackHandler(key, closeFn) {
  _backNavStack = _backNavStack.filter(function (item) { return item.key !== key; });
  _backNavStack.push({ key: key, closeFn: closeFn });
  try { history.pushState({ rsliveBack: key, ts: Date.now() }, ''); } catch (e) {}
}
function unregisterBackHandler(key) {
  _backNavStack = _backNavStack.filter(function (item) { return item.key !== key; });
}
function pushBackState(t) {
  registerBackHandler(t || ('state_' + Date.now()), function () {
    if (currentGroupFilter) {
      currentGroupFilter = null;
      selectedPlaylistName = 'All';
      categoryHomeMode = true;
      currentTab = 'category';
      document.querySelectorAll('.bnav').forEach(function (b) { b.classList.remove('active'); });
      var navCat = document.getElementById('navCategory');
      if (navCat) navCat.classList.add('active');
      renderGrid(true);
      const sa = document.getElementById('scrollArea');
      if (sa) sa.scrollTop = 0;
      window.scrollTo({ top: 0 });
    }
  });
}

function syncSubPageBar() {
  const bar = document.getElementById('subPageBar');
  if (!bar) return;
  const show = (currentTab === 'events') && eventsMode && (CFG.showLiveSec !== false) && !isSearchOpen();
  bar.classList.toggle('show', show);
  var liveBtn = document.getElementById('subPageLive');
  var upBtn = document.getElementById('subPageUpcoming');
  if (liveBtn) liveBtn.classList.toggle('active', matchSubPage === 'live');
  if (upBtn) upBtn.classList.toggle('active', matchSubPage === 'upcoming');
}
window.switchMatchSubPage = function (page) {
  matchSubPage = (page === 'upcoming') ? 'upcoming' : 'live';
  syncSubPageBar();
  renderMatches(true);
  const sa = document.getElementById('scrollArea');
  if (sa) sa.scrollTop = 0;
  window.scrollTo({ top: 0 });
};

window.switchTab = function (tab, keepSearch) {
  var adminOv = document.getElementById('adminOverlay');
  var setOv = document.getElementById('settingsOverlay');
  var aboutOv = document.getElementById('aboutOverlay');
  if (adminOv) adminOv.classList.remove('open');
  if (setOv) setOv.classList.remove('open');
  if (aboutOv) aboutOv.classList.remove('open');

  if (isSearchOpen()) {
    var sOv = document.getElementById('searchOverlay');
    var sIn = document.getElementById('search');
    if (sOv) sOv.classList.remove('open');
    document.body.classList.remove('search-open');
    if (sIn) sIn.value = '';
    const cb = document.getElementById('searchCountBar');
    if (cb) cb.style.display = 'none';
  }
  if (tab === 'events' && !eventsMode) { tab = 'home'; }
  currentTab = tab;
  categoryHomeMode = (tab === 'category');
  if (tab !== 'category') currentGroupFilter = null;
  if (!keepSearch) {
    var sIn2 = document.getElementById('search');
    if (sIn2) sIn2.value = '';
    const cb2 = document.getElementById('searchCountBar');
    if (cb2) cb2.style.display = 'none';
  }
  document.querySelectorAll('.bnav').forEach(function (b) { b.classList.remove('active'); });
  const btn = tab === 'events' ? document.getElementById('navEvents') : tab === 'home' ? document.getElementById('navHome') : document.getElementById('navCategory');
  if (btn) btn.classList.add('active');
  if (tab === 'home') cat = 'All';
  const gridEl = document.getElementById('grid');
  if (gridEl) gridEl.style.display = tab === 'events' ? 'none' : 'grid';
  syncSubPageBar();
  renderGrid(true);
  renderMatches(true);
  const sa = document.getElementById('scrollArea');
  if (sa) sa.scrollTop = 0;
  window.scrollTo({ top: 0 });
};

function normName(s) {
  return String(s || '').toLowerCase().trim().replace(/\s+/g, ' ');
}
function cleanGroupName(g) {
  return String(g || 'General').trim() || 'General';
}
function isGenericGroup(g) {
  const n = normName(g);
  return !n || ['general', 'all', 'undefined', 'live tv', 'tv'].includes(n);
}
function parseSportsTime(s) {
  if (!s) return '';
  s = String(s).trim();
  try {
    const mm = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if (mm) {
      let d = parseInt(mm[1], 10), mo = parseInt(mm[2], 10) - 1, y = parseInt(mm[3], 10);
      let h = parseInt(mm[4], 10), mi = parseInt(mm[5], 10), sec = parseInt(mm[6] || '0', 10);
      const ap = (mm[7] || '').toUpperCase();
      if (ap === 'PM' && h < 12) h += 12;
      if (ap === 'AM' && h === 12) h = 0;
      return new Date(y, mo, d, h, mi, sec).toISOString();
    }
    if (s.includes(' ') && !s.includes('T')) s = s.replace(' ', 'T');
    const dt = new Date(s);
    if (!isNaN(dt.getTime())) return dt.toISOString();
  } catch (e) {}
  return '';
}
function pickLogoUrl(obj, keys) {
  if (!obj || typeof obj !== 'object') return '';
  for (let i = 0; i < keys.length; i++) {
    const val = obj[keys[i]];
    if (typeof val === 'string' && val.trim().startsWith('http')) {
      return val.trim();
    }
  }
  return '';
}
function normalizeMatch(r) {
  if (!r || typeof r !== 'object') return null;
  const m = Object.assign({}, r);
  const info = r.eventInfo || r.eventinfo || r.info || {};
  m.name = String(r.event_name || info.eventName || info.event_name || r.name || r.title || r.match || '').trim();
  m.eventTitle = String(info.eventName || info.event_name || r.eventName || info.tournament || info.league || r.tournament || r.league || '').trim();
  if (!m.name && !m.eventTitle) return null;
  if (!m.name) m.name = m.eventTitle;
  m.teamA = String(info.teamA || r.teamA || r.team1 || r.homeTeam || r.team1_name || '').trim();
  m.teamB = String(info.teamB || r.teamB || r.team2 || r.awayTeam || r.team2_name || '').trim();
  if (!m.teamA || !m.teamB) {
    const p = m.name.split(/\s+(?:vs\.?|v\.?|versus)\s+/i);
    if (p.length >= 2) {
      if (!m.teamA) m.teamA = p[0].trim();
      if (!m.teamB) m.teamB = p.slice(1).join(' vs ').trim();
    }
  }
  if (!m.teamA) m.teamA = m.name;
  if (!m.teamB) m.teamB = '';
  const logoKeysA = ['teamAFlag', 'teamA_flag', 'teamA_logo', 'teamALogo', 'team1_logo', 'team1Logo', 'team1_flag', 'team1Flag', 'team1Badge', 'team1_badge', 'logoA', 'logo1', 'homeLogo', 'home_logo', 'homeBadge', 'home_badge', 'strTeamBadge', 'badge1', 'badgeA', 'flag1', 'flagA'];
  const logoKeysB = ['teamBFlag', 'teamB_flag', 'teamB_logo', 'teamBLogo', 'team2_logo', 'team2Logo', 'team2_flag', 'team2Flag', 'team2Badge', 'team2_badge', 'logoB', 'logo2', 'awayLogo', 'away_logo', 'awayBadge', 'away_badge', 'strTeam2Badge', 'badge2', 'badgeB', 'flag2', 'flagB'];
  m.teamALogo = pickLogoUrl(info, logoKeysA) || pickLogoUrl(r, logoKeysA) || pickLogoUrl(r.team1 || r.home, ['logo', 'flag', 'badge', 'img', 'image', 'url']);
  m.teamBLogo = pickLogoUrl(info, logoKeysB) || pickLogoUrl(r, logoKeysB) || pickLogoUrl(r.team2 || r.away, ['logo', 'flag', 'badge', 'img', 'image', 'url']);
  m.matchType = r.Category || r.category || r.matchType || info.category || 'Cricket';
  m.category = m.matchType;
  m.venue = String(r.venue || info.venue || r.stadium || '').trim();
  let rawStart = info.startTime || r.startTime || r.start_time || r.start || r.date || r.time || '';
  m.startTime = parseSportsTime(rawStart);
  let rawEnd = r.endTime || r.end_time || r.end || '';
  if (rawEnd) m.endTime = parseSportsTime(rawEnd);
  else if (m.startTime) m.endTime = new Date(new Date(m.startTime).getTime() + 4 * 3600000).toISOString();
  else m.endTime = '';
  const streams = Array.isArray(r.streams) ? r.streams : [];
  const good = streams.find(function (s) {
    return s && (s.stream_url || s.url || s.src) && String(s.stream_url || s.url || s.src).trim().startsWith('http');
  });
  m.streams = streams.filter(function (s) {
    return s && (s.stream_url || s.url || s.src) && String(s.stream_url || s.url || s.src).trim();
  });
  m.url = String((good && (good.stream_url || good.url || good.src)) || r.url || r.stream_url || '').trim();
  if (good) {
    m.streamReferer = good.referer || '';
    m.streamUA = good.user_agent || good.userAgent || '';
    m.streamName = good.channel_name || good.name || '';
  }
  m.status = String(r.status || '').toUpperCase();
  return m;
}
function getMatchState(m) {
  const now = Date.now();
  const s = Date.parse(m.startTime || '');
  const e = Date.parse(m.endTime || '');
  if (m.status === 'LIVE') return 'live';
  if (Number.isFinite(e) && e > 0 && now >= e) return 'expired';
  if (Number.isFinite(s) && s > 0 && now < s) return 'upcoming';
  return 'live';
}
function getBadgeInfo(m, state) {
  if (state === 'live') return { txt: 'LIVE', cls: 'live' };
  const t = Date.parse(m.startTime || '');
  if (!Number.isFinite(t)) return { txt: 'UPCOMING', cls: 'upcoming' };
  const diff = t - Date.now();
  const now = new Date();
  const st = new Date(t);
  if (diff <= 3600000 && diff >= 0) return { txt: 'STARTING SOON', cls: 'soon' };
  if (now.toDateString() === st.toDateString()) return { txt: 'TODAY', cls: 'today' };
  const tm = new Date(now);
  tm.setDate(now.getDate() + 1);
  if (tm.toDateString() === st.toDateString()) return { txt: 'TOMORROW', cls: 'tomorrow' };
  return { txt: 'UPCOMING', cls: 'upcoming' };
}
function fmtMatchTime(v) {
  const d = new Date(v);
  if (!Number.isFinite(d.getTime())) return 'Time Not Set';
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
}
function matchCountdown(m) {
  const t = Date.parse(m.startTime || '');
  if (!Number.isFinite(t)) return '';
  let sec = Math.max(0, Math.floor((t - Date.now()) / 1000));
  const d = Math.floor(sec / 86400); sec %= 86400;
  const h = Math.floor(sec / 3600); sec %= 3600;
  const mi = Math.floor(sec / 60); sec %= 60;
  return ((d ? d + 'd ' : '') + String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') + ':' + String(sec).padStart(2, '0'));
}
function getSportInfo(m) {
  const t = String((m.matchType || '') + ' ' + (m.category || '') + ' ' + (m.name || '')).toLowerCase();
  if (t.includes('football') || t.includes('soccer')) return { ico: '⚽', label: 'Football' };
  if (t.includes('tennis')) return { ico: '🎾', label: 'Tennis' };
  if (t.includes('basketball')) return { ico: '🏀', label: 'Basketball' };
  if (t.includes('hockey')) return { ico: '🏑', label: 'Hockey' };
  if (t.includes('boxing') || t.includes('wwe') || t.includes('smack')) return { ico: '🥊', label: 'Boxing' };
  return { ico: '🏏', label: 'Cricket' };
}
function getInitials(name) {
  const clean = String(name || 'TM').replace(/[^a-zA-Z0-9\s]/g, '').trim();
  if (!clean) return 'TM';
  const words = clean.split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}
const _TEAM_LOGO_CACHE = {};
function normalizeLogoSrc(url) {
  let u = String(url || '').trim();
  if (!u) return '';
  if (u.startsWith('//')) u = 'https:' + u;
  else if (u.startsWith('http://')) u = 'https://' + u.slice(7);
  return u;
}
function resolveTeamLogoAsync(teamName, onFound) {
  const key = normName(teamName);
  if (!key || key.length < 2) return;
  if (_TEAM_LOGO_CACHE[key]) {
    if (_TEAM_LOGO_CACHE[key] !== '__NONE__') onFound(_TEAM_LOGO_CACHE[key]);
    return;
  }
  fetchWithTimeout('https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=' + encodeURIComponent(teamName.trim()), 4500)
    .then(function (r) { return r.json(); })
    .then(function (d) {
      const t = Array.isArray(d && d.teams) && d.teams[0];
      const badge = normalizeLogoSrc((t && (t.strTeamBadge || t.strTeamLogo)) || '');
      _TEAM_LOGO_CACHE[key] = badge || '__NONE__';
      if (badge) onFound(badge);
    })
    .catch(function () {
      _TEAM_LOGO_CACHE[key] = '__NONE__';
    });
}
function teamNode(name, logo) {
  const w = document.createElement('div');
  w.className = 'match-team';
  const ln = name || 'Team';
  const box = document.createElement('div');
  box.className = 'team-logo-wrap';
  const fb = document.createElement('div');
  fb.className = 'team-fallback';
  fb.textContent = getInitials(ln);
  box.appendChild(fb);
  const attachImg = function (srcUrl) {
    const cleanUrl = normalizeLogoSrc(srcUrl);
    if (!cleanUrl) return;
    let img = box.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.alt = ln;
      img.referrerPolicy = 'no-referrer';
      img.style.display = 'none';
      box.appendChild(img);
    }
    img.dataset.origSrc = cleanUrl;
    delete img.dataset.proxied;
    img.onload = function () {
      if (this.naturalWidth > 0) {
        fb.style.display = 'none';
        this.style.display = 'block';
      }
    };
    img.onerror = function () {
      if (!this.dataset.proxied) {
        this.dataset.proxied = '1';
        this.src = 'https://wsrv.nl/?url=' + encodeURIComponent(this.dataset.origSrc) + '&w=92&h=92&fit=contain';
        return;
      }
      this.remove();
      fb.style.display = 'flex';
      resolveTeamLogoAsync(ln, function (foundBadge) {
        if (!box.querySelector('img')) {
          const fImg = document.createElement('img');
          fImg.alt = ln;
          fImg.referrerPolicy = 'no-referrer';
          fImg.onload = function () {
            if (this.naturalWidth > 0) {
              fb.style.display = 'none';
              this.style.display = 'block';
            }
          };
          fImg.onerror = function () { this.remove(); fb.style.display = 'flex'; };
          fImg.src = 'https://wsrv.nl/?url=' + encodeURIComponent(foundBadge) + '&w=92&h=92&fit=contain';
          box.appendChild(fImg);
        }
      });
    };
    img.src = cleanUrl;
  };
  if (logo) {
    attachImg(logo);
  } else {
    resolveTeamLogoAsync(ln, function (foundBadge) {
      if (!box.querySelector('img')) attachImg(foundBadge);
    });
  }
  const lb = document.createElement('b');
  lb.textContent = ln;
  w.append(box, lb);
  return w;
}
function openMatch(m, idx) {
  if (!m.url) {
    var sIn = document.getElementById('search');
    if (sIn) sIn.value = m.teamA || m.name;
    window.switchTab('home');
    renderGrid(true);
    showToast('Search: ' + (m.teamA || m.name));
    return;
  }
  try {
    localStorage.setItem('rslive_sports_match', JSON.stringify({
      name: m.name,
      streams: m.streams || [{ stream_url: m.url }],
      savedAt: Date.now()
    }));
  } catch (e) {}
  let s0 = (Array.isArray(m.streams) && m.streams[0]) ? m.streams[0] : {};
  let drmObj = {
    drm: s0.drm || m.drm || '',
    license: s0.license || m.license || '',
    keyId: s0.keyId || s0.kid || m.keyId || m.kid || '',
    key: s0.key || s0.k || m.key || m.k || '',
    token: s0.token || m.token || '',
    headers: s0.headers || m.headers || ''
  };
  if (drmObj.keyId && drmObj.keyId.includes(':') && !drmObj.key) {
    let parts = drmObj.keyId.split(':');
    drmObj.keyId = parts[0];
    drmObj.key = parts[1];
  }
  const p = new URLSearchParams({
    url: m.url,
    name: m.name,
    src: 'Live Sports',
    group: m.matchType || m.category || 'Sports',
    serial: String((idx || 0) + 1),
    fs: CFG.fullBtn === false ? '0' : '1',
    autoplay: CFG.autoPlay === false ? '0' : '1',
    quality: String(CFG.quality || 'auto'),
    water: CFG.waterMark === false ? '0' : '1',
    waterText: CFG.waterText || 'RS LIVE GO'
  });
  if (drmObj.drm) p.set('drm', drmObj.drm);
  if (drmObj.license) p.set('license', drmObj.license);
  if (drmObj.keyId) p.set('keyId', drmObj.keyId);
  if (drmObj.key) p.set('key', drmObj.key);
  if (drmObj.token) p.set('token', drmObj.token);
  if (drmObj.headers) p.set('headers', drmObj.headers);
  location.href = 'player.html?' + p.toString();
}
function openCh(u, n, s, g, serial) {
  if (!u) { showToast('Stream link not available'); return; }
  const ch = all.find(function (x) { return x.url === u; }) || {};
  saveRecent({ url: u, name: n, logo: ch.logo || '', source: s, group: g });
  const params = new URLSearchParams({
    url: u,
    name: n,
    src: s,
    group: g,
    serial: String(serial || 1),
    fs: CFG.fullBtn === false ? '0' : '1',
    autoplay: CFG.autoPlay === false ? '0' : '1',
    quality: String(CFG.quality || 'auto'),
    water: CFG.waterMark === false ? '0' : '1',
    waterText: CFG.waterText || 'RS LIVE GO'
  });
  if (ch.drm) params.set('drm', ch.drm);
  if (ch.license) params.set('license', ch.license);
  if (ch.keyId) params.set('keyId', ch.keyId);
  if (ch.key) params.set('key', ch.key);
  if (ch.token) params.set('token', ch.token);
  if (ch.headers) params.set('headers', ch.headers);
  location.href = 'player.html?' + params.toString();
}

let _autoMatchesCache = [];
async function fetchAutoMatches() {
  try {
    if (Array.isArray(window._workerAutoMatches) && window._workerAutoMatches.length) {
      _autoMatchesCache = window._workerAutoMatches.map(normalizeMatch).filter(Boolean);
      return _autoMatchesCache;
    }
    const r = await fetchWithTimeout(SPORTS_DATA_URL + '?t=' + Date.now(), 8000);
    const d = await r.json();
    const rawList = Array.isArray(d) ? d : (d.matches || d.data || []);
    _autoMatchesCache = rawList.map(normalizeMatch).filter(Boolean);
    return _autoMatchesCache;
  } catch (e) {
    return _autoMatchesCache;
  }
}

let matchesLoading = false;
let matchesLoadingPromise = null;
async function loadMatches(force) {
  if (matchesLoadingPromise && !force) return matchesLoadingPromise;
  matchesLoadingPromise = (async function () {
    try {
      matchesLoading = true;
      renderMatches(false);
      await loadCloudConfig(force);
      applyCloudUI();
      let manual = [];
      if (window._cloudMatches && window._cloudMatches.length) {
        manual = window._cloudMatches.map(normalizeMatch).filter(Boolean);
      }
      const auto = await fetchAutoMatches();
      let merged = manual.slice();
      auto.forEach(function (am) {
        if (!merged.some(function (x) { return normName(x.name) === normName(am.name); })) {
          merged.push(am);
        }
      });
      allMatches = merged;
    } catch (e) {}
    finally {
      matchesLoading = false;
      renderMatches(false);
      matchesLoadingPromise = null;
    }
  })();
  return matchesLoadingPromise;
}

let currentSportFilter = 'all';
function renderSportFilterBar(sourceList) {
  const bar = document.getElementById('sportFilterBar');
  if (!bar) return;
  const list = Array.isArray(sourceList) ? sourceList : [];
  const counts = new Map();
  list.forEach(function (m) {
    const sp = getSportInfo(m);
    const key = sp.label.toLowerCase();
    if (!counts.has(key)) {
      counts.set(key, { key: key, label: sp.label, ico: sp.ico, count: 0 });
    }
    counts.get(key).count++;
  });
  const sports = Array.from(counts.values()).sort(function (a, b) {
    const pri = { cricket: 0, football: 1 };
    const pa = pri[a.key] !== undefined ? pri[a.key] : 99;
    const pb = pri[b.key] !== undefined ? pri[b.key] : 99;
    if (pa !== pb) return pa - pb;
    return b.count - a.count;
  });
  if (currentSportFilter !== 'all' && !counts.has(currentSportFilter)) {
    currentSportFilter = 'all';
  }
  bar.replaceChildren();
  const makePill = function (key, ico, label, count) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sport-pill' + (currentSportFilter === key ? ' active' : '');
    btn.setAttribute('data-sport', key);
    btn.innerHTML = (ico ? '<span>' + ico + '</span>' : '') + '<span>' + label + '</span><span class="sp-pill-cnt">' + count + '</span>';
    btn.addEventListener('click', function () {
      currentSportFilter = key;
      renderMatches(true);
    });
    return btn;
  };
  bar.appendChild(makePill('all', '', 'All Sports', list.length));
  sports.forEach(function (s) {
    bar.appendChild(makePill(s.key, s.ico, s.label, s.count));
  });
}

let _lastMatchSig = '';
function updateMatchCountdownsOnly() {
  document.querySelectorAll('.match-countdown[data-start]').forEach(function (el) {
    const startTs = Number(el.getAttribute('data-start') || '0');
    if (!Number.isFinite(startTs) || startTs <= 0) return;
    let sec = Math.max(0, Math.floor((startTs - Date.now()) / 1000));
    const d = Math.floor(sec / 86400); sec %= 86400;
    const h = Math.floor(sec / 3600); sec %= 3600;
    const mi = Math.floor(sec / 60); sec %= 60;
    const txt = (d ? d + 'd ' : '') + String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
    el.innerHTML = '<small>STARTS IN</small>' + txt;
  });
}

function renderMatches(forceRebuild) {
  const sec = document.getElementById('matchesSection');
  const grid = document.getElementById('matchesGrid');
  const he = document.getElementById('homeEmpty');
  if (!sec || !grid) return;
  syncSubPageBar();
  if (isSearchOpen()) {
    sec.style.display = 'none';
    if (he) he.style.display = 'none';
    grid.replaceChildren();
    _lastMatchSig = '';
    return;
  }
  const activeMatches = allMatches.map(normalizeMatch).filter(Boolean).filter(function (m) {
    return getMatchState(m) !== 'expired';
  });
  const liveList = activeMatches.filter(function (m) {
    return getMatchState(m) === 'live';
  });
  const upcomingList = activeMatches.filter(function (m) {
    return getMatchState(m) !== 'live';
  }).sort(function (a, b) {
    return (Date.parse(a.startTime || '') || 0) - (Date.parse(b.startTime || '') || 0);
  });
  const liveCntEl = document.getElementById('livePageCount');
  const upCntEl = document.getElementById('upcomingPageCount');
  if (liveCntEl) liveCntEl.textContent = String(liveList.length);
  if (upCntEl) upCntEl.textContent = String(upcomingList.length);
  const pool = (matchSubPage === 'upcoming') ? upcomingList : liveList;
  renderSportFilterBar(pool);
  let vis = pool;
  if (currentSportFilter && currentSportFilter !== 'all') {
    vis = vis.filter(function (m) {
      return getSportInfo(m).label.toLowerCase() === currentSportFilter;
    });
  }
  const show = (currentTab === 'events') && eventsMode && (CFG.showLiveSec !== false);
  sec.style.display = show ? 'block' : 'none';
  if (he) he.style.display = 'none';
  const headTitle = document.getElementById('matchesHeadingTitle');
  if (headTitle) {
    if (matchSubPage === 'upcoming') {
      headTitle.textContent = 'UPCOMING MATCHES';
    } else {
      headTitle.innerHTML = '<span class="head-live-dot"></span>LIVE MATCHES';
    }
  }
  const cnt = document.getElementById('matchesCount');
  if (cnt) cnt.textContent = vis.length ? (vis.length + (vis.length === 1 ? ' Match' : ' Matches')) : '0 Matches';
  if (!show) return;

  const sig = matchSubPage + '|' + currentSportFilter + '|' + matchesLoading + '|' + vis.map(function (m) {
    return (m.name || '') + ':' + getMatchState(m) + ':' + (m.url || '') + ':' + (m.teamALogo || '') + ':' + (m.teamBLogo || '');
  }).join('~');
  if (!forceRebuild && sig === _lastMatchSig && grid.children.length > 0) {
    updateMatchCountdownsOnly();
    return;
  }
  _lastMatchSig = sig;

  if (matchesLoading && !activeMatches.length) {
    grid.innerHTML = '<div style="padding:20px;text-align:center;color:#9AA6B8;background:#11161D;border:1px solid #222A35;border-radius:16px">Loading matches...</div>';
    return;
  }
  if (!vis.length) {
    grid.innerHTML = matchSubPage === 'upcoming'
      ? '<div class="subpage-empty"><b>No Upcoming Matches Right Now</b><span>Check Live tab or come back later for scheduled matches.</span></div>'
      : '<div class="subpage-empty"><b>No Live Matches Right Now</b><span>Check Upcoming tab to see scheduled matches.</span></div>';
    return;
  }
  grid.replaceChildren();
  vis.forEach(function (m, idx) {
    const state = getMatchState(m);
    const card = document.createElement('article');
    card.className = 'match-card' + (state === 'live' ? ' is-live' : '');
    card.tabIndex = 0;
    card.addEventListener('click', function () {
      if (state === 'live' && m.url) openMatch(m, idx);
    });
    const top = document.createElement('div');
    top.className = 'match-top';
    const topLeft = document.createElement('div');
    topLeft.className = 'match-top-left';
    const sp = getSportInfo(m);
    const se = document.createElement('span');
    se.className = 'sport-badge';
    se.innerHTML = '<span>' + sp.ico + '</span><span>' + sp.label + '</span>';
    topLeft.appendChild(se);
    const subEventName = (m.eventTitle || '').trim();
    if (subEventName) {
      const sep = document.createElement('span');
      sep.style.cssText = 'color:#475569;font-size:10px;flex-shrink:0';
      sep.textContent = '•';
      const eventTitle = document.createElement('span');
      eventTitle.className = 'match-event-title';
      eventTitle.textContent = subEventName;
      topLeft.append(sep, eventTitle);
    }
    const bi = getBadgeInfo(m, state);
    const badge = document.createElement('span');
    badge.className = 'match-badge ' + bi.cls;
    if (state === 'live') {
      const dot = document.createElement('span');
      dot.className = 'live-dot';
      const txt = document.createElement('span');
      txt.textContent = bi.txt;
      badge.append(dot, txt);
    } else {
      badge.textContent = bi.txt;
    }
    top.append(topLeft, badge);
    const teams = document.createElement('div');
    teams.className = 'match-teams';
    const v = document.createElement('div');
    v.className = 'match-vs';
    v.innerHTML = '<span class="vs-txt">VS</span>';
    teams.append(teamNode(m.teamA || m.name, m.teamALogo), v, teamNode(m.teamB || '', m.teamBLogo));
    card.append(top, teams);
    if (m.venue) {
      const vn = document.createElement('div');
      vn.className = 'match-venue-line';
      vn.textContent = '📍 ' + m.venue;
      card.appendChild(vn);
    }
    const bot = document.createElement('div');
    bot.className = 'match-bottom';
    const tm = document.createElement('div');
    tm.className = 'match-time';
    tm.textContent = 'Start: ' + fmtMatchTime(m.startTime);
    if (state === 'live') {
      const b = document.createElement('button');
      b.className = 'match-action';
      b.textContent = 'Watch Live';
      b.disabled = !m.url;
      if (!b.disabled) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          openMatch(m, idx);
        });
      }
      bot.append(tm, b);
    } else {
      const cd = document.createElement('div');
      cd.className = 'match-countdown';
      const startTs = Date.parse(m.startTime || '');
      if (Number.isFinite(startTs) && startTs > 0) cd.setAttribute('data-start', String(startTs));
      cd.innerHTML = '<small>STARTS IN</small>' + matchCountdown(m);
      bot.append(tm, cd);
    }
    card.appendChild(bot);
    grid.appendChild(card);
  });
}

async function getPlaylistsFromSW() {
  await loadCloudConfig();
  const remote = Array.isArray(CFG.playlists) ? CFG.playlists.filter(function (p) {
    return p && typeof p.url === 'string' && p.url.trim();
  }) : [];
  if (remote.length) return remote;
  try {
    const r = await fetchWithTimeout('./config.json?t=' + Date.now(), 7000);
    const d = await r.json();
    const localList = Array.isArray(d && d.playlists) ? d.playlists.filter(function (p) {
      return p && typeof p.url === 'string' && p.url.trim();
    }) : [];
    if (localList.length) return localList;
  } catch (e) {}
  return remote;
}
async function loadOne(p) {
  if (!p || typeof p.url !== 'string' || !p.url.trim()) return [];
  const playlistUrl = p.url.trim();
  const tf = async function (u) {
    const r = await fetchWithTimeout(u, 6500);
    const body = await r.text();
    const parsed = parse(body);
    if (!parsed.length) throw new Error('Empty');
    return parsed;
  };
  if (p.useProxy) {
    try {
      const proxy = (CFG.proxyUrl || PROXY_BASE_FALLBACK) + encodeURIComponent(playlistUrl);
      return await tf(proxy);
    } catch (e) {}
    try { return await tf(playlistUrl); } catch (e) { return []; }
  }
  try { return await tf(playlistUrl); } catch (e) {}
  try {
    const proxy = (CFG.proxyUrl || PROXY_BASE_FALLBACK) + encodeURIComponent(playlistUrl);
    return await tf(proxy);
  } catch (e) { return []; }
}
function parse(t) {
  const lines = t.split(/\r?\n/);
  const out = [];
  let ch = null;
  for (let i = 0; i < lines.length; i++) {
    const x = lines[i].trim();
    if (x.startsWith('#EXTINF')) {
      const name = x.split(',').pop().trim();
      const logo = x.match(/tvg-logo=["']([^"']+)["']/);
      const group = x.match(/group-title=["']([^"']+)["']/);
      const drm = x.match(/drm=["']([^"']+)["']/);
      const license = x.match(/license=["']([^"']+)["']/);
      const keyId = x.match(/keyId=["']([^"']+)["']/);
      const key = x.match(/key=["']([^"']+)["']/);
      const token = x.match(/token=["']([^"']+)["']/);
      const headers = x.match(/headers=["']([^"']+)["']/);
      ch = {
        name: name,
        logo: logo ? logo[1] : '',
        group: group ? group[1] : 'General',
        drm: drm ? drm[1] : '',
        license: license ? license[1] : '',
        keyId: keyId ? keyId[1] : '',
        key: key ? key[1] : '',
        token: token ? token[1] : '',
        headers: headers ? headers[1] : ''
      };
    } else if (/^https?:\/\//i.test(x) && ch) {
      ch.url = x;
      out.push(ch);
      ch = null;
    }
  }
  return out;
}
async function loadAll() {
  if (window._rsliveLoadAllPromise) return window._rsliveLoadAllPromise;
  window._rsliveLoadAllPromise = (async function () {
    isPlaylistLoading = true;
    renderGrid();
    setTimeout(function () {
      if (isPlaylistLoading) {
        isPlaylistLoading = false;
        renderGrid();
      }
    }, 8000);
    try {
      await loadCloudConfig();
      applyCloudUI();
      loadMatches().catch(function () {});
      const base = await getPlaylistsFromSW();
      const custom = getCustomPl();
      const combined = base.concat(custom);
      const seen = new Set();
      CFG.playlists = combined.filter(function (p) {
        const u = String((p && p.url) || '').trim();
        if (!u || seen.has(u)) return false;
        seen.add(u);
        return true;
      });
      try { localStorage.setItem('rslive_config', JSON.stringify(CFG)); } catch (e) {}
      if (!CFG.playlists.length) {
        isPlaylistLoading = false;
        renderGrid();
        return;
      }
      CFG.playlists.forEach(function (p) {
        loadOne(p).then(function (list) {
          for (let i = 0; i < list.length; i++) {
            const ch = list[i];
            ch.source = p.name || 'TV';
            if (isGenericGroup(ch.group) && p.cat) ch.group = p.cat;
            const ex = all.find(function (y) { return y.url === ch.url; });
            if (!ex) all.push(ch);
            else {
              if (isGenericGroup(ex.group) && !isGenericGroup(ch.group)) ex.group = ch.group;
              if (!ex.logo && ch.logo) ex.logo = ch.logo;
            }
          }
          _catCache = null;
          isPlaylistLoading = false;
          renderGrid();
          renderMatches(false);
        }).catch(function () {
          isPlaylistLoading = false;
          renderGrid();
        });
      });
    } catch (e) {
      isPlaylistLoading = false;
      renderGrid();
    }
  })();
  return window._rsliveLoadAllPromise;
}

function getGroupCounts() {
  const map = new Map();
  all.forEach(function (c) {
    const g = cleanGroupName(c.group);
    const k = normName(g);
    if (!map.has(k)) map.set(k, { name: g, count: 0 });
    map.get(k).count++;
  });
  return Array.from(map.values()).sort(function (a, b) { return b.count - a.count; });
}
function getGroupCountByName(name) {
  return all.filter(function (c) { return normName(cleanGroupName(c.group)) === normName(name); }).length;
}
function matchesCat(c, category) {
  return normName(category) === 'all' ? true : normName(c.source) === normName(category);
}
function makeCatCard(name, count, isFavFlag, onClick, hideCount) {
  const box = document.createElement('div');
  box.className = 'cat-box';
  box.tabIndex = 0;
  const n = document.createElement('span');
  n.className = 'cat-name' + (isFavFlag ? ' fav' : '');
  n.textContent = name;
  const ct = document.createElement('span');
  ct.className = 'cat-count';
  ct.textContent = (hideCount || count == null || count === '') ? '' : String(count);
  box.append(n, ct);
  box.addEventListener('click', function () {
    pushBackState('cat_channels');
    onClick();
  });
  return box;
}
function renderCategoryHome(q) {
  q = q || '';
  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.style.display = 'grid';
  grid.replaceChildren();
  const fav = getFav();
  const allCats = [];
  allCats.push({
    name: 'All channels',
    count: all.length,
    fn: function () { currentGroupFilter = null; categoryHomeMode = false; cat = 'All'; window.switchTab('home', true); }
  });
  allCats.push({
    name: 'Favorites',
    count: fav.length || '',
    fav: true,
    hide: fav.length === 0,
    fn: function () { currentGroupFilter = '__fav__'; categoryHomeMode = false; renderGrid(true); }
  });
  const order = ['Bangla', 'English', 'Hindi', 'Islamic', 'Kids', 'Sports'];
  const groups = getGroupCounts();
  const used = new Set(order.map(normName));
  order.forEach(function (name) {
    const cnt = getGroupCountByName(name);
    if (cnt > 0) allCats.push({ name: name, count: cnt, fn: function () { currentGroupFilter = name; categoryHomeMode = false; renderGrid(true); } });
  });
  groups.forEach(function (g) {
    if (!used.has(normName(g.name))) {
      allCats.push({ name: g.name, count: g.count, fn: function () { currentGroupFilter = g.name; categoryHomeMode = false; renderGrid(true); } });
    }
  });
  const filtered = q ? allCats.filter(function (c) { return c.name.toLowerCase().trim().includes(q); }) : allCats;
  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px 10px;color:#9a9ab5">No category found</div>';
    allCats.forEach(function (c) { grid.appendChild(makeCatCard(c.name, c.count, c.fav, c.fn, c.hide)); });
  } else {
    filtered.forEach(function (c) { grid.appendChild(makeCatCard(c.name, c.count, c.fav, c.fn, c.hide)); });
  }
  var wrap = document.getElementById('loadMoreWrap');
  if (wrap) wrap.style.display = 'none';
}
function makeChannelCard(c, i) {
  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.src = c.logo || DEFAULT_CAT_LOGO;
  img.onerror = function () { this.onerror = null; this.src = DEFAULT_CAT_LOGO; };
  const txt = document.createElement('div');
  txt.className = 'c-txt';
  const name = document.createElement('p');
  name.textContent = c.name;
  txt.append(name);
  card.append(img, txt);
  let pressTimer = null;
  let longPressed = false;
  const startPress = function () {
    longPressed = false;
    pressTimer = setTimeout(function () {
      longPressed = true;
      if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
      toggleFav(c);
      const pop = document.createElement('div');
      pop.className = 'fav-pop';
      pop.textContent = isFav(c.url) ? '⭐' : '💔';
      card.appendChild(pop);
      setTimeout(function () { pop.remove(); }, 650);
      showToast(isFav(c.url) ? 'Added to Favorites' : 'Removed from Favorites');
    }, 550);
  };
  const endPress = function () { clearTimeout(pressTimer); };
  card.addEventListener('touchstart', startPress, { passive: true });
  card.addEventListener('touchend', endPress, { passive: true });
  card.addEventListener('touchmove', endPress, { passive: true });
  card.addEventListener('touchcancel', endPress, { passive: true });
  card.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  card.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (longPressed) { longPressed = false; return; }
    openCh(c.url, c.name, c.source || '', c.group || '', i + 1);
  });
  return card;
}
function updateSearchCount() {
  const q = getSearchQ();
  const bar = document.getElementById('searchCountBar');
  const el = document.getElementById('searchCount');
  if (!bar || !el) return;
  if (!q) { bar.style.display = 'none'; return; }
  bar.style.display = 'block';
  el.textContent = currentFiltered.length ? ('🔍 "' + q + '" — ' + currentFiltered.length + ' found') : '🔍 No matches';
}
function renderGrid(reset) {
  if (reset === undefined) reset = true;
  const grid = document.getElementById('grid');
  const wrap = document.getElementById('loadMoreWrap');
  const feat = document.getElementById('featured');
  if (!grid) return;
  const q = getSearchQ();
  if (isSearchOpen()) {
    grid.style.display = 'grid';
    if (reset) visibleCount = 60;
    const ms = document.getElementById('matchesSection');
    if (ms) ms.style.display = 'none';
    const he = document.getElementById('homeEmpty');
    if (he) he.style.display = 'none';
    if (!q) {
      currentFiltered = all;
      const show = all.slice(0, visibleCount);
      grid.replaceChildren();
      show.forEach(function (c, i) { grid.appendChild(makeChannelCard(c, i)); });
      if (feat) feat.style.display = 'none';
      if (wrap) {
        if (all.length > visibleCount) {
          wrap.style.display = 'block';
          var btn = document.getElementById('loadMoreBtn');
          if (btn) btn.textContent = 'Load More (' + visibleCount + '/' + all.length + ') ↓';
        } else wrap.style.display = 'none';
      }
      updateSearchCount();
      return;
    }
    currentFiltered = all.filter(function (c) { return String(c.name).toLowerCase().includes(q); });
    const show = currentFiltered.slice(0, visibleCount);
    grid.replaceChildren();
    if (!show.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:20px 10px;color:#9a9ab5">No channel found for "<b style=color:#fff>' + q + '</b>"</div>';
      all.slice(0, 20).forEach(function (c, i) { grid.appendChild(makeChannelCard(c, i)); });
    } else {
      show.forEach(function (c, i) { grid.appendChild(makeChannelCard(c, i)); });
    }
    const btn = document.getElementById('loadMoreBtn');
    if (wrap) {
      if (currentFiltered.length > visibleCount) {
        wrap.style.display = 'block';
        if (btn) btn.textContent = 'Load More (' + visibleCount + '/' + currentFiltered.length + ') ↓';
      } else wrap.style.display = 'none';
    }
    if (feat) feat.style.display = 'none';
    updateSearchCount();
    return;
  }
  const cb = document.getElementById('searchCountBar');
  if (cb) cb.style.display = 'none';
  if (CFG.showChanSec === false && currentTab === 'home' && !currentGroupFilter) {
    grid.style.display = 'none';
    grid.replaceChildren();
    if (wrap) wrap.style.display = 'none';
    return;
  }
  if (isPlaylistLoading && all.length === 0 && currentGroupFilter !== '__fav__') {
    grid.style.display = 'grid';
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px 10px;color:#9a9ab5;font-size:14px">Loading channels...<br><button onclick="location.reload()" style="margin-top:14px;padding:10px 24px;border-radius:99px;border:0;background:var(--accent);color:#000;font-weight:800">Retry ↻</button></div>';
    if (wrap) wrap.style.display = 'none';
    return;
  }
  if (!isPlaylistLoading && all.length === 0 && currentTab === 'home' && currentGroupFilter !== '__fav__') {
    grid.style.display = 'grid';
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px 10px"><b style="font-size:15px">No channels loaded</b><br><button onclick="location.reload()" style="margin-top:12px;padding:10px 24px;border-radius:30px;border:0;background:#FFFFFF;color:#000;font-weight:800;font-size:14px">Retry ↻</button></div>';
    if (wrap) wrap.style.display = 'none';
    return;
  }
  if (currentGroupFilter) {
    grid.style.display = 'grid';
    if (reset) visibleCount = 60;
    let list = [];
    if (currentGroupFilter === '__fav__') {
      list = getFav().map(function (r) {
        return Object.assign({}, r, { logo: r.logo || (all.find(function (x) { return x.url === r.url; }) || {}).logo || '' });
      });
    } else if (currentGroupFilter === '__recent__') {
      list = getRecent().map(function (r) {
        return Object.assign({}, r, { logo: r.logo || (all.find(function (x) { return x.url === r.url; }) || {}).logo || '' });
      });
    } else if (currentGroupFilter === '__playlist__') {
      list = all.filter(function (c) { return normName(c.source) === normName(selectedPlaylistName); });
    } else {
      list = all.filter(function (c) { return normName(cleanGroupName(c.group)) === normName(currentGroupFilter); });
    }
    currentFiltered = list;
    const show = list.slice(0, visibleCount);
    grid.replaceChildren();
    if (!show.length) {
      const em = document.createElement('div');
      em.style.cssText = 'grid-column:1/-1;text-align:center;color:#9a9ab5;padding:12px 10px 4px;font-size:13px;line-height:1.5';
      em.textContent = currentGroupFilter === '__fav__' ? 'Long press any channel to add to Favorites' : 'No channels in this category';
      grid.appendChild(em);
    } else {
      show.forEach(function (c, i) { grid.appendChild(makeChannelCard(c, i)); });
    }
    const btn = document.getElementById('loadMoreBtn');
    if (wrap) {
      if (list.length > visibleCount) {
        wrap.style.display = 'block';
        if (btn) btn.textContent = 'Load More (' + visibleCount + '/' + list.length + ') ↓';
      } else wrap.style.display = 'none';
    }
    if (feat) feat.style.display = 'none';
    return;
  }
  if (currentTab === 'events') {
    grid.style.display = 'none';
    grid.replaceChildren();
    if (wrap) wrap.style.display = 'none';
    if (feat) feat.style.display = 'none';
    return;
  }
  if (currentTab === 'category' && categoryHomeMode) {
    renderCategoryHome();
    return;
  }
  grid.style.display = 'grid';
  if (reset) visibleCount = 60;
  const effCat = currentTab === 'home' ? 'All' : cat;
  currentFiltered = all.filter(function (c) { return matchesCat(c, effCat); });
  const show = currentFiltered.slice(0, visibleCount);
  grid.replaceChildren();
  show.forEach(function (c, i) { grid.appendChild(makeChannelCard(c, i)); });
  const btn = document.getElementById('loadMoreBtn');
  if (wrap) {
    if (currentFiltered.length > visibleCount) {
      wrap.style.display = 'block';
      if (btn) btn.textContent = 'Load More (' + visibleCount + '/' + currentFiltered.length + ') ↓';
    } else wrap.style.display = 'none';
  }
  if (reset) {
    const sa = document.getElementById('scrollArea');
    if (sa) sa.scrollTop = 0;
    window.scrollTo({ top: 0 });
  }
}
window.loadMore = function () {
  visibleCount += 60;
  renderGrid(false);
};

function openSettings() {
  renderMyPlList();
  applyModes();
  var addBox = document.getElementById('addPlBox');
  var netBox = document.getElementById('networkStreamBox');
  var setOv = document.getElementById('settingsOverlay');
  if (addBox) addBox.classList.remove('open');
  if (netBox) netBox.classList.remove('open');
  if (setOv) setOv.classList.add('open');
  updateInstallBtnVisibility();
  registerBackHandler('settings', function () { closeSettings(); });
}
function closeSettings() {
  var setOv = document.getElementById('settingsOverlay');
  if (setOv) setOv.classList.remove('open');
  unregisterBackHandler('settings');
}
function renderMyPlList() {
  try {
    const box = document.getElementById('myPlList');
    if (!box) return;
    const custom = getCustomPl();
    if (!custom.length) {
      box.innerHTML = '<div style="padding:12px;color:#9a9ab5;font-size:13px;text-align:center;line-height:1.6">No custom playlist<br><span style="font-size:12px">Add New Playlist থেকে Add করো</span></div>';
      return;
    }
    box.innerHTML = '';
    custom.forEach(function (p) {
      const div = document.createElement('div');
      div.className = 'pl-item';
      const b = document.createElement('b');
      b.textContent = p.name || p.url;
      const vb = document.createElement('button');
      vb.className = 'view';
      vb.textContent = 'View';
      vb.onclick = function () {
        selectedPlaylistName = p.name;
        currentGroupFilter = '__playlist__';
        closeSettings();
        window.switchTab('home');
        renderGrid(true);
      };
      const eb = document.createElement('button');
      eb.className = 'edit';
      eb.textContent = 'Edit';
      eb.onclick = function () {
        const old = div.querySelector('.edit-box');
        if (old) { old.remove(); return; }
        const eb2 = document.createElement('div');
        eb2.className = 'edit-box';
        const nI = document.createElement('input');
        nI.className = 'set-input';
        nI.value = p.name || '';
        const uI = document.createElement('input');
        uI.className = 'set-input';
        uI.value = p.url || '';
        const sB = document.createElement('button');
        sB.className = 'set-btn';
        sB.textContent = 'Save';
        sB.onclick = function () {
          let cp = getCustomPl();
          cp = cp.filter(function (x) { return x.url !== p.url; });
          cp.push({ name: nI.value.trim() || p.name, url: uI.value.trim() || p.url });
          saveCustomPl(cp);
          showToast('Saved');
          renderMyPlList();
          window._rsliveLoadAllPromise = null;
          loadAll();
        };
        eb2.append(nI, uI, sB);
        div.appendChild(eb2);
      };
      const db = document.createElement('button');
      db.className = 'del';
      db.textContent = 'Del';
      db.onclick = function () {
        let cp = getCustomPl().filter(function (x) { return x.url !== p.url; });
        saveCustomPl(cp);
        showToast('Deleted');
        renderMyPlList();
      };
      div.append(b, vb, eb, db);
      box.appendChild(div);
    });
  } catch (e) {}
}
function isAppInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches || window.navigator.standalone === true;
}
function updateInstallBtnVisibility() {
  const b = document.getElementById('settingsInstallBtn');
  if (!b) return;
  if (isAppInstalled()) { b.style.display = 'none'; return; }
  b.style.display = 'flex';
}
function renderNotis() {
  const list = document.getElementById('notifList');
  const badge = document.getElementById('notifBadge');
  const bellBtn = document.getElementById('headerBellBtn');
  let notis = Array.isArray(window._cloudNotis) ? window._cloudNotis : [];
  if (!notis.length) {
    notis = [{ title: 'Welcome to Rs Live Go', body: 'Live TV, Sports & Events - সব এক জায়গায়।', time: '' }];
  }
  if (list) {
    list.innerHTML = '';
    notis.slice().reverse().forEach(function (n) {
      const d = document.createElement('div');
      d.className = 'notif-item';
      const title = document.createElement('b');
      title.textContent = n.title || 'Update';
      const msg = document.createElement('p');
      msg.textContent = n.body || n.message || '';
      d.append(title, msg);
      if (n.time) {
        const sm = document.createElement('small');
        sm.textContent = n.time;
        d.appendChild(sm);
      }
      if (n.link) {
        d.style.cursor = 'pointer';
        d.onclick = function () { window.open(n.link, '_blank'); };
      }
      list.appendChild(d);
    });
  }
  const hasAny = notis.length > 0;
  if (badge) { badge.textContent = notis.length; badge.style.display = hasAny ? 'flex' : 'none'; }
  if (bellBtn) { bellBtn.classList.toggle('has-notis', hasAny); }
}

function initApp() {
  try {
    const searchBtn = document.getElementById('searchBtn');
    const searchBack = document.getElementById('searchBack');
    const searchClear = document.getElementById('searchClear');
    const searchInput = document.getElementById('search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderGrid(true);
        renderMatches(false);
      });
    }
    const closeSearchOverlay = function () {
      unregisterBackHandler('search');
      var sOv = document.getElementById('searchOverlay');
      if (sOv) sOv.classList.remove('open');
      document.body.classList.remove('search-open');
      if (searchInput) searchInput.value = '';
      var cb = document.getElementById('searchCountBar');
      if (cb) cb.style.display = 'none';
      syncSubPageBar();
      renderGrid(true);
      renderMatches(true);
    };
    if (searchBtn) {
      searchBtn.onclick = function () {
        var sOv = document.getElementById('searchOverlay');
        if (sOv) sOv.classList.add('open');
        document.body.classList.add('search-open');
        syncSubPageBar();
        renderGrid(true);
        renderMatches(true);
        registerBackHandler('search', closeSearchOverlay);
        setTimeout(function () { if (searchInput) searchInput.focus(); }, 100);
      };
    }
    if (searchBack) searchBack.onclick = closeSearchOverlay;
    if (searchClear) {
      searchClear.onclick = function () {
        if (searchInput) searchInput.value = '';
        renderGrid(true);
        renderMatches(true);
      };
    }
    const viewBtn = document.getElementById('viewBtn');
    if (viewBtn) {
      viewBtn.onclick = function () {
        currentView = currentView === 'grid' ? 'list' : currentView === 'list' ? 'compact' : 'grid';
        applyView();
        renderGrid(false);
      };
    }
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) settingsBtn.onclick = function () { openSettings(); };
    const settingsBack = document.getElementById('settingsBackBtn');
    if (settingsBack) settingsBack.onclick = function () { closeSettings(); };
    const logoTap = document.getElementById('logoTap');
    if (logoTap) {
      logoTap.onclick = function () {
        try {
          const baseUrl = window.location.origin + window.location.pathname;
          window.location.assign(baseUrl + '?fresh=' + Date.now());
        } catch (e) {
          window.location.href = SITE_URL + '/?fresh=' + Date.now();
        }
      };
    }
    const feat = document.getElementById('featured');
    if (feat) {
      feat.onclick = function () {
        if (CFG.featUrl) {
          if (typeof window.openFeaturedWithDRM === 'function') window.openFeaturedWithDRM(CFG);
          else location.href = 'player.html?url=' + encodeURIComponent(CFG.featUrl) + '&name=' + encodeURIComponent(CFG.featName || 'Featured') + '&fs=1';
        }
      };
    }
    const tpClose = document.getElementById('telePopupCloseX');
    if (tpClose) tpClose.onclick = function () { document.getElementById('telePopup').classList.remove('open'); };
    const tpLater = document.getElementById('telePopupLater');
    if (tpLater) {
      tpLater.onclick = function () {
        document.getElementById('telePopup').classList.remove('open');
        try { localStorage.setItem('rslive_tele_closed', String(Date.now())); } catch (e) {}
      };
    }
    const tpJoin = document.getElementById('telePopupJoin');
    if (tpJoin) tpJoin.onclick = function () { window.open(CFG.telegram || 'https://t.me/RsLiveGo', '_blank'); };
    const tvT = document.getElementById('tvModeToggle');
    if (tvT) {
      tvT.onclick = function () {
        tvMode = !tvMode;
        localStorage.setItem('rslive_tv_mode', tvMode ? '1' : '0');
        localStorage.setItem('rslive_tv_mode_user', '1');
        applyModes();
        renderGrid(true);
      };
    }
    const evT = document.getElementById('eventsModeToggle');
    if (evT) {
      evT.onclick = function () {
        eventsMode = !eventsMode;
        localStorage.setItem('rslive_events_mode', eventsMode ? '1' : '0');
        localStorage.setItem('rslive_events_mode_user', '1');
        applyModes();
        if (eventsMode) window.switchTab('events');
        else window.switchTab('home');
      };
    }
    const addPlRow = document.getElementById('addPlRow');
    if (addPlRow) addPlRow.onclick = function () { document.getElementById('addPlBox').classList.toggle('open'); };
    const myPlRow = document.getElementById('myPlRow');
    if (myPlRow) {
      myPlRow.onclick = function () {
        document.getElementById('myPlBox').classList.toggle('open');
        renderMyPlList();
      };
    }
    const netRow = document.getElementById('networkStreamRow');
    if (netRow) netRow.onclick = function () { document.getElementById('networkStreamBox').classList.toggle('open'); };
    const playDirect = document.getElementById('playDirectBtn');
    if (playDirect) {
      playDirect.onclick = function () {
        const u = document.getElementById('directUrl').value.trim();
        if (!u) return showToast('Paste link first');
        location.href = 'player.html?url=' + encodeURIComponent(u) + '&name=' + encodeURIComponent('Network Stream') + '&fs=1';
      };
    }
    const addPlBtn = document.getElementById('addPlBtn');
    if (addPlBtn) {
      addPlBtn.onclick = function () {
        const n = document.getElementById('newPlName').value.trim();
        const u = document.getElementById('newPlUrl').value.trim();
        if (!u) return showToast('Paste M3U URL');
        let cp = getCustomPl();
        cp.push({ name: n || 'My Playlist', url: u });
        saveCustomPl(cp);
        document.getElementById('newPlName').value = '';
        document.getElementById('newPlUrl').value = '';
        showToast('Playlist Added');
        renderMyPlList();
        window._rsliveLoadAllPromise = null;
        loadAll();
      };
    }
    const checkUpdate = document.getElementById('checkUpdateRow');
    if (checkUpdate) {
      checkUpdate.onclick = function () {
        showToast('Syncing latest config...');
        _cloudLoaded = false;
        window._rsliveLoadAllPromise = null;
        loadAll().then(function () { showToast('Updated ✅'); });
      };
    }
    const teleRow = document.getElementById('teleRow');
    if (teleRow) teleRow.onclick = function () { window.open(CFG.telegram || 'https://t.me/RsLiveGo', '_blank'); };
    const closeAboutOverlay = function () {
      document.getElementById('aboutOverlay').classList.remove('open');
      unregisterBackHandler('about');
    };
    const aboutRow = document.getElementById('aboutRow');
    if (aboutRow) {
      aboutRow.onclick = function () {
        document.getElementById('settingsOverlay').classList.remove('open');
        unregisterBackHandler('settings');
        applyCloudUI();
        document.getElementById('aboutOverlay').classList.add('open');
        registerBackHandler('about', closeAboutOverlay);
      };
    }
    const aboutBack = document.getElementById('aboutBackBtn');
    if (aboutBack) aboutBack.onclick = closeAboutOverlay;
    const aboutTele = document.getElementById('aboutTeleBtn');
    if (aboutTele) aboutTele.onclick = function () { window.open(CFG.telegram || 'https://t.me/RsLiveGo', '_blank'); };
    const aboutShare = document.getElementById('aboutShareBtn');
    if (aboutShare) {
      aboutShare.onclick = function () {
        if (navigator.share) navigator.share({ title: CFG.siteName || 'Rs Live Go', url: SITE_URL });
        else {
          try {
            navigator.clipboard.writeText(SITE_URL);
            showToast('Link Copied');
          } catch (e) {
            showToast(SITE_URL);
          }
        }
      };
    }
    const closeNotifOverlay = function () {
      document.getElementById('notifOverlay').classList.remove('open');
      unregisterBackHandler('notif');
    };
    const bell = document.getElementById('headerBellBtn');
    if (bell) {
      bell.onclick = function () {
        document.getElementById('notifOverlay').classList.add('open');
        renderNotis();
        registerBackHandler('notif', closeNotifOverlay);
      };
    }
    const closeAdminOverlay = function () {
      unregisterBackHandler('admin');
      const overlay = document.getElementById('adminOverlay');
      const frame = document.getElementById('adminFrame');
      if (overlay) overlay.classList.remove('open');
      if (frame) frame.src = 'about:blank';
      _cloudLoaded = false;
      window._rsliveLoadAllPromise = null;
      loadAll();
    };
    const adminRow = document.getElementById('adminPanelRow');
    if (adminRow) {
      adminRow.onclick = function () {
        document.getElementById('settingsOverlay').classList.remove('open');
        unregisterBackHandler('settings');
        const overlay = document.getElementById('adminOverlay');
        const frame = document.getElementById('adminFrame');
        if (frame) frame.src = ADMIN_PANEL_URL;
        if (overlay) overlay.classList.add('open');
        registerBackHandler('admin', closeAdminOverlay);
      };
    }
    const adminClose = document.getElementById('adminCloseBtn');
    if (adminClose) adminClose.onclick = closeAdminOverlay;
    const triggerNativeInstall = async function () {
      if (!window._deferredPrompt) return false;
      try {
        const promptEvt = window._deferredPrompt;
        window._deferredPrompt = null;
        await promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showToast('Rs Live Go ইনস্টল হচ্ছে...');
          updateInstallBtnVisibility();
        } else {
          showToast('ইনস্টল বাতিল করা হয়েছে');
        }
        return true;
      } catch (e) {
        return false;
      }
    };
    const settingsInstall = document.getElementById('settingsInstallBtn');
    if (settingsInstall) {
      settingsInstall.onclick = async function () {
        if (isAppInstalled()) {
          showToast('অ্যাপটি ইতিমধ্যে ইনস্টল করা আছে');
          return;
        }
        document.getElementById('settingsOverlay').classList.remove('open');
        unregisterBackHandler('settings');
        const triggered = await triggerNativeInstall();
        if (!triggered) {
          showToast('ব্রাউজারের ⋮ মেনু থেকে Add to Home Screen চাপুন');
        }
      };
    }
  } catch (e) {}
}

function bootRsLiveApp() {
  try {
    mountRsLiveApp();
    applyView();
    applyCloudUI();
    initApp();
    if (currentTab !== 'events') {
      window.switchTab(currentTab);
    } else {
      const gridEl = document.getElementById('grid');
      if (gridEl) gridEl.style.display = 'none';
      syncSubPageBar();
    }
    loadAll();
    renderNotis();

    try { history.replaceState({ rsliveBase: true }, ''); } catch (e) {}
    window.addEventListener('popstate', function () {
      if (_handlingPopState) return;
      _handlingPopState = true;
      try {
        var adminOv = document.getElementById('adminOverlay');
        if (adminOv && adminOv.classList.contains('open')) {
          const frame = document.getElementById('adminFrame');
          adminOv.classList.remove('open');
          if (frame) frame.src = 'about:blank';
          unregisterBackHandler('admin');
          _cloudLoaded = false;
          window._rsliveLoadAllPromise = null;
          loadAll();
          openSettings();
          return;
        }
        var aboutOv = document.getElementById('aboutOverlay');
        if (aboutOv && aboutOv.classList.contains('open')) {
          aboutOv.classList.remove('open');
          unregisterBackHandler('about');
          openSettings();
          return;
        }
        var telePop = document.getElementById('telePopup');
        if (telePop && telePop.classList.contains('open')) {
          telePop.classList.remove('open');
          unregisterBackHandler('tele');
          return;
        }
        var notifOv = document.getElementById('notifOverlay');
        if (notifOv && notifOv.classList.contains('open')) {
          notifOv.classList.remove('open');
          unregisterBackHandler('notif');
          return;
        }
        var setOv = document.getElementById('settingsOverlay');
        if (setOv && setOv.classList.contains('open')) {
          setOv.classList.remove('open');
          unregisterBackHandler('settings');
          return;
        }
        if (isSearchOpen()) {
          document.getElementById('searchOverlay').classList.remove('open');
          document.body.classList.remove('search-open');
          const si = document.getElementById('search');
          if (si) si.value = '';
          document.getElementById('searchCountBar').style.display = 'none';
          unregisterBackHandler('search');
          syncSubPageBar();
          renderGrid(true);
          renderMatches(true);
          return;
        }
        if (currentGroupFilter) {
          currentGroupFilter = null;
          selectedPlaylistName = 'All';
          categoryHomeMode = true;
          currentTab = 'category';
          unregisterBackHandler('cat_channels');
          document.querySelectorAll('.bnav').forEach(function (b) { b.classList.remove('active'); });
          var navCat = document.getElementById('navCategory');
          if (navCat) navCat.classList.add('active');
          renderGrid(true);
          const sa = document.getElementById('scrollArea');
          if (sa) sa.scrollTop = 0;
          window.scrollTo({ top: 0 });
          return;
        }
        if (eventsMode && currentTab !== 'events') {
          window.switchTab('events');
          return;
        }
      } finally {
        setTimeout(function () { _handlingPopState = false; }, 50);
      }
    });

    setInterval(function () { loadMatches(true); }, 60000);
    setInterval(function () { renderMatches(false); }, 1000);
  } catch (e) {}
}

window.addEventListener('load', function () {
  bootRsLiveApp();
  applyCloudUI();
});

window.addEventListener('storage', function (e) {
  if (e.key === 'rslive_config' && e.newValue) {
    try {
      const nc = JSON.parse(e.newValue);
      Object.assign(CFG, nc);
      if (Array.isArray(nc.matches)) window._cloudMatches = nc.matches;
      if (Array.isArray(nc.notis)) window._cloudNotis = nc.notis;
      applyCloudUI();
      renderMatches(true);
      renderGrid(true);
    } catch (err) {}
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootRsLiveApp);
} else {
  bootRsLiveApp();
}
