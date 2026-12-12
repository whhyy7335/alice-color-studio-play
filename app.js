(function (globalScope) {
  "use strict";

  // ── 1. Color Math Core ───────────────────────────────────────────────────
  function clamp(n, min, max) {
    if (Number.isNaN(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function hexToRgb(hex) {
    if (typeof hex !== "string") return null;
    var clean = hex.trim().replace(/^#/, "");
    if (clean.length === 3 || clean.length === 4) {
      clean = clean.split("").map(function (c) { return c + c; }).join("");
    }
    if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(clean)) return null;
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    var a = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
    return { r: r, g: g, b: b, a: clamp(a, 0, 1) };
  }

  function rgbToHex(r, g, b, uppercase) {
    if (uppercase === undefined) uppercase = true;
    var toPair = function (v) {
      var s = clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
      return uppercase ? s.toUpperCase() : s.toLowerCase();
    };
    return "#" + toPair(r) + toPair(g) + toPair(b);
  }

  function rgbaToHex8(r, g, b, a, uppercase) {
    var base = rgbToHex(r, g, b, uppercase);
    if (a === undefined || a >= 0.999) return base;
    var pair = clamp(Math.round(a * 255), 0, 255).toString(16).padStart(2, "0");
    return base + (uppercase !== false ? pair.toUpperCase() : pair.toLowerCase());
  }

  function rgbToHsv(r, g, b) {
    var rn = clamp(r, 0, 255) / 255;
    var gn = clamp(g, 0, 255) / 255;
    var bn = clamp(b, 0, 255) / 255;
    var max = Math.max(rn, gn, bn);
    var min = Math.min(rn, gn, bn);
    var d = max - min;
    var h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    var s = max === 0 ? 0 : (d / max) * 100;
    var v = max * 100;
    return { h: Math.round(h) % 360, s: Math.round(s), v: Math.round(v), hf: h, sf: s, vf: v };
  }

  function hsvToRgb(h, s, v) {
    var hn = ((h % 360) + 360) % 360;
    var sn = clamp(s, 0, 100) / 100;
    var vn = clamp(v, 0, 100) / 100;
    var c = vn * sn;
    var x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    var m = vn - c;
    var rp = 0, gp = 0, bp = 0;
    if (hn < 60) { rp = c; gp = x; }
    else if (hn < 120) { rp = x; gp = c; }
    else if (hn < 180) { gp = c; bp = x; }
    else if (hn < 240) { gp = x; bp = c; }
    else if (hn < 300) { rp = x; bp = c; }
    else { rp = c; bp = x; }
    return {
      r: Math.round((rp + m) * 255),
      g: Math.round((gp + m) * 255),
      b: Math.round((bp + m) * 255)
    };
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
    return {
      h: Math.round(h) % 360,
      s: Math.round(s * 100),
      l: Math.round(l * 100),
      hf: h,
      sf: s * 100,
      lf: l * 100
    };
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
      r: Math.round((rp + m) * 255),
      g: Math.round((gp + m) * 255),
      b: Math.round((bp + m) * 255)
    };
  }

  function rgbToCmyk(r, g, b) {
    var rn = clamp(r, 0, 255) / 255;
    var gn = clamp(g, 0, 255) / 255;
    var bn = clamp(b, 0, 255) / 255;
    var k = 1 - Math.max(rn, gn, bn);
    if (k >= 0.9999) return { c: 0, m: 0, y: 0, k: 100 };
    var c = (1 - rn - k) / (1 - k);
    var m = (1 - gn - k) / (1 - k);
    var y = (1 - bn - k) / (1 - k);
    return {
      c: Math.round(c * 100),
      m: Math.round(m * 100),
      y: Math.round(y * 100),
      k: Math.round(k * 100)
    };
  }

  function closestWebSafe(r, g, b) {
    var snap = function (v) { return Math.round(clamp(v, 0, 255) / 51) * 51; };
    return { r: snap(r), g: snap(g), b: snap(b) };
  }

  function rgbToInt24(r, g, b) {
    return (clamp(Math.round(r), 0, 255) * 65536) +
           (clamp(Math.round(g), 0, 255) * 256) +
           clamp(Math.round(b), 0, 255);
  }

  function relativeLuminance(r, g, b) {
    var linearize = function (c) {
      var s = clamp(c, 0, 255) / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
  }

  function contrastRatio(rgb1, rgb2) {
    var l1 = relativeLuminance(rgb1.r, rgb1.g, rgb1.b);
    var l2 = relativeLuminance(rgb2.r, rgb2.g, rgb2.b);
    var lighter = Math.max(l1, l2);
    var darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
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

  function mixRgb(c1, c2, t) {
    var ratio = clamp(t, 0, 1);
    return {
      r: Math.round(c1.r + (c2.r - c1.r) * ratio),
      g: Math.round(c1.g + (c2.g - c1.g) * ratio),
      b: Math.round(c1.b + (c2.b - c1.b) * ratio)
    };
  }

  function parseColorString(raw, namedColors) {
    if (typeof raw !== "string") return null;
    var str = raw.trim();
    if (!str) return null;

    // 1. HEX (#RGB, #RRGGBB, #RRGGBBAA, or bare 6-hex)
    if (/^#?[0-9a-fA-F]{3,4}$/.test(str) || /^#?[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(str)) {
      var parsedHex = hexToRgb(str.charAt(0) === "#" ? str : "#" + str);
      if (parsedHex) return parsedHex;
    }

    // 2. rgb(...) or rgba(...)
    var rgbMatch = str.match(/^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i);
    if (rgbMatch) {
      var alpha = 1;
      if (rgbMatch[4] !== undefined) {
        alpha = rgbMatch[4].endsWith("%") ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
      }
      return {
        r: clamp(parseInt(rgbMatch[1], 10), 0, 255),
        g: clamp(parseInt(rgbMatch[2], 10), 0, 255),
        b: clamp(parseInt(rgbMatch[3], 10), 0, 255),
        a: clamp(alpha, 0, 1)
      };
    }

    // 3. bare comma-separated "194, 85, 102"
    var bareMatch = str.match(/^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/);
    if (bareMatch) {
      return {
        r: clamp(parseInt(bareMatch[1], 10), 0, 255),
        g: clamp(parseInt(bareMatch[2], 10), 0, 255),
        b: clamp(parseInt(bareMatch[3], 10), 0, 255),
        a: 1
      };
    }

    // 4. hsl(...) or hsla(...)
    var hslMatch = str.match(/^hsla?\(\s*(-?\d+(?:\.\d+)?)(?:deg)?\s*[,\s]\s*(\d+(?:\.\d+)?)%?\s*[,\s]\s*(\d+(?:\.\d+)?)%?(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i);
    if (hslMatch) {
      var rgbFromHsl = hslToRgb(parseFloat(hslMatch[1]), parseFloat(hslMatch[2]), parseFloat(hslMatch[3]));
      var ha = 1;
      if (hslMatch[4] !== undefined) {
        ha = hslMatch[4].endsWith("%") ? parseFloat(hslMatch[4]) / 100 : parseFloat(hslMatch[4]);
      }
      return { r: rgbFromHsl.r, g: rgbFromHsl.g, b: rgbFromHsl.b, a: clamp(ha, 0, 1) };
    }

    // 5. CSS Named colors or Chinese color name lookup
    if (Array.isArray(namedColors)) {
      var low = str.toLowerCase();
      var found = namedColors.find(function (item) {
        return item.name.toLowerCase() === low || item.zh.toLowerCase() === low;
      });
      if (found) return hexToRgb(found.hex);
    }

    return null;
  }

  var MathExports = {
    clamp: clamp,
    hexToRgb: hexToRgb,
    rgbToHex: rgbToHex,
    rgbaToHex8: rgbaToHex8,
    rgbToHsv: rgbToHsv,
    hsvToRgb: hsvToRgb,
    rgbToHsl: rgbToHsl,
    hslToRgb: hslToRgb,
    rgbToCmyk: rgbToCmyk,
    closestWebSafe: closestWebSafe,
    rgbToInt24: rgbToInt24,
    relativeLuminance: relativeLuminance,
    contrastRatio: contrastRatio,
    redmeanDistance: redmeanDistance,
    mixRgb: mixRgb,
    parseColorString: parseColorString
  };

  globalScope.AliceColorMath = MathExports;

  if (typeof document === "undefined") {
    return;
  }

  // ── 2. Application State & Storage Helpers ───────────────────────────────
  var DATA = globalScope.COLOR_DATA;
  var ART_URIS = globalScope.ARTWORK_DATA_URIS || {};

  var STORAGE_KEYS = {
    theme: "alice_studio_theme",
    history: "alice_studio_history",
    saved: "alice_studio_saved"
  };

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
      // Ignore file:// storage restrictions if disabled
    }
  }

  var state = {
    h: 351,
    s: 56,
    v: 76,
    a: 1,
    uppercaseHex: true,
    activeTheme: "rose",
    wcagMode: "fg",
    matrixMode: "classic",
    scaleMode: "cream",
    activeCharTab: "alice",
    activeArtwork: "aliceMorning",
    cssFilterCat: "all",
    cssSearch: "",
    cssSort: "default",
    history: safeGetStorage(STORAGE_KEYS.history, ["#C25566", "#4F684E", "#FB6F26", "#F2B42A", "#C9A96E", "#4A7FA5", "#FAFAF7"]),
    savedSwatches: safeGetStorage(STORAGE_KEYS.saved, []),
    lastCustomArtworkDataUrl: null
  };

  var ALL_CHARACTER_SWATCHES = [].concat(
    DATA.aliceBrand.map(function (c) { return { name: c.name, hex: c.hex, source: "白艾莉品牌色" }; }),
    DATA.aliceSupporting.map(function (c) { return { name: c.name, hex: c.hex, source: "白艾莉辅助色" }; }),
    DATA.luoxiaoshan.map(function (c) { return { name: c.name, hex: c.hex, source: "洛小山专属色" }; })
  );

  var OFFICIAL_BGS = [
    { name: "奶油白 (主底色)", hex: "#FAFAF7" },
    { name: "画布暖白", hex: "#F6F1E7" },
    { name: "纯白纸面", hex: "#FFFFFF" },
    { name: "暖黑正文", hex: "#1A1714" },
    { name: "深棕夜色", hex: "#231E1A" }
  ];

  // ── 3. DOM Cache ─────────────────────────────────────────────────────────
  var els = {
    html: document.documentElement,
    toast: document.getElementById("toast"),

    heroLiveDot: document.getElementById("heroLiveDot"),
    heroLiveHex: document.getElementById("heroLiveHex"),

    svWrap: document.getElementById("svWrap"),
    svCanvas: document.getElementById("svCanvas"),
    svReticle: document.getElementById("svReticle"),
    hueWrap: document.getElementById("hueWrap"),
    hueCanvas: document.getElementById("hueCanvas"),
    hueThumb: document.getElementById("hueThumb"),
    alphaWrap: document.getElementById("alphaWrap"),
    alphaCanvas: document.getElementById("alphaCanvas"),
    alphaThumb: document.getElementById("alphaThumb"),

    liveSwatchFill: document.getElementById("liveSwatchFill"),
    liveSwatchLabel: document.getElementById("liveSwatchLabel"),
    websafeBtn: document.getElementById("websafeBtn"),
    websafeDot: document.getElementById("websafeDot"),
    websafeHex: document.getElementById("websafeHex"),

    randomColorBtn: document.getElementById("randomColorBtn"),
    invertColorBtn: document.getElementById("invertColorBtn"),
    screenEyedropperBtn: document.getElementById("screenEyedropperBtn"),
    saveSwatchBtn: document.getElementById("saveSwatchBtn"),
    copyShareLinkBtn: document.getElementById("copyShareLinkBtn"),

    hexInput: document.getElementById("hexInput"),
    toggleCaseBtn: document.getElementById("toggleCaseBtn"),
    copyHexBtn: document.getElementById("copyHexBtn"),

    rRange: document.getElementById("rRange"),
    gRange: document.getElementById("gRange"),
    bRange: document.getElementById("bRange"),
    aRange: document.getElementById("aRange"),
    rNum: document.getElementById("rNum"),
    gNum: document.getElementById("gNum"),
    bNum: document.getElementById("bNum"),
    aNum: document.getElementById("aNum"),

    hslH: document.getElementById("hslH"),
    hslS: document.getElementById("hslS"),
    hslL: document.getElementById("hslL"),
    hsvH: document.getElementById("hsvH"),
    hsvS: document.getElementById("hsvS"),
    hsvV: document.getElementById("hsvV"),
    cmykC: document.getElementById("cmykC"),
    cmykM: document.getElementById("cmykM"),
    cmykY: document.getElementById("cmykY"),
    cmykK: document.getElementById("cmykK"),
    int24Readout: document.getElementById("int24Readout"),

    copyChipsGrid: document.getElementById("copyChipsGrid"),
    historyStrip: document.getElementById("historyStrip"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),

    wcagRows: document.getElementById("wcagRows"),

    aliceBrandGrid: document.getElementById("aliceBrandGrid"),
    aliceSupportingRow: document.getElementById("aliceSupportingRow"),
    luoxiaoshanGrid: document.getElementById("luoxiaoshanGrid"),

    artworkTabs: document.getElementById("artworkTabs"),
    uploadArtworkInput: document.getElementById("uploadArtworkInput"),
    eyedropperStage: document.getElementById("eyedropperStage"),
    eyedropperCanvas: document.getElementById("eyedropperCanvas"),
    eyedropperLoupe: document.getElementById("eyedropperLoupe"),
    loupeCanvas: document.getElementById("loupeCanvas"),
    loupeReadout: document.getElementById("loupeReadout"),
    extractedSwatches: document.getElementById("extractedSwatches"),
    saveAllExtractedBtn: document.getElementById("saveAllExtractedBtn"),

    colorMatrixGrid: document.getElementById("colorMatrixGrid"),
    matrixHoverSwatch: document.getElementById("matrixHoverSwatch"),
    matrixHoverHex: document.getElementById("matrixHoverHex"),
    matrixHoverR: document.getElementById("matrixHoverR"),
    matrixHoverG: document.getElementById("matrixHoverG"),
    matrixHoverB: document.getElementById("matrixHoverB"),
    matrixHoverHsl: document.getElementById("matrixHoverHsl"),

    harmonyGroups: document.getElementById("harmonyGroups"),
    tintsShadesRow: document.getElementById("tintsShadesRow"),
    watercolorGrid: document.getElementById("watercolorGrid"),

    basicColorsTableBody: document.getElementById("basicColorsTableBody"),
    cssSearchInput: document.getElementById("cssSearchInput"),
    cssCategoryFilters: document.getElementById("cssCategoryFilters"),
    cssSortSelect: document.getElementById("cssSortSelect"),
    cssMatchCount: document.getElementById("cssMatchCount"),
    cssColorsTableBody: document.getElementById("cssColorsTableBody"),

    openDrawerBtn: document.getElementById("openDrawerBtn"),
    savedCountBadge: document.getElementById("savedCountBadge"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    swatchDrawer: document.getElementById("swatchDrawer"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    clearSavedBtn: document.getElementById("clearSavedBtn"),
    savedDrawerList: document.getElementById("savedDrawerList"),
    drawerExportPanel: document.getElementById("drawerExportPanel"),
    exportCodeTitle: document.getElementById("exportCodeTitle"),
    copyExportCodeBtn: document.getElementById("copyExportCodeBtn"),
    exportCodePreview: document.getElementById("exportCodePreview"),
    exportCssBtn: document.getElementById("exportCssBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    exportPngBtn: document.getElementById("exportPngBtn")
  };

  // ── 4. Toast & Clipboard ─────────────────────────────────────────────────
  var toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove("is-visible");
    }, 2000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || ("已复制：" + text));
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || ("已复制：" + text));
    } catch (e) {
      showToast("请手动复制：" + text);
    }
    document.body.removeChild(ta);
  }

  function esc(str) {
    return String(str || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c];
    });
  }

  // ── 5. Color Getters & Setters ───────────────────────────────────────────
  function getCurrentRgb() {
    return hsvToRgb(state.h, state.s, state.v);
  }

  function setFromRgb(r, g, b, alpha, options) {
    options = options || {};
    var hsv = rgbToHsv(r, g, b);
    // Preserve hue when color is pure grayscale (saturation == 0) unless forced
    if (hsv.sf > 0.01) {
      state.h = hsv.hf;
    }
    state.s = hsv.sf;
    state.v = hsv.vf;
    if (alpha !== undefined) {
      state.a = clamp(alpha, 0, 1);
    }
    renderAll(options);
  }

  function setFromHex(hex, options) {
    var parsed = hexToRgb(hex);
    if (!parsed) return false;
    setFromRgb(parsed.r, parsed.g, parsed.b, parsed.a, options);
    return true;
  }

  function pushHistory(hex) {
    var upper = hex.toUpperCase();
    state.history = [upper].concat(state.history.filter(function (h) {
      return h.toUpperCase() !== upper;
    })).slice(0, 16);
    safeSetStorage(STORAGE_KEYS.history, state.history);
    renderHistory();
  }

  function syncUrlHash(hex) {
    try {
      if (globalScope.history && globalScope.history.replaceState) {
        globalScope.history.replaceState(null, "", "#hex=" + hex.replace("#", "").toUpperCase());
      }
    } catch (e) {
      // Safe fallback when file:// blocks replaceState
    }
  }

  // ── 6. Canvas Picker Drawing & Interaction ───────────────────────────────
  function drawSVCanvas() {
    var canvas = els.svCanvas;
    var w = canvas.width;
    var h = canvas.height;
    var ctx = canvas.getContext("2d");

    var pureHueRgb = hsvToRgb(state.h, 100, 100);
    ctx.fillStyle = "rgb(" + pureHueRgb.r + "," + pureHueRgb.g + "," + pureHueRgb.b + ")";
    ctx.fillRect(0, 0, w, h);

    var whiteGrad = ctx.createLinearGradient(0, 0, w, 0);
    whiteGrad.addColorStop(0, "rgba(255,255,255,1)");
    whiteGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = whiteGrad;
    ctx.fillRect(0, 0, w, h);

    var blackGrad = ctx.createLinearGradient(0, 0, 0, h);
    blackGrad.addColorStop(0, "rgba(0,0,0,0)");
    blackGrad.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = blackGrad;
    ctx.fillRect(0, 0, w, h);

    els.svReticle.style.left = clamp(state.s, 0, 100) + "%";
    els.svReticle.style.top = (100 - clamp(state.v, 0, 100)) + "%";
  }

  function drawHueCanvas() {
    var canvas = els.hueCanvas;
    var ctx = canvas.getContext("2d");
    var grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#FF0000");
    grad.addColorStop(1 / 6, "#FFFF00");
    grad.addColorStop(2 / 6, "#00FF00");
    grad.addColorStop(3 / 6, "#00FFFF");
    grad.addColorStop(4 / 6, "#0000FF");
    grad.addColorStop(5 / 6, "#FF00FF");
    grad.addColorStop(1, "#FF0000");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    updateHueThumb();
  }

  function updateHueThumb() {
    var pct = (clamp(state.h, 0, 360) / 360) * 100;
    els.hueThumb.style.top = pct + "%";
  }

  function drawAlphaCanvas(rgb) {
    var canvas = els.alphaCanvas;
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",1)");
    grad.addColorStop(1, "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    els.alphaThumb.style.top = ((1 - clamp(state.a, 0, 1)) * 100) + "%";
  }

  function bindPointerDrag(container, onMove) {
    var dragging = false;
    var handle = function (e) {
      var rect = container.getBoundingClientRect();
      var x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      var y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      onMove(x, y);
    };
    container.addEventListener("pointerdown", function (e) {
      dragging = true;
      container.setPointerCapture(e.pointerId);
      handle(e);
    });
    container.addEventListener("pointermove", function (e) {
      if (dragging) handle(e);
    });
    container.addEventListener("pointerup", function () {
      if (dragging) {
        dragging = false;
        var rgb = getCurrentRgb();
        pushHistory(rgbToHex(rgb.r, rgb.g, rgb.b, true));
      }
    });
  }

  // ── 7. Render WCAG Contrast Inspector ────────────────────────────────────
  function renderWcag(rgb) {
    els.wcagRows.innerHTML = OFFICIAL_BGS.map(function (bg) {
      var bgRgb = hexToRgb(bg.hex);
      var fgRgb = state.wcagMode === "fg" ? rgb : bgRgb;
      var targetBgRgb = state.wcagMode === "fg" ? bgRgb : rgb;
      var ratio = contrastRatio(fgRgb, targetBgRgb);
      var badgeClass = "fail";
      var badgeText = "对比不足";
      if (ratio >= 7) { badgeClass = "aaa"; badgeText = "AAA"; }
      else if (ratio >= 4.5) { badgeClass = "aa"; badgeText = "AA 达标"; }
      else if (ratio >= 3) { badgeClass = "large"; badgeText = "大字 AA"; }

      var fgStyle = "rgb(" + fgRgb.r + "," + fgRgb.g + "," + fgRgb.b + ")";
      var bgStyle = "rgb(" + targetBgRgb.r + "," + targetBgRgb.g + "," + targetBgRgb.b + ")";

      return '<div class="wcag-row" style="background:#FFFFFF">' +
        '<span class="wcag-sample-aa" style="background:' + bgStyle + ';color:' + fgStyle + '">Aa</span>' +
        '<span class="wcag-bg-name">' + esc(bg.name) + '</span>' +
        '<span class="wcag-ratio">' + ratio.toFixed(2) + ':1</span>' +
        '<span class="wcag-badge ' + badgeClass + '">' + badgeText + '</span>' +
      '</div>';
    }).join("");
  }

  // Crypto-backed random float [0, 1) and multi-style gamut-wide random color generator
  function secureRand() {
    if (globalScope.crypto && globalScope.crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      globalScope.crypto.getRandomValues(arr);
      return arr[0] / 4294967296;
    }
    return Math.random();
  }

  function generateTrulyRandomRgb(currentRgb) {
    var best = null;
    var bestDist = -1;
    for (var attempt = 0; attempt < 12; attempt++) {
      var mode = secureRand();
      var cand;
      if (mode < 0.25) {
        // Full 24-bit uniform RGB space
        cand = {
          r: Math.floor(secureRand() * 256),
          g: Math.floor(secureRand() * 256),
          b: Math.floor(secureRand() * 256)
        };
      } else if (mode < 0.55) {
        // Vivid full-spectrum hues across 0-360°
        cand = hslToRgb(secureRand() * 360, 65 + secureRand() * 35, 38 + secureRand() * 30);
      } else if (mode < 0.80) {
        // Soft airy / pastel tones across all hues
        cand = hslToRgb(secureRand() * 360, 28 + secureRand() * 48, 68 + secureRand() * 22);
      } else {
        // Deep rich jewel & dark tones
        cand = hslToRgb(secureRand() * 360, 42 + secureRand() * 50, 14 + secureRand() * 26);
      }
      var dist = currentRgb ? redmeanDistance(cand, currentRgb) : 999;
      if (dist > bestDist) {
        bestDist = dist;
        best = cand;
      }
      if (dist >= 150) break;
    }
    return best;
  }

  // ── 8. Harmonies, Tints/Shades & Watercolor Filter ───────────────────────
  function renderHarmonies(rgb) {
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    var makeHex = function (dh, ds, dl) {
      var c = hslToRgb((hsl.h + dh + 360) % 360, clamp(hsl.s + (ds || 0), 0, 100), clamp(hsl.l + (dl || 0), 0, 100));
      return rgbToHex(c.r, c.g, c.b, state.uppercaseHex);
    };

    var groups = [
      { title: "互补色 (Complementary)", desc: "色相相差 180°，对比强烈适合主次强调", hexes: [makeHex(0), makeHex(180)] },
      { title: "类似色 (Analogous)", desc: "色相相邻 ±30°，自然柔和的水彩过渡", hexes: [makeHex(-30), makeHex(0), makeHex(30)] },
      { title: "三等分色 (Triadic)", desc: "120° 均衡三角搭配，活泼且饱满", hexes: [makeHex(0), makeHex(120), makeHex(240)] },
      { title: "分裂互补 (Split-Complementary)", desc: "主色搭配对侧邻近双色，兼顾对比与温和", hexes: [makeHex(0), makeHex(150), makeHex(210)] },
      { title: "四等分矩形 (Tetradic)", desc: "两组互补色构成丰富层次", hexes: [makeHex(0), makeHex(90), makeHex(180), makeHex(270)] },
      { title: "同色系深浅层次 (Monochrome)", desc: "明度阶梯递进，最符合艾莉品牌规范", hexes: [makeHex(0, -10, 22), makeHex(0), makeHex(0, 6, -18)] }
    ];

    els.harmonyGroups.innerHTML = groups.map(function (g) {
      var swHtml = g.hexes.map(function (hx) {
        return '<button type="button" class="harmony-swatch" data-pick-hex="' + hx + '">' +
          '<div class="harmony-swatch-fill" style="background:' + hx + '"></div>' +
          '<span class="harmony-swatch-hex">' + hx + '</span>' +
        '</button>';
      }).join("");
      return '<div class="harmony-card"><h3>' + g.title + '</h3><p>' + g.desc + '</p><div class="harmony-swatches">' + swHtml + '</div></div>';
    }).join("");

    // 11-step tints & shades
    var lightEnd = state.scaleMode === "cream" ? { r: 250, g: 250, b: 247 } : { r: 255, g: 255, b: 255 };
    var darkEnd = state.scaleMode === "cream" ? { r: 26, g: 23, b: 20 } : { r: 0, g: 0, b: 0 };
    var stepsHtml = [];
    for (var i = 0; i < 11; i++) {
      var c;
      if (i < 5) {
        c = mixRgb(lightEnd, rgb, (i + 1) / 6);
      } else if (i === 5) {
        c = rgb;
      } else {
        c = mixRgb(rgb, darkEnd, (i - 5) / 6);
      }
      var stepHex = rgbToHex(c.r, c.g, c.b, state.uppercaseHex);
      stepsHtml.push(
        '<button type="button" class="scale-step-btn' + (i === 5 ? ' is-center' : '') + '" data-pick-hex="' + stepHex + '">' +
          '<div class="scale-step-fill" style="background:' + stepHex + '"></div>' +
          '<span class="scale-step-hex">' + stepHex + '</span>' +
        '</button>'
      );
    }
    els.tintsShadesRow.innerHTML = stepsHtml.join("");

    // Watercolor filter adaptation
    var wcSoftRgb = hslToRgb(hsl.h, clamp(Math.min(hsl.s, 42), 18, 45), clamp(Math.max(hsl.l, 58), 58, 76));
    var wcSoftMix = mixRgb(wcSoftRgb, { r: 250, g: 250, b: 247 }, 0.25);
    var wcSoftHex = rgbToHex(wcSoftMix.r, wcSoftMix.g, wcSoftMix.b, state.uppercaseHex);

    var wcTextRgb = hslToRgb(hsl.h, clamp(Math.min(hsl.s, 48), 22, 52), clamp(Math.min(hsl.l, 36), 24, 38));
    var wcTextHex = rgbToHex(wcTextRgb.r, wcTextRgb.g, wcTextRgb.b, state.uppercaseHex);
    var wcTextRatio = contrastRatio(wcTextRgb, { r: 250, g: 250, b: 247 });

    var wcTintMix = mixRgb(rgb, { r: 250, g: 250, b: 247 }, 0.85);
    var wcTintHex = rgbToHex(wcTintMix.r, wcTintMix.g, wcTintMix.b, state.uppercaseHex);

    var cards = [
      { title: "水彩通透叠色版（插画 / 徽章底块）", hex: wcSoftHex, desc: "降低刺眼饱和度并混入 25% 奶油暖白，呈现清透日式水彩质感。" },
      { title: "暖纸高可读深色档（正文 / 实心按钮）", hex: wcTextHex, desc: "在奶油白 #FAFAF7 上对比度达 " + wcTextRatio.toFixed(1) + ":1，适合文字与深色按钮。" },
      { title: "纸面浅染底色（提示框 / 卡片微底）", hex: wcTintHex, desc: "保留 15% 原本色相倾向，柔和承托深色文字而不喧宾夺主。" }
    ];

    els.watercolorGrid.innerHTML = cards.map(function (item) {
      var cRgb = hexToRgb(item.hex);
      var txtCol = relativeLuminance(cRgb.r, cRgb.g, cRgb.b) > 0.45 ? "#1A1714" : "#FAFAF7";
      return '<button type="button" class="watercolor-card-item" data-pick-hex="' + item.hex + '">' +
        '<div class="wc-swatch" style="background:' + item.hex + ';color:' + txtCol + '"><span>' + item.hex + '</span><span>点击应用</span></div>' +
        '<div class="wc-meta"><strong>' + item.title + '</strong><p>' + item.desc + '</p></div>' +
      '</button>';
    }).join("");
  }

  // ── 9. Main Render Loop ─────────────────────────────────────────────────
  function renderAll(options) {
    options = options || {};
    var rgb = getCurrentRgb();
    var hex6 = rgbToHex(rgb.r, rgb.g, rgb.b, state.uppercaseHex);
    var hex8 = rgbaToHex8(rgb.r, rgb.g, rgb.b, state.a, state.uppercaseHex);
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    var hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    var cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
    var ws = closestWebSafe(rgb.r, rgb.g, rgb.b);
    var wsHex = rgbToHex(ws.r, ws.g, ws.b, state.uppercaseHex);

    drawSVCanvas();
    updateHueThumb();
    drawAlphaCanvas(rgb);

    // Live Swatches & Hero
    var rgbaStr = "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", " + Number(state.a.toFixed(2)) + ")";
    els.liveSwatchFill.style.background = rgbaStr;
    var textCol = (state.a < 0.45 || relativeLuminance(rgb.r, rgb.g, rgb.b) > 0.45) ? "#1A1714" : "#FAFAF7";
    els.liveSwatchLabel.style.color = textCol;
    els.liveSwatchLabel.textContent = hex8;

    els.websafeDot.style.background = wsHex;
    els.websafeHex.textContent = wsHex;
    els.websafeBtn.dataset.hex = wsHex;

    els.heroLiveDot.style.background = hex6;
    els.heroLiveHex.textContent = hex6;

    // Inputs (skip overwriting active focused input)
    if (options.source !== "hex") {
      els.hexInput.value = hex8;
    }
    if (options.source !== "rgb") {
      els.rRange.value = rgb.r; els.rNum.value = rgb.r;
      els.gRange.value = rgb.g; els.gNum.value = rgb.g;
      els.bRange.value = rgb.b; els.bNum.value = rgb.b;
      var alphaPct = Math.round(state.a * 100);
      els.aRange.value = alphaPct; els.aNum.value = alphaPct;
    }

    // Dynamic slider track gradients
    els.rRange.style.background = "linear-gradient(90deg, rgb(0," + rgb.g + "," + rgb.b + "), rgb(255," + rgb.g + "," + rgb.b + "))";
    els.gRange.style.background = "linear-gradient(90deg, rgb(" + rgb.r + ",0," + rgb.b + "), rgb(" + rgb.r + ",255," + rgb.b + "))";
    els.bRange.style.background = "linear-gradient(90deg, rgb(" + rgb.r + "," + rgb.g + ",0), rgb(" + rgb.r + "," + rgb.g + ",255))";
    els.aRange.style.background = "linear-gradient(90deg, rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0), rgb(" + rgb.r + "," + rgb.g + "," + rgb.b + "))";

    if (options.source !== "hsl") {
      els.hslH.value = hsl.h;
      els.hslS.value = hsl.s;
      els.hslL.value = hsl.l;
    }
    if (options.source !== "hsv") {
      els.hsvH.value = Math.round(state.h) % 360;
      els.hsvS.value = Math.round(state.s);
      els.hsvV.value = Math.round(state.v);
    }

    els.cmykC.textContent = cmyk.c + "%";
    els.cmykM.textContent = cmyk.m + "%";
    els.cmykY.textContent = cmyk.y + "%";
    els.cmykK.textContent = cmyk.k + "%";

    // One-click copy chips
    var aFormatted = Number(state.a.toFixed(2));
    var formats = [
      { label: "HEX", val: hex8 },
      { label: "RGB", val: "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")" },
      { label: "RGBA", val: "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", " + aFormatted + ")" },
      { label: "HSL", val: "hsl(" + hsl.h + ", " + hsl.s + "%, " + hsl.l + "%)" },
      { label: "HSV", val: "hsv(" + hsv.h + ", " + hsv.s + "%, " + hsv.v + "%)" },
      { label: "CMYK", val: "cmyk(" + cmyk.c + "%, " + cmyk.m + "%, " + cmyk.y + "%, " + cmyk.k + "%)" },
      { label: "CSS 变量", val: "--alice-color: " + hex8 + ";" },
      { label: "24位整型", val: String(rgbToInt24(rgb.r, rgb.g, rgb.b)) }
    ];
    els.copyChipsGrid.innerHTML = formats.map(function (f) {
      return '<button type="button" class="copy-chip" data-copy-val="' + esc(f.val) + '">' +
        '<span class="copy-chip-label">' + f.label + '</span>' +
        '<span class="copy-chip-val">' + esc(f.val) + '</span>' +
      '</button>';
    }).join("");

    els.int24Readout.textContent = rgbToInt24(rgb.r, rgb.g, rgb.b).toLocaleString("en-US");
    renderWcag(rgb);
    renderHarmonies(rgb);
    syncUrlHash(hex6);
  }

  function renderHistory() {
    if (!state.history.length) {
      els.historyStrip.innerHTML = '<span class="small-muted">暂无历史记录，点选任意色块即可自动记录。</span>';
      return;
    }
    els.historyStrip.innerHTML = state.history.map(function (hx) {
      return '<button type="button" class="history-dot" style="background:' + hx + '" data-pick-hex="' + hx + '" title="查看 ' + hx + '"></button>';
    }).join("");
  }

  // ── 11. Character Palettes & Matrix & Tables Builders ────────────────────
  function buildAliceAndFoxPalettes() {
    els.aliceBrandGrid.innerHTML = DATA.aliceBrand.map(function (c) {
      var rgb = hexToRgb(c.hex);
      var txt = relativeLuminance(rgb.r, rgb.g, rgb.b) > 0.45 ? "#1A1714" : "#FAFAF7";
      return '<button type="button" class="brand-swatch-card" data-pick-copy="' + c.hex + '">' +
        '<div class="brand-swatch-top" style="background:' + c.hex + ';color:' + txt + '">' +
          '<span>' + c.hex + '</span><span class="copy-tag">载入并复制</span>' +
        '</div>' +
        '<div class="brand-swatch-body">' +
          '<strong>' + esc(c.name) + '</strong>' +
          '<span class="rgb-line">rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</span>' +
          '<p>' + esc(c.role) + '</p>' +
        '</div>' +
      '</button>';
    }).join("");

    els.aliceSupportingRow.innerHTML = DATA.aliceSupporting.map(function (c) {
      return '<button type="button" class="supporting-pill" data-pick-copy="' + c.hex + '" title="' + esc(c.role) + '">' +
        '<span class="dot" style="background:' + c.hex + '"></span>' +
        '<span>' + esc(c.name) + '</span>' +
        '<code>' + c.hex + '</code>' +
      '</button>';
    }).join("");

    els.luoxiaoshanGrid.innerHTML = DATA.luoxiaoshan.map(function (c) {
      var rgb = hexToRgb(c.hex);
      var txt = relativeLuminance(rgb.r, rgb.g, rgb.b) > 0.45 ? "#1A1714" : "#FAFAF7";
      return '<button type="button" class="brand-swatch-card" data-pick-copy="' + c.hex + '">' +
        '<div class="brand-swatch-top" style="background:' + c.hex + ';color:' + txt + '">' +
          '<span>' + c.hex + '</span><span class="copy-tag">' + esc(c.part) + '</span>' +
        '</div>' +
        '<div class="brand-swatch-body">' +
          '<strong>' + esc(c.name) + '</strong>' +
          '<span class="rgb-line">rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</span>' +
          '<p>' + esc(c.note) + '</p>' +
        '</div>' +
      '</button>';
    }).join("");
  }

  function buildColorMatrix() {
    var grid = els.colorMatrixGrid;
    var cells = [];
    if (state.matrixMode === "classic") {
      grid.classList.remove("is-websafe");
      DATA.rapidTablesMatrix.forEach(function (row) {
        row.forEach(function (hx) { cells.push(hx); });
      });
    } else {
      grid.classList.add("is-websafe");
      var steps = [0, 51, 102, 153, 204, 255];
      steps.forEach(function (r) {
        steps.forEach(function (g) {
          steps.forEach(function (b) {
            cells.push(rgbToHex(r, g, b, true));
          });
        });
      });
    }

    grid.innerHTML = cells.map(function (hx) {
      return '<button type="button" class="matrix-cell" style="background:' + hx + '" data-matrix-hex="' + hx + '" aria-label="选择颜色 ' + hx + '"></button>';
    }).join("");
  }

  function updateMatrixReadout(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) return;
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    els.matrixHoverSwatch.style.background = hex;
    els.matrixHoverHex.textContent = hex;
    els.matrixHoverR.textContent = rgb.r;
    els.matrixHoverG.textContent = rgb.g;
    els.matrixHoverB.textContent = rgb.b;
    els.matrixHoverHsl.textContent = "hsl(" + hsl.h + "°, " + hsl.s + "%, " + hsl.l + "%)";
  }

  function buildBasicColorsTable() {
    els.basicColorsTableBody.innerHTML = DATA.basicColors.map(function (c) {
      var rgb = hexToRgb(c.hex);
      return '<tr data-row-hex="' + c.hex + '">' +
        '<td><span class="table-swatch-cell" style="background:' + c.hex + '"></span></td>' +
        '<td><strong>' + esc(c.zh) + '</strong></td>' +
        '<td class="mono-cell">' + esc(c.name) + '</td>' +
        '<td class="mono-cell">' + c.hex + '</td>' +
        '<td class="mono-cell">(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</td>' +
        '<td><button type="button" class="btn-mini" data-pick-copy="' + c.hex + '">查看/复制</button></td>' +
      '</tr>';
    }).join("");
  }

  function renderCssNamedTable() {
    var q = state.cssSearch.trim().toLowerCase();
    var list = DATA.cssNamedColors.filter(function (item) {
      if (state.cssFilterCat !== "all" && item.category !== state.cssFilterCat) return false;
      if (!q) return true;
      var rgb = hexToRgb(item.hex);
      var rgbText = rgb.r + "," + rgb.g + "," + rgb.b;
      return (
        item.name.toLowerCase().includes(q) ||
        item.zh.toLowerCase().includes(q) ||
        item.hex.toLowerCase().includes(q) ||
        rgbText.includes(q.replace(/\s+/g, ""))
      );
    }).slice();

    if (state.cssSort === "name") {
      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (state.cssSort === "hue") {
      list.sort(function (a, b) {
        var ra = hexToRgb(a.hex), rb = hexToRgb(b.hex);
        return rgbToHsl(ra.r, ra.g, ra.b).hf - rgbToHsl(rb.r, rb.g, rb.b).hf;
      });
    } else if (state.cssSort === "lightness") {
      list.sort(function (a, b) {
        var ra = hexToRgb(a.hex), rb = hexToRgb(b.hex);
        return rgbToHsl(rb.r, rb.g, rb.b).lf - rgbToHsl(ra.r, ra.g, ra.b).lf;
      });
    }

    els.cssMatchCount.textContent = list.length + " 项";
    if (!list.length) {
      els.cssColorsTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:24px">没有找到匹配的颜色，换个关键词或色系试试看～</td></tr>';
      return;
    }

    els.cssColorsTableBody.innerHTML = list.map(function (c) {
      var rgb = hexToRgb(c.hex);
      return '<tr data-row-hex="' + c.hex + '">' +
        '<td><span class="table-swatch-cell" style="background:' + c.hex + '"></span></td>' +
        '<td><strong>' + esc(c.zh) + '</strong></td>' +
        '<td class="mono-cell">' + esc(c.name) + '</td>' +
        '<td class="mono-cell">' + c.hex + '</td>' +
        '<td class="mono-cell">(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</td>' +
        '<td><button type="button" class="btn-mini" data-pick-copy="' + c.hex + '">查看/复制</button></td>' +
      '</tr>';
    }).join("");
  }

  // ── 12. Illustration Eyedropper & Dominant Palette Extraction ────────────
  var currentExtractedPalette = [];

  function buildArtworkTabs() {
    els.artworkTabs.innerHTML = DATA.artworks.map(function (art) {
      var active = art.key === state.activeArtwork ? " is-active" : "";
      return '<button type="button" class="artwork-thumb-btn' + active + '" data-artwork-key="' + art.key + '">' +
        '<img src="' + art.thumb + '" alt="' + esc(art.title) + '" />' +
        '<span><strong>' + esc(art.title) + '</strong><small>' + esc(art.tag) + '</small></span>' +
      '</button>';
    }).join("");
  }

  function loadArtworkToCanvas(dataUrl) {
    if (!dataUrl) return;
    var img = new Image();
    img.onload = function () {
      var maxW = 720;
      var scale = img.width > maxW ? maxW / img.width : 1;
      var w = Math.max(1, Math.round(img.width * scale));
      var h = Math.max(1, Math.round(img.height * scale));
      els.eyedropperCanvas.width = w;
      els.eyedropperCanvas.height = h;
      var ctx = els.eyedropperCanvas.getContext("2d", { willReadFrequently: true });
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      extractDominantColors(ctx, w, h);
    };
    img.src = dataUrl;
  }

  function extractDominantColors(ctx, w, h) {
    var imgData = ctx.getImageData(0, 0, w, h).data;
    var buckets = {};
    // Stride sample for fast client-side clustering
    var step = Math.max(1, Math.floor((w * h) / 14000));
    for (var i = 0; i < w * h; i += step) {
      var idx = i * 4;
      var a = imgData[idx + 3];
      if (a < 180) continue;
      var r = imgData[idx];
      var g = imgData[idx + 1];
      var b = imgData[idx + 2];
      // Quantize into 24-step buckets (approx 11^3 bins)
      var qr = Math.round(r / 24) * 24;
      var qg = Math.round(g / 24) * 24;
      var qb = Math.round(b / 24) * 24;
      var key = qr + "," + qg + "," + qb;
      if (!buckets[key]) {
        buckets[key] = { count: 0, rSum: 0, gSum: 0, bSum: 0 };
      }
      buckets[key].count++;
      buckets[key].rSum += r;
      buckets[key].gSum += g;
      buckets[key].bSum += b;
    }

    var sorted = Object.keys(buckets).map(function (k) {
      var bkt = buckets[k];
      return {
        count: bkt.count,
        r: Math.round(bkt.rSum / bkt.count),
        g: Math.round(bkt.gSum / bkt.count),
        b: Math.round(bkt.bSum / bkt.count)
      };
    }).sort(function (x, y) { return y.count - x.count; });

    var picked = [];
    for (var j = 0; j < sorted.length && picked.length < 8; j++) {
      var cand = sorted[j];
      var tooClose = picked.some(function (ex) {
        return redmeanDistance(cand, ex) < 42;
      });
      if (!tooClose) picked.push(cand);
    }

    currentExtractedPalette = picked.map(function (c) {
      return rgbToHex(c.r, c.g, c.b, state.uppercaseHex);
    });

    els.extractedSwatches.innerHTML = currentExtractedPalette.map(function (hx) {
      return '<button type="button" class="extracted-chip" data-pick-copy="' + hx + '">' +
        '<div class="extracted-chip-color" style="background:' + hx + '"></div>' +
        '<span class="extracted-chip-hex">' + hx + '</span>' +
      '</button>';
    }).join("");
  }

  function setupEyedropperInteraction() {
    var canvas = els.eyedropperCanvas;
    var loupe = els.eyedropperLoupe;
    var loupeCtx = els.loupeCanvas.getContext("2d");

    var sampleAtPointer = function (e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      var cx = Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width);
      var cy = Math.floor(((e.clientY - rect.top) / rect.height) * canvas.height);
      cx = clamp(cx, 0, canvas.width - 1);
      cy = clamp(cy, 0, canvas.height - 1);
      var ctx = canvas.getContext("2d", { willReadFrequently: true });
      var px = ctx.getImageData(cx, cy, 1, 1).data;
      return { cx: cx, cy: cy, r: px[0], g: px[1], b: px[2], a: px[3], ctx: ctx };
    };

    canvas.addEventListener("pointermove", function (e) {
      var s = sampleAtPointer(e);
      if (!s) return;
      loupe.hidden = false;
      var lx = clamp(e.clientX + 20, 12, window.innerWidth - 130);
      var ly = clamp(e.clientY - 120, 12, window.innerHeight - 130);
      loupe.style.left = lx + "px";
      loupe.style.top = ly + "px";

      // Draw 11x11 region scaled to 110x110
      loupeCtx.imageSmoothingEnabled = false;
      loupeCtx.fillStyle = "#FFFFFF";
      loupeCtx.fillRect(0, 0, 110, 110);
      loupeCtx.drawImage(canvas, s.cx - 5, s.cy - 5, 11, 11, 0, 0, 110, 110);

      var hx = rgbToHex(s.r, s.g, s.b, true);
      els.loupeReadout.textContent = hx;
    });

    canvas.addEventListener("pointerleave", function () {
      loupe.hidden = true;
    });

    canvas.addEventListener("click", function (e) {
      var s = sampleAtPointer(e);
      if (!s) return;
      if (s.a < 20) {
        showToast("此处为透明背景区域，请点击插画实体区域取色");
        return;
      }
      var hx = rgbToHex(s.r, s.g, s.b, state.uppercaseHex);
      setFromRgb(s.r, s.g, s.b, 1);
      pushHistory(hx);
      copyText(hx, "已从插画取色并复制：" + hx);
    });
  }

  // ── 13. Saved Swatch Drawer & Exports (CSS / JSON / PNG) ─────────────────
  function updateSavedCount() {
    els.savedCountBadge.textContent = String(state.savedSwatches.length);
  }

  function addSavedSwatch(hex, name) {
    var upper = hex.toUpperCase();
    var exists = state.savedSwatches.some(function (s) { return s.hex.toUpperCase() === upper; });
    if (exists) {
      showToast(upper + " 已在你的色卡盒中");
      return false;
    }
    state.savedSwatches.push({
      hex: upper,
      name: name || findFriendlyName(upper)
    });
    safeSetStorage(STORAGE_KEYS.saved, state.savedSwatches);
    updateSavedCount();
    renderSavedDrawer();
    return true;
  }

  function findFriendlyName(hex) {
    var upper = hex.toUpperCase();
    var charMatch = ALL_CHARACTER_SWATCHES.find(function (s) { return s.hex.toUpperCase() === upper; });
    if (charMatch) return charMatch.name;
    var cssMatch = DATA.cssNamedColors.find(function (s) { return s.hex.toUpperCase() === upper; });
    if (cssMatch) return cssMatch.zh;
    return "自定义色卡";
  }

  function renderSavedDrawer() {
    updateSavedCount();
    if (!state.savedSwatches.length) {
      els.savedDrawerList.innerHTML = '<div class="drawer-empty">色卡盒还是空的～<br />点击选择器里的「收藏色卡」即可保存到这里。</div>';
      els.drawerExportPanel.hidden = true;
      return;
    }
    els.savedDrawerList.innerHTML = state.savedSwatches.map(function (item, i) {
      var rgb = hexToRgb(item.hex);
      return '<div class="saved-item">' +
        '<button type="button" class="saved-swatch-btn" style="background:' + item.hex + '" data-pick-hex="' + item.hex + '" title="点击查看此色"></button>' +
        '<div class="saved-info"><strong>' + esc(item.name) + '</strong><span>' + item.hex + ' · rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</span></div>' +
        '<div class="saved-actions">' +
          '<button type="button" class="btn-mini" data-copy-val="' + item.hex + '">复制</button>' +
          '<button type="button" class="btn-mini" data-del-swatch="' + i + '">移除</button>' +
        '</div>' +
      '</div>';
    }).join("");
  }

  function openDrawer() {
    els.drawerBackdrop.hidden = false;
    els.swatchDrawer.hidden = false;
    renderSavedDrawer();
  }

  function closeDrawer() {
    els.drawerBackdrop.hidden = true;
    els.swatchDrawer.hidden = true;
  }

  function exportPalettePng() {
    var list = state.savedSwatches.length
      ? state.savedSwatches
      : DATA.aliceBrand.slice(0, 6).map(function (c) { return { hex: c.hex, name: c.name }; });

    var cols = Math.min(4, Math.max(1, list.length));
    var rows = Math.ceil(list.length / cols);
    var pad = 36;
    var gap = 16;
    var cardW = 190;
    var cardH = 136;
    var headerH = 92;
    var footerH = 48;

    var canvas = document.createElement("canvas");
    canvas.width = Math.max(480, pad * 2 + cols * cardW + (cols - 1) * gap);
    canvas.height = headerH + rows * cardH + (rows - 1) * gap + footerH + 20;

    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FAFAF7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header
    ctx.fillStyle = "#1A1714";
    ctx.font = "600 22px Georgia, serif";
    ctx.fillText("白艾莉 · Alice × 洛小山 — 色卡清单", pad, 46);
    ctx.fillStyle = "#6B6460";
    ctx.font = "13px sans-serif";
    ctx.fillText("HEX / RGB Color Studio · 共 " + list.length + " 个配色色卡", pad, 70);

    // Swatch cards
    list.forEach(function (item, idx) {
      var r = Math.floor(idx / cols);
      var c = idx % cols;
      var x = pad + c * (cardW + gap);
      var y = headerH + r * (cardH + gap);

      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#E8E4DC";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = item.hex;
      ctx.beginPath();
      ctx.roundRect(x + 1, y + 1, cardW - 2, 74, [11, 11, 0, 0]);
      ctx.fill();

      var rgb = hexToRgb(item.hex);
      ctx.fillStyle = "#1A1714";
      ctx.font = "600 13px sans-serif";
      ctx.fillText(item.name, x + 12, y + 96);

      ctx.fillStyle = "#6B6460";
      ctx.font = "12px monospace";
      ctx.fillText(item.hex + " (" + rgb.r + "," + rgb.g + "," + rgb.b + ")", x + 12, y + 118);
    });

    // Footer attribution
    ctx.fillStyle = "#8C847C";
    ctx.font = "11.5px sans-serif";
    ctx.fillText("白艾莉 / 洛小山为米羊科技（上海）有限公司的角色形象，本作品为非官方二创。", pad, canvas.height - 20);

    var link = document.createElement("a");
    link.download = "alice-luoxiaoshan-palette.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("已生成并下载 PNG 色卡图！");
  }

  // ── 14. Theme & Events Binding ───────────────────────────────────────────
  function applyTheme(theme) {
    state.activeTheme = theme;
    els.html.setAttribute("data-theme", theme);
    safeSetStorage(STORAGE_KEYS.theme, theme);
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-theme-btn") === theme);
    });
  }

  function initEvents() {
    // Theme buttons
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-theme-btn"));
      });
    });

    // Picker Canvas dragging
    bindPointerDrag(els.svWrap, function (x, y) {
      state.s = x * 100;
      state.v = (1 - y) * 100;
      renderAll({ source: "canvas" });
    });

    bindPointerDrag(els.hueWrap, function (_x, y) {
      state.h = clamp(y * 360, 0, 359.99);
      renderAll({ source: "canvas" });
    });

    bindPointerDrag(els.alphaWrap, function (_x, y) {
      state.a = clamp(1 - y, 0, 1);
      renderAll({ source: "canvas" });
    });

    // Web-safe snap button
    els.websafeBtn.addEventListener("click", function () {
      var hx = els.websafeBtn.dataset.hex;
      if (hx && setFromHex(hx)) {
        pushHistory(hx);
        showToast("已切换到最接近的 Web 安全色 " + hx);
      }
    });

    // Quick action buttons
    els.randomColorBtn.addEventListener("click", function () {
      var reduceMotion = globalScope.matchMedia && globalScope.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        globalScope.location.href = "inspiration.html";
        return;
      }
      document.body.classList.add("is-page-leaving");
      setTimeout(function () {
        globalScope.location.href = "inspiration.html";
      }, 200);
    });

    els.invertColorBtn.addEventListener("click", function () {
      var rgb = getCurrentRgb();
      setFromRgb(255 - rgb.r, 255 - rgb.g, 255 - rgb.b, state.a);
      pushHistory(rgbToHex(255 - rgb.r, 255 - rgb.g, 255 - rgb.b, true));
    });

    if (globalScope.EyeDropper) {
      els.screenEyedropperBtn.hidden = false;
      els.screenEyedropperBtn.addEventListener("click", function () {
        var dropper = new globalScope.EyeDropper();
        dropper.open().then(function (res) {
          if (res && res.sRGBHex && setFromHex(res.sRGBHex)) {
            pushHistory(res.sRGBHex.toUpperCase());
            showToast("已从屏幕吸取颜色 " + res.sRGBHex.toUpperCase());
          }
        }).catch(function () { /* user cancelled */ });
      });
    }

    els.saveSwatchBtn.addEventListener("click", function () {
      var rgb = getCurrentRgb();
      var hx = rgbToHex(rgb.r, rgb.g, rgb.b, true);
      if (addSavedSwatch(hx)) {
        showToast("已收藏 " + hx + " 到我的色卡盒");
      }
    });

    els.copyShareLinkBtn.addEventListener("click", function () {
      var rgb = getCurrentRgb();
      var hx = rgbToHex(rgb.r, rgb.g, rgb.b, true);
      copyText(globalScope.location.href, "已复制当前颜色链接（" + hx + "）");
    });

    // HEX Input & Case Toggle
    els.hexInput.addEventListener("input", function () {
      var parsed = hexToRgb(els.hexInput.value);
      if (parsed) {
        setFromRgb(parsed.r, parsed.g, parsed.b, parsed.a, { source: "hex" });
      }
    });
    els.hexInput.addEventListener("blur", function () {
      var rgb = getCurrentRgb();
      els.hexInput.value = rgbaToHex8(rgb.r, rgb.g, rgb.b, state.a, state.uppercaseHex);
      pushHistory(rgbToHex(rgb.r, rgb.g, rgb.b, true));
    });
    els.toggleCaseBtn.addEventListener("click", function () {
      state.uppercaseHex = !state.uppercaseHex;
      renderAll();
    });
    els.copyHexBtn.addEventListener("click", function () {
      copyText(els.hexInput.value);
    });

    // RGB + Alpha Sliders & Numbers
    var bindChannel = function (rangeEl, numEl, isAlpha) {
      var applyVal = function (val) {
        if (isAlpha) {
          state.a = clamp(val / 100, 0, 1);
          renderAll({ source: "rgb" });
          els.aRange.value = Math.round(state.a * 100);
          els.aNum.value = Math.round(state.a * 100);
        } else {
          var r = clamp(parseInt(els.rNum.value, 10) || 0, 0, 255);
          var g = clamp(parseInt(els.gNum.value, 10) || 0, 0, 255);
          var b = clamp(parseInt(els.bNum.value, 10) || 0, 0, 255);
          setFromRgb(r, g, b, state.a, { source: "rgb" });
        }
      };
      rangeEl.addEventListener("input", function () {
        numEl.value = rangeEl.value;
        applyVal(parseInt(rangeEl.value, 10));
      });
      numEl.addEventListener("input", function () {
        var max = isAlpha ? 100 : 255;
        var v = clamp(parseInt(numEl.value, 10) || 0, 0, max);
        rangeEl.value = v;
        applyVal(v);
      });
    };
    bindChannel(els.rRange, els.rNum, false);
    bindChannel(els.gRange, els.gNum, false);
    bindChannel(els.bRange, els.bNum, false);
    bindChannel(els.aRange, els.aNum, true);

    // Secondary Model Tabs
    document.querySelectorAll("[data-model-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-model-tab");
        document.querySelectorAll("[data-model-tab]").forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
        });
        ["hsl", "hsv", "cmyk"].forEach(function (k) {
          document.getElementById("modelPanel-" + k).hidden = (k !== target);
        });
      });
    });

    // HSL / HSV inputs
    [els.hslH, els.hslS, els.hslL].forEach(function (inp) {
      inp.addEventListener("input", function () {
        var h = clamp(parseFloat(els.hslH.value) || 0, 0, 360);
        var s = clamp(parseFloat(els.hslS.value) || 0, 0, 100);
        var l = clamp(parseFloat(els.hslL.value) || 0, 0, 100);
        var rgb = hslToRgb(h, s, l);
        setFromRgb(rgb.r, rgb.g, rgb.b, state.a, { source: "hsl" });
        if (s > 0) state.h = h;
      });
    });
    [els.hsvH, els.hsvS, els.hsvV].forEach(function (inp) {
      inp.addEventListener("input", function () {
        state.h = clamp(parseFloat(els.hsvH.value) || 0, 0, 360);
        state.s = clamp(parseFloat(els.hsvS.value) || 0, 0, 100);
        state.v = clamp(parseFloat(els.hsvV.value) || 0, 0, 100);
        renderAll({ source: "hsv" });
      });
    });

    // Clear history
    els.clearHistoryBtn.addEventListener("click", function () {
      state.history = [];
      safeSetStorage(STORAGE_KEYS.history, []);
      renderHistory();
    });

    // WCAG mode
    document.querySelectorAll("[data-wcag-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.wcagMode = btn.getAttribute("data-wcag-mode");
        document.querySelectorAll("[data-wcag-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderAll();
      });
    });

    // Character section tabs
    document.querySelectorAll("[data-char-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-char-tab");
        state.activeCharTab = tab;
        document.querySelectorAll("[data-char-tab]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        ["alice", "luoxiaoshan", "eyedropper"].forEach(function (k) {
          document.getElementById("charPanel-" + k).hidden = (k !== tab);
        });
        if (tab === "eyedropper") {
          loadArtworkToCanvas(state.lastCustomArtworkDataUrl || ART_URIS[state.activeArtwork]);
        }
      });
    });

    // Artwork selector & upload
    els.artworkTabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-artwork-key]");
      if (!btn) return;
      state.activeArtwork = btn.getAttribute("data-artwork-key");
      state.lastCustomArtworkDataUrl = null;
      buildArtworkTabs();
      loadArtworkToCanvas(ART_URIS[state.activeArtwork]);
    });

    els.uploadArtworkInput.addEventListener("change", function () {
      var file = els.uploadArtworkInput.files && els.uploadArtworkInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        state.lastCustomArtworkDataUrl = ev.target.result;
        document.querySelectorAll(".artwork-thumb-btn").forEach(function (b) {
          b.classList.remove("is-active");
        });
        loadArtworkToCanvas(ev.target.result);
        showToast("已载入本地图片，可移动鼠标直接取色");
      };
      reader.readAsDataURL(file);
    });

    els.saveAllExtractedBtn.addEventListener("click", function () {
      var added = 0;
      currentExtractedPalette.forEach(function (hx) {
        if (addSavedSwatch(hx, "插画提取色")) added++;
      });
      showToast(added ? ("已将 " + added + " 个提取色加入色卡盒") : "这些提取色都已在色卡盒中");
    });

    // Matrix tabs, hover, click
    document.querySelectorAll("[data-matrix-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.matrixMode = btn.getAttribute("data-matrix-mode");
        document.querySelectorAll("[data-matrix-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        buildColorMatrix();
      });
    });

    els.colorMatrixGrid.addEventListener("mouseover", function (e) {
      var cell = e.target.closest("[data-matrix-hex]");
      if (cell) updateMatrixReadout(cell.getAttribute("data-matrix-hex"));
    });
    els.colorMatrixGrid.addEventListener("focusin", function (e) {
      var cell = e.target.closest("[data-matrix-hex]");
      if (cell) updateMatrixReadout(cell.getAttribute("data-matrix-hex"));
    });
    els.colorMatrixGrid.addEventListener("click", function (e) {
      var cell = e.target.closest("[data-matrix-hex]");
      if (!cell) return;
      var hx = cell.getAttribute("data-matrix-hex");
      updateMatrixReadout(hx);
      setFromHex(hx);
      pushHistory(hx);
      copyText(hx, "已选择并复制 " + hx);
    });

    // Scale mode toggle
    document.querySelectorAll("[data-scale-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.scaleMode = btn.getAttribute("data-scale-mode");
        document.querySelectorAll("[data-scale-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderHarmonies(getCurrentRgb());
      });
    });

    // CSS Table controls
    els.cssSearchInput.addEventListener("input", function () {
      state.cssSearch = els.cssSearchInput.value;
      renderCssNamedTable();
    });
    els.cssCategoryFilters.addEventListener("click", function (e) {
      var pill = e.target.closest("[data-cat]");
      if (!pill) return;
      state.cssFilterCat = pill.getAttribute("data-cat");
      els.cssCategoryFilters.querySelectorAll(".filter-pill").forEach(function (p) {
        p.classList.toggle("is-active", p === pill);
      });
      renderCssNamedTable();
    });
    els.cssSortSelect.addEventListener("change", function () {
      state.cssSort = els.cssSortSelect.value;
      renderCssNamedTable();
    });

    // Drawer controls
    els.openDrawerBtn.addEventListener("click", openDrawer);
    els.closeDrawerBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    els.clearSavedBtn.addEventListener("click", function () {
      state.savedSwatches = [];
      safeSetStorage(STORAGE_KEYS.saved, []);
      renderSavedDrawer();
    });

    els.exportCssBtn.addEventListener("click", function () {
      var list = state.savedSwatches.length ? state.savedSwatches : [{ hex: rgbToHex(getCurrentRgb().r, getCurrentRgb().g, getCurrentRgb().b, true), name: "当前颜色" }];
      var lines = [":root {"];
      list.forEach(function (item, idx) {
        lines.push("  --swatch-" + (idx + 1) + ": " + item.hex + "; /* " + item.name + " */");
      });
      lines.push("}");
      els.exportCodeTitle.textContent = "CSS 变量代码";
      els.exportCodePreview.textContent = lines.join("\n");
      els.drawerExportPanel.hidden = false;
    });

    els.exportJsonBtn.addEventListener("click", function () {
      var list = state.savedSwatches.length ? state.savedSwatches : [{ hex: rgbToHex(getCurrentRgb().r, getCurrentRgb().g, getCurrentRgb().b, true), name: "当前颜色" }];
      var payload = list.map(function (item) {
        var rgb = hexToRgb(item.hex);
        return { name: item.name, hex: item.hex, rgb: [rgb.r, rgb.g, rgb.b] };
      });
      els.exportCodeTitle.textContent = "JSON 配色数据";
      els.exportCodePreview.textContent = JSON.stringify(payload, null, 2);
      els.drawerExportPanel.hidden = false;
    });

    els.copyExportCodeBtn.addEventListener("click", function () {
      copyText(els.exportCodePreview.textContent, "已复制导出代码");
    });

    els.exportPngBtn.addEventListener("click", exportPalettePng);

    // Delegated clicks across dynamic elements
    document.addEventListener("click", function (e) {
      var pickCopy = e.target.closest("[data-pick-copy]");
      if (pickCopy) {
        var hx = pickCopy.getAttribute("data-pick-copy");
        setFromHex(hx);
        pushHistory(hx);
        copyText(hx, "已载入并复制 " + hx);
        return;
      }

      var pickHex = e.target.closest("[data-pick-hex]");
      if (pickHex) {
        var c = pickHex.getAttribute("data-pick-hex");
        if (setFromHex(c)) {
          pushHistory(c);
        }
        return;
      }

      var rowHex = e.target.closest("tr[data-row-hex]");
      if (rowHex) {
        var rh = rowHex.getAttribute("data-row-hex");
        setFromHex(rh);
        pushHistory(rh);
        showToast("已载入 " + rh);
        return;
      }

      var copyVal = e.target.closest("[data-copy-val]");
      if (copyVal) {
        copyText(copyVal.getAttribute("data-copy-val"));
        return;
      }

      var delBtn = e.target.closest("[data-del-swatch]");
      if (delBtn) {
        var idx = parseInt(delBtn.getAttribute("data-del-swatch"), 10);
        state.savedSwatches.splice(idx, 1);
        safeSetStorage(STORAGE_KEYS.saved, state.savedSwatches);
        renderSavedDrawer();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !els.swatchDrawer.hidden) {
        closeDrawer();
      }
    });

    globalScope.addEventListener("pageshow", function () {
      document.body.classList.remove("is-page-leaving");
      var savedTheme = safeGetStorage(STORAGE_KEYS.theme, "rose");
      if (savedTheme === "rose" || savedTheme === "sage" || savedTheme === "fox") {
        applyTheme(savedTheme);
      }
      state.savedSwatches = safeGetStorage(STORAGE_KEYS.saved, []);
      renderSavedDrawer();
    });
  }

  // ── 15. Boot ─────────────────────────────────────────────────────────────
  function boot() {
    var savedTheme = safeGetStorage(STORAGE_KEYS.theme, "rose");
    if (savedTheme === "rose" || savedTheme === "sage" || savedTheme === "fox") {
      applyTheme(savedTheme);
    }

    drawHueCanvas();
    buildAliceAndFoxPalettes();
    buildColorMatrix();
    buildBasicColorsTable();
    renderCssNamedTable();
    buildArtworkTabs();
    setupEyedropperInteraction();
    renderHistory();
    renderSavedDrawer();
    initEvents();

    // Parse initial hash #hex=C25566 if provided
    var initialHex = "#C25566";
    var hashMatch = (globalScope.location.hash || "").match(/hex=([0-9a-fA-F]{6})/);
    if (hashMatch) {
      initialHex = "#" + hashMatch[1];
    }
    setFromHex(initialHex);
    updateMatrixReadout(initialHex.toUpperCase());
  }

  boot();
})(typeof window !== "undefined" ? window : globalThis);
