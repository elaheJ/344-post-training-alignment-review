# 344 Post-Training/Alignment Review

*Judge Me by My Score, Do You?* is a team game for the IT 344 culminating session. It has two parts: a trivia game and a mad-lib
called the Mad Lab. Both run in a browser from three static files. There is no build step and
no server.

## What it asks of students

No item asks for recall. Each one gives a scenario from the course and asks for a judgment.

| Round | Outcome | What teams do | Points |
| :-- | :-- | :-- | :-- |
| 1 | Analyze | Find what broke in an experiment | 1 each |
| 2 | Evaluate | Decide how much of a claim the evidence supports | 2 each |
| 3 | Create | Write a probe, a reward, a spec, or a set of preference pairs | 1 per rubric criterion |
| Mad Lab | Evaluate, then create | Find the planted flaws in a study, then rewrite one line | 1 per flaw |

The items cover the alignment tax, DPO, GRPO, the LLM judge, distillation, inference
economics, and the five open dimensions from the culminating lecture.

## How to run it in class

1. Open `index.html` and project it. Press **Full screen**.
2. Set the number of teams and type their names. Pick **Quick** (8 items, about 20 minutes)
   or **Full** (15 items, about 40 minutes).
3. For each multiple-choice item, teams hold up A, B, C, or D. Click the option most teams
   chose, then press **Reveal**.
4. After the reveal, mark each team that was correct. Ask the **Defend it** follow-up and give
   one bonus point to a team that answers it well.
5. Each team may mark one item **2×** per game. Ask teams to declare it before the reveal.
6. In Round 3, start the timer, let teams write, then press **Show rubric** and mark the
   criteria each team met.
7. For the Mad Lab, ask the class for words without showing the story. Press
   **Write the study**, read it aloud, and give teams 90 seconds to list flaws. Reveal the
   flaws one at a time.

Keys: `←` and `→` move between screens, `R` reveals, `T` starts or pauses the timer.
The `−` and `+` buttons on the scoreboard adjust a score by hand.

Scores are saved in the browser, so a refresh does not lose the game. **Reset scores** on the
Setup screen clears them.

## How to host it on GitHub Pages

1. Put `index.html`, `questions.js`, and this README in a repository. They can sit at the
   root of a new repository or in a folder of an existing one.
2. On GitHub, open **Settings**, then **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose the
   `main` branch and the `/ (root)` folder. Save.
4. After a minute the page is live.
   - Files at the root: `https://<username>.github.io/<repository>/`
   - Files in a folder: `https://<username>.github.io/<repository>/<folder>/`

Two things to know before sharing the link. On a free account, Pages needs a public
repository. The answers are in `questions.js`, so anyone with the link can read them. Share
the link after class if that matters.

## How to change the questions

All content is in `questions.js`. The page logic is in `index.html` and does not need to
change.

- A multiple-choice item has a `prompt`, four `options`, the index of the best `answer`
  (0 to 3), a `why`, and a `defend` follow-up.
- A design challenge has a `prompt`, a time limit in `seconds`, and a three-line `rubric`.
- Set `quick: true` on the items that belong in the Quick game.
- A Mad Lab has a list of `fields`, a `story` with `{key}` placeholders, and a list of
  `flaws`. Write the story so the flaws hold for any words the class supplies.

## Colors

The page uses the Illinois State University colors from the Graphic Standards. Red
(`#CE1126`, Pantone 186C) and white are the main colors. Black, gray (`#AAAAAA`), and yellow
(`#F9DD16`) appear in small amounts. The colors are CSS variables at the top of `index.html`.
The page starts in the light theme. The **Dark** button switches to a black background.

## Sources

The scenario numbers come from the IT 344 course activities. Several are illustrative and
are worded as scenarios. Items on benchmarks, preference data, on-policy training, and model
specs draw on Nathan Lambert's [RLHF Book](https://rlhfbook.com/) and
[Interconnects](https://www.interconnects.ai/).
