# 🪲 UK Lice Math (`lice-math`)

Interactive, mobile-responsive web app explaining the **epidemiology & probability math of head lice** for a **UK household with 2 kids (age 4 in nursery, age 10 in primary school) and 2 parents**—plus why lice return after treatment, how long they survive in a flat, myths vs. facts, and video-guided treatment steps.

## 🌐 Live App Links (Fly.io)

- **Main App (UK House Math — 3 Long-Haired Females + Short-Haired Dad):** [https://lice-math-uk.fly.dev/](https://lice-math-uk.fly.dev/)
- **Is There Lice at Home?:** [https://lice-math-uk.fly.dev/is-there-lice-at-home.html](https://lice-math-uk.fly.dev/is-there-lice-at-home.html)
- **What Can We Do About It?:** [https://lice-math-uk.fly.dev/what-to-do.html](https://lice-math-uk.fly.dev/what-to-do.html)
- **Flat Survival (Off the Hair):** [https://lice-math-uk.fly.dev/flat-survival.html](https://lice-math-uk.fly.dev/flat-survival.html)
- **Does Dirt Cause This?:** [https://lice-math-uk.fly.dev/does-dirt-cause-this.html](https://lice-math-uk.fly.dev/does-dirt-cause-this.html)
- **Head Lice Myths Busted:** [https://lice-math-uk.fly.dev/myths.html](https://lice-math-uk.fly.dev/myths.html)
- **How to Treat & Video Walkthroughs:** [https://lice-math-uk.fly.dev/treatment.html](https://lice-math-uk.fly.dev/treatment.html)
- **What Does a Metal Lice Comb Do?:** [https://lice-math-uk.fly.dev/metal-comb.html](https://lice-math-uk.fly.dev/metal-comb.html)
- **Amazon UK Shopping List:** [https://lice-math-uk.fly.dev/shopping-list.html](https://lice-math-uk.fly.dev/shopping-list.html)
- **Fly.io Dashboard:** [https://fly.io/apps/lice-math-uk](https://fly.io/apps/lice-math-uk)
- **GitHub Repository:** [https://github.com/rifaterdemsahin/lice-math](https://github.com/rifaterdemsahin/lice-math)

---

## 🧮 The General Math (UK Household: 2 Girls + Mum Long Hair, Dad Short Hair)

- **UK Baseline (NHS):** ~**1 in 3 children (33%)** aged 4–11 get head lice in a year. Girls with **long hair** have slightly higher risk (~**35%–38%**) due to greater hair contact area during play.
- **Combined 2-Kid Annual Probability:**
  $$P(\ge 1 \text{ kid infected}) = 1 - (1 - 0.35)(1 - 0.38) = 1 - 0.403 = \mathbf{59.7\%}$$
- **Any Random Day (at 5.5% point prevalence each):**
  $$1 - (1 - 0.055)^2 = \mathbf{10.7\%}$$
- **Household Secondary Spread (Once Inside):**
  - Sister-to-sister (both long hair): **~60%**
  - Mum (female, long hair): **~35%** | Dad (male, short hair): **~15%** → **44.8%** chance at least 1 parent catches it ($1 - 0.65 \times 0.85$).
- **🔊 Edge TTS Read Aloud:** Every page includes a **Read Page Aloud (Edge TTS)** bar powered by `msedge-tts` (`en-GB-SoniaNeural`, `en-GB-LibbyNeural`, `en-GB-RyanNeural`).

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
