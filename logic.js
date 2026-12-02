/* Pure logic: targets, diet-chart generator, calendar export. No DOM access. */
(function (root) {
  const FOODS = typeof module !== 'undefined' && module.exports ? require('./foods.js') : root.FOODS;

  const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 };
  const DIET_LEVEL = { vegan: 0, veg: 1, egg: 2, nonveg: 3 };
  const MEAL_SETS = {
    3: [['b', 'Breakfast', 0.30], ['l', 'Lunch', 0.40], ['d', 'Dinner', 0.30]],
    4: [['b', 'Breakfast', 0.25], ['l', 'Lunch', 0.35], ['s', 'Evening snack', 0.10], ['d', 'Dinner', 0.30]],
    5: [['b', 'Breakfast', 0.22], ['s', 'Mid-morning snack', 0.08], ['l', 'Lunch', 0.32], ['s', 'Evening snack', 0.08], ['d', 'Dinner', 0.30]],
  };
  const MET = { 'Walking': 3.5, 'Brisk walk': 4.3, 'Running': 9.8, 'Cycling': 7.5, 'Yoga': 2.5, 'Strength training': 5,
    'HIIT': 8, 'Swimming': 6, 'Dance / Zumba': 5, 'Stretching': 2.3, 'Other': 4 };

  const round = (n, d = 0) => { const m = Math.pow(10, d); return Math.round(n * m) / m; };

  function bmr(p) {
    const base = 10 * p.weight + 6.25 * p.height - 5 * p.age; // Mifflin-St Jeor
    return p.sex === 'male' ? base + 5 : base - 161;
  }

  function targets(p) {
    if (!p || !p.weight || !p.height || !p.age) return null;
    const tdee = bmr(p) * (ACTIVITY[p.activity] || 1.375);
    const adj = { lose: -500, maintain: 0, gain: 300 }[p.goal] ?? 0;
    const floor = p.sex === 'male' ? 1500 : 1200;
    const kcal = Math.round(Math.max(floor, tdee + adj));
    const protein = Math.round(p.weight * (p.goal === 'maintain' ? 1.4 : 1.8));
    const fat = Math.round((kcal * 0.27) / 9);
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    const water = Math.round((p.weight * 35) / 50) * 50;
    const bmi = round(p.weight / Math.pow(p.height / 100, 2), 1);
    return { bmr: Math.round(bmr(p)), tdee: Math.round(tdee), kcal, protein, fat, carbs, water, bmi };
  }

  function exerciseKcal(type, mins, weightKg) {
    return Math.round((MET[type] || MET.Other) * (weightKg || 60) * (mins / 60));
  }

  const Cond = typeof module !== 'undefined' && module.exports ? require('./conditions.js') : root.Conditions;

  function eligible(f, prefs, rules) {
    rules = rules || Cond.rules(prefs);
    if (f.level > (DIET_LEVEL[prefs.diet] ?? 3)) return false;
    if (f.allergens.some((a) => (prefs.allergens || []).includes(a))) return false;
    if (rules.allergens && f.allergens.some((a) => rules.allergens.has(a))) return false;
    if (prefs.diabetic && f.hg) return false;
    if (rules.excludeHG && f.hg) return false;
    if (rules.exclude.has(f.name)) return false;
    const ex = (prefs.exclusions || '').toLowerCase().split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
    if (ex.some((d) => f.name.toLowerCase().includes(d))) return false;
    return true;
  }

  function weightedPick(cands, weightFn, rng) {
    const ws = cands.map(weightFn);
    const total = ws.reduce((a, b) => a + b, 0);
    let r = rng() * total;
    for (let i = 0; i < cands.length; i++) { r -= ws[i]; if (r <= 0) return cands[i]; }
    return cands[cands.length - 1];
  }

  function sumItems(items) {
    const t = { kcal: 0, p: 0, c: 0, f: 0 };
    for (const it of items) {
      const f = FOODS[it.id];
      t.kcal += f.kcal * it.mult; t.p += f.p * it.mult; t.c += f.c * it.mult; t.f += f.f * it.mult;
    }
    return { kcal: Math.round(t.kcal), p: round(t.p, 1), c: round(t.c, 1), f: round(t.f, 1) };
  }

  /** Generate a multi-day plan honouring prefs and health conditions; returns {days:[{meals:[{slot,label,items}]}], warnings:[]} */
  function generatePlan(profileTargets, prefs, opts = {}) {
    const rng = opts.rng || Math.random;
    const nDays = opts.days || 7;
    const set = MEAL_SETS[prefs.meals] || MEAL_SETS[4];
    const rules = Cond.rules(prefs);
    const pool = FOODS.filter((f) => eligible(f, prefs, rules) && !Cond.ADD_ONLY.includes(f.name));
    const warnings = [];
    const cuis = prefs.cuisines || [];
    const highProtein = prefs.highProtein && !rules.noHighProtein;
    const recent = []; // ids used in last 2 days
    const days = [];

    // fixed-portion add-ons required by health conditions (e.g. Brazil nuts for thyroid)
    const addOns = [];
    rules.add.forEach((name) => {
      const f = FOODS.find((x) => x.name === name);
      if (f && eligible(f, prefs, rules)) addOns.push(f); else warnings.push(`${name} could not be added because of your allergies or exclusions. Ask your doctor about alternatives.`);
    });

    const pick = (role, slot, exclude, anchor) => {
      let c = pool.filter((f) => f.role === role && f.slots.includes(slot) && !exclude.has(f.id));
      if (!c.length) c = pool.filter((f) => f.role === role && f.slots.includes(slot));
      if (!c.length) return null;
      return weightedPick(c, (f) => {
        let w = 1;
        if (cuis.length) w *= cuis.includes(f.cuisine) ? 5 : f.cuisine === 'Any' ? 1.2 : 0.25;
        if (anchor && anchor !== 'Any') w *= f.cuisine === anchor ? 4 : f.cuisine === 'Any' ? 1.5 : 0.3; // keep a meal in one cuisine
        if (recent.includes(f.id)) w *= 0.15;
        if (rules.boost.has(f.name)) w *= 2.5;
        if (highProtein) w *= 1 + (f.p * 4 / Math.max(f.kcal, 1)) * 3;
        return w;
      }, rng);
    };

    for (let d = 0; d < nDays; d++) {
      const usedToday = new Set();
      const meals = [];
      for (const [slot, label, share] of set) {
        const target = profileTargets.kcal * share;
        let base = [];
        if (slot === 'b') base = [pick('b', 'b', usedToday), pick('x', 'b', usedToday)];
        else if (slot === 's') {
          base = [pick('x', 's', usedToday)];
          if (target > 160) base.push(pick('x', 's', new Set([...usedToday, base[0] && base[0].id])));
        } else {
          const main = pick('p', slot, usedToday), anchor = main ? main.cuisine : null;
          base = [main, pick('c', slot, usedToday, anchor), pick('v', slot, usedToday, anchor)];
        }
        base = base.filter(Boolean);
        base.forEach((f) => usedToday.add(f.id));
        if (!base.length) { warnings.push(`No foods available for ${label}; relax your restrictions.`); continue; }
        meals.push({ slot, label, base, target });
      }
      // attach fixed add-ons to the first snack, else breakfast
      const host = meals.find((m) => m.slot === 's') || meals.find((m) => m.slot === 'b') || meals[0];
      const out = meals.map((m) => {
        const fixed = m === host ? addOns : [];
        const fixedKcal = fixed.reduce((a, f) => a + f.kcal, 0);
        const baseKcal = m.base.reduce((a, f) => a + f.kcal, 0);
        const avail = Math.max(m.target - fixedKcal, baseKcal * 0.5);
        const k = Math.min(2.5, Math.max(0.5, Math.round((avail / baseKcal) * 4) / 4));
        return { slot: m.slot, label: m.label, items: [...m.base.map((f) => ({ id: f.id, mult: k })), ...fixed.map((f) => ({ id: f.id, mult: 1, fixed: true }))] };
      });
      days.push({ meals: out });
      out.forEach((m) => m.items.forEach((i) => { if (!i.fixed) recent.push(i.id); }));
      while (recent.length > 24) recent.shift();
    }
    return { days, warnings: [...new Set(warnings)], generatedAt: Date.now() };
  }

  // ---------- ICS export (recurring daily/weekly events with alarms)
  const DAYCODE = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const pad = (n) => String(n).padStart(2, '0');
  const icsEsc = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  function makeICS(events, now = new Date()) {
    const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;
    const ymd = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wellness App//EN', 'CALSCALE:GREGORIAN'];
    events.forEach((e, i) => {
      const [h, m] = e.time.split(':').map(Number);
      const end = new Date(2000, 0, 1, h, m + (e.durationMin || 15));
      const days = e.days && e.days.length && e.days.length < 7 ? e.days.map((d) => DAYCODE[d]).join(',') : null;
      L.push('BEGIN:VEVENT', `UID:${stamp}-${i}-${Math.abs(hash(e.summary + e.time))}@wellness-app`, `DTSTAMP:${stamp}`,
        `DTSTART:${ymd}T${pad(h)}${pad(m)}00`, `DTEND:${ymd}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
        days ? `RRULE:FREQ=WEEKLY;BYDAY=${days}` : 'RRULE:FREQ=DAILY',
        `SUMMARY:${icsEsc(e.summary)}`, e.desc ? `DESCRIPTION:${icsEsc(e.desc)}` : 'DESCRIPTION:',
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(e.summary)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.join('\r\n');
  }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

  const api = { ACTIVITY, DIET_LEVEL, MEAL_SETS, MET, bmr, targets, exerciseKcal, eligible, sumItems, generatePlan, makeICS, round };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Logic = api;
})(typeof self !== 'undefined' ? self : this);
