(function (globalScope) {
  "use strict";

  var STORAGE_KEYS = {
    theme: "alice_studio_theme",
    saved: "alice_studio_saved",
    inspState: "alice_inspiration_state"
  };

  // Extensible registry of artistic color styles
  var INSPIRATION_STYLES = [
    {
      id: "default",
      name: "默认自由",
      en: "Free Spectrum",
      title: "全色域随机灵感",
      desc: "不限定特定流派，在全色域内均衡生成富有层次的随机配色组合。",
      preview: ["#E4586D", "#F2B42A", "#4F684E", "#4A7FA5", "#8E79B0"],
      generator: "free"
    },
    {
      id: "memphis",
      name: "孟菲斯",
      en: "Memphis",
      title: "孟菲斯波普撞色",
      desc: "80 年代波普几何风：高饱和电光黄、珊瑚粉、湖蓝与炭黑的明快碰撞。",
      preview: ["#FF3F6C", "#FFE135", "#00C4B4", "#3B5BDB", "#1C1D21"],
      anchors: [
        "#FF3F6C", "#FFE135", "#00C4B4", "#3B5BDB", "#FF7849",
        "#9B5DE5", "#00BBF9", "#F15BB5", "#2EC4B6", "#1C1D21",
        "#FFF3B0", "#FF595E", "#8AC926", "#1982C4", "#6A4C93", "#F7F7F2"
      ],
      jitter: { h: 12, s: 10, l: 8 }
    },
    {
      id: "macaron",
      name: "马卡龙",
      en: "Macaron",
      title: "马卡龙柔甜粉彩",
      desc: "轻盈高明度的法式甜点色调：蜜桃粉、薄荷绿、香芋紫与柠檬奶霜。",
      preview: ["#F9BEC7", "#B8E8D8", "#FCEAA6", "#C9C3EE", "#BDE0FE"],
      anchors: [
        "#F9BEC7", "#B8E8D8", "#FCEAA6", "#C9C3EE", "#BDE0FE",
        "#FFD6BA", "#D8F3DC", "#FDE2E4", "#E2ECE9", "#CDDAFD",
        "#FAD2E1", "#FFF1E6", "#E0BBE4", "#D0F4DE", "#A9DEF9", "#F6D6AD"
      ],
      jitter: { h: 14, s: 12, l: 6 }
    },
    {
      id: "rococo",
      name: "洛可可",
      en: "Rococo",
      title: "洛可可古典宫廷柔彩",
      desc: "18 世纪法式沙龙氛围：粉蔷薇、香槟金、天青瓷蓝与象牙丝绸质感。",
      preview: ["#E8B4BC", "#D8BA7C", "#A8C6D0", "#B4C3AE", "#F5ECE2"],
      anchors: [
        "#E8B4BC", "#D8BA7C", "#A8C6D0", "#B4C3AE", "#F5ECE2",
        "#D99FA9", "#C5A06B", "#8FAEB8", "#C8B8D0", "#EDE0D4",
        "#E6CCB2", "#DDB892", "#B8C0B0", "#C9969D", "#9DB5BF", "#F2DFDB"
      ],
      jitter: { h: 10, s: 10, l: 7 }
    },
    {
      id: "mondrian",
      name: "蒙德里安",
      en: "Mondrian",
      title: "蒙德里安几何三原色",
      desc: "新造型主义风格派构成：纯粹红、黄、蓝三原色搭配白、浅灰与黑线条。",
      preview: ["#D92B2B", "#F2C629", "#1E4FA3", "#F7F6F2", "#1A1A1A"],
      anchors: [
        "#D92B2B", "#F2C629", "#1E4FA3", "#F7F6F2", "#1A1A1A", "#E3E2DD",
        "#C81E1E", "#E6B81A", "#163D82", "#FFFFFF", "#2E2E2E", "#D1CFC7",
        "#E8453C", "#F6D44C", "#2A62BD", "#EAE8E1"
      ],
      jitter: { h: 4, s: 6, l: 5 }
    },
    {
      id: "morandi",
      name: "莫兰迪",
      en: "Morandi",
      title: "莫兰迪静物高级灰调",
      desc: "克制舒缓的低饱和灰调色彩：雾霾蓝、灰豆绿、枯玫瑰与燕麦陶土。",
      preview: ["#B7A6A0", "#95A49B", "#8F9EAD", "#C7B8A5", "#A68E86"],
      anchors: [
        "#B7A6A0", "#95A49B", "#8F9EAD", "#C7B8A5", "#A68E86",
        "#B99E9A", "#8B9388", "#9D95A2", "#D4C9BC", "#7D8890",
        "#AE9C8B", "#C2B9B0", "#8D7F76", "#A4B0A8", "#B3A8B5", "#CFC3B8"
      ],
      jitter: { h: 12, s: 8, l: 7 }
    },
    {
      id: "matisse",
      name: "马蒂斯",
      en: "Matisse",
      title: "马蒂斯野兽派剪纸色",
      desc: "浓烈纯粹的装饰主义剪纸色块：群青、朱红、钴蓝、金黄与翠绿。",
      preview: ["#1B499B", "#E03C31", "#F4B41A", "#1A8A5D", "#F4ECE1"],
      anchors: [
        "#1B499B", "#E03C31", "#F4B41A", "#1A8A5D", "#F4ECE1",
        "#2563C2", "#C9335E", "#F06429", "#107E7D", "#2E2759",
        "#E89C25", "#439A48", "#D94B70", "#1E2D4F", "#F2DEC4", "#B8293D"
      ],
      jitter: { h: 10, s: 10, l: 7 }
    }
  ];

  var DEFAULT_ADJUST = {
    contrast: 0,
    temperature: 0,
    tint: 0,
    brightness: 0,
    saturation: 0,
    hue: 0
  };

  // ── Color Math Helpers ───────────────────────────────────────────────────
  function clamp(n, min, max) {
    if (Number.isNaN(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function hexToRgb(hex) {
    var clean = String(hex || "").trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 194, g: 85, b: 102 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    var toPair = function (v) {
      return clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0").toUpperCase();
    };
    return "#" + toPair(r) + toPair(g) + toPair(b);
  }

  function rgbToHsl(r, g, b) {
    var rn = clamp(r, 0, 255) / 255;
    var gn = clamp(g, 0, 255) / 255;
    var bn = clamp(b, 0, 255) / 255;
    var max = Math.max(rn, gn, bn);
    var min = Math.min(rn, gn, bn);
    var d = max - min;
    var l = (max + min) / 2;
    var h = 0;
    var s = 0;
    if (d !== 0) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h: h, s: s * 100, l: l * 100 };
  }

  function hslToRgb(h, s, l) {
    var hn = ((h % 360) + 360) % 360;
    var sn = clamp(s, 0, 100) / 100;
    var ln = clamp(l, 0, 100) / 100;
    var c = (1 - Math.abs(2 * ln - 1)) * sn;
    var x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    var m = ln - c / 2;
    var rp = 0, gp = 0, bp = 0;
    if (hn < 60) { rp = c; gp = x; }
    else if (hn < 120) { rp = x; gp = c; }
    else if (hn < 180) { gp = c; bp = x; }
    else if (hn < 240) { gp = x; bp = c; }
    else if (hn < 300) { rp = x; bp = c; }
    else { rp = c; bp = x; }
    return {
      r: clamp(Math.round((rp + m) * 255), 0, 255),
      g: clamp(Math.round((gp + m) * 255), 0, 255),
      b: clamp(Math.round((bp + m) * 255), 0, 255)
    };
  }

  function relativeLuminance(r, g, b) {
    var lin = function (c) {
      var s = clamp(c, 0, 255) / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }

  function redmeanDistance(c1, c2) {
    var rMean = (c1.r + c2.r) / 2;
    var dr = c1.r - c2.r;
    var dg = c1.g - c2.g;
    var db = c1.b - c2.b;
    return Math.sqrt(
      (2 + rMean / 256) * dr * dr +
      4 * dg * dg +
      (2 + (255 - rMean) / 256) * db * db
    );
  }

  // Non-destructive photographic adjustments applied uniformly to every swatch
  function applyAdjustments(baseRgb, adj) {
    var r = baseRgb.r;
    var g = baseRgb.g;
    var b = baseRgb.b;

    // 1. Brightness (-100..100 -> -100..+100 RGB offset)
    if (adj.brightness) {
      var bShift = adj.brightness * 1.05;
      r += bShift;
      g += bShift;
      b += bShift;
    }

    // 2. Contrast (-100..100 -> standard photographic contrast factor)
    if (adj.contrast) {
      var cVal = clamp(adj.contrast, -100, 100) * 1.8;
      var factor = (259 * (cVal + 255)) / (255 * (259 - cVal));
      r = factor * (r - 128) + 128;
      g = factor * (g - 128) + 128;
      b = factor * (b - 128) + 128;
    }

    // 3. Temperature (-100 cool blue .. +100 warm amber)
    if (adj.temperature) {
      var t = adj.temperature * 0.58;
      r += t;
      g += t * 0.14;
      b -= t;
    }

    // 4. Tint (-100 green .. +100 magenta)
    if (adj.tint) {
      var tn = adj.tint * 0.45;
      r += tn * 0.45;
      g -= tn;
      b += tn * 0.45;
    }

    r = clamp(r, 0, 255);
    g = clamp(g, 0, 255);
    b = clamp(b, 0, 255);

    // 5. Saturation & Hue shift in HSL space
    if (adj.saturation || adj.hue) {
      var hsl = rgbToHsl(r, g, b);
      var newH = (hsl.h + (adj.hue || 0) + 360) % 360;
      var newS = hsl.s;
      if (adj.saturation > 0) {
        newS = hsl.s + (100 - hsl.s) * (adj.saturation / 100);
      } else if (adj.saturation < 0) {
        newS = hsl.s * (1 + adj.saturation / 100);
      }
      return hslToRgb(newH, clamp(newS, 0, 100), hsl.l);
    }

    return {
      r: Math.round(r),
      g: Math.round(g),
      b: Math.round(b)
    };
  }

  // ── Style-Aware Palette Generator ────────────────────────────────────────
  function getStyleById(id) {
    for (var i = 0; i < INSPIRATION_STYLES.length; i++) {
      if (INSPIRATION_STYLES[i].id === id) return INSPIRATION_STYLES[i];
    }
    return INSPIRATION_STYLES[0];
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function jitterHex(hex, jitter) {
    var rgb = hexToRgb(hex);
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    // Preserve near-neutral anchors (white/black/gray) without injecting unwanted saturation
    if (hsl.s < 8) {
      var dl = (Math.random() * 2 - 1) * (jitter.l * 0.65);
      return hslToRgb(hsl.h, hsl.s, clamp(hsl.l + dl, 4, 98));
    }
    var dh = (Math.random() * 2 - 1) * jitter.h;
    var ds = (Math.random() * 2 - 1) * jitter.s;
    var dl2 = (Math.random() * 2 - 1) * jitter.l;
    return hslToRgb(hsl.h + dh, clamp(hsl.s + ds, 6, 98), clamp(hsl.l + dl2, 8, 94));
  }

  function rollOneColorForStyle(style, existingRgbs) {
    if (style.generator === "free") {
      var best = null;
      var bestMinDist = -1;
      for (var t = 0; t < 18; t++) {
        var h = Math.floor(Math.random() * 360);
        var s = 26 + Math.floor(Math.random() * 70);
        var l = 24 + Math.floor(Math.random() * 58);
        var candidate = hslToRgb(h, s, l);
        if (!existingRgbs.length) return candidate;
        var minD = Infinity;
        for (var k = 0; k < existingRgbs.length; k++) {
          var d = redmeanDistance(candidate, existingRgbs[k]);
          if (d < minD) minD = d;
        }
        if (minD > bestMinDist) {
          bestMinDist = minD;
          best = candidate;
        }
        if (minD >= 115) return candidate;
      }
      return best;
    }

    var anchors = shuffleArray(style.anchors);
    var fallback = jitterHex(anchors[0], style.jitter);
    var bestStyled = fallback;
    var bestDist = -1;

    for (var i = 0; i < anchors.length; i++) {
      var cand = jitterHex(anchors[i], style.jitter);
      if (!existingRgbs.length) return cand;
      var minDist = Infinity;
      for (var j = 0; j < existingRgbs.length; j++) {
        var dist = redmeanDistance(cand, existingRgbs[j]);
        if (dist < minDist) minDist = dist;
      }
      if (minDist > bestDist) {
        bestDist = minDist;
        bestStyled = cand;
      }
      if (minDist >= 62) return cand;
    }
    return bestStyled;
  }

  function generateStyleSwatches(style, count, previousSwatches) {
    var prev = Array.isArray(previousSwatches) ? previousSwatches : [];
    var result = [];
    var usedRgbs = [];

    // Keep locked swatches in place
    for (var i = 0; i < count; i++) {
      if (prev[i] && prev[i].locked) {
        result[i] = {
          baseRgb: { r: prev[i].baseRgb.r, g: prev[i].baseRgb.g, b: prev[i].baseRgb.b },
          locked: true
        };
        usedRgbs.push(result[i].baseRgb);
      }
    }

    // For curated styles, pick from shuffled anchor pool first so 2..16 swatches show clean variety
    var shuffledAnchors = style.anchors ? shuffleArray(style.anchors) : [];
    var anchorCursor = 0;

    for (var idx = 0; idx < count; idx++) {
      if (result[idx]) continue;

      var picked = null;
      if (style.generator !== "free" && anchorCursor < shuffledAnchors.length) {
        for (var tries = 0; tries < shuffledAnchors.length; tries++) {
          var candidateHex = shuffledAnchors[(anchorCursor + tries) % shuffledAnchors.length];
          var candRgb = jitterHex(candidateHex, style.jitter);
          var tooClose = usedRgbs.some(function (u) { return redmeanDistance(candRgb, u) < 38; });
          if (!tooClose || tries === shuffledAnchors.length - 1) {
            picked = candRgb;
            anchorCursor += tries + 1;
            break;
          }
        }
      }

      if (!picked) {
        picked = rollOneColorForStyle(style, usedRgbs);
      }

      result[idx] = { baseRgb: picked, locked: false };
      usedRgbs.push(picked);
    }

    return result;
  }

  // ── Storage & Application State ──────────────────────────────────────────
  function safeGetStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage limits
    }
  }

  var persisted = safeGetStorage(STORAGE_KEYS.inspState, null);

  var state = {
    theme: safeGetStorage(STORAGE_KEYS.theme, "rose"),
    styleId: (persisted && persisted.styleId) || "default",
    count: clamp((persisted && persisted.count) || 6, 2, 16),
    adjust: Object.assign({}, DEFAULT_ADJUST, (persisted && persisted.adjust) || {}),
    settingsOpen: persisted && typeof persisted.settingsOpen === "boolean" ? persisted.settingsOpen : true,
    comparingOriginal: false,
    swatches: []
  };

  if (!getStyleById(state.styleId)) state.styleId = "default";

  // ── DOM Cache ────────────────────────────────────────────────────────────
  var els = {
    html: document.documentElement,
    body: document.body,
    toast: document.getElementById("toast"),

    toggleSettingsBtn: document.getElementById("toggleSettingsBtn"),
    closeSettingsMobileBtn: document.getElementById("closeSettingsMobileBtn"),
    activeAdjustDot: document.getElementById("activeAdjustDot"),
    studioWorkspace: document.getElementById("studioWorkspace"),
    settingsPanel: document.getElementById("settingsPanel"),

    activeStyleBadge: document.getElementById("activeStyleBadge"),
    activeCountBadge: document.getElementById("activeCountBadge"),
    activeStyleTitle: document.getElementById("activeStyleTitle"),
    activeStyleDesc: document.getElementById("activeStyleDesc"),

    rerollBtn: document.getElementById("rerollBtn"),
    saveAllToBoxBtn: document.getElementById("saveAllToBoxBtn"),

    paletteStage: document.getElementById("paletteStage"),
    styleGrid: document.getElementById("styleGrid"),
    styleCountHint: document.getElementById("styleCountHint"),

    colorCountRange: document.getElementById("colorCountRange"),
    countDecBtn: document.getElementById("countDecBtn"),
    countIncBtn: document.getElementById("countIncBtn"),
    countReadout: document.getElementById("countReadout"),

    compareOriginalBtn: document.getElementById("compareOriginalBtn"),
    resetAdjustBtn: document.getElementById("resetAdjustBtn"),
    adjustSliders: document.getElementById("adjustSliders")
  };

  var toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove("is-visible");
    }, 2000);
  }

  function copyText(text, btnEl) {
    var done = function () {
      showToast("已复制 " + text);
      if (btnEl) {
        btnEl.classList.add("is-copied");
        setTimeout(function () { btnEl.classList.remove("is-copied"); }, 750);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
  }

  function persistState() {
    safeSetStorage(STORAGE_KEYS.inspState, {
      styleId: state.styleId,
      count: state.count,
      adjust: state.adjust,
      settingsOpen: state.settingsOpen
    });
  }

  // ── Theme Sync ───────────────────────────────────────────────────────────
  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    safeSetStorage(STORAGE_KEYS.theme, theme);
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.themeBtn === theme);
    });
  }

  // ── Render Functions ─────────────────────────────────────────────────────
  function hasActiveAdjustments() {
    return Object.keys(DEFAULT_ADJUST).some(function (k) {
      return state.adjust[k] !== 0;
    });
  }

  function renderHeaderAndSettings() {
    var style = getStyleById(state.styleId);
    els.activeStyleBadge.textContent = style.name;
    els.activeCountBadge.textContent = state.count + " 色";
    els.activeStyleTitle.textContent = style.title;
    els.activeStyleDesc.textContent = style.desc;

    els.colorCountRange.value = String(state.count);
    els.countReadout.textContent = state.count + " 色";
    els.countDecBtn.disabled = state.count <= 2;
    els.countIncBtn.disabled = state.count >= 16;

    els.styleCountHint.textContent = INSPIRATION_STYLES.length + " 种色系";

    document.querySelectorAll(".style-option").forEach(function (btn) {
      var active = btn.dataset.styleId === state.styleId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });

    // Update adjustment sliders & readouts
    var adjActive = hasActiveAdjustments();
    els.activeAdjustDot.hidden = !adjActive;
    els.resetAdjustBtn.disabled = !adjActive;
    els.compareOriginalBtn.disabled = !adjActive;

    var map = {
      contrast: { input: "adjContrast", out: "valContrast", suffix: "" },
      temperature: { input: "adjTemperature", out: "valTemperature", suffix: "" },
      tint: { input: "adjTint", out: "valTint", suffix: "" },
      brightness: { input: "adjBrightness", out: "valBrightness", suffix: "" },
      saturation: { input: "adjSaturation", out: "valSaturation", suffix: "" },
      hue: { input: "adjHue", out: "valHue", suffix: "°" }
    };

    Object.keys(map).forEach(function (key) {
      var val = state.adjust[key] || 0;
      var inputEl = document.getElementById(map[key].input);
      var outEl = document.getElementById(map[key].out);
      if (inputEl) inputEl.value = String(val);
      if (outEl) {
        outEl.textContent = (val > 0 ? "+" : "") + val + map[key].suffix;
        outEl.classList.toggle("is-changed", val !== 0);
      }
    });

    // Settings open / collapsed state
    els.studioWorkspace.classList.toggle("is-settings-collapsed", !state.settingsOpen);
    els.toggleSettingsBtn.classList.toggle("is-open", state.settingsOpen);
    els.toggleSettingsBtn.setAttribute("aria-expanded", state.settingsOpen ? "true" : "false");
  }

  function renderStyleGrid() {
    els.styleGrid.innerHTML = INSPIRATION_STYLES.map(function (st) {
      var strip = st.preview.map(function (hx) {
        return '<span style="background:' + hx + '"></span>';
      }).join("");
      var isActive = st.id === state.styleId;
      return '<button type="button" class="style-option' + (isActive ? ' is-active' : '') + '" role="radio" aria-checked="' + isActive + '" data-style-id="' + st.id + '">' +
        '<div class="style-option-top">' +
          '<span class="style-option-name">' + st.name + '</span>' +
          '<span class="style-option-en">' + st.en + '</span>' +
        '</div>' +
        '<div class="style-mini-strip">' + strip + '</div>' +
      '</button>';
    }).join("");
  }

  function getGridLayoutMeta(count) {
    var cols = 3;
    if (count === 2) cols = 2;
    else if (count === 3) cols = 3;
    else if (count === 4 || count >= 7) cols = 4;
    else cols = 3; // 5 or 6

    var density = "normal";
    if (count >= 9 && count <= 12) density = "compact";
    else if (count >= 13) density = "dense";

    return { cols: cols, density: density };
  }

  function getAdjustedRgb(swatch) {
    if (state.comparingOriginal) return swatch.baseRgb;
    return applyAdjustments(swatch.baseRgb, state.adjust);
  }

  function buildSwatchCardMarkup(swatch, index, animClass) {
    var rgb = getAdjustedRgb(swatch);
    var hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    var rgbText = "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")";
    var isLight = relativeLuminance(rgb.r, rgb.g, rgb.b) > 0.43;
    var faceText = isLight ? "#1A1714" : "#FAFAF7";
    var lockTitle = swatch.locked ? "解锁此色卡" : "锁定此色卡（摇色时保留）";
    var lockIcon = swatch.locked
      ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 118 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
      : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 017.5-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    return '<article class="swatch-card' + (swatch.locked ? ' is-locked' : '') + (animClass ? ' ' + animClass : '') + '" data-idx="' + index + '" style="--stagger:' + index + '">' +
      '<div class="swatch-color-face" style="background-color:' + hex + ';color:' + faceText + '">' +
        '<div class="swatch-face-top">' +
          '<span class="swatch-index">#' + String(index + 1).padStart(2, "0") + '</span>' +
          '<div class="swatch-face-actions">' +
            '<button type="button" class="face-icon-btn' + (swatch.locked ? ' is-active' : '') + '" data-lock-idx="' + index + '" title="' + lockTitle + '" aria-label="' + lockTitle + '">' + lockIcon + '</button>' +
            '<a href="index.html#hex=' + hex.slice(1) + '" class="face-icon-btn js-page-link" data-open-idx="' + index + '" title="在主工作台打开此色" aria-label="在主工作台打开此色">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<span class="swatch-face-tag">' + (swatch.locked ? '已锁定' : getStyleById(state.styleId).name) + '</span>' +
      '</div>' +
      '<div class="swatch-meta">' +
        '<button type="button" class="code-copy-btn is-hex" data-copy-val="' + hex + '" title="点击复制 HEX">' +
          '<span class="code-label">HEX</span>' +
          '<span class="code-value">' + hex + '</span>' +
        '</button>' +
        '<button type="button" class="code-copy-btn is-rgb" data-copy-val="' + rgbText + '" title="点击复制 RGB">' +
          '<span class="code-label">RGB</span>' +
          '<span class="code-value">' + rgbText + '</span>' +
        '</button>' +
      '</div>' +
    '</article>';
  }

  function renderPaletteFull(animMode) {
    var meta = getGridLayoutMeta(state.count);
    els.paletteStage.dataset.cols = String(meta.cols);
    els.paletteStage.dataset.density = meta.density;

    var animClass = animMode === "roll" ? "is-rolling" : "";
    els.paletteStage.innerHTML = state.swatches.map(function (sw, idx) {
      return buildSwatchCardMarkup(sw, idx, animClass);
    }).join("");
  }

  // Smoothly update colors in-place when dragging sliders so transitions stay silky
  function updatePaletteInPlace() {
    var cards = els.paletteStage.querySelectorAll(".swatch-card");
    if (cards.length !== state.swatches.length) {
      renderPaletteFull();
      return;
    }

    cards.forEach(function (card, idx) {
      var sw = state.swatches[idx];
      var rgb = getAdjustedRgb(sw);
      var hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      var rgbText = "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")";
      var isLight = relativeLuminance(rgb.r, rgb.g, rgb.b) > 0.43;

      var face = card.querySelector(".swatch-color-face");
      face.style.backgroundColor = hex;
      face.style.color = isLight ? "#1A1714" : "#FAFAF7";

      var openLink = card.querySelector("[data-open-idx]");
      if (openLink) openLink.setAttribute("href", "index.html#hex=" + hex.slice(1));

      var hexBtn = card.querySelector(".code-copy-btn.is-hex");
      if (hexBtn) {
        hexBtn.dataset.copyVal = hex;
        hexBtn.querySelector(".code-value").textContent = hex;
      }

      var rgbBtn = card.querySelector(".code-copy-btn.is-rgb");
      if (rgbBtn) {
        rgbBtn.dataset.copyVal = rgbText;
        rgbBtn.querySelector(".code-value").textContent = rgbText;
      }
    });
  }

  // ── Actions ──────────────────────────────────────────────────────────────
  function rerollPalette() {
    var style = getStyleById(state.styleId);
    state.swatches = generateStyleSwatches(style, state.count, state.swatches);

    els.rerollBtn.classList.remove("is-rolling");
    void els.rerollBtn.offsetWidth;
    els.rerollBtn.classList.add("is-rolling");
    setTimeout(function () {
      els.rerollBtn.classList.remove("is-rolling");
    }, 480);

    renderHeaderAndSettings();
    renderPaletteFull("roll");
    persistState();
  }

  function setColorCount(nextCount) {
    var target = clamp(parseInt(nextCount, 10), 2, 16);
    if (target === state.count && state.swatches.length === target) return;

    var prevCount = state.count;
    state.count = target;
    var style = getStyleById(state.styleId);

    if (target > state.swatches.length) {
      var usedRgbs = state.swatches.map(function (s) { return s.baseRgb; });
      while (state.swatches.length < target) {
        var nextRgb = rollOneColorForStyle(style, usedRgbs);
        state.swatches.push({ baseRgb: nextRgb, locked: false });
        usedRgbs.push(nextRgb);
      }
      renderHeaderAndSettings();
      var meta = getGridLayoutMeta(state.count);
      els.paletteStage.dataset.cols = String(meta.cols);
      els.paletteStage.dataset.density = meta.density;
      els.paletteStage.innerHTML = state.swatches.map(function (sw, idx) {
        return buildSwatchCardMarkup(sw, idx, idx >= prevCount ? "is-newly-added" : "");
      }).join("");
    } else {
      state.swatches = state.swatches.slice(0, target);
      renderHeaderAndSettings();
      renderPaletteFull();
    }

    persistState();
  }

  function selectStyle(styleId) {
    var style = getStyleById(styleId);
    state.styleId = style.id;
    // Clear locks on style switch so the new artistic palette shines cleanly
    state.swatches = generateStyleSwatches(style, state.count, []);
    renderHeaderAndSettings();
    renderPaletteFull("roll");
    persistState();
    showToast("已切换至「" + style.name + "」色系");
  }

  function saveAllSwatches() {
    var existing = safeGetStorage(STORAGE_KEYS.saved, []);
    var styleName = getStyleById(state.styleId).name;
    var added = 0;

    state.swatches.forEach(function (sw, idx) {
      var rgb = getAdjustedRgb(sw);
      var hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      var dup = existing.some(function (item) { return item.hex.toUpperCase() === hex; });
      if (!dup) {
        existing.push({
          hex: hex,
          name: styleName + " · #" + String(idx + 1).padStart(2, "0")
        });
        added += 1;
      }
    });

    safeSetStorage(STORAGE_KEYS.saved, existing);
    if (added > 0) {
      showToast("已将 " + added + " 个新色卡存入主工作台色卡盒");
    } else {
      showToast("当前色卡均已在你的色卡盒中");
    }
  }

  function navigateWithTransition(href) {
    if (!href) return;
    var reduceMotion = globalScope.matchMedia && globalScope.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      globalScope.location.href = href;
      return;
    }
    els.body.classList.add("is-page-leaving");
    setTimeout(function () {
      globalScope.location.href = href;
    }, 200);
  }

  // ── Event Binding ────────────────────────────────────────────────────────
  function bindEvents() {
    // Theme switch
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.dataset.themeBtn);
      });
    });

    // Smooth page links back to main studio
    document.addEventListener("click", function (e) {
      var link = e.target.closest(".js-page-link");
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigateWithTransition(link.getAttribute("href"));
    });

    // Toggle settings panel
    els.toggleSettingsBtn.addEventListener("click", function () {
      state.settingsOpen = !state.settingsOpen;
      renderHeaderAndSettings();
      persistState();
    });

    els.closeSettingsMobileBtn.addEventListener("click", function () {
      state.settingsOpen = false;
      renderHeaderAndSettings();
      persistState();
    });

    // Reroll & Save All
    els.rerollBtn.addEventListener("click", rerollPalette);
    els.saveAllToBoxBtn.addEventListener("click", saveAllSwatches);

    // Spacebar shortcut to reroll
    document.addEventListener("keydown", function (e) {
      if (e.code !== "Space") return;
      var tag = (e.target && e.target.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "A") {
        if (e.target.type === "range") return;
      }
      e.preventDefault();
      rerollPalette();
    });

    // Style selection
    els.styleGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-style-id]");
      if (!btn) return;
      selectStyle(btn.dataset.styleId);
    });

    // Color count slider & steppers
    els.colorCountRange.addEventListener("input", function () {
      setColorCount(els.colorCountRange.value);
    });
    els.countDecBtn.addEventListener("click", function () {
      setColorCount(state.count - 1);
    });
    els.countIncBtn.addEventListener("click", function () {
      setColorCount(state.count + 1);
    });

    // Global image adjustment sliders
    els.adjustSliders.addEventListener("input", function (e) {
      var input = e.target.closest("[data-adj]");
      if (!input) return;
      var key = input.dataset.adj;
      state.adjust[key] = parseInt(input.value, 10) || 0;
      renderHeaderAndSettings();
      updatePaletteInPlace();
      persistState();
    });

    // Reset adjustments
    els.resetAdjustBtn.addEventListener("click", function () {
      state.adjust = Object.assign({}, DEFAULT_ADJUST);
      renderHeaderAndSettings();
      updatePaletteInPlace();
      persistState();
      showToast("已重置全部画面调色参数");
    });

    // Hold to compare original unadjusted colors
    var startCompare = function () {
      if (!hasActiveAdjustments()) return;
      state.comparingOriginal = true;
      els.compareOriginalBtn.classList.add("is-comparing");
      updatePaletteInPlace();
    };
    var endCompare = function () {
      if (!state.comparingOriginal) return;
      state.comparingOriginal = false;
      els.compareOriginalBtn.classList.remove("is-comparing");
      updatePaletteInPlace();
    };
    els.compareOriginalBtn.addEventListener("pointerdown", startCompare);
    globalScope.addEventListener("pointerup", endCompare);
    globalScope.addEventListener("pointercancel", endCompare);

    // Palette stage interactions (copy HEX/RGB & lock toggle)
    els.paletteStage.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy-val]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copyVal, copyBtn);
        return;
      }

      var lockBtn = e.target.closest("[data-lock-idx]");
      if (lockBtn) {
        var idx = parseInt(lockBtn.dataset.lockIdx, 10);
        if (!Number.isNaN(idx) && state.swatches[idx]) {
          state.swatches[idx].locked = !state.swatches[idx].locked;
          var card = lockBtn.closest(".swatch-card");
          if (card) {
            card.outerHTML = buildSwatchCardMarkup(state.swatches[idx], idx, "");
          }
          showToast(state.swatches[idx].locked ? "已锁定该色卡" : "已取消锁定");
        }
      }
    });

    // Clean leaving class on browser back/forward cache restore
    globalScope.addEventListener("pageshow", function () {
      els.body.classList.remove("is-page-leaving");
    });
  }

  // ── Boot ─────────────────────────────────────────────────────────────────
  function init() {
    applyTheme(state.theme);
    renderStyleGrid();
    state.swatches = generateStyleSwatches(getStyleById(state.styleId), state.count, []);
    renderHeaderAndSettings();
    renderPaletteFull("roll");
    bindEvents();
  }

  init();
})(window);
