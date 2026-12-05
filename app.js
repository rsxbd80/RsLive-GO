(function(){
  const WORKER_BASE = "https://rslive.bestiptv-pro.workers.dev/";
  const SPORTS_URL = "https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/refs/heads/main/Sports_data.json";
  const CACHE_TTL = 1000 * 60 * 15;
  const DEFAULT_ICON = "https://i.postimg.cc/hvk9Sqqf/rsgo.png";

  const FALLBACK_CONFIG = {
    siteName: "RS LIVE GO",
    tagline: "LIVE TV • BANGLADESH",
    telegram: "https://t.me/RsLiveGo",
    whatsapp: "",
    searchPh: "Search channels...",
    searchOn: true,
    proxyUrl: "",
    notice: "",
    showNotice: false,
    featName: "",
    featUrl: "",
    featDrm: "",
    featLicense: "",
    featKeyId: "",
    featKey: "",
    featToken: "",
    showFeat: false,
    playlists: [],
    matches: [],
    notis: [],
    reports: [],
    eventsMode: true,
    tvMode: false,
    autoQuality: true,
    telePopup: true,
    themeColor: "#FF7A00",
    bgColor: "#090C10",
    logoUrl: "",
    aboutText: "App : Rs Live Go",
    footerText: "© 2026 Rs Live Go. All rights reserved.",
    heroTitle: "",
    heroSub: "",
    showHero: true,
    showLiveSec: true,
    showChanSec: true,
    showTrend: true,
    adsOn: false,
    adImg: "",
    adLink: "",
    seoTitle: "RS LIVE GO",
    seoDesc: "Live TV, Sports & Events",
    seoKey: "IPTV, Live TV, Cricket, Football, Bangladesh",
    gaId: "G-WFG156QL5T",
    quality: "auto"
  };

  let state = {
    config: { ...FALLBACK_CONFIG },
    channels: [],
    filtered: [],
    favorites: JSON.parse(localStorage.getItem("rslive_favs") || "[]"),
    recents: JSON.parse(localStorage.getItem("rslive_recents") || "[]"),
    activeTab: "home",
    activePlaylist: "All",
    activeCategory: "All",
    searchQuery: "",
    sportsData: { live: [], upcoming: [], completed: [] }
  };

  window.rsliveGetConfig = function() {
    return state.config;
  };

  window.rsliveSaveConfig = function(cfg) {
    state.config = { ...state.config, ...cfg };
    try {
      localStorage.setItem("rslive_site_config_cache", JSON.stringify({
        ts: Date.now(),
        data: state.config
      }));
    } catch (_) {}
    applyBranding();
    renderAll();
  };

  function getWorkerConfigUrl() {
    const base = (state.config && state.config.workerUrl) ? state.config.workerUrl : WORKER_BASE;
    return base.endsWith("/") ? base : (base + "/");
  }

  function getSportsEndpointUrl() {
    const base = getWorkerConfigUrl();
    return base + "sports";
  }

  async function loadConfig() {
    let cached = null;
    try {
      const raw = localStorage.getItem("rslive_site_config_cache");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.data) cached = parsed.data;
      }
    } catch (_) {}

    if (cached) {
      state.config = { ...FALLBACK_CONFIG, ...cached };
      applyBranding();
    }

    try {
      const res = await fetch(getWorkerConfigUrl(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const cfg = (data && data.config && typeof data.config === "object") ? data.config : data;
        if (cfg && typeof cfg === "object") {
          state.config = { ...FALLBACK_CONFIG, ...cfg };
          localStorage.setItem("rslive_site_config_cache", JSON.stringify({
            ts: Date.now(),
            data: state.config
          }));
          applyBranding();
        }
      }
    } catch (_) {
      try {
        const localCfg = await fetch("./config.json", { cache: "no-store" });
        if (localCfg.ok) {
          const d = await localCfg.json();
          state.config = { ...FALLBACK_CONFIG, ...d };
          applyBranding();
        }
      } catch (_) {}
    }
  }

  function applyBranding() {
    const c = state.config || FALLBACK_CONFIG;
    if (c.themeColor) document.documentElement.style.setProperty("--primary", c.themeColor);
    if (c.bgColor) document.documentElement.style.setProperty("--bg", c.bgColor);
    if (c.seoTitle) document.title = c.seoTitle;

    const brandTitle = document.getElementById("brandTitle");
    if (brandTitle) brandTitle.textContent = c.siteName || "RS LIVE GO";

    const brandTag = document.getElementById("brandTag");
    if (brandTag) brandTag.textContent = c.tagline || "LIVE TV • BANGLADESH";

    const searchInp = document.getElementById("searchInp");
    if (searchInp) {
      searchInp.placeholder = c.searchPh || "Search channels...";
      searchInp.style.display = c.searchOn === false ? "none" : "";
    }
  }

  function proxyWrap(url, forceProxy) {
    if (!url) return "";
    const p = (state.config && state.config.proxyUrl) ? state.config.proxyUrl.trim() : "";
    if (!forceProxy || !p) return url;
    if (p.includes("{url}")) return p.replace("{url}", encodeURIComponent(url));
    return p + encodeURIComponent(url);
  }

  function parseM3U(text, sourceName, defaultCat) {
    const lines = text.split(/\r?\n/);
    const list = [];
    let current = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.startsWith("#EXTINF:")) {
        const nameMatch = line.match(/,(.*)$/);
        const name = (nameMatch ? nameMatch[1] : "Channel").trim();
        const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
        const groupMatch = line.match(/group-title="([^"]*)"/i);

        current = {
          name,
          logo: (logoMatch && logoMatch[1]) ? logoMatch[1] : DEFAULT_ICON,
          group: (groupMatch && groupMatch[1]) ? groupMatch[1] : (defaultCat || "General"),
          playlist: sourceName,
          url: "",
          drm: "",
          license: "",
          keyId: "",
          key: "",
          token: ""
        };
      } else if (line.startsWith("#KODIPROP:inputstream.adaptive.license_type=") && current) {
        current.drm = line.split("=").slice(1).join("=").trim();
      } else if (line.startsWith("#KODIPROP:inputstream.adaptive.license_key=") && current) {
        const val = line.split("=").slice(1).join("=").trim();
        if (val.includes(":")) {
          const parts = val.split(":");
          current.keyId = parts[0] || "";
          current.key = parts[1] || "";
        } else {
          current.license = val;
        }
      } else if (!line.startsWith("#") && current) {
        current.url = line;
        list.push(current);
        current = null;
      }
    }
    return list;
  }

  async function fetchSinglePlaylist(pl) {
    const cacheKey = "rslive_pl_" + btoa(unescape(encodeURIComponent(pl.url))).slice(0, 40);
    try {
      const rawCache = localStorage.getItem(cacheKey);
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        if (parsed && (Date.now() - parsed.ts) < CACHE_TTL && Array.isArray(parsed.items)) {
          return parsed.items;
        }
      }
    } catch (_) {}

    const targetUrl = proxyWrap(pl.url, !!pl.useProxy);
    const res = await fetch(targetUrl, { cache: "no-store" });
    if (!res.ok) throw new Error("Playlist fetch failed");
    const txt = await res.text();
    const items = parseM3U(txt, pl.name, pl.cat || "");

    try {
      localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items }));
    } catch (_) {}
    return items;
  }

  async function loadPlaylists() {
    const playlists = Array.isArray(state.config.playlists) ? state.config.playlists : [];
    const results = await Promise.allSettled(playlists.map(pl => fetchSinglePlaylist(pl)));
    const combined = [];
    results.forEach(r => {
      if (r.status === "fulfilled" && Array.isArray(r.value)) {
        combined.push(...r.value);
      }
    });
    state.channels = combined;
    applyFilters();
  }

  async function loadSports() {
    try {
      const res = await fetch(getSportsEndpointUrl(), { cache: "no-store" });
      let json = null;
      if (res.ok) {
        json = await res.json();
      } else {
        const fb = await fetch(SPORTS_URL, { cache: "no-store" });
        if (fb.ok) json = await fb.json();
      }
      if (json && typeof json === "object") {
        state.sportsData = {
          live: Array.isArray(json.live) ? json.live : (Array.isArray(json.matches) ? json.matches : []),
          upcoming: Array.isArray(json.upcoming) ? json.upcoming : [],
          completed: Array.isArray(json.completed) ? json.completed : []
        };
      }
    } catch (_) {}
  }

  function applyFilters() {
    const q = (state.searchQuery || "").toLowerCase().trim();
    const pl = state.activePlaylist;
    const cat = state.activeCategory;

    state.filtered = state.channels.filter(ch => {
      if (pl && pl !== "All" && ch.playlist !== pl) return false;
      if (cat && cat !== "All" && ch.group.toLowerCase() !== cat.toLowerCase()) return false;
      if (q && !ch.name.toLowerCase().includes(q) && !ch.group.toLowerCase().includes(q)) return false;
      return true;
    });

    renderChannels();
  }

  function renderChannels() {
    const grid = document.getElementById("channelsGrid");
    if (!grid) return;

    const list = state.filtered;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-box">কোনো চ্যানেল পাওয়া যায়নি।</div>`;
      return;
    }

    grid.innerHTML = list.slice(0, 200).map((ch, idx) => {
      const safeName = ch.name.replace(/"/g, "&quot;");
      const safeUrl = ch.url.replace(/"/g, "&quot;");
      const safeLogo = (ch.logo || DEFAULT_ICON).replace(/"/g, "&quot;");
      return `
        <div class="channel-card" data-idx="${idx}" onclick="window.__rslivePlayIndex(${idx})">
          <img src="${safeLogo}" alt="${safeName}" loading="lazy" onerror="this.src='${DEFAULT_ICON}'">
          <div class="channel-meta">
            <div class="channel-name">${ch.name}</div>
            <div class="channel-sub">${ch.playlist} • ${ch.group}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  window.__rslivePlayIndex = function(idx) {
    const ch = state.filtered[idx];
    if (!ch) return;
    openChannelPlayer(ch);
  };

  function openChannelPlayer(ch) {
    const params = new URLSearchParams();
    params.set("url", ch.url || "");
    params.set("name", ch.name || "Live TV");
    params.set("logo", ch.logo || DEFAULT_ICON);
    if (ch.drm) params.set("drm", ch.drm);
    if (ch.license) params.set("license", ch.license);
    if (ch.keyId) params.set("keyId", ch.keyId);
    if (ch.key) params.set("key", ch.key);
    if (ch.token) params.set("token", ch.token);

    try {
      const rec = [ch, ...state.recents.filter(x => x.url !== ch.url)].slice(0, 20);
      state.recents = rec;
      localStorage.setItem("rslive_recents", JSON.stringify(rec));
    } catch (_) {}

    window.location.href = "./player.html?" + params.toString();
  }

  window.openMatch = function(matchObj) {
    if (!matchObj) return;
    const servers = Array.isArray(matchObj.servers) ? matchObj.servers : [];
    const first = servers[0] || matchObj;
    try {
      localStorage.setItem("rslive_sports_match", JSON.stringify(matchObj));
    } catch (_) {}

    const params = new URLSearchParams();
    params.set("url", first.url || "");
    params.set("name", matchObj.title || matchObj.name || "Live Match");
    params.set("logo", matchObj.logo || DEFAULT_ICON);
    if (first.drm) params.set("drm", first.drm);
    if (first.license) params.set("license", first.license);
    if (first.keyId) params.set("keyId", first.keyId);
    if (first.key) params.set("key", first.key);
    window.location.href = "./player.html?" + params.toString();
  };

  function renderAll() {
    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const searchInp = document.getElementById("searchInp");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        state.searchQuery = e.target.value || "";
        applyFilters();
      });
    }

    await loadConfig();
    await Promise.all([loadPlaylists(), loadSports()]);
    renderAll();
  });
})();
