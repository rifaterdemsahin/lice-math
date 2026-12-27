# 🪲 UK Lice Math (`lice-math`)

Interactive, mobile-responsive web app explaining the **epidemiology & probability math of head lice** for a **UK household with 2 kids (age 4 in nursery, age 10 in primary school) and 2 parents**—plus why lice return after treatment, how long they survive in a flat, myths vs. facts, and video-guided treatment steps.

## 🌐 Live App Links (Fly.io)

- **Main App (UK House Math):** [https://lice-math-uk.fly.dev/](https://lice-math-uk.fly.dev/)
- **Flat Survival (Off the Hair):** [https://lice-math-uk.fly.dev/flat-survival.html](https://lice-math-uk.fly.dev/flat-survival.html)
- **Head Lice Myths Busted:** [https://lice-math-uk.fly.dev/myths.html](https://lice-math-uk.fly.dev/myths.html)
- **How to Treat & Video Walkthroughs:** [https://lice-math-uk.fly.dev/treatment.html](https://lice-math-uk.fly.dev/treatment.html)
- **Fly.io Dashboard:** [https://fly.io/apps/lice-math-uk](https://fly.io/apps/lice-math-uk)
- **GitHub Repository:** [https://github.com/rifaterdemsahin/lice-math](https://github.com/rifaterdemsahin/lice-math)

---

## 🧮 The General Math (UK Household: 2 Kids + 2 Parents)

- **UK Baseline (NHS):** ~**1 in 3 children (33%)** aged 4–11 get head lice in a year. On any random school day, **2%–8.3%** of children carry live lice (point prevalence).
- **Combined 2-Kid Annual Probability:**
  $$P(\ge 1 \text{ kid infected}) = 1 - (1 - 0.30)(1 - 0.33) = 1 - 0.469 = \mathbf{53.1\%}$$
- **Any Random Day (at 5% point prevalence each):**
  $$1 - (1 - 0.05)^2 = \mathbf{9.8\%}$$
- **Household Secondary Spread (Once Inside):**
  - Sibling-to-sibling: **~50%**
  - Child-to-parent: **~25% per parent** → **43.8%** chance at least 1 parent catches it ($1 - 0.75^2$).

---

## 🔄 Why Do They Come Back After Treatment? (~25%–30% Recurrence)

1. **Missed Eggs / Nits Hatching on Days 7–10 (~60% of recurrences):** Most treatments kill crawling lice, not unhatched eggs. Skipping the Day 7 repeat (or Days 1, 5, 9, 13, 17 wet combing) lets newly hatched nymphs mature.
2. **Untreated Friends / "Ping-Pong" (~22%):** UK & NHS rules do **not** exclude children from school or nursery for head lice.
3. **Permethrin Resistance (~12%):** The NHS no longer recommends permethrin due to widespread UK resistance—use **4% dimeticone** or **wet combing**.
4. **Silent Household Carriers (~10%):** Itching can take **2–6 weeks** to start, so everyone in the house must be checked on the **same day**.

---

## 🚀 Run Locally

```bash
PORT=30388 node server.js
```

Open `http://localhost:30388` in Google Chrome.
