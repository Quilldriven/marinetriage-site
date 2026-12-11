// BIGGER SERVICES START WITH A CONVERSATION, so these buttons open an email request, not a card form.
// After you and the client agree, send them the matching link:
//   System Design $450:  https://buy.stripe.com/dRm8wI0fL8xCa6ugz804802
//   Care Retainer $200/mo: https://buy.stripe.com/8x29AM0fLeW07Ymer004803
//   Club & Store Session $300: https://buy.stripe.com/4gMfZageJ9BG1zY5Uu04804
var PAY_LINKS = { design: "", retainer: "", store: "" };

(function () {
  document.querySelectorAll("[data-pay]").forEach(function (a) {
    var url = PAY_LINKS[a.getAttribute("data-pay")];
    if (!url) return;
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = a.innerHTML.replace(/^(Ask about|Request)( the| a)?/, "Book");
  });

  var form = document.getElementById("intake");
  if (!form) return;
  var out = document.getElementById("out"), status = document.getElementById("status");
  var sel = form.querySelector("select[name=service]"), qs = (location.search.match(/[?&]service=(\w+)/) || [])[1];
  if (sel && qs) [].forEach.call(sel.options, function (o) { if (o.getAttribute("data-key") === qs) sel.value = o.value; });
  if (qs === "chain") form.querySelector("select[name=who]").value = "Chain or multi-location retailer";
  function details() {
    var f = new FormData(form);
    return ["Name: " + f.get("name"), "Email: " + f.get("email"), "I am a: " + f.get("who"), "Needs: " + f.get("service"), "Tank/system: " + f.get("tank"),
      "Seeing: " + f.getAll("sign").join(", "), "Recent changes: " + f.get("changes"),
      "Test numbers: " + f.get("numbers"), "City/time zone: " + f.get("tz")].join("\n");
  }
  function show() { out.value = details(); out.hidden = false; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true; status.textContent = "Sending...";
    var f = new FormData(form);
    var payload = { _subject: "New tank help request from the website", _gotcha: f.get("_gotcha") || "",
      name: f.get("name"), email: f.get("email"), who: f.get("who"), service: f.get("service"), tank: f.get("tank"),
      seeing: f.getAll("sign").join(", "), changes: f.get("changes"),
      numbers: f.get("numbers"), city_time_zone: f.get("tz") };
    fetch("https://formspree.io/f/mzegbgdk", { method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload) })
    .then(function (r) {
      if (!r.ok) throw new Error("fail");
      form.reset(); status.innerHTML = 'Sent. Thank you. I will reply to the email you gave as soon as I can. If animals are dying now, call or text <a href="sms:+14155000121">415-500-0121</a>.';
    })
    .catch(function () {
      show(); status.textContent = "That did not go through. Copy the details below and email them to help@marinetriage.stream.";
    })
    .then(function () { btn.disabled = false; });
  });
  document.getElementById("copy").addEventListener("click", function () {
    show();
    function manual() { out.select(); status.textContent = "Select and copy the text below, then email it to help@marinetriage.stream."; }
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(out.value).then(function () {
      status.textContent = "Copied. Paste it into an email to help@marinetriage.stream.";
    }, manual);
  });
})();

// ===== OCEAN THEME: menu, bubbles, lightbox, reveal, hero video =====
(function () {
  var d = document, h = d.documentElement; h.classList.add("js");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = d.querySelector("header .nav"), links = d.querySelector("header .links"), head = d.querySelector("header");
  if (nav && links) {
    links.id = "site-links";
    var t = d.createElement("button"); t.className = "menu-toggle"; t.type = "button";
    t.setAttribute("aria-controls", "site-links"); t.setAttribute("aria-expanded", "false"); t.textContent = "Menu";
    nav.appendChild(t);
    function setMenu(o) { head.classList.toggle("open", o); t.setAttribute("aria-expanded", o); t.textContent = o ? "Close" : "Menu"; }
    var hover = window.matchMedia && matchMedia("(hover: hover) and (min-width: 900px)"), shut;
    t.addEventListener("click", function (e) { setMenu(hover && hover.matches && e.detail ? true : !head.classList.contains("open")); });
    t.addEventListener("mouseenter", function () { if (hover && hover.matches) { clearTimeout(shut); setMenu(true); } });
    head.addEventListener("mouseenter", function () { clearTimeout(shut); });
    head.addEventListener("mouseleave", function () { if (hover && hover.matches) shut = setTimeout(function () { setMenu(false); }, 350); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    var onScroll = function () { head.classList.toggle("scrolled", (window.pageYOffset || 0) > 60); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    window.addEventListener("resize", function () { if (innerWidth > 1400) setMenu(false); });
  }
  var hv = d.querySelector(".hero-bg");
  if (hv) {
    var c = navigator.connection || {};
    if (reduce || innerWidth < 700 || c.saveData || /2g/.test(c.effectiveType || "")) hv.remove();
    else { var p = hv.play && hv.play(); if (p && p.catch) p.catch(function () { hv.remove(); }); }
  }
  if (!reduce) {
    var b = d.createElement("div"); b.id = "bubbles"; b.setAttribute("aria-hidden", "true");
    var bar = d.createElement("div"); bar.className = "airbar"; b.appendChild(bar);
    var cnt = innerWidth < 700 ? 38 : 90;
    for (var i = 0; i < cnt; i++) {
      var s = d.createElement("span"), z = 1 + Math.random() * Math.random() * 2.6; s.className = "mist";
      s.style.cssText = "width:" + z + "px;height:" + z + "px;left:" + (3 + Math.random() * 94) + "%;animation-duration:" + (4 + Math.random() * 5) + "s;animation-delay:-" + (Math.random() * 9) + "s;--dx:" + (Math.random() * 30 - 15) + "px;--h:" + (22 + Math.random() * 38) + "vh";
      b.appendChild(s);
    }
    d.body.insertBefore(b, d.body.firstChild);
    d.addEventListener("visibilitychange", function () { h.classList.toggle("paused", d.hidden); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .08 });
      d.querySelectorAll("main .head, main .card, main .jump, main .situation").forEach(function (el) { el.classList.add("rv"); io.observe(el); });
    }
  }
  var shots = [].slice.call(d.querySelectorAll(".photo a")), lb, idx = 0;
  function show(i) {
    idx = (i + shots.length) % shots.length;
    var a = shots[idx], im = a.querySelector("img"), cap = a.parentNode.querySelector("figcaption");
    lb.querySelector("img").src = a.href; lb.querySelector("img").alt = im ? im.alt : "";
    lb.querySelector("p").textContent = cap ? cap.textContent : "";
  }
  function close() { if (lb) { lb.remove(); lb = null; } }
  shots.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      e.preventDefault(); close();
      lb = d.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Photo viewer");
      lb.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt=""><p></p>';
      lb.addEventListener("click", close); d.body.appendChild(lb); show(i);
    });
  });
  d.addEventListener("keydown", function (e) {
    if (!lb) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowRight") show(idx + 1); else if (e.key === "ArrowLeft") show(idx - 1);
  });
})();

// ===== Sound =====
// Click sounds and the background water are recordings in /media/sfx. Small effects (drips, lever, ding) are made in the browser.
// Both are on by default and start at the visitor's first click (browsers do not allow sound before that).
// To use your own licensed song on videos, put it in media and set: MUSIC_FILE = "/media/yourfile.mp3"
var MUSIC_FILE = "";
var MTS = (function () {
  var AC = window.AudioContext || window.webkitAudioContext, none = function () {};
  if (!AC) return { sfx: none, music: none };
  // VOLUME KNOBS (smaller = quieter): MASTER is everything, SAMPLE_GAIN is each click sound, BED_GAIN is the background water.
  var MASTER = .325, BED_GAIN = .25;   // MASTER was .5; lowered to 65% after listening in the sound lab
  var ctx, out, noiseBuf, whiteBuf, water, pad, song, hideT, engaged = false;
  var pref = { fx: true, water: true };
  try { var p = JSON.parse(localStorage.getItem("mts-sound2")); if (p) pref = p; } catch (e) {}
  function save() { try { localStorage.setItem("mts-sound2", JSON.stringify(pref)); } catch (e) {} }
  function wake() {
    if (!ctx) {
      ctx = new AC(); out = ctx.createGain(); out.gain.value = MASTER; var comp = ctx.createDynamicsCompressor(); out.connect(comp); comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0), last = 0;
      for (var i = 0; i < d.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      whiteBuf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      var w = whiteBuf.getChannelData(0); for (var k = 0; k < w.length; k++) w[k] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(f1, f2, dur, vol, when, type, dest) {
    var t = ctx.currentTime + (when || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest || out); o.start(t); o.stop(t + dur + .02);
  }
  function hiss(freq, q, dur, vol, when) {
    var t = ctx.currentTime + (when || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + dur + .02);
  }
  // band-passed noise that sweeps from f1 to f2: the body of every wave and splash
  function sweep(buf, f1, f2, q, a, dur, vol, when) {
    var t = ctx.currentTime + (when || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = "bandpass"; f.Q.value = q;
    f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + dur + .05);
  }
  function flecks(n, t0, span, f0, vol) { for (var i = 0; i < n; i++) { var f = f0 * (.7 + Math.random() * .9); tone(f, f * 2, .04 + Math.random() * .05, vol, t0 + Math.random() * span); } }
  var FX = {
    splash: function () { sweep(whiteBuf, 4200, 1800, 1.1, .012, .24, .22); tone(300, 130, .14, .15); flecks(3, .03, .2, 1100, .045); },
    click: function () { FX.splash(); },
    crash: function () {
      sweep(noiseBuf, 180, 800, 1.2, .5, 1.1, .7);
      sweep(whiteBuf, 3000, 700, .7, .02, 1.0, .3, .5);
      tone(120, 45, .4, .28, .5);
      sweep(noiseBuf, 600, 250, .8, .03, 1.2, .8, .5);
      flecks(7, .55, .8, 1300, .05);
      sweep(whiteBuf, 6000, 3500, 2, .1, .9, .07, .7);
    },
    alarm: function () { FX.crash(); },
    swell: function () {
      sweep(noiseBuf, 150, 520, .9, .55, 1.0, .6);
      sweep(whiteBuf, 1800, 900, .5, .6, 1.0, .08);
      sweep(noiseBuf, 520, 200, .9, .05, .8, .45, .85);
      sweep(whiteBuf, 1400, 700, .5, .1, .8, .05, .85);
      flecks(3, .9, .5, 800, .03);
    },
    gurgle: function () {
      sweep(noiseBuf, 520, 170, 5, .08, 1.2, .55);
      for (var i = 0; i < 9; i++) { var f = 480 - i * 32 + Math.random() * 40; tone(f, f * 1.9, .08, .1, Math.pow(i / 9, .85) * 1.05); }
      tone(260, 90, .3, .09, 1.0);
    },
    bubble: function () { for (var i = 0; i < 5; i++) { var f = 300 + Math.random() * 500; tone(f, f * 2.2, .07, .1, i * .055 + Math.random() * .03); } },
    clunk: function () { tone(170, 55, .22, .5, 0, "triangle"); hiss(1800, 1.5, .07, .35); tone(120, 60, .16, .3, .09, "square"); hiss(500, .8, .7, .3, .14); },
    drip: function () { for (var i = 0; i < 5; i++) tone(700 + Math.random() * 150, 1500, .06, .14, i * .27); },
    slosh: function () { for (var i = 0; i < 6; i++) { hiss(i % 2 ? 900 : 500, 2, .22, .5, i * .22); tone(260, 520, .08, .07, i * .22 + .05); } },
    ding: function () { tone(1046, 1046, .7, .14); tone(1568, 1568, .9, .1, .12); }
  };
  // ---- Real recordings (cut from public wave, rock and creek recordings, in /media/sfx) ----
  // The names crash / swell / gurgle / splash say WHERE a sound is used. Which recording plays is set here.
  //   crash  = red Emergency and Help buttons   -> gurgle_A (water running through rocks)
  //   swell  = Single Session and paid buttons  -> swell_C  (underwater wave)
  //   gurgle = problem tiles and cards          -> crash_C  (wave breaking on rocks)
  //   splash = everything else                  -> splash_A
  var SAMPLE_FILES = { crash: "gurgle_A", swell: "swell_C", gurgle: "crash_C", splash: "splash_A", bed: "aquarium_bed" };   // bed = the always-on background: pump hum, water flow, airstone hiss and bubbles
  var SAMPLE_GAIN = { crash: .5, swell: .4, gurgle: .3, splash: .4 };
  var SAMPLE_ATTACK = { crash: .14, swell: .25, gurgle: .12, splash: .06 };  // seconds of fade-in, so nothing starts with a bang
  var voice = null;   // only one click sound at a time, so rapid clicking never piles up
  var raw = {}, dec = {};
  Object.keys(SAMPLE_FILES).forEach(function (k) {
    var file = SAMPLE_FILES[k];
    raw[file] = fetch("/media/sfx/" + file + ".mp3?v=20261208e").then(function (r) {
      if (!r.ok || /text\/html/.test(r.headers.get("content-type") || "")) { console.warn("Sound file not found: /media/sfx/" + file + ".mp3"); return null; }
      return r.arrayBuffer();
    }).catch(function () { return null; });
  });
  function buf(file) {
    if (!dec[file]) dec[file] = (raw[file] || Promise.resolve(null)).then(function (ab) {
      return ab ? new Promise(function (res) { ctx.decodeAudioData(ab.slice(0), res, function () { res(null); }); }) : null;
    });
    return dec[file];
  }
  function sample(k) {
    buf(SAMPLE_FILES[k]).then(function (b) {
      if (!b) return;
      var t = ctx.currentTime, d = b.duration, vol = SAMPLE_GAIN[k] || .4, atk = SAMPLE_ATTACK[k] || .1, rel = Math.min(.6, d * .4);
      if (voice) { voice.gain.cancelScheduledValues(t); voice.gain.setTargetAtTime(0, t, .06); }
      var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + atk);
      g.gain.setValueAtTime(vol, t + d - rel); g.gain.linearRampToValueAtTime(0, t + d);
      s.connect(g); g.connect(out); s.start(t); voice = g;
    });
  }
  ["crash", "swell", "gurgle", "splash"].forEach(function (k) { FX[k] = function () { sample(k); }; });
  FX.click = FX.splash; FX.alarm = FX.crash;

  function sfx(name) { if (!engaged || !pref.fx || !FX[name]) return; wake(); FX[name](); }

  function startWater() {
    if (water) return; wake();
    var st = { src: null, g: null, dead: false };
    water = { stop: function () {
      st.dead = true;
      if (st.g) { st.g.gain.setTargetAtTime(0, ctx.currentTime, .25); var src = st.src; setTimeout(function () { try { src.stop(); } catch (e) {} }, 1500); }
    } };
    buf(SAMPLE_FILES.bed).then(function (b) {
      if (!b || st.dead) return;
      var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = .75;
      g.gain.value = 0; g.gain.linearRampToValueAtTime(BED_GAIN, ctx.currentTime + 5);
      s.connect(g); g.connect(out); s.start(); st.src = s; st.g = g;
    });
  }
  function stopWater() { if (water) { water.stop(); water = null; } }

  // soft underwater music for videos: slow chords written for this site
  function startPad() {
    if (pad) return; wake();
    var master = ctx.createGain(), lp = ctx.createBiquadFilter(), dl = ctx.createDelay(1), fb = ctx.createGain();
    lp.type = "lowpass"; lp.frequency.value = 1500; dl.delayTime.value = .46; fb.gain.value = .38;
    master.gain.value = 0; master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.2);
    lp.connect(master); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master); master.connect(out);
    var chords = [[146.8, 220, 277.2, 329.6], [123.5, 185, 220, 293.7], [98, 196, 246.9, 370], [110, 220, 277.2, 329.6]], bells = [587.3, 659.3, 740, 880, 987.8], n = 0;
    function bar() {
      var t = ctx.currentTime;
      chords[n++ % 4].forEach(function (hz) {
        [0, 1.8].forEach(function (det) {
          var o = ctx.createOscillator(), g = ctx.createGain(); o.type = "triangle"; o.frequency.value = hz; o.detune.value = det * 4;
          g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.022, t + 1.8); g.gain.linearRampToValueAtTime(.0001, t + 5.6);
          o.connect(g); g.connect(lp); o.start(t); o.stop(t + 5.7);
        });
      });
      [0.9, 2.3, 3.6].forEach(function (w) { if (Math.random() < .75) { var b = bells[Math.random() * bells.length | 0]; tone(b, b, 1.4, .025, w, "sine", lp); } });
    }
    bar(); var timer = setInterval(function () { if (ctx.state === "running") bar(); }, 4400);
    pad = { stop: function () { clearInterval(timer); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, .35); setTimeout(function () { master.disconnect(); }, 2500); } };
  }
  function music(on) {
    if (on && !pref.fx) return;
    if (MUSIC_FILE) {
      if (on) { if (!song) { song = new Audio(MUSIC_FILE); song.loop = true; song.volume = .25; } var pr = song.play(); if (pr && pr.catch) pr.catch(none); }
      else if (song) song.pause();
      return;
    }
    if (on) startPad(); else if (pad) { pad.stop(); pad = null; }
  }

  var box = document.createElement("div"); box.className = "sound-box"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Sound");
  box.innerHTML = '<button type="button" data-k="fx"><span aria-hidden="true">&#128266;</span><em></em></button><button type="button" data-k="water"><span aria-hidden="true">&#128167;</span><em></em></button>';
  function paint() {
    [].forEach.call(box.children, function (b) {
      var k = b.getAttribute("data-k"), on = pref[k], label = (k === "fx" ? "Sounds " : "Water ") + (on ? "on" : "off");
      b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", label); b.title = label; b.querySelector("em").textContent = label;
      if (k === "fx") b.querySelector("span").textContent = on ? "\uD83D\uDD0A" : "\uD83D\uDD07";
    });
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.getAttribute("data-k"); pref[k] = !pref[k]; save(); paint();
    if (k === "water") { if (pref.water) { startWater(); if (pref.fx) FX.bubble(); } else stopWater(); }
    else if (pref.fx) sfx("click"); else music(false);
  });
  paint();
  // On phones and tablets the two sound buttons sit in the header, so they never cover text.
  var navBar = document.querySelector("header .nav"), narrow = window.matchMedia && matchMedia("(max-width:1140px)");
  function place() { var inNav = !!(navBar && narrow && narrow.matches); box.classList.toggle("in-nav", inNav); (inNav ? navBar : document.body).appendChild(box); }
  place(); if (narrow && narrow.addEventListener) narrow.addEventListener("change", place);

  function first() { engaged = true; if (pref.water) startWater(); document.removeEventListener("click", first, true); document.removeEventListener("keydown", first, true); }
  document.addEventListener("click", first, true); document.addEventListener("keydown", first, true);
  document.addEventListener("click", function (e) {
    var el = e.target.closest("a,button,summary,input[type=checkbox]");
    if (!el || el.closest(".sound-box,[data-quiet]")) return;
    sfx(el.matches("a.btn.gold") ? "crash" : el.matches("a.btn:not(.ghost)") ? "swell" : el.matches(".jump,.pick,.chain-band") ? "gurgle" : "splash");
    // Links that open another page in this tab used to cut the sound off. Wait a moment, fade it, then go.
    if (pref.fx && el.tagName === "A" && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && el.target !== "_blank" && !el.hasAttribute("download")) {
      var u; try { u = new URL(el.href, location.href); } catch (x) { return; }
      if (u.origin === location.origin && u.pathname !== "/help" && (u.pathname !== location.pathname || u.search !== location.search)) {
        e.preventDefault();
        if (out) out.gain.setTargetAtTime(0, ctx.currentTime + .32, .05);
        setTimeout(function () { location.href = u.href; }, 520);
      }
    }
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted && out) out.gain.setValueAtTime(MASTER, ctx.currentTime); });
  document.addEventListener("visibilitychange", function () {
    clearTimeout(hideT); if (!ctx) return;
    if (document.hidden) { if (song) song.pause(); hideT = setTimeout(function () { ctx.suspend(); }, 900); } else ctx.resume();
  });
  return { sfx: sfx, music: music };
})();

// ===== Animated clownfish-in-anemone logo =====
(function () {
  var brand = document.querySelector("header .brand"); if (!brand) return;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function anim(attr, vals, dur, extra) { return still ? "" : "<animate attributeName='" + attr + "' values='" + vals + "' dur='" + dur + "s' repeatCount='indefinite' " + (extra || "") + "/>"; }
  function move(type, vals, dur, extra) { return still ? "" : "<animateTransform attributeName='transform' type='" + type + "' values='" + vals + "' dur='" + dur + "s' repeatCount='indefinite' " + (extra || "") + "/>"; }
  // bubble-tip anemone: layers of curved tentacles fanning out from one mouth
  function layer(n, len, spread, w, colour, tipColour, lift) {
    var out = "";
    for (var k = 0; k < n; k++) {
      var f = k / (n - 1) - .5, ang = f * spread + Math.sin(k * 7.3) * .12, l = len * (.78 + .3 * Math.abs(Math.sin(k * 3.7)));
      var x = 60 + f * 34, y = 74 - lift, ex = x + Math.sin(ang) * l * 1.25, ey = y - Math.cos(ang) * l;
      var bend = (k % 2 ? 7 : -7), cx = (x + ex) / 2 + bend, cy = (y + ey) / 2 - 3;
      var p = "M" + x.toFixed(1) + " " + y + "Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + ex.toFixed(1) + " " + ey.toFixed(1);
      var line = "<path fill='none' stroke-linecap='round' d='" + p + "' stroke='";
      out += "<g>" + move("rotate", "-4 " + x + " " + y + ";4 " + x + " " + y + ";-4 " + x + " " + y, 3.4 + (k % 4) * .5) +
        line + colour + "' stroke-width='" + w + "'/>" + line + "#fff' stroke-opacity='.22' stroke-width='" + w * .3 + "'/>" +
        "<circle cx='" + ex.toFixed(1) + "' cy='" + ey.toFixed(1) + "' r='" + w * .68 + "' fill='" + tipColour + "'/></g>";
    }
    return out;
  }
  var back = layer(21, 50, 2.7, 3, "#176B5C", "#9C4F9E", 3) + layer(16, 38, 2.8, 3.2, "#2A9D7A", "#D567B4", 1);
  var front = layer(13, 18, 3, 3.4, "#55C795", "#FF8FD0", -2);
  function grad(id, stops) { return "<linearGradient id='" + id + "' x1='0' y1='0' x2='0' y2='1'>" + stops.map(function (c, n) { return "<stop offset='" + n / (stops.length - 1) + "' stop-color='" + c + "'/>"; }).join("") + "</linearGradient>"; }
  var body = "M23 0C20 -8 10 -13 -2 -11.5C-10 -10 -14 -5 -17 -3.5L-17 3.5C-14 5 -10 10 -2 11.5C10 13 20 8 23 0Z";
  var fin = "fill='url(#mtsF)' stroke='#160703' stroke-width='1.2' stroke-linejoin='round'";
  var band = "fill='#FDFBF4' stroke='#160703' stroke-width='1.1'";
  var fish = "<path " + fin + " d='M-15 -3C-20 -10 -29 -11 -28 0C-29 11 -20 10 -15 3Z'>" + move("rotate", "-11 -15 0;11 -15 0;-11 -15 0", .7) + "</path>" +
    "<path " + fin + " d='M-11 -8C-10 -17 -2 -17 0 -12C3 -18 12 -16 13 -8Z'/><path " + fin + " d='M-10 8C-10 16 -3 17 -1 11ZM3 10C4 18 11 16 10 9Z'/>" +
    "<path fill='url(#mtsF)' d='" + body + "'/><g clip-path='url(#mtsC)'><path " + band + " d='M8 -14Q14 0 8 14L13.5 14Q17 0 13 -14Z'/><path " + band + " d='M-6 -14Q-5 -5 0 0Q-5 5 -6 14L1 14Q0 6 4.5 0Q0 -6 1 -14Z'/><path " + band + " d='M-16 -8Q-14 0 -16 8L-12.5 8Q-11 0 -12.5 -8Z'/></g>" +
    "<path fill='none' stroke='#7A2600' stroke-width='.7' d='" + body + "'/><path fill='none' stroke='#fff' stroke-opacity='.45' stroke-width='1.1' stroke-linecap='round' d='M-8 -8Q4 -11.5 17 -5'/>" +
    "<circle cx='17.3' cy='-2.4' r='2.7' fill='#E8860C' stroke='#160703' stroke-width='.7'/><circle cx='17.6' cy='-2.4' r='1.7' fill='#080303'/><circle cx='18.3' cy='-3.1' r='.6' fill='#fff'/>" +
    "<path fill='none' stroke='#7A2600' stroke-width='.8' d='M22.6 1Q20.5 2.2 19 1.6'/><path " + fin + " d='M6 2C0 1 -3 8 2 10C6 10 8 6 6 2Z'>" + move("rotate", "-14 6 3;16 6 3;-14 6 3", .55) + "</path>";
  var dots = [[18,60,.9,6],[34,40,.6,8],[92,66,1.1,7],[104,48,.7,9],[70,30,.5,5]].map(function (p) {
    return "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='" + p[2] + "' fill='#CFFAFF' opacity='.8'>" + anim("cy", p[1] + ";4", p[3]) + anim("opacity", "0;.9;0", p[3]) + "</circle>"; }).join("");
  var m = document.createElement("span"); m.className = "brand-mark"; m.setAttribute("aria-hidden", "true");
  m.innerHTML = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 80' focusable='false'><defs>" +
    grad("mtsW", ["#1FA7C9", "#0A5278", "#031A2E"]) + grad("mtsA", ["#FF9EC4", "#B23A8E", "#3C1450"]) + grad("mtsB", ["#FFC3CF", "#E0527F", "#6A1B55"]) + grad("mtsF", ["#FFB52E", "#FF6A00", "#C93A00"]) +
    "<clipPath id='mtsC'><path d='" + body + "'/></clipPath><clipPath id='mtsR'><rect width='120' height='80' rx='16'/></clipPath></defs><g clip-path='url(#mtsR)'><rect width='120' height='80' fill='url(#mtsW)'/>" +
    "<path fill='#BDF6FF' opacity='.13' d='M18 0H32L18 80H0ZM56 0H66L62 80H44ZM90 0H108L110 80H92Z'>" + anim("opacity", ".07;.2;.07", 5) + "</path>" + back +
    "<g transform='translate(60 42)'><g>" + move("translate", "-20 2;18 -3;20 -2;-18 4;-20 2", 9, "keyTimes='0;.42;.5;.92;1'") + "<g>" + move("scale", "1 1;1 1;-1 1;-1 1;1 1", 9, "keyTimes='0;.42;.5;.92;1'") + fish + "</g></g></g>" +
    front + "<path fill='#2A1238' d='M0 80V74Q22 66 42 73Q62 65 82 73Q102 67 120 74V80Z'/>" + dots +
    "</g><rect x='.75' y='.75' width='118.5' height='78.5' rx='15.5' fill='none' stroke='#7FE9E0' stroke-opacity='.7' stroke-width='1.5'/></svg>";
  brand.insertBefore(m, brand.firstChild);
})();


// ===== Test kit demo (no libraries). Edit TESTS below to correct any range, label or color. =====
(function () {
  var host = document.getElementById("kit-tests"), panel = document.getElementById("kit-panel");
  if (!host || !panel) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WATER = "#CFEFF6", NOTE = "Colors here are illustrative. Follow your own kit's instructions for drops, timing and the color chart. Ranges are starting points, and I tune them to your tank on a live session.";
  var KH_STOPS = ["#3FB5C9", "#4FC0B5", "#6CCB9C", "#9AD58A", "#C8DC78", "#E9D96A", "#F0C95A"];
  var TESTS = [
    { id: "ph", name: "pH", btn: "pH", kind: "vial", dot: "#E0243C",
      tells: "How acidic or basic the water is. Steady matters more than a perfect number.",
      bottles: [{ n: "pH", c: "#E0243C", t: "#fff" }],
      ticks: ["7.4", "7.6", "7.8", "8.0", "8.2", "8.4", "8.6", "8.8"],
      stops: ["#F3CB4B", "#F1AC3E", "#EE8B3A", "#E76A42", "#DA4A55", "#C53C72", "#A33C8E", "#7F3FA0"],
      target: [3.5, 5], ok: 4, bad: 1, read: { ok: "8.2", bad: "7.6 (too low)" },
      ranges: { Reef: "8.1 to 8.4", "Fish-only": "8.1 to 8.4", Freshwater: "Depends on species. 6.5 to 7.8 covers most community fish." } },
    { id: "salinity", name: "Salinity", btn: "Salinity", kind: "refract", dot: "#62BEFF",
      tells: "How salty the water is. It is usually read with a refractometer, not a vial. Reefs need it steady.",
      bottles: [{ n: "tank water", c: "#62BEFF", t: "#04283B" }],
      ticks: ["1.018", "1.020", "1.022", "1.024", "1.026", "1.028", "1.030"],
      stops: ["#9ED8FF", "#7CC8FF", "#5DB4F5", "#4AA0E8", "#3A8AD8", "#2E74C4", "#255FAD"],
      target: [3, 4.15], ppt: { ok: 35, bad: 28 },
      ranges: { Reef: "1.024 to 1.026 (about 35 ppt)", "Fish-only": "1.020 to 1.025" } },
    { id: "ammonia", name: "Ammonia", btn: "Ammonia", kind: "vial", dot: "#F2B52E",
      tells: "Toxic waste from fish and decay. Any reading above zero is a warning.",
      bottles: [{ n: "NH3 #1", c: "#F2D86B", t: "#3A2D00" }, { n: "NH3 #2", c: "#F1B21F", t: "#3A2400" }],
      ticks: ["0", "0.25", "0.5", "1", "2", "4", "8"],
      stops: ["#F1E27A", "#D9DB68", "#B9D05A", "#8FC24E", "#62AE45", "#3E923D", "#2C7A36"],
      target: [0, 0.3], ok: 0, bad: 4, read: { ok: "0 ppm", bad: "2 ppm (toxic, act now)" },
      ranges: { Reef: "0", "Fish-only": "0", Freshwater: "0" } },
    { id: "nitrite", name: "Nitrite", btn: "Nitrite", kind: "vial", dot: "#E0239A",
      tells: "A toxic step between ammonia and nitrate. It should read zero in a cycled tank.",
      bottles: [{ n: "NO2", c: "#E0239A", t: "#fff" }],
      ticks: ["0", "0.25", "0.5", "1", "2", "5"],
      stops: ["#8FCBF2", "#8CAEEA", "#9A8EE0", "#B572D4", "#D14FB7", "#E52E8C"],
      target: [0, 0.3], ok: 0, bad: 3, read: { ok: "0 ppm", bad: "1 ppm (toxic, act now)" },
      ranges: { Reef: "0", "Fish-only": "0", Freshwater: "0" } },
    { id: "nitrate", name: "Nitrate", btn: "Nitrate", kind: "vial", dot: "#7C2D8E",
      tells: "Where the waste ends up. It builds up between water changes and feeds algae.",
      bottles: [{ n: "NO3 #1", c: "#6B2A7E", t: "#fff" }, { n: "NO3 #2", c: "#CDB8DD", t: "#2A1536" }],
      ticks: ["0", "5", "10", "20", "40", "80", "160"],
      stops: ["#F4E27A", "#F5CE55", "#F4B045", "#F08F3C", "#E96A3C", "#D94B3E", "#B93636"],
      target: [0, 1], ok: 0.5, bad: 4, read: { ok: "about 2 ppm", bad: "40 ppm (high for a reef)" },
      ranges: { Reef: "5 ppm or under", "Fish-only": "Under about 20 ppm", Freshwater: "Under about 40 ppm" } },
    { id: "alk", name: "Alkalinity (KH)", btn: "Alkalinity", kind: "titration", dot: "#4CC59A",
      tells: "The water's buffer against pH swings. Reef corals use it to grow, so it has to stay steady.",
      bottles: [{ n: "KH", c: "#4CC59A", t: "#05302B" }],
      ticks: ["4", "6", "8", "10", "12", "14"], stops: KH_STOPS.slice(0, 6), start: "#3F8FD2", end: "#E6D45E",
      target: [2, 3.5], ok: 2.8, bad: 0.6, read: { ok: "about 9.6 dKH", bad: "about 5 dKH (low)" },
      ranges: { Reef: "8 to 11 dKH", "Fish-only": "About 7 to 12 dKH", Freshwater: "About 3 to 8 dKH for most community fish" } },
    { id: "calcium", name: "Calcium", btn: "Calcium", kind: "vial", dot: "#6A7077",
      tells: "A building block for coral skeletons and shells. Reefs use it up, so it needs topping up.",
      bottles: [{ n: "Ca #1", c: "#3A3F45", t: "#fff" }, { n: "Ca #2", c: "#B5B8BB", t: "#20262B" }],
      ticks: ["300", "350", "400", "450", "500", "550"],
      stops: ["#8E5BC9", "#B65BB5", "#D9609A", "#EE7F73", "#F4A25C", "#F6C65B"],
      target: [2, 3], ok: 2.6, bad: 0.8, read: { ok: "about 430 ppm", bad: "about 340 ppm (low)" },
      ranges: { Reef: "400 to 450 ppm", "Fish-only": "Not critical. Keep it steady." } },
    { id: "phosphate", name: "Phosphate", btn: "Phosphate", kind: "vial", dot: "#4FB4E8",
      tells: "A nutrient that feeds nuisance algae and can hold corals back.",
      bottles: [{ n: "PO4 #1", c: "#5DB8E6", t: "#04283B" }, { n: "PO4 #2", c: "#233E7A", t: "#fff" }],
      ticks: ["0", "0.03", "0.1", "0.25", "0.5", "1", "2"],
      stops: ["#EFF3D9", "#DCEEDD", "#BDE6EA", "#8FD3EC", "#5DB3E6", "#3C8AD6", "#2C5FB8"],
      target: [0, 1], ok: 0.5, bad: 4, read: { ok: "about 0.02 ppm", bad: "0.5 ppm (too high for a reef)" },
      ranges: { Reef: "0 to 0.03 ppm", "Fish-only": "Under about 0.5 ppm", Freshwater: "Under about 1 ppm" } },
    { id: "temp", name: "Temperature", btn: "Temperature", kind: "thermo", dot: "#E8384F",
      tells: "Fish and corals cannot adjust to fast swings. Steady from day to day is the goal.",
      ticks: ["70", "72", "74", "76", "78", "80", "82", "84", "86"],
      stops: ["#4A8FE0", "#4AA6E0", "#4DBFD8", "#5BD6C0", "#7BE3A5", "#B9E27A", "#F0C04D", "#EE8A3E", "#E4503E"],
      target: [3, 5], temp: { ok: 78, bad: 85 }, read: { ok: "78°F", bad: "85°F (too warm)" },
      ranges: { Reef: "About 76 to 80°F (24 to 27°C)", "Fish-only": "About 76 to 80°F", Freshwater: "Depends on species. 74 to 80°F covers most tropical fish." } },
    { id: "gh", name: "Hardness (freshwater)", btn: "Freshwater hardness", kind: "titration", dot: "#2CB5B0",
      tells: "How much dissolved calcium and magnesium the water holds. The right level depends on the species.",
      bottles: [{ n: "GH", c: "#2CB5B0", t: "#04283B" }],
      ticks: ["2", "4", "6", "8", "12", "16", "20"], stops: KH_STOPS, start: "#3F8FD2", end: "#E6D45E",
      target: null, ok: 2.5, bad: null, read: { ok: "about 7 dGH (example only)" },
      ranges: { Freshwater: "Soft-water fish and hard-water fish want different levels. We match it to your species." } }
  ];
  var STEPS = {
    vial: ["Rinse the vial, then fill it with tank water to the line.", "Add the reagent, in the order your kit lists.", "Cap the vial and shake it.", "Wait the time your kit lists, then hold the vial against the color chart in good light."],
    titration: ["Rinse the vial, then fill it with tank water to the line.", "Add the reagent one drop at a time, swirling after each and keeping count.", "Stop the moment the color changes for good.", "Your drop count is the result. Your kit's card shows how to convert it."],
    refract: ["Put a drop of tank water on the clean prism.", "Close the plate so the water spreads into a thin film.", "Hold it toward the light and look through the eyepiece.", "Read where the blue and white line crosses the scale. Calibrate first with RO/DI water or the calibration fluid that came with it."],
    thermo: ["Place the thermometer in the tank, away from the heater and the flow.", "Give it a few minutes to settle.", "Read the number at eye level.", "Write it down. A swing from day to day is what hurts animals."]
  };
  var cur = 0, bad = false, timers = [], seen = false;
  function h2r(h) { h = h.replace("#", ""); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function mix(a, b, f) { var x = h2r(a), y = h2r(b); return "#" + [0, 1, 2].map(function (i) { var v = Math.round(x[i] + (y[i] - x[i]) * f); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  function colorAt(stops, t) { var n = stops.length; t = Math.max(0, Math.min(n - 1, t)); var i = Math.floor(t); return mix(stops[i], stops[Math.min(i + 1, n - 1)], t - i); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function val(t) {
    if (t.ppt) { var p = bad ? t.ppt.bad : t.ppt.ok, sg = 1 + 0.00075 * p; return (sg - 1.018) / 0.002; }
    if (t.temp) return ((bad ? t.temp.bad : t.temp.ok) - 70) / 2;
    return bad && t.bad != null ? t.bad : t.ok;
  }
  function readText(t) {
    if (t.ppt) { var p = bad ? t.ppt.bad : t.ppt.ok; return p + " ppt (SG " + (1 + 0.00075 * p).toFixed(3) + ")" + (bad ? ", too low for a reef" : ""); }
    return bad && t.read.bad ? t.read.bad : t.read.ok;
  }
  function bottleSvg(b, k, x) {
    return '<g class="bottle b' + k + '" style="--rx:' + x + 'px"><path class="bt-tip" d="M-4 0H4L5 14H-5Z"/><rect class="bt-cap" x="-11" y="14" width="22" height="17" rx="3"/><path class="bt-body" d="M-11 31H11C11 39 26 39 26 50H-26C-26 39 -11 39 -11 31Z"/><rect class="bt-body" x="-26" y="48" width="52" height="64" rx="10"/><rect x="-26" y="64" width="52" height="38" fill="' + b.c + '"/><text x="0" y="87" text-anchor="middle" font-size="10" font-weight="700" fill="' + b.t + '">' + b.n + "</text></g>";
  }
  function bottles(t, xs) { return (t.bottles || []).map(function (b, k) { return bottleSvg(b, k, xs[k]); }).join(""); }
  function drops(x, y) { return [1, 2, 3].map(function (i) { return '<circle class="drop d' + i + '" cx="' + x + '" cy="' + y + '" r="3.4"/>'; }).join(""); }
  var BG = '<defs><linearGradient id="kbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E6A91"/><stop offset="1" stop-color="#0A4C6E"/></linearGradient></defs><rect width="420" height="330" fill="url(#kbg)"/><rect y="306" width="420" height="24" fill="#D8C08C"/><rect y="306" width="420" height="3" fill="#B99C66"/>';
  function stage(t) {
    var s = '<svg class="kit-stage" viewBox="0 0 420 330" role="img" aria-label="Animated illustration of the ' + t.name + ' test">' + BG;
    if (t.kind === "vial" || t.kind === "titration") {
      var xs = t.bottles.length === 2 ? [60, 140] : [110];
      s += '<defs><clipPath id="kv"><path d="M203 176V292Q203 305 222 305Q241 305 241 292V176Z"/></clipPath></defs>';
      s += '<g class="vialg"><g clip-path="url(#kv)"><g class="liq-g"><rect class="liquid" x="200" y="215" width="44" height="95"/></g></g>';
      s += '<path class="glass" d="M202 176V292Q202 306 222 306Q242 306 242 292V176"/><path class="gloss" d="M209 186V288"/><line class="fillline" x1="202" y1="215" x2="252" y2="215"/>';
      if (t.kind === "vial") s += '<g class="cap"><rect x="197" y="162" width="50" height="26" rx="5"/><path d="M204 166v18M211 166v18M218 166v18M225 166v18M232 166v18M239 166v18"/></g>';
      s += '</g><text class="fl-t" x="258" y="219">fill line</text>' + bottles(t, xs) + drops(222, 154);
      s += '<g class="chip"><circle cx="286" cy="262" r="11"/><text x="302" y="266">' + (t.kind === "vial" ? "Match it to the chart" : "Count your drops") + "</text></g></svg>";
    } else if (t.kind === "refract") {
      s += '<defs><clipPath id="kc"><circle cx="305" cy="100" r="62"/></clipPath></defs>';
      s += '<rect x="100" y="272" width="205" height="28" rx="8" fill="#1D242B"/><path d="M128 275v22M136 275v22M144 275v22M152 275v22M160 275v22M168 275v22M176 275v22M184 275v22M192 275v22M200 275v22M208 275v22M216 275v22M224 275v22M232 275v22M240 275v22M248 275v22M256 275v22" stroke="#3B444D" stroke-width="2"/><text x="108" y="290" font-size="9" font-weight="700" fill="#C9D3DA">ATC</text>';
      s += '<rect x="305" y="268" width="34" height="36" rx="6" fill="#2B323A"/><rect x="44" y="276" width="58" height="20" rx="3" fill="#8E98A3"/><rect x="50" y="272" width="46" height="4" fill="#9EC9FF"/>';
      s += '<ellipse class="wdrop" cx="72" cy="270" rx="9" ry="3.5" fill="#BFE8FF"/><g class="plate"><rect x="44" y="266" width="58" height="6" rx="2" fill="#B8C2CC"/></g>';
      s += '<path class="beam" d="M321 266L305 166" stroke="#F5E7C2" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>';
      var by = 150, sc = "";
      for (var v = 0; v <= 40; v += 5) { var y = by - (v / 40) * 100; sc += '<path d="M' + (v % 10 ? 262 : 258) + " " + y + "H270" + '" stroke="#0B1B2B" stroke-width="1.4"/>'; }
      [0, 10, 20, 30].forEach(function (v) { sc += '<text class="sc-t" x="274" y="' + (by - (v / 40) * 100 + 3) + '">' + v + "</text>"; });
      [[0, "1.000"], [13.33, "1.010"], [26.67, "1.020"]].forEach(function (a) { sc += '<text class="sc-t" x="352" y="' + (by - (a[0] / 40) * 100 + 3) + '" text-anchor="end">' + a[1] + "</text>"; });
      s += '<g class="view"><circle cx="305" cy="100" r="62" fill="#fff"/><g clip-path="url(#kc)"><rect class="bluefield" x="243" y="-100" width="124" height="200" fill="#2F7BD6"/>' + sc + '<text x="274" y="54" font-size="8" fill="#0B1B2B" font-weight="700" class="sc-t">ppt</text><text x="339" y="54" font-size="8" class="sc-t" text-anchor="end">SG</text></g><circle cx="305" cy="100" r="62" fill="none" stroke="#10161C" stroke-width="7"/></g>';
      s += '<text class="readout" x="305" y="188" text-anchor="middle"></text>' + bottles(t, [375]) + drops(72, 204) + "</svg>";
    } else {
      var yT = function (T) { return 250 - (T - 70) * 9; }, sc2 = "";
      for (var T = 70; T <= 90; T += 2) sc2 += '<path d="M226 ' + yT(T) + (T % 10 ? "h6" : "h12") + '" stroke="#F5E7C2" stroke-width="1.4"/>';
      [70, 80, 90].forEach(function (T) { sc2 += '<text class="tt" x="242" y="' + (yT(T) + 3.5) + '">' + T + "°F</text>"; });
      s += '<defs><clipPath id="tk"><rect x="201" y="46" width="18" height="250" rx="9"/><circle cx="210" cy="290" r="17"/></clipPath></defs>';
      s += '<rect x="90" y="190" width="240" height="116" fill="#62BEFF" opacity=".3"/><rect x="90" y="190" width="240" height="3" fill="#CDEBFF" opacity=".7"/>';
      s += '<rect x="226" y="' + yT(80) + '" width="64" height="' + (yT(76) - yT(80)) + '" fill="#34DDA0" opacity=".3"/><text class="tt" x="296" y="' + (yT(78) + 3.5) + '">reef range</text>' + sc2;
      s += '<g class="thermo-g"><rect x="198" y="46" width="24" height="250" rx="12" class="glass"/><circle cx="210" cy="290" r="20" class="glass"/><g clip-path="url(#tk)"><rect class="tliq" x="201" y="60" width="18" height="260" fill="#E8384F"/><circle cx="210" cy="290" r="17" fill="#E8384F"/></g><path class="gloss" d="M205 56V270"/></g>';
      s += '<text class="readout" x="300" y="130" text-anchor="start" style="font-size:24px"></text></svg>';
    }
    return s;
  }
  function stripHtml(t) {
    var n = t.ticks.length, g = t.stops.map(function (c, i) { return c + " " + (i / (n - 1) * 100).toFixed(1) + "%"; }).join(",");
    var tg = t.target ? '<span class="strip-target" style="left:' + (t.target[0] / (n - 1) * 100) + "%;width:" + Math.max(3, (t.target[1] - t.target[0]) / (n - 1) * 100) + '%"></span>' : "";
    var tk = t.ticks.map(function (l, i) { return '<span style="left:' + (i / (n - 1) * 100) + '%">' + l + "</span>"; }).join("");
    return '<div class="strip" role="img" aria-label="Scale from low to high' + (t.target ? ", healthy range outlined" : "") + '"><div class="strip-bar" style="background:linear-gradient(90deg,' + g + ')">' + tg + '<span class="strip-mark"></span></div><div class="strip-ticks">' + tk + "</div></div>";
  }
  function render(i) {
    var t = TESTS[i], steps = STEPS[t.kind], rg = "";
    for (var k in t.ranges) rg += "<div><b>" + k + "</b><span>" + t.ranges[k] + "</span></div>";
    var sl = steps.map(function (s, j) { return '<li><button type="button" data-s="' + (j + 1) + '"><b>' + (j + 1) + "</b><span>" + s + "</span></button></li>"; }).join("");
    panel.className = "kit-panel"; panel.setAttribute("data-kind", t.kind); panel.removeAttribute("data-pour");
    panel.innerHTML = "<div>" + stage(t) + '</div><div class="kit-info"><h4>' + t.name + '</h4><p class="kit-tells">' + t.tells + '</p><ol class="kit-steps">' + sl + '</ol><div class="kit-ctrl"><button type="button" class="btn kit-play">Watch it again</button><button type="button" class="btn ghost kit-link">Copy link to this test</button>' +
      (t.bad == null && !t.ppt && !t.temp ? "" : '<div class="kit-seg" role="group" aria-label="Example result"><button type="button" data-bad="0" aria-pressed="true">Healthy result</button><button type="button" data-bad="1" aria-pressed="false">Problem result</button></div>') + '</div><p class="sr" aria-live="polite" id="kit-cap"></p>' +
      stripHtml(t) + '<p class="strip-key"><i></i>Healthy range &nbsp; Example reading: <b id="kit-read"></b></p><div class="kit-ranges">' + rg + '</div><p class="kit-note">' + NOTE + "</p></div>";
    panel.hidden = false; apply();
    panel.querySelector(".kit-play").addEventListener("click", function () { play(); });
    panel.querySelector(".kit-link").addEventListener("click", function (e) {
      var u = "https://marinetriage.stream/water-testing#" + t.id, b = e.currentTarget, lab = "Copy link to this test";
      function done(m) { b.textContent = m; setTimeout(function () { b.textContent = lab; }, 2400); }
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { done("Link copied"); }, function () { done(u); }); else done(u);
    });
    [].forEach.call(panel.querySelectorAll(".kit-steps button"), function (b) { b.addEventListener("click", function () { jump(+b.getAttribute("data-s")); }); });
    [].forEach.call(panel.querySelectorAll(".kit-seg button"), function (b) {
      b.addEventListener("click", function () {
        bad = b.getAttribute("data-bad") === "1";
        [].forEach.call(panel.querySelectorAll(".kit-seg button"), function (x) { x.setAttribute("aria-pressed", x === b); });
        apply(); if (reduce) setStep(4); else play();
      });
    });
  }
  function apply() {
    var t = TESTS[cur], v = val(t), n = t.ticks.length, st = panel.style, res;
    var mk = panel.querySelector(".strip-mark"); if (mk) mk.style.left = Math.max(1, Math.min(99, v / (n - 1) * 100)) + "%";
    var rd = panel.querySelector("#kit-read"); if (rd) rd.textContent = readText(t);
    st.setProperty("--c0", WATER);
    if (t.kind === "titration") { st.setProperty("--c2", t.start); st.setProperty("--c3", t.start); st.setProperty("--c4", t.end); }
    else { res = colorAt(t.stops, v); st.setProperty("--c2", mix(WATER, res, .35)); st.setProperty("--c3", mix(WATER, res, .75)); st.setProperty("--c4", res); }
    if (t.kind === "refract") {
      var p = bad ? t.ppt.bad : t.ppt.ok; st.setProperty("--dy", (150 - (p / 40) * 100 - 100) + "px");
      var ro = panel.querySelector(".readout"); if (ro) ro.textContent = p + " ppt  |  SG " + (1 + 0.00075 * p).toFixed(3);
    }
    if (t.kind === "thermo") {
      var T = bad ? t.temp.bad : t.temp.ok; st.setProperty("--ty", (250 - (T - 70) * 9 - 60) + "px");
      var ro2 = panel.querySelector(".readout"); if (ro2) ro2.textContent = T + "°F";
    }
  }
  function setStep(n) {
    var t = TESTS[cur];
    for (var k = 1; k <= 4; k++) panel.classList.toggle("on" + k, k <= n);
    [].forEach.call(panel.querySelectorAll(".kit-steps li"), function (li, j) { li.classList.toggle("done", j + 1 < n); li.classList.toggle("cur", j + 1 === n); var b = li.firstChild; if (j + 1 === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    var cap = panel.querySelector("#kit-cap"); if (cap) cap.textContent = n ? STEPS[t.kind][n - 1] : "";
  }
  function pour(k, color) { panel.setAttribute("data-pour", k); if (color) panel.style.setProperty("--drop", color); }
  function unpour() { panel.removeAttribute("data-pour"); }
  var loud = false;
  document.getElementById("kit").addEventListener("click", function () { loud = true; }, true);
  function shake() { if (loud) MTS.sfx("slosh"); panel.classList.add("shake"); later(function () { panel.classList.remove("shake"); }, 1500); }
  function play() {
    clear(); var t = TESTS[cur]; panel.classList.remove("shake"); unpour(); setStep(0);
    if (reduce) { setStep(4); return; }
    var q = [], at = 350;
    function add(ms, fn) { q.push([at, fn]); at += ms; }
    if (t.kind === "vial" || t.kind === "titration") {
      add(1700, function () { setStep(1); });
      add(0, function () { setStep(2); pour(0, t.bottles[0].c); if (loud) MTS.sfx("drip"); });
      if (t.bottles.length === 2) { add(1600, unpour); add(600, function () { pour(1, t.bottles[1].c); if (loud) MTS.sfx("drip"); }); }
      add(t.kind === "titration" ? 2600 : 1600, unpour);
      add(1800, function () { setStep(3); shake(); });
      add(1800, function () { setStep(4); if (loud) MTS.sfx("ding"); });
    } else if (t.kind === "refract") {
      add(0, function () { setStep(1); pour(0, "#BFE8FF"); });
      add(2900, function () { unpour(); setStep(2); });
      add(1700, function () { setStep(3); });
      add(2400, function () { setStep(4); });
    } else {
      add(1900, function () { setStep(1); });
      add(3200, function () { setStep(2); });
      add(1500, function () { setStep(3); });
      add(1500, function () { setStep(4); });
    }
    q.forEach(function (e) { later(e[1], e[0]); });
  }
  function jump(n) {
    clear(); var t = TESTS[cur]; panel.classList.remove("shake"); unpour();
    setStep(n);
    if (n === 2 && t.bottles) { pour(0, t.bottles[0].c); if (!reduce) later(unpour, 1800); }
    if (n === 1 && t.kind === "refract") { pour(0, "#BFE8FF"); if (!reduce) later(unpour, 1800); }
    if (n === 3 && !reduce && t.kind !== "refract" && t.kind !== "thermo") shake();
  }
  function select(i, auto) {
    clear(); cur = i; bad = false; render(i);
    [].forEach.call(host.querySelectorAll(".kit-btn"), function (b, j) { b.setAttribute("aria-pressed", j === i); });
    if (auto && !reduce) play(); else setStep(4);
  }
  host.innerHTML = "";
  TESTS.forEach(function (t, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "kit-btn"; b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-controls", "kit-panel");
    b.innerHTML = '<i style="background:' + t.dot + '"></i>' + t.btn;
    b.addEventListener("click", function () { select(i, true); try { history.replaceState(null, "", "#" + TESTS[i].id); } catch (e) {} });
    host.appendChild(b);
  });
  // Deep links: /water-testing#ammonia opens that test and scrolls straight to it (also works on /help and the home page).
  var ALIAS = { alkalinity: "alk", kh: "alk", hardness: "gh", freshwater: "gh", temperature: "temp" };
  function hashTest() {
    var h = decodeURIComponent(location.hash.slice(1)).toLowerCase().replace(/^(test-|kit-)/, ""); h = ALIAS[h] || h;
    for (var i = 0; i < TESTS.length; i++) if (TESTS[i].id === h) return i;
    return -1;
  }
  function goHash(instant) {
    var i = hashTest(); if (i < 0) return false;
    seen = true; select(i, true);
    host.scrollIntoView({ behavior: instant || reduce ? "auto" : "smooth", block: "start" });
    return true;
  }
  select(0, false);
  window.addEventListener("hashchange", function () { goHash(false); });
  if (hashTest() >= 0) {
    goHash(true);
    window.addEventListener("load", function () { if (hashTest() >= 0) host.scrollIntoView({ behavior: "auto", block: "start" }); });
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !seen) { seen = true; io.disconnect(); play(); } }); }, { threshold: .45 });
    io.observe(panel);
  }
})();

// ===== Videos: play on hover (muted), pause on leave, click toggles; touch plays while in view =====
(function () {
  var vids = [].slice.call(document.querySelectorAll(".vid video[controls]")); if (!vids.length) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, c = navigator.connection || {};
  if (reduce || c.saveData || /2g/.test(c.effectiveType || "")) return;
  var touch = window.matchMedia && matchMedia("(hover: none)").matches;
  function go(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  vids.forEach(function (v) {
    v.preload = "metadata"; v.muted = true; v.loop = true;
    v.addEventListener("click", function (e) {
      if (e.offsetY > v.clientHeight - 80) return;   // leave the player's own control bar alone
      var was = !v.paused;
      setTimeout(function () {
        if (was && !v._music) go(v);                 // first click on a hover preview: keep playing, add music
        else if (v._music) v.pause();
        v._music = !(v._music) && (was || !v.paused);
        v._held = !v._music;
        MTS.music(v._music && v.muted);
      }, 0);
    });
    v.addEventListener("pause", function () { setTimeout(function () { if (v.paused && v._music) { v._music = false; MTS.music(false); } }, 60); });
    v.addEventListener("volumechange", function () { if (!v.muted && v._music) MTS.music(false); });
    v.addEventListener("play", function () { vids.forEach(function (o) { if (o !== v && !o.paused) o.pause(); }); });
    if (!touch) {
      v.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch" && !v._held) go(v); });
      v.addEventListener("pointerleave", function () { v._held = false; if (v.muted && !v._music) v.pause(); });
    }
  });
  if (touch && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { if (!v._held) go(v); } else { v._held = false; v.pause(); }
      });
    }, { threshold: .6 });
    vids.forEach(function (v) { io.observe(v); });
  }
})();

// ===== Red-lever isolation system: interactive diagram. Put <div data-isosim></div> on any page. =====
(function () {
  var host = document.querySelector("[data-isosim]"); if (!host) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = innerWidth < 700 ? 2 : 4, GAP = 230, W = N * GAP + 60, H = 590, SICK = Math.min(2, N - 1);
  var tanks = [], i, med = false, timers = [];
  for (i = 0; i < N; i++) tanks.push({ sick: false, iso: false });
  function X(i) { return 50 + i * GAP; }          // tank left edge
  function C(i) { return X(i) + 95; }             // tank centre line
  function pipe(id, d) { return '<g class="pipe" id="' + id + '"><path class="shell" d="' + d + '"/><path class="water" d="' + d + '"/><path class="flow" d="' + d + '"/></g>'; }
  function fish(x, y, c, s, delay) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="fx" style="animation-delay:-' + delay + 's"><path d="M-17 0C-9-11 9-11 18 0C9 11-9 11-17 0Z" fill="' + c + '"/><path d="M-15 0L-28-9V9Z" fill="' + c + '"/><path d="M-1-8v16" stroke="#fff" stroke-width="3" opacity=".75"/><circle cx="10" cy="-2" r="2.4" fill="#06202F"/><g class="spots" fill="#fff"><circle cx="-8" cy="-2" r="1.8"/><circle cx="3" cy="4" r="1.8"/><circle cx="6" cy="-6" r="1.6"/><circle cx="-4" cy="5" r="1.4"/><circle cx="-21" cy="1" r="1.6"/></g></g></g>';
  }
  var half = (W - 90) / 2, uy = 385, cx0 = 30, ix0 = W - half - 20, s = "";
  s += '<svg viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="Store aquarium system: each tank has a red lever that moves it from central filtration to the isolation system">';
  // trunk lines
  for (i = 0; i < N; i++) {
    var a = i ? C(i - 1) + 52 : 22, b = C(i) + 52;
    s += pipe("c" + i, "M" + a + " 205H" + b);
  }
  s += pipe("cdown", "M22 205V" + (uy + 60) + "H" + (cx0 + 8));
  for (i = 0; i < N; i++) { var a2 = C(i), b2 = i < N - 1 ? C(i + 1) : W - 12; s += pipe("s" + i, "M" + a2 + " 322H" + b2); }
  s += pipe("sdown", "M" + (W - 12) + " 322V" + (uy + 60) + "H" + (W - 28));
  for (i = 0; i < N; i++) {
    s += pipe("up" + i, "M" + C(i) + " 262H" + (C(i) + 52) + "V205") + pipe("dn" + i, "M" + C(i) + " 262V322") + pipe("leg" + i, "M" + (C(i) - 34) + " 160V262H" + C(i));
  }
  // tanks
  for (i = 0; i < N; i++) {
    var x = X(i);
    s += '<g class="tank" id="t' + i + '" tabindex="0" role="button" aria-label="Tank ' + (i + 1) + ': make this tank sick"><rect class="glass" x="' + x + '" y="30" width="190" height="130" rx="10"/><rect class="liq" x="' + (x + 5) + '" y="44" width="180" height="111" rx="6"/><rect class="tint" x="' + (x + 5) + '" y="44" width="180" height="111" rx="6"/><path d="M' + (x + 5) + " 143q45-9 90 0t90 0v8q0 4-6 4H" + (x + 11) + 'q-6 0-6-4Z" fill="#CDB27C"/>' +
      '<path d="M' + (x + 30) + " 143q-8-18 2-34M" + (x + 40) + ' 143q10-14 3-30" stroke="#34DDA0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + (x + 160) + ' 143v-18m0 8l-11-14m11 8l12-16" stroke="#FF7586" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      fish(x + 70, 78, "#FF8A3D", 1, i * .7) + fish(x + 125, 104, "#FFD21F", .85, i * .7 + 2) + fish(x + 80, 122, "#62BEFF", .75, i * .7 + 4) +
      '<path class="shine" d="M' + (x + 14) + ' 50v80" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/><text class="lbl" x="' + (x + 95) + '" y="22" text-anchor="middle">Tank ' + (i + 1) + '</text><g class="badge"><rect x="' + (x + 106) + '" y="36" width="78" height="26" rx="13"/><text x="' + (x + 145) + '" y="54" text-anchor="middle"></text></g></g>';
  }
  // levers
  for (i = 0; i < N; i++) {
    var vx = C(i);
    s += '<g class="lever" id="l' + i + '" tabindex="0" role="button" aria-pressed="false" aria-label="Red lever for tank ' + (i + 1) + '"><circle class="hit" cx="' + vx + '" cy="262" r="46"/><circle cx="' + vx + '" cy="262" r="19" fill="#C9D6DD" stroke="#5C7280" stroke-width="3"/><g class="arm" style="transform-origin:' + vx + 'px 262px"><path d="M' + vx + " 262H" + (vx + 40) + '" stroke="#B3122F" stroke-width="11" stroke-linecap="round"/><path d="M' + (vx + 2) + " 259H" + (vx + 36) + '" stroke="#FF6C7E" stroke-width="3" stroke-linecap="round"/><circle cx="' + (vx + 42) + '" cy="262" r="11" fill="#E8384F" stroke="#8A1026" stroke-width="2.5"/></g><circle cx="' + vx + '" cy="262" r="6" fill="#2B3A44"/></g>';
  }
  // central filtration unit
  var x0 = cx0 + 8, cw = half, k;
  s += '<g class="unit"><rect class="ubox c" x="' + x0 + '" y="' + uy + '" width="' + cw + '" height="165" rx="16"/><text class="utitle" x="' + (x0 + cw / 2) + '" y="' + (uy + 28) + '" text-anchor="middle">Central filtration</text>';
  s += '<rect x="' + (x0 + 14) + '" y="' + (uy + 44) + '" width="' + (cw - 28) + '" height="80" rx="8" fill="#0E7FA8"/>';
  var sec = (cw - 28) / 3;
  for (k = 0; k < 4; k++) s += '<path d="M' + (x0 + 18) + " " + (uy + 54 + k * 17) + "h" + (sec - 12) + '" stroke="#EAF6F5" stroke-width="9" stroke-dasharray="3 3" opacity=".7"/>';
  for (k = 0; k < 12; k++) s += '<circle cx="' + (x0 + 14 + sec + 10 + (k % 4) * (sec - 20) / 3) + '" cy="' + (uy + 62 + (k / 4 | 0) * 23) + '" r="7" fill="none" stroke="#F5E7C2" stroke-width="3"/>';
  var px = x0 + 14 + sec * 2.5;
  function pump(px, py) { return '<circle cx="' + px + '" cy="' + py + '" r="25" fill="#143445" stroke="#C9D6DD" stroke-width="4"/><g class="imp" style="transform-origin:' + px + "px " + py + 'px"><path d="M' + px + " " + py + "q4-18 15-13M" + px + " " + py + "q18 4 13 15M" + px + " " + py + "q-4 18-15 13M" + px + " " + py + 'q-18-4-13-15" stroke="#5DF0D2" stroke-width="5" fill="none" stroke-linecap="round"/></g><circle cx="' + px + '" cy="' + py + '" r="5" fill="#fff"/>'; }
  s += pump(px, uy + 84) + '<text class="usub" x="' + (x0 + cw / 2) + '" y="' + (uy + 150) + '" text-anchor="middle">healthy tanks</text></g>';
  // isolation unit
  var rx = ix0 - 8, rw = cw;
  s += '<g class="unit iso"><rect class="ubox i" x="' + rx + '" y="' + uy + '" width="' + rw + '" height="165" rx="16"/><text class="utitle" x="' + (rx + rw / 2) + '" y="' + (uy + 28) + '" text-anchor="middle">Isolation system</text>';
  s += '<rect x="' + (rx + 14) + '" y="' + (uy + 44) + '" width="' + (rw - 90) + '" height="80" rx="8" fill="#0E7FA8"/><rect class="restint" x="' + (rx + 14) + '" y="' + (uy + 44) + '" width="' + (rw - 90) + '" height="80" rx="8"/>';
  var bx = rx + 14 + (rw - 90) / 2;
  s += '<g class="medbottle" style="transform-origin:' + bx + "px " + (uy + 62) + 'px"><rect x="' + (bx - 15) + '" y="' + (uy + 46) + '" width="30" height="36" rx="6" fill="#fff"/><rect x="' + (bx - 8) + '" y="' + (uy + 38) + '" width="16" height="9" rx="2" fill="#E8384F"/><path d="M' + (bx - 7) + " " + (uy + 64) + "h14M" + bx + " " + (uy + 57) + 'v14" stroke="#E8384F" stroke-width="5"/></g>';
  for (k = 0; k < 3; k++) s += '<circle class="meddrop" cx="' + bx + '" cy="' + (uy + 88) + '" r="4.5" fill="#FFD21F" style="animation-delay:' + (k * .3) + 's"/>';
  s += pump(rx + rw - 42, uy + 84) + '<text class="usub" x="' + (rx + rw / 2) + '" y="' + (uy + 150) + '" text-anchor="middle">own pump + medicine</text></g></svg>';

  host.className = "isosim"; host.setAttribute("data-quiet", "");
  host.innerHTML = '<div class="iso-top"><h3>Flip the red lever</h3><button type="button" class="btn iso-play">&#9654; Play it for me</button></div>' +
    '<p class="iso-say" aria-live="polite"></p><div class="iso-stage">' + s + "</div>" +
    '<div class="iso-steps"><button type="button" data-s="1"><b>1</b>A tank gets sick</button><button type="button" data-s="2"><b>2</b>Flip the lever</button><button type="button" data-s="3"><b>3</b>Add medicine</button><button type="button" data-s="4"><b>4</b>Return healthy</button></div>' +
    '<p class="iso-note">Simplified view of one system. Tap any tank to make it sick, then tap its red lever.</p>';
  var say = host.querySelector(".iso-say");
  function q(sel) { return host.querySelector(sel); }
  function set(sel, cls, on) { var e = q(sel); if (e) e.classList.toggle(cls, !!on); }
  function paint() {
    var lastC = -1, firstS = N, i;
    tanks.forEach(function (t, i) { if (!t.iso) lastC = i; else if (firstS === N) firstS = i; });
    for (i = 0; i < N; i++) {
      var t = tanks[i];
      set("#t" + i, "sick", t.sick); set("#t" + i, "iso", t.iso); set("#t" + i, "med", t.iso && med);
      q("#t" + i + " .badge text").textContent = t.sick ? "SICK" : t.iso ? "ISOLATED" : "healthy";
      set("#l" + i, "on", t.iso); q("#l" + i).setAttribute("aria-pressed", t.iso);
      set("#up" + i, "off", t.iso); set("#dn" + i, "off", !t.iso); set("#dn" + i, "hot", true);
      set("#leg" + i, "hot", t.iso);
      set("#c" + i, "off", i > lastC); set("#s" + i, "off", i < firstS); set("#s" + i, "hot", true);
    }
    set("#cdown", "off", lastC < 0); set("#sdown", "off", firstS === N); set("#sdown", "hot", true);
    host.classList.toggle("medded", med);
  }
  function tell(msg, step) {
    say.textContent = msg;
    [].forEach.call(host.querySelectorAll(".iso-steps button"), function (b) { b.classList.toggle("on", +b.getAttribute("data-s") === step); });
  }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function sicken(i) { tanks[i].sick = true; MTS.sfx("bubble"); paint(); tell("Tank " + (i + 1) + " has sick fish. It still shares water with every other tank. Flip its red lever.", 1); }
  function lever(i, force) {
    var t = tanks[i]; t.iso = force === undefined ? !t.iso : force;
    if (!tanks.some(function (o) { return o.iso; })) med = false;
    MTS.sfx("clunk"); paint();
    if (t.iso) tell("Tank " + (i + 1) + " is now on its own pump and reservoir. The healthy tanks never share that water. No netting, no moving fish.", 2);
    else if (t.sick) tell("Careful: sick tank " + (i + 1) + " is back on the shared water.", 1);
    else tell("Tank " + (i + 1) + " is back on central filtration.", 4);
  }
  function medicate() {
    if (!tanks.some(function (t) { return t.iso; })) { tell("Flip a lever first, so the medicine never reaches the healthy tanks.", 2); return; }
    med = true; MTS.sfx("drip"); paint(); tell("Medicine goes into the isolation reservoir and reaches only the isolated tank.", 3);
    later(function () { var healed = false; tanks.forEach(function (t) { if (t.iso && t.sick) { t.sick = false; healed = true; } }); if (healed) { MTS.sfx("ding"); paint(); tell("Fish recovering. When they are healthy and the observation period has passed, flip the lever back.", 3); } }, reduce ? 0 : 2800);
  }
  function giveBack() {
    if (tanks.some(function (t) { return t.sick; })) { tell("Not yet. Finish treatment before any tank goes back.", 3); return; }
    var any = false; tanks.forEach(function (t) { if (t.iso) { t.iso = false; any = true; } });
    med = false; if (any) MTS.sfx("clunk"); paint(); tell("Back on central filtration, and the rest of the store never got sick.", 4);
  }
  function reset() { med = false; tanks.forEach(function (t) { t.sick = t.iso = false; }); paint(); tell("All tanks share central filtration. Now watch what happens when one gets sick.", 0); }
  function play() {
    clear(); reset();
    later(function () { sicken(SICK); }, 1000);
    later(function () { lever(SICK, true); }, 4200);
    later(medicate, 7800);
    later(giveBack, 15000);
  }
  function act(e) {
    var tg = e.target.closest(".tank,.lever,[data-s],.iso-play"); if (!tg) return;
    clear();
    if (tg.classList.contains("iso-play")) { MTS.sfx("click"); play(); return; }
    if (tg.classList.contains("tank")) sicken(+tg.id.slice(1));
    else if (tg.classList.contains("lever")) lever(+tg.id.slice(1));
    else {
      var n = +tg.getAttribute("data-s");
      if (n === 1) sicken(SICK);
      if (n === 2) { var w = SICK; tanks.forEach(function (t, i) { if (t.sick && !t.iso) w = i; }); lever(w, true); }
      if (n === 3) medicate();
      if (n === 4) giveBack();
    }
  }
  host.addEventListener("click", act);
  host.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".tank,.lever")) { e.preventDefault(); act(e); } });
  reset();
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: .5 });
    io.observe(host.querySelector(".iso-stage"));
  }
})();

// ===== Icons on the problem buttons, and counting numbers on the About page =====
(function () {
  var P = {
    fish: '<path d="M2.5 12c3-5.5 10-6.5 14-3l5-3v12l-5-3c-4 3.5-11 2.5-14-3z"/><circle cx="8" cy="11" r="1" fill="currentColor"/>',
    reef: '<path d="M12 21v-8m0 3c-4 0-6-3-6-7m6 4c4 0 6-3 6-8M12 13V4M6 9V6M4 21h16"/>',
    drop: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    bug: '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M18.400 5.600l-2.900 2.900M8.500 15.500l-2.900 2.900"/>',
    box: '<path d="M3 7.500l9-4.500 9 4.500v9l-9 4.500-9-4.500zM3 7.500l9 4.500 9-4.500M12 12v9"/>',
    plus: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    team: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 6a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    pipes: '<path d="M4 4v7h16v9M4 11v9M12 11V4"/><circle cx="12" cy="11" r="2.500" fill="currentColor"/>',
    stores: '<path d="M3 9l1.500-5h15L21 9M5 11v9h14v-9M10 20v-5h4v5M3 9h18"/>'
  };
  var RULES = [[/shipment|arriv|distribution/i, "box"], [/staff|training/i, "team"], [/hospital|quarantine/i, "plus"], [/equipment|power/i, "bolt"], [/isolat|redesign|retrofit|crossing|design|remodel/i, "pipes"], [/several|locations|store to store/i, "stores"], [/reef/i, "reef"], [/disease|outbreak/i, "bug"], [/cloudy|water|numbers|crash/i, "drop"], [/algae|coral|polyp|tissue|snail|shrimp/i, "reef"], [/spots|slime|scratch/i, "bug"], [/cycling|new tank|salinity|\bsalt\b|ammonia|nitrite/i, "drop"], [/fish/i, "fish"]];
  [].forEach.call(document.querySelectorAll("a.jump"), function (a) {
    var b = a.querySelector("b"), text = b ? b.textContent : a.textContent, key = "fish";
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(text)) { key = RULES[i][1]; break; }
    var s = document.createElement("i"); s.className = "jico"; s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">' + P[key] + "</svg>";
    a.insertBefore(s, a.firstChild);
  });
  var nums = [].slice.call(document.querySelectorAll("[data-count]"));
  if (!nums.length || !("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      var el = e.target, to = +el.getAttribute("data-count"), t0 = null;
      requestAnimationFrame(function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); });
    });
  }, { threshold: .5 });
  nums.forEach(function (n) { io.observe(n); });
})();

// ===== Arriving from a booking button: jump straight to the prices instead of scrolling the whole page =====
(function () {
  var book = location.hash === "#book" && document.getElementById("book");
  if (!book) return;
  var root = document.documentElement;
  root.style.scrollBehavior = "auto"; book.scrollIntoView();
  window.addEventListener("load", function () { book.scrollIntoView(); setTimeout(function () { root.style.scrollBehavior = ""; }, 200); });
})();


// ===== Section links: jump bar, copy-link buttons, FAQ deep links =====
(function () {
  var d = document, head = d.querySelector("header"), reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function url(id) { return "https://marinetriage.stream" + location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/") + "#" + id; }
  function link(id) {
    var b = d.createElement("button"); b.type = "button"; b.className = "seclink"; b.textContent = "Copy link to this section";
    b.addEventListener("click", function () {
      function done(m) { b.textContent = m; setTimeout(function () { b.textContent = "Copy link to this section"; }, 2400); }
      if (navigator.clipboard) navigator.clipboard.writeText(url(id)).then(function () { done("Link copied"); }, function () { done(url(id)); }); else done(url(id));
    });
    var p = d.createElement("p"); p.className = "seclink-row"; p.appendChild(b); return p;
  }
  var sits = [].slice.call(d.querySelectorAll("article.situation[id]"));
  sits.forEach(function (s) { var a = s.querySelector(".signs") || s.querySelector("h2"); if (a) a.parentNode.insertBefore(link(s.id), a.nextSibling); });
  [].forEach.call(d.querySelectorAll("details[id]"), function (el) { el.appendChild(link(el.id)); });
  function openHash() {
    var el = location.hash.length > 1 && d.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === "DETAILS") { el.open = true; setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 0); }
  }
  openHash(); window.addEventListener("hashchange", openHash);
  if (sits.length >= 4 && head) {
    var bar = d.createElement("nav"); bar.className = "jumpbar"; bar.setAttribute("aria-label", "Jump to a problem on this page");
    bar.innerHTML = "<span>Jump to</span>" + sits.map(function (s) { var h = s.querySelector("h2"); return '<a href="#' + s.id + '">' + (h ? h.textContent : s.id) + "</a>"; }).join("");
    var sec = sits[0].closest("section"); sec.parentNode.insertBefore(bar, sec);
    d.documentElement.classList.add("has-jumpbar");
    var pos = function () { bar.style.top = head.offsetHeight + "px"; };
    pos(); window.addEventListener("scroll", pos, { passive: true }); window.addEventListener("resize", pos); head.addEventListener("transitionend", pos, true);
    if ("IntersectionObserver" in window) {
      var links = bar.querySelectorAll("a");
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          [].forEach.call(links, function (a) {
            var on = a.getAttribute("href") === "#" + e.target.id; a.classList.toggle("on", on);
            if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - 90, behavior: reduce ? "auto" : "smooth" });
          });
        });
      }, { rootMargin: "-220px 0px -55% 0px" });
      sits.forEach(function (s) { io.observe(s); });
    }
  }
})();

// ===== Booking block: one copy, used under every problem section, [data-bookblock] and the cycle checker =====
(function () {
  var HTML = '<h3>Still not resolved? Book a session.</h3>' +
    '<div class="cta"><a class="btn gold" href="https://buy.stripe.com/00wdR2faFbJOemKer004800?prefilled_promo_code=WELCOME" target="_blank" rel="noopener">Emergency &middot; 30 min &middot; <s>$149</s>&nbsp;$99</a>' +
    '<a class="btn" href="https://buy.stripe.com/eVqbIUd2xg040vU5Uu04801?prefilled_promo_code=WELCOME" target="_blank" rel="noopener">Single &middot; 45 min &middot; <s>$99</s>&nbsp;$49</a></div>' +
    '<p><b>If I cannot deliver your session, you get a full refund or a new time.</b></p>' +
    '<p>Founding prices for my first 10 clients, code WELCOME.</p>' +
    '<p>Live video, paid by card through Stripe. <a href="/help#book">What happens in each session</a></p>' +
    '<p>After you pay, text <a href="sms:+14155000121">415-500-0121</a> or email <a href="mailto:help@marinetriage.stream">help@marinetriage.stream</a> with your name, time zone and what you are seeing.</p>' +
    '<p class="muted small">Guidance only; not veterinary care, and recovery cannot be guaranteed.</p>';
  window.MTSBook = function (host) {
    var b = document.createElement("div"); b.className = "bookblock"; b.innerHTML = HTML; host.insertBefore(b, host.querySelector(":scope > a.back"));
  };
  [].forEach.call(document.querySelectorAll("article.situation, [data-bookblock]"), function (el) { if (!/-(plan|staff|redesign|standards|newstore|training)$/.test(el.id)) window.MTSBook(el); });
})();
