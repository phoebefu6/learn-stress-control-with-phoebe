/* sc-live.js - the sleep bench and the breathing pacer for learn-stress-control-with-phoebe
 *
 * MODELLED, end to end. Malia is a constructed nurse-turned-operations-analyst on rotating
 * deadlines; no row here is a real person's sleep. The page runs Borbely's two-process model of
 * sleep regulation for 14 nights in the browser, one minute at a time.
 *
 * The model, in plain words:
 *   - Process S (sleep pressure) rises towards 1 while awake with time constant chi_w = 18.2 h
 *     and falls towards 0 while asleep with time constant chi_s = 4.2 h.
 *   - Process C (the circadian clock) moves an upper threshold H+ = 0.60 + 0.10 C(t) and a lower
 *     threshold H- = 0.17 + 0.10 C(t), with C(t) = sin(2 pi (t - alpha) / 24).
 *     These are the values Skeldon, Dijk and Derks (2014, PLoS ONE 9(8) e103877, Figure 1b) use
 *     for Daan, Beersma and Borbely (1984). alpha = 11.4 h is a calibration so the unforced model
 *     sleeps 23:00 to 07:23 (8.4 h).
 *   - In bed (between lights-out and the alarm) the model falls asleep once S reaches H+, and
 *     wakes once S falls to H- or the alarm goes, whichever is first. Out of bed it is awake.
 *   - Sleepiness threshold: 0.50, the lowest H+ of the day (the 5 a.m. sleep threshold). Workday
 *     hours (09:00 to 17:00, Monday to Friday) with S above it are counted.
 *   - Schedules (seeded, seed 20261012): four deadline weeknights push lights-out 30 to 90 minutes
 *     later on rungs 1-3; rungs 1-2 also vary the wake time by 30 minutes and the time in bed.
 * Anti-lever "sleep in 3 hours at the weekend": Saturday and Sunday alarms at 09:30, not 06:30.
 * Break button "one all-nighter on night 9": no bed window at all that night.
 * The Python reference (materials/sc_reference.py) reproduces every number to 0.01.
 */
(function (root) {
  "use strict";

  var P = {
    chw: 18.2, chs: 4.2, mu: 1.0, hup: 0.60, hlo: 0.17, a: 0.10, alpha: 11.4, seed: 20261012,
    workStart: 540, workEnd: 1020, warmBed: 1380, warmWake: 1883, nights: 14, breakNight: 9,
    recTol: 0.01
  };
  var RUNGS = [
    { id: 1, label: "Irregular 5.5 h weeknights" },
    { id: 2, label: "7 h weeknights" },
    { id: 3, label: "7 h with a fixed wake time" },
    { id: 4, label: "7.5 h, fixed wake, wind-down" }
  ];
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function ri(r, n) { return Math.floor(r() * n); }
  function circ(tm) { return Math.sin(2 * Math.PI * (tm / 60 - P.alpha) / 24); }
  function isFree(d) { var w = d % 7; return w === 4 || w === 5; }

  function draws() {
    var r = mulberry32(P.seed), spill = {}, order = [], d, k;
    while (order.length < 4) {
      d = ri(r, 14);
      if (isFree(d) || order.indexOf(d) >= 0) continue;
      order.push(d);
    }
    for (k = 0; k < order.length; k++) spill[order[k]] = [30, 60, 90][ri(r, 3)];
    var jw = [], jt = [];
    for (k = 0; k < 14; k++) jw.push(ri(r, 3));
    for (k = 0; k < 14; k++) jt.push(ri(r, 5));
    return { spill: spill, jw: jw, jt: jt };
  }

  function schedule(rung, anti) {
    var dr = draws(), out = [], d, bed, wk, wake, tib;
    for (d = 0; d < P.nights; d++) {
      var free = isFree(d);
      if (rung === 1 || rung === 2) {
        wake = 390 + [-30, 0, 30][dr.jw[d]];
        tib = (rung === 1 ? [270, 300, 330, 360, 390] : [390, 405, 420, 435, 450])[dr.jt[d]];
        if (free) { bed = rung === 1 ? 1530 : 1440; wk = 1890; }
        else { bed = wake + 1440 - tib; wk = wake + 1440; }
      } else if (rung === 3) { bed = 1410; wk = 1830; }
      else { bed = 1380; wk = 1830; }
      if (rung < 4 && dr.spill[d] !== undefined) bed += dr.spill[d];
      if (anti && free) wk = 1830 + 180;
      out.push([d * 1440 + bed, d * 1440 + wk]);
    }
    return out;
  }

  function simulate(rung, anti, brk) {
    var sch = schedule(rung, anti), d, k;
    if (brk) sch[P.breakNight] = null;
    var wins = [];
    for (d = -7; d < 0; d++) wins.push([d * 1440 + P.warmBed, d * 1440 + P.warmWake]);
    for (k = 0; k < sch.length; k++) if (sch[k] !== null) wins.push([sch[k][0], sch[k][1], k]);
    var ew = Math.exp(-1 / (60 * P.chw)), es = Math.exp(-1 / (60 * P.chs));
    var thr = P.hup - P.a;
    var t0 = -7 * 1440 + P.warmWake - 1440;
    var S = 0.2, asleep = false, woke = false, wi = 0, nights = [], cur = null;
    var over = [], s9 = [], trace = [], hupT = [], hloT = [], sleepT = [];
    for (k = 0; k < P.nights; k++) over.push(0);
    var tEnd = P.nights * 1440 + 1440;
    for (var t = t0; t < tEnd; t++) {
      while (wi < wins.length && t >= wins[wi][1]) { wi++; woke = false; }
      var inbed = wi < wins.length && wins[wi][0] <= t && t < wins[wi][1];
      var c = circ(t), hup = P.hup + P.a * c, hlo = P.hlo + P.a * c;
      var tracked = inbed && wins[wi].length === 3;
      if (tracked && cur === null) cur = { night: wins[wi][2], lo: t, wk: wins[wi][1], bedS: S, on: -1, off: -1, sl: 0 };
      if (inbed) {
        if (!asleep && !woke && S >= hup) {
          asleep = true;
          if (cur !== null && cur.on < 0) cur.on = t;
        }
        if (asleep && S <= hlo) {
          asleep = false; woke = true;
          if (cur !== null) cur.off = t;
        }
      } else {
        asleep = false;
        if (cur !== null) {
          if (cur.off < 0) cur.off = t;
          nights.push(cur); cur = null;
        }
      }
      if (asleep) { S = S * es; if (cur !== null) cur.sl += 1; }
      else S = P.mu + (S - P.mu) * ew;
      if (t >= 0) {
        d = Math.floor(t / 1440); var m = t % 1440;
        if (d < P.nights && d % 7 < 5 && m >= P.workStart && m < P.workEnd && S > thr) over[d] += 1;
        if (m === 540 && d <= P.nights) s9.push(S);
        if (t % 30 === 0 && d < P.nights) { trace.push(S); hupT.push(hup); hloT.push(hlo); sleepT.push(asleep ? 1 : 0); }
      }
    }
    return { nights: nights, over: over, s9: s9, trace: trace, hupT: hupT, hloT: hloT, sleepT: sleepT };
  }

  function mid(n) { var x = (n.on + n.off) / 2 - 720; return ((x % 1440) + 1440) % 1440; }

  function summarise(rung, anti, brk) {
    var r = simulate(rung, !!anti, !!brk), ns = r.nights, i;
    var work = [], free = [], lat = [], bs = 0, sl = 0, ov = 0;
    for (i = 0; i < ns.length; i++) {
      var n = ns[i];
      if (n.on >= 0) { (isFree(n.night) ? free : work).push(n); lat.push(n.on - n.lo); }
      bs += n.bedS; sl += n.sl;
    }
    var mf = 0, mw = 0;
    for (i = 0; i < free.length; i++) mf += mid(free[i]);
    for (i = 0; i < work.length; i++) mw += mid(work[i]);
    for (i = 0; i < r.over.length; i++) ov += r.over[i];
    var delayed = 0, delayMin = 0;
    for (i = 0; i < lat.length; i++) { if (lat[i] > 0) delayed++; delayMin += lat[i]; }
    var out = {
      rung: rung, anti: !!anti, brk: !!brk,
      overH: ov / 60,
      overByDay: r.over.map(function (v) { return v / 60; }),
      mondayH: r.over[7] / 60,
      bedS: bs / ns.length,
      sleepH: sl / 60 / P.nights,
      sjlH: (mf / free.length - mw / work.length) / 60,
      delayed: delayed,
      delayMin: delayMin
    };
    if (brk) {
      var base = simulate(rung, !!anti, false).s9, b = P.breakNight, rec = null;
      for (var k = 1; k < P.nights - b; k++) {
        if (Math.abs(r.s9[b + 1 + k] - base[b + 1 + k]) < P.recTol) { rec = k; break; }
      }
      out.recoveryNights = rec;
      out.dayAfterH = r.over[b + 1] / 60;
    }
    out._sim = r;
    return out;
  }

  function freeRun() {
    var ew = Math.exp(-1 / (60 * P.chw)), es = Math.exp(-1 / (60 * P.chs));
    var S = 0.5, asleep = false, ons = [], wks = [];
    for (var t = 0; t < 40 * 1440; t++) {
      var c = circ(t);
      if (asleep) { S = S * es; if (S <= P.hlo + P.a * c) { asleep = false; wks.push(t); } }
      else { S = P.mu + (S - P.mu) * ew; if (S >= P.hup + P.a * c) { asleep = true; ons.push(t); } }
    }
    var on = ons[ons.length - 2], wk = null;
    for (var i = 0; i < wks.length; i++) if (wks[i] > on) { wk = wks[i]; break; }
    return { onsetMin: on % 1440, wakeMin: wk % 1440, sleepH: (wk - on) / 60 };
  }

  function rnd(x) {
    if (typeof x === "number") return Math.round(x * 10000) / 10000;
    if (Array.isArray(x)) return x.map(rnd);
    if (x && typeof x === "object") { var o = {}; for (var k in x) if (k.charAt(0) !== "_") o[k] = rnd(x[k]); return o; }
    return x;
  }

  function canon() {
    var out = { freeRun: freeRun(), threshold: P.hup - P.a, runs: [] };
    [false, true].forEach(function (anti) {
      [false, true].forEach(function (brk) {
        RUNGS.forEach(function (g) { out.runs.push(summarise(g.id, anti, brk)); });
      });
    });
    return rnd(out);
  }

  /* ------------------------------------------------------------------ UI (browser only) */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function f2(x) { return x.toFixed(2); }
  function f1(x) { return x.toFixed(1); }
  function hhmm(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return (m < 600 ? "0" : "") + Math.floor(m / 60) + ":" + (m % 60 < 10 ? "0" : "") + (m % 60); }

  var rootEl, els = {}, state = { rung: 1, anti: false, brk: false };

  function traceChart(s) {
    var r = s._sim, n = r.trace.length, W = 880, H = 250, x0 = 46, x1 = 864, y0 = 16, ph = 170;
    function X(i) { return x0 + (x1 - x0) * i / n; }
    function Y(v) { return y0 + ph - ph * v; }
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Sleep pressure S across 14 days, with the upper and lower circadian thresholds, the 0.50 sleepiness line, sleep shaded and workday hours marked">';
    var d, i;
    for (d = 0; d < 14; d++) {
      if (d % 7 < 5) {
        var wx = X(d * 48 + 18), ww = X(d * 48 + 34) - wx;
        out += '<rect class="sc-work" x="' + wx.toFixed(1) + '" y="' + y0 + '" width="' + ww.toFixed(1) + '" height="' + ph + '"/>';
      }
    }
    for (i = 0; i < n; i++) if (r.sleepT[i]) out += '<rect class="sc-sleep" x="' + X(i).toFixed(1) + '" y="' + y0 + '" width="' + ((x1 - x0) / n + 0.3).toFixed(2) + '" height="' + ph + '"/>';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      out += '<line class="sc-grid" x1="' + x0 + '" y1="' + Y(v).toFixed(1) + '" x2="' + x1 + '" y2="' + Y(v).toFixed(1) + '"/>';
      out += '<text class="sc-tick" x="' + (x0 - 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end">' + v.toFixed(2) + '</text>';
    });
    function path(arr, cls) {
      var dd = "";
      for (var j = 0; j < arr.length; j++) dd += (j ? " L" : "M") + X(j).toFixed(1) + " " + Y(arr[j]).toFixed(1);
      return '<path class="' + cls + '" d="' + dd + '"/>';
    }
    out += path(r.hupT, "sc-hup") + path(r.hloT, "sc-hlo");
    out += '<line class="sc-thr" x1="' + x0 + '" y1="' + Y(0.5).toFixed(1) + '" x2="' + x1 + '" y2="' + Y(0.5).toFixed(1) + '"/>';
    out += path(r.trace, "sc-s");
    for (d = 0; d < 14; d++) out += '<text class="sc-tick" x="' + X(d * 48 + 24).toFixed(1) + '" y="' + (y0 + ph + 18) + '" text-anchor="middle">' + DAYS[d % 7] + '</text>';
    out += '<text class="sc-tick" x="' + X(7 * 48 + 24).toFixed(1) + '" y="' + (y0 + ph + 36) + '" text-anchor="middle">week 2</text>';
    out += '<text class="sc-tick" x="' + X(24).toFixed(1) + '" y="' + (y0 + ph + 36) + '" text-anchor="middle">week 1</text>';
    return out + '</svg>';
  }

  function barsChart(s, ref) {
    var W = 880, H = 196, x0 = 46, y0 = 14, ph = 120, maxH = 8, pitch = 81.8, bw = 30, i, k = 0;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Hours of each workday with sleep pressure above the 0.50 line, for the ten workdays, against rung 4 as a hairline">';
    out += '<line class="sc-grid" x1="' + x0 + '" y1="' + (y0 + ph) + '" x2="864" y2="' + (y0 + ph) + '"/>';
    [0, 2, 4, 6, 8].forEach(function (v) {
      var y = y0 + ph - ph * v / maxH;
      out += '<text class="sc-tick" x="' + (x0 - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + v + ' h</text>';
    });
    for (i = 0; i < 14; i++) {
      if (i % 7 >= 5) continue;
      var v = s.overByDay[i], bh = ph * Math.min(v, maxH) / maxH, x = x0 + 22 + k * pitch;
      out += '<rect class="sc-bar' + (state.brk && i === P.breakNight + 1 ? " is-brk" : "") + '" x="' + x.toFixed(1) + '" y="' + (y0 + ph - bh).toFixed(1) + '" width="' + bw + '" height="' + Math.max(bh, 0.8).toFixed(1) + '" rx="3"/>';
      out += '<text class="sc-val" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y0 + ph - bh - 5).toFixed(1) + '" text-anchor="middle">' + f1(v) + '</text>';
      out += '<text class="sc-tick" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y0 + ph + 18) + '" text-anchor="middle">' + DAYS[i % 7] + (i >= 7 ? " 2" : " 1") + '</text>';
      k++;
    }
    out += '<text class="sc-tick" x="' + ((x0 + 864) / 2) + '" y="' + (y0 + ph + 44) + '" text-anchor="middle">hours between 09:00 and 17:00 with sleep pressure above 0.50, workday by workday</text>';
    return out + '</svg>';
  }

  function render() {
    var s = summarise(state.rung, state.anti, state.brk), ref = summarise(state.rung, false, false);
    els.rungs.forEach(function (l, i) { l.classList.toggle("is-on", i + 1 === state.rung); l.querySelector("input").checked = i + 1 === state.rung; });
    els.anti.classList.toggle("is-on", state.anti); els.brk.classList.toggle("is-on", state.brk);
    var g = RUNGS[state.rung - 1], v, cls;
    if (state.anti || state.brk) {
      v = "Modelled, rung " + state.rung + ". ";
      if (state.anti) v += "Sleeping in to 09:30 at the weekend: Monday of week 2 above the line " + f2(ref.mondayH) + " h → " + f2(s.mondayH) + " h, social jet lag " + f2(ref.sjlH) + " h → " + f2(s.sjlH) + " h, sleep " + f2(ref.sleepH) + " → " + f2(s.sleepH) + " h a night. ";
      if (state.brk) v += "One all-nighter on night 9: the next workday spends " + f2(s.dayAfterH) + " h of its 8 above the line, and " + s.recoveryNights + " recovery nights pass before the morning pressure is back within 0.01 of the run without it. ";
      v += "Workday hours above the line: " + f2(ref.overH) + " → " + f2(s.overH) + ".";
      cls = "is-bad";
    } else {
      v = "Modelled. Rung " + state.rung + ", " + g.label.toLowerCase() + ": " + f2(s.overH) + " workday hours above the sleepiness line in two weeks, " + f2(s.sleepH) + " h of sleep a night, social jet lag " + f2(s.sjlH) + " h.";
      cls = s.overH > 0.005 ? "is-ok" : "is-good";
    }
    els.verdict.className = "mb-verdict " + cls; els.verdict.textContent = v;
    function metric(label, val, unit) {
      return '<div class="mb-metric"><span class="mb-mkind is-heuristic">modelled</span><span class="mb-mlabel">' + esc(label) + '</span><span class="mb-mvalue">' + esc(val) + '</span><span class="mb-munit">' + esc(unit) + '</span></div>';
    }
    els.metrics.innerHTML =
      metric("Workday hours above the line", f2(s.overH) + " h", "of 80 workday hours, S above 0.50") +
      metric("Monday, week 2", f2(s.mondayH) + " h", "of its 8 workday hours above the line") +
      metric("Mean bedtime pressure", s.bedS.toFixed(3), "S at lights-out, 14 nights") +
      metric("Sleep per night", f2(s.sleepH) + " h", "mean over 14 nights; unforced model 8.38 h") +
      metric("Social jet lag", f2(s.sjlH) + " h", "mid-sleep, free days minus work days") +
      metric("Recovery nights", state.brk ? String(s.recoveryNights) : "none needed", state.brk ? "after the all-nighter, to within 0.01" : "turn on the all-nighter to test");
    els.chart1.innerHTML = traceChart(s);
    els.chart2.innerHTML = barsChart(s, ref);
  }

  function buildUI() {
    rootEl.innerHTML = "";
    var panel = document.createElement("div"); panel.className = "mb-presets"; els.rungs = [];
    var notes = [
      "Lights-out drifts between about midnight and 2 a.m. on work nights, alarm 06:00 to 07:00; Friday and Saturday 01:30 to 07:30.",
      "About 7 h in bed on work nights, alarm still moving by half an hour; free nights midnight to 07:30.",
      "Lights-out 23:30, alarm 06:30, every day of the week. Deadline nights still push lights-out later.",
      "Lights-out 23:00, alarm 06:30, every day; a fixed stop time for work and screens keeps deadline nights on time."
    ];
    RUNGS.forEach(function (g, i) {
      var l = document.createElement("label"); l.className = "mb-preset";
      l.innerHTML = '<input type="radio" name="sc-rung" value="' + g.id + '"><span class="mb-pname">' + g.id + " · " + esc(g.label) + '</span><span class="mb-pnote">' + esc(notes[i]) + "</span>";
      l.querySelector("input").addEventListener("change", function () { state.rung = g.id; render(); });
      panel.appendChild(l); els.rungs.push(l);
    });
    rootEl.appendChild(panel);
    var toggles = document.createElement("div"); toggles.className = "mb-presets";
    function tog(id, name, note, key) {
      var l = document.createElement("label"); l.className = "mb-preset is-anti";
      l.innerHTML = '<input type="checkbox" id="' + id + '"><span class="mb-pname">' + esc(name) + '</span><span class="mb-pnote">' + esc(note) + "</span>";
      l.querySelector("input").addEventListener("change", function (e) { state[key] = e.target.checked; render(); });
      toggles.appendChild(l); return l;
    }
    els.anti = tog("sc-anti", "Sleep in 3 hours at the weekend (anti-lever)", "Saturday and Sunday alarms move from 06:30 to 09:30 to catch up.", "anti");
    els.brk = tog("sc-brk", "One all-nighter on night 9 (break)", "No sleep at all on the Wednesday night of week 2, then back to the schedule.", "brk");
    rootEl.appendChild(toggles);
    els.verdict = document.createElement("p"); rootEl.appendChild(els.verdict);
    els.metrics = document.createElement("div"); els.metrics.className = "mb-metrics"; rootEl.appendChild(els.metrics);
    var c1 = document.createElement("div"); c1.className = "ab-card";
    c1.innerHTML = '<h4>Malia\'s sleep pressure, 14 days <span class="mb-mkind is-heuristic">modelled</span></h4>';
    els.chart1 = document.createElement("div"); els.chart1.className = "sc-stage"; c1.appendChild(els.chart1);
    var key = document.createElement("p"); key.className = "sc-key";
    key.innerHTML = '<span class="sc-k sc-k-s"></span> sleep pressure S &nbsp; <span class="sc-k sc-k-h"></span> sleep threshold H+ and wake threshold H- (they move with the clock) &nbsp; <span class="sc-k sc-k-t"></span> the 0.50 line &nbsp; <span class="sc-k sc-k-z"></span> asleep &nbsp; <span class="sc-k sc-k-w"></span> 09:00 to 17:00 on workdays';
    c1.appendChild(key);
    var c2 = document.createElement("div"); c2.className = "ab-card";
    c2.innerHTML = '<h4>Workday hours above the line <span class="mb-mkind is-heuristic">modelled</span></h4>';
    els.chart2 = document.createElement("div"); els.chart2.className = "sc-stage"; c2.appendChild(els.chart2);
    rootEl.appendChild(c1); rootEl.appendChild(c2);
    var fr = freeRun();
    var hint = document.createElement("p"); hint.className = "mb-hint";
    hint.textContent = "Modelled, not measured, and not medical advice: Malia is constructed, and the schedules are seeded draws (seed " + P.seed + "), the same on every visit. " +
      "Two-process model (Borbely 1982; Daan, Beersma and Borbely 1984) with the parameters Skeldon, Dijk and Derks (2014) give for Daan's fit: rise time constant 18.2 h awake, fall 4.2 h asleep, thresholds 0.60 and 0.17 moved by a 24 h sine of amplitude 0.10. " +
      "The clock's phase is a calibration: left alone, the model sleeps " + hhmm(fr.onsetMin) + " to " + hhmm(fr.wakeMin) + " (" + f2(fr.sleepH) + " h). " +
      "The model has no light, no stress hormones and no slow build-up of debt across weeks; the Python reference in the repository reproduces every number to 0.01.";
    rootEl.appendChild(hint);
    render();
  }

  /* ------------------------------------------------------------------ the breathing pacer */
  var PATTERNS = {
    sigh: { name: "Cyclic sighing", phases: [["Inhale through the nose", 2.5, "in"], ["Top-up inhale", 1.0, "top"], ["Long, slow exhale", 6.5, "out"]] },
    box: { name: "Box breathing", phases: [["Inhale", 4, "in"], ["Hold, lungs full", 4, "holdin"], ["Exhale", 4, "out"], ["Hold, lungs empty", 4, "holdout"]] },
    natural: { name: "Natural breathing", phases: [] }
  };
  var LOGKEY = "lwp-stress-control:pacer-log";
  var pz = { pat: "sigh", running: false, t0: 0, raf: 0, dur: 300 };

  function cycleLen(p) { var s = 0; p.phases.forEach(function (x) { s += x[1]; }); return s; }
  function readLog() { try { var v = JSON.parse(localStorage.getItem(LOGKEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function writeLog(v) { try { localStorage.setItem(LOGKEY, JSON.stringify(v)); return true; } catch (e) { return false; } }

  function pacerUI(el) {
    el.innerHTML = "";
    var top = document.createElement("div"); top.className = "mb-presets";
    var btns = {};
    Object.keys(PATTERNS).forEach(function (k) {
      var p = PATTERNS[k], l = document.createElement("label"); l.className = "mb-preset";
      var note = k === "natural" ? "No pacing: breathe as you are, for the same five minutes." :
        p.phases.map(function (x) { return x[0].toLowerCase() + " " + x[1] + " s"; }).join(", ") + ": " + f1(60 / cycleLen(p)) + " breaths a minute.";
      l.innerHTML = '<input type="radio" name="sc-pat" value="' + k + '"><span class="mb-pname">' + esc(p.name) + '</span><span class="mb-pnote">' + esc(note) + '</span>';
      l.querySelector("input").addEventListener("change", function () { stop(); pz.pat = k; paint(0); mark(); });
      top.appendChild(l); btns[k] = l;
    });
    el.appendChild(top);
    function mark() { Object.keys(btns).forEach(function (k) { btns[k].classList.toggle("is-on", k === pz.pat); btns[k].querySelector("input").checked = k === pz.pat; }); }
    var stage = document.createElement("div"); stage.className = "sc-pstage";
    stage.innerHTML = '<svg viewBox="0 0 240 240" role="img" aria-label="A circle that grows as you breathe in and shrinks as you breathe out"><circle class="sc-pring" cx="120" cy="120" r="104"/><circle class="sc-pball" cx="120" cy="120" r="40"/></svg>' +
      '<div class="sc-pread"><p class="sc-pphase" aria-live="polite">Pick a pattern, then start</p><p class="sc-pclock">5:00</p><p class="sc-pcount"></p></div>';
    el.appendChild(stage);
    var ball = stage.querySelector(".sc-pball"), phaseEl = stage.querySelector(".sc-pphase"), clockEl = stage.querySelector(".sc-pclock"), countEl = stage.querySelector(".sc-pcount");
    var row = document.createElement("div"); row.className = "sc-prow";
    row.innerHTML = '<button class="btn primary" type="button" data-act="go">Start 5 minutes</button><button class="btn" type="button" data-act="stop">Stop</button>';
    el.appendChild(row);
    var reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    function paint(el2) {
      var p = PATTERNS[pz.pat], left = Math.max(0, pz.dur - el2);
      clockEl.textContent = Math.floor(left / 60) + ":" + (Math.floor(left % 60) < 10 ? "0" : "") + Math.floor(left % 60);
      if (!p.phases.length) {
        ball.setAttribute("r", "64");
        phaseEl.textContent = pz.running ? "Breathe as you are. Notice it; do not steer it." : "Natural breathing: a timer only";
        countEl.textContent = "";
        return;
      }
      var L = cycleLen(p), x = el2 % L, acc = 0, i, ph = p.phases[0], fr = 0;
      for (i = 0; i < p.phases.length; i++) { if (x < acc + p.phases[i][1]) { ph = p.phases[i]; fr = (x - acc) / p.phases[i][1]; break; } acc += p.phases[i][1]; }
      var r = 40;
      if (ph[2] === "in") r = 40 + (pz.pat === "sigh" ? 46 : 56) * fr;
      else if (ph[2] === "top") r = 86 + 10 * fr;
      else if (ph[2] === "holdin") r = 96;
      else if (ph[2] === "out") r = (pz.pat === "sigh" ? 96 : 96) - 56 * fr;
      else r = 40;
      ball.setAttribute("r", reduce ? "64" : r.toFixed(1));
      phaseEl.textContent = pz.running ? ph[0] + " · " + Math.ceil(ph[1] - fr * ph[1]) : p.name + ": " + f1(60 / L) + " breaths a minute";
      countEl.textContent = pz.running ? "breath " + (Math.floor(el2 / L) + 1) + " of " + Math.floor(pz.dur / L) : "";
    }
    function tick() {
      if (!pz.running) return;
      var e = (performance.now() - pz.t0) / 1000;
      if (e >= pz.dur) { stop(); phaseEl.textContent = "Done. Five minutes."; return; }
      paint(e); pz.raf = requestAnimationFrame(tick);
    }
    function stop() { pz.running = false; if (pz.raf) cancelAnimationFrame(pz.raf); pz.raf = 0; }
    row.querySelector('[data-act="go"]').addEventListener("click", function () { stop(); pz.running = true; pz.t0 = performance.now(); tick(); });
    row.querySelector('[data-act="stop"]').addEventListener("click", function () { stop(); paint(0); phaseEl.textContent = "Stopped"; });

    var log = document.createElement("div"); log.className = "ab-card sc-plog";
    var opts = '<option value="">-</option>';
    for (var k = 1; k <= 10; k++) opts += '<option value="' + k + '">' + k + '</option>';
    log.innerHTML = '<h4>Optional: your own before and after <span class="mb-mkind is-measured">yours, stays in this browser</span></h4>' +
      '<div class="sc-prate"><label>How tense, before (1 calm to 10 very tense) <select data-k="before">' + opts + '</select></label>' +
      '<label>After <select data-k="after">' + opts + '</select></label>' +
      '<button class="btn" type="button" data-act="save">Save to this browser</button><button class="btn" type="button" data-act="clear">Clear my log</button></div>' +
      '<p class="mb-hint">Saved only in this browser\'s local storage; nothing is sent anywhere. The page does not score or interpret these numbers: a rating you give yourself after a practice you chose has no control group and carries your expectations, so it is a diary, not evidence. Not medical advice.</p>' +
      '<div class="sc-plist"></div>';
    el.appendChild(log);
    var list = log.querySelector(".sc-plist");
    function showLog() {
      var v = readLog();
      if (!v.length) { list.innerHTML = '<p class="mb-hint">No entries yet.</p>'; return; }
      list.innerHTML = '<table class="clean sc-ptab"><tr><th>When</th><th>Pattern</th><th>Before</th><th>After</th></tr>' +
        v.slice(-8).reverse().map(function (x) { return "<tr><td>" + esc(x.when) + "</td><td>" + esc(x.pattern) + "</td><td>" + esc(x.before) + "</td><td>" + esc(x.after) + "</td></tr>"; }).join("") + "</table>";
    }
    log.querySelector('[data-act="save"]').addEventListener("click", function () {
      var b = log.querySelector('[data-k="before"]').value, a = log.querySelector('[data-k="after"]').value;
      if (!b && !a) return;
      var v = readLog(), d = new Date();
      function p2(n) { return (n < 10 ? "0" : "") + n; }
      v.push({ when: d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()) + " " + p2(d.getHours()) + ":" + p2(d.getMinutes()), pattern: PATTERNS[pz.pat].name, before: b || "-", after: a || "-" });
      if (!writeLog(v)) list.innerHTML = '<p class="mb-hint">This browser is not allowing local storage, so nothing was saved.</p>';
      else showLog();
    });
    log.querySelector('[data-act="clear"]').addEventListener("click", function () { writeLog([]); showLog(); });
    mark(); paint(0); showLog();
  }

  function init() {
    rootEl = document.getElementById("sleep-bench");
    if (rootEl) {
      buildUI();
      root.SC_LIVE = {
        set: function (rung, anti, brk) {
          state.rung = rung; state.anti = !!anti; state.brk = !!brk;
          var a = document.getElementById("sc-anti"), b = document.getElementById("sc-brk"); if (a) a.checked = state.anti; if (b) b.checked = state.brk; render();
        },
        state: state
      };
    }
    var pe = document.getElementById("sc-pacer");
    if (pe) pacerUI(pe);
  }

  var api = { P: P, RUNGS: RUNGS, schedule: schedule, simulate: simulate, summarise: summarise, freeRun: freeRun, canon: canon };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SC_ENGINE = api;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})(typeof window !== "undefined" ? window : this);
