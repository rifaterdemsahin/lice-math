(function () {
  const STRATEGIES = {
    permethrin: {
      name: 'Single Permethrin Wash (No Repeat)',
      returnPct: 50,
      breakdown:
        '<strong>Why ~50% return chance?</strong> Widespread UK pyrethroid resistance leaves surviving lice (~20%), plus unhatched eggs hatch on Days 7–10 (~25%), plus school re-exposure (~5–10%). Not recommended by the NHS.',
    },
    dimeticone1: {
      name: 'Single 4% Dimeticone (No Day 7 Repeat)',
      returnPct: 28,
      breakdown:
        '<strong>Why ~28% return chance?</strong> 4% dimeticone physically suffocates live lice effectively, but a single dose misses ~20–25% of unhatched nits that emerge on Days 7–10, plus ~5% school/household re-exposure.',
    },
    dimeticone2: {
      name: '4% Dimeticone + Day 7 Repeat + Family Check',
      returnPct: 7,
      breakdown:
        '<strong>Why only ~7% return chance?</strong> The Day 7 repeat kills newly hatched nymphs before they lay eggs, and same-day family checks stop silent carriers. Remaining ~7% risk is mainly fresh ping-pong from untreated school/nursery friends.',
    },
    wetcomb: {
      name: 'NHS Wet Combing (Days 1, 5, 9, 13, 17) + Family Check',
      returnPct: 8,
      breakdown:
        '<strong>Why ~8% return chance?</strong> Combing every 4 days catches every wave of hatching nymphs without chemicals. Remaining ~8% risk comes from missed combing sections or fresh school/nursery friend contact.',
    },
  };

  const PRESETS = {
    nhs: {
      kid1Annual: 35,
      kid2Annual: 38,
      pointPrev: 5.5,
      kid1Friends: 5,
      kid2Friends: 6,
      sibling: 60,
      mum: 35,
      dad: 15,
    },
    spike: {
      kid1Annual: 45,
      kid2Annual: 49,
      pointPrev: 8.5,
      kid1Friends: 6,
      kid2Friends: 7,
      sibling: 68,
      mum: 42,
      dad: 20,
    },
    sleepover: {
      kid1Annual: 48,
      kid2Annual: 54,
      pointPrev: 9,
      kid1Friends: 8,
      kid2Friends: 10,
      sibling: 75,
      mum: 48,
      dad: 22,
    },
  };

  let activeStrategy = 'dimeticone1';

  const els = {
    kid1Annual: document.getElementById('slider-kid1-annual'),
    kid2Annual: document.getElementById('slider-kid2-annual'),
    pointPrev: document.getElementById('slider-point-prev'),
    kid1Friends: document.getElementById('slider-kid1-friends'),
    kid2Friends: document.getElementById('slider-kid2-friends'),
    sibling: document.getElementById('slider-sibling'),
    mum: document.getElementById('slider-mum'),
    dad: document.getElementById('slider-dad'),
  };

  function pct(val) {
    return `${val.toFixed(1)}%`;
  }

  function update() {
    const p1 = parseFloat(els.kid1Annual.value) / 100;
    const p2 = parseFloat(els.kid2Annual.value) / 100;
    const pointPrev = parseFloat(els.pointPrev.value) / 100;
    const f1 = parseInt(els.kid1Friends.value, 10);
    const f2 = parseInt(els.kid2Friends.value, 10);
    const sibSpread = parseFloat(els.sibling.value) / 100;
    const mumSpread = parseFloat(els.mum.value) / 100;
    const dadSpread = parseFloat(els.dad.value) / 100;

    // Labels
    document.getElementById('lbl-kid1-annual').textContent = `${Math.round(p1 * 100)}%`;
    document.getElementById('lbl-kid2-annual').textContent = `${Math.round(p2 * 100)}%`;
    document.getElementById('lbl-point-prev').textContent = `${(pointPrev * 100).toFixed(1).replace(/\.0$/, '')}%`;
    document.getElementById('lbl-kid1-friends').textContent = f1;
    document.getElementById('lbl-kid2-friends').textContent = f2;
    document.getElementById('lbl-sibling').textContent = `${Math.round(sibSpread * 100)}%`;
    document.getElementById('lbl-mum').textContent = `${Math.round(mumSpread * 100)}%`;
    document.getElementById('lbl-dad').textContent = `${Math.round(dadSpread * 100)}%`;

    // Combined house probabilities
    const pHouseAnnual = 1 - (1 - p1) * (1 - p2);
    const pHouseDaily = 1 - Math.pow(1 - pointPrev, 2);
    const pAtLeastOneParentCond = 1 - (1 - mumSpread) * (1 - dadSpread);
    const pMumAnnual = pHouseAnnual * mumSpread;
    const pDadAnnual = pHouseAnnual * dadSpread;

    // Friend-network term probability: 1 - (1 - termFriendPrev * contactTransfer)^friends
    // Using effective term exposure ~ 2.4 * pointPrev with 50% transfer across repeated head-to-head play
    const perFriendTermRisk = Math.min(0.45, pointPrev * 2.4);
    const kid1FriendTerm = 1 - Math.pow(1 - perFriendTermRisk, f1);
    const kid2FriendTerm = 1 - Math.pow(1 - perFriendTermRisk, f2);

    // KPI cards
    document.getElementById('kpi-annual-house').textContent = pct(pHouseAnnual * 100);
    document.getElementById('kpi-daily-house').textContent = pct(pHouseDaily * 100);
    document.getElementById('kpi-parent-risk').textContent = pct(pAtLeastOneParentCond * 100);

    // Member cards
    document.getElementById('val-kid1-annual').textContent = `${Math.round(p1 * 100)}%`;
    document.getElementById('val-kid1-friends').textContent = f1;
    document.getElementById('val-kid1-friend-risk').textContent = pct(kid1FriendTerm * 100);

    document.getElementById('val-kid2-annual').textContent = `${Math.round(p2 * 100)}%`;
    document.getElementById('val-kid2-friends').textContent = f2;
    document.getElementById('val-kid2-friend-risk').textContent = pct(kid2FriendTerm * 100);

    document.getElementById('val-p1-cond').textContent = `${Math.round(mumSpread * 100)}%`;
    document.getElementById('val-p1-annual').textContent = pct(pMumAnnual * 100);
    document.getElementById('val-p2-cond').textContent = `${Math.round(dadSpread * 100)}%`;
    document.getElementById('val-p2-annual').textContent = pct(pDadAnnual * 100);

    // Formula box
    document.getElementById('formula-house-calc').innerHTML =
      `1 &minus; (${(1 - p1).toFixed(2)} &times; ${(1 - p2).toFixed(2)}) = <strong>${pct(pHouseAnnual * 100)}</strong>`;
    document.getElementById('formula-sibling').innerHTML =
      `<strong>${Math.round(sibSpread * 100)}%</strong> (shared sofas, cuddles, long-hair play, pillows)`;
    document.getElementById('formula-parent-calc').innerHTML =
      `1 &minus; (${(1 - mumSpread).toFixed(2)} &times; ${(1 - dadSpread).toFixed(2)}) = <strong>${pct(pAtLeastOneParentCond * 100)}</strong>`;

    const expectedIntros = p1 + p2;
    const monthsBetween = expectedIntros > 0 ? Math.round(12 / expectedIntros) : 99;
    document.getElementById('formula-expected').innerHTML =
      `<strong>${expectedIntros.toFixed(2)}</strong> introductions/year (~1 every ${monthsBetween} months)`;

    // Treatment strategy
    const strat = STRATEGIES[activeStrategy];
    document.getElementById('kpi-return-risk').textContent = `${strat.returnPct.toFixed(1)}%`;
    document.getElementById('kpi-return-sub').textContent = strat.name;
    document.getElementById('strategy-detail').innerHTML = strat.breakdown;
  }

  Object.values(els).forEach((el) => el.addEventListener('input', update));

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = PRESETS[btn.dataset.preset];
      els.kid1Annual.value = p.kid1Annual;
      els.kid2Annual.value = p.kid2Annual;
      els.pointPrev.value = p.pointPrev;
      els.kid1Friends.value = p.kid1Friends;
      els.kid2Friends.value = p.kid2Friends;
      els.sibling.value = p.sibling;
      els.mum.value = p.mum;
      els.dad.value = p.dad;
      update();
    });
  });

  document.querySelectorAll('.strategy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.strategy-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeStrategy = btn.dataset.strategy;
      update();
    });
  });

  update();
})();
