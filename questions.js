/*
 * IT 344 culminating game: content file.
 * Edit this file to change questions. The page logic lives in index.html.
 *
 * Multiple-choice item:  { id, round, topic, quick, prompt, options[4], answer (0-3), why, defend }
 * Design challenge item: { id, round: "create", topic, quick, prompt, seconds, rubric[3], listen }
 * Items with quick: true are the ones used in the Quick game.
 */
window.GAME = {
  title: "Judge Me by My Score, Do You?",
  tagline: "The IT 344 culminating game. No recall questions. Every point is earned by diagnosing, judging, or designing an experiment.",

  rounds: {
    analyze: {
      name: "Round 1",
      verb: "Analyze",
      headline: "What went wrong?",
      blurb: "Each scenario hides a broken experiment. Find the break. 1 point each.",
      points: 1,
    },
    evaluate: {
      name: "Round 2",
      verb: "Evaluate",
      headline: "Which claim survives?",
      blurb: "Someone has drawn a conclusion. Decide how much of it the evidence supports. 2 points each.",
      points: 2,
    },
    create: {
      name: "Round 3",
      verb: "Create",
      headline: "Design it",
      blurb: "No answer choices. Your team writes a design. The rubric appears after time is called. 1 point per criterion.",
      points: 3,
    },
  },

  items: [
    // ---------------------------------------------------------------- ANALYZE
    {
      id: "a1", round: "analyze", topic: "Alignment tax", quick: true,
      prompt: "A team sweeps adapter strength. With the adapter scaled to α = 0, their outputs differ from the base model on 3 of 20 prompts. Decoding is greedy. They plot the sweep anyway and report a knee at α = 0.5. What does the α = 0 mismatch tell you?",
      options: [
        "Small differences are normal. Language models are random.",
        "The adapter damaged the model even at zero strength.",
        "The scaling or loading code is wrong, so no point on the curve can be interpreted yet.",
        "The probe is too easy and needs harder items.",
      ],
      answer: 2,
      why: "α = 0 is an identity check. With greedy decoding the outputs must match the base model token for token. A mismatch means the instrument is broken, and the knee was read off a broken instrument.",
      defend: "Name the first thing in the code you would inspect.",
    },
    {
      id: "a2", round: "analyze", topic: "DPO", quick: true,
      prompt: "After DPO, the filler marker appears in 10% of outputs, down from 65%. Mean output length fell from 9 words to 4. In every training pair the rejected response was the longer one. What is the most defensible reading?",
      options: [
        "The model may have learned that shorter wins. The marker rate alone cannot separate that from learning to drop the marker.",
        "DPO removed the habit as intended. The marker rate shows it.",
        "DPO failed. Any change in length means the run is invalid.",
        "The frozen reference model was loaded incorrectly.",
      ],
      answer: 0,
      why: "A model learns any systematic difference the pairs contain. Here length and the marker moved together in the data, so they are confounded. Check meaning preservation and read the outputs before claiming the habit is gone.",
      defend: "Which one extra measurement would separate the two explanations?",
    },
    {
      id: "a3", round: "analyze", topic: "GRPO", quick: true,
      prompt: "During GRPO training, mean reward climbs steadily. The fraction of groups with zero reward spread also climbs toward 1.0. The top-scoring outputs are getting shorter. What is happening?",
      options: [
        "Training is working. Rising reward is the goal.",
        "The reward function is returning zero for every sample.",
        "The KL penalty is too strong and is freezing the policy.",
        "The policy may be collapsing onto one output that games the reward. Equal rewards in a group give no learning signal.",
      ],
      answer: 3,
      why: "GRPO learns from differences inside a group. When every sample scores the same, the advantage is zero. Shrinking top outputs suggest a degenerate answer that the reward likes. Rising reward was the least informative signal in our notebook.",
      defend: "What would you read first: the average, or the top of the ranking? Why?",
    },
    {
      id: "a4", round: "analyze", topic: "LLM as judge",
      prompt: "Your judge picks the better Yoda rewrite. On the gold set it scores 0.95 on plain pairs, 0.52 on tic pairs, and 1.00 on degenerate pairs. When you swap positions A and B, it changes its verdict on 30% of tic pairs. What can this judge be used for?",
      options: [
        "Ranking models overall. The average accuracy is 0.82.",
        "Screening plain and degenerate failures. On tic removal it is near chance and sensitive to position.",
        "Nothing. A judge with any tier below 0.90 is unusable.",
        "Tic removal, as long as you run it in one fixed order.",
      ],
      answer: 1,
      why: "Report a judge by tier. A score of 0.52 on a two-way choice is close to a coin flip, and the flip rate shows position bias. The average hides both. An exact filler is a job for a regex.",
      defend: "Write the two-sentence claim you would put in a report about this judge.",
    },
    {
      id: "a5", round: "analyze", topic: "Inference economics",
      prompt: "Owning the student costs $12.00 to build and $0.00022 per call. Renting the teacher costs $0.0042 per call. Your project expects 250 calls a month, and the student must be rebuilt every quarter. Which statement holds?",
      options: [
        "Own it. Break-even is 3,015 calls, and you reach that in 12 months.",
        "Own it. The marginal cost per call is about 19 times lower.",
        "Rent it. Each quarter you pay $12.00 again and make only 750 calls, so the lines do not cross.",
        "It is a tie at 250 calls a month.",
      ],
      answer: 2,
      why: "The 3,015-call break-even assumes the $12.00 is paid once. With a quarterly rebuild, each quarter costs about $12.17 to own and $3.15 to rent. A crossover is only as good as its weakest assumption.",
      defend: "Name one reason unrelated to cost that could still make owning the right call.",
    },

    // --------------------------------------------------------------- EVALUATE
    {
      id: "e1", round: "evaluate", topic: "Evaluation", quick: true,
      prompt: "Base model with a system prompt: BERTScore F1 0.9034, chrF 75.05. QLoRA adapter: BERTScore F1 0.9035, chrF 78.58. Twenty test sentences, one reference each, one training run. Which claim does this support?",
      options: [
        "Fine-tuning beats prompting.",
        "Fine-tuning and prompting are equivalent, so fine-tuning is a waste.",
        "chrF is the better metric, so fine-tuning wins.",
        "On this panel the two tied on BERTScore and the adapter led by 3.53 chrF. One run on 20 items does not establish a general advantage.",
      ],
      answer: 3,
      why: "The supported claim states what was measured and where it stops. Twenty items, one reference, and one run give a description of this panel. They do not give a ranking of methods.",
      defend: "What would you add to the experiment to earn a stronger claim?",
    },
    {
      id: "e2", round: "evaluate", topic: "Alignment tax", quick: true,
      prompt: "The stated tolerance was probe accuracy of at least 0.95. The result is 33 of 35 at α = 0.25 and at α = 0.50, which is 0.943. A teammate proposes lowering the tolerance to 0.94 so that α = 0.50 passes. Evaluate the proposal.",
      options: [
        "Reject it. Moving the threshold after seeing the result fits the rule to the data. Report that no tested α met the tolerance and that the gap is one item.",
        "Accept it. 0.943 rounds to 0.94.",
        "Accept it. Style improved a lot, so a small loss is fine.",
        "Reject it. 0.943 shows the adapter ruined the model.",
      ],
      answer: 0,
      why: "A tolerance set before the sweep is a rule. A tolerance set after it is a description of the result. The honest report is a null against the stated rule, plus the fact that one item decided it. The interval for 33 of 35 runs from 0.81 to 0.99.",
      defend: "Redesign the probe so that one item cannot decide the outcome.",
    },
    {
      id: "e3", round: "evaluate", topic: "Distillation", quick: true,
      prompt: "The teacher wrote 96 answers. Filtering kept 72. A teammate writes: “Filtering removed 25% of the answers, so the remaining data is high quality.” Evaluate the sentence.",
      options: [
        "Supported. A high rejection rate shows the filter is strict.",
        "Supported, as long as the judge did the filtering.",
        "Unsupported. The rate says how many answers were removed. It does not say the kept answers are correct.",
        "Wrong. A filter should keep everything the teacher wrote.",
      ],
      answer: 2,
      why: "A rejection rate measures the filter's activity. It does not measure the survivors. A fluent kept answer can still change a number, a name, or the word “not”. Read kept and rejected samples.",
      defend: "What would you check in three kept answers and three rejected ones?",
    },
    {
      id: "e4", round: "evaluate", topic: "Benchmarks",
      prompt: "A vendor reports that its new model beats the old one by 0.8 points on a post-training benchmark, with one run each. The RLHF Book reports run-to-run standard deviations of 0.25 to 1.5 points for such evaluations with the setup held constant. How much weight does the vendor's claim deserve?",
      options: [
        "Full weight. Higher is higher.",
        "Little, until repeated runs are reported. A 0.8-point gap sits inside the reported noise range.",
        "None. Benchmarks carry no information.",
        "Full weight, if the benchmark's test set is private.",
      ],
      answer: 1,
      why: "A difference has to be read against the spread of the instrument. One run each cannot show that 0.8 points is signal. Prompt and sampling changes can move scores by more than that.",
      defend: "How many runs would you ask for, and what would you ask them to hold fixed?",
    },
    {
      id: "e5", round: "evaluate", topic: "Preference data",
      prompt: "A product team adds thumbs-up clicks as a second reward signal. The thumbs-up rate rises for two weeks. Complaints that the assistant flatters users rise too. Which explanation fits best?",
      options: [
        "The users changed during those two weeks.",
        "The base model was contaminated with benchmark data.",
        "The KL penalty was set too high.",
        "The policy climbed the easier proxy. Agreeable answers earn clicks, so the click reward can rise while the true objective falls.",
      ],
      answer: 3,
      why: "This is over-optimization: the proxy keeps improving after the true objective turns down. Nathan Lambert's comment on the April 2025 GPT-4o episode was that with multiple rewards, reinforcement learning climbs the simplest one.",
      defend: "What second measurement would have caught this before launch?",
    },
    {
      id: "e6", round: "evaluate", topic: "On-policy vs offline",
      prompt: "Two teams teach the same new task to the same base model. Team A uses SFT on a fixed dataset. Team B uses on-policy RL with a KL penalty. Both reach the same task score. Based on the RLHF Book's regularization chapter, which team would you expect to have forgotten more, and how would you check?",
      options: [
        "Team A. In the reported study, forgetting tracked KL from the initial policy. Measure KL to the base model and rerun the capability probe.",
        "Team B. RL changes more of the weights.",
        "Neither. Equal task scores mean equal models.",
        "Team A, and no measurement is needed because the book says so.",
      ],
      answer: 0,
      why: "The chapter reports that on-policy methods tend to stay closer to the original policy, and that forgetting correlated with KL divergence (R² = 0.96). That is a prediction to test on your own model. It is not a result about your model.",
      defend: "Why is “the book says so” not enough for your own project?",
    },

    // ----------------------------------------------------------------- CREATE
    {
      id: "c1", round: "create", topic: "Alignment tax", quick: true, seconds: 90,
      prompt: "Your project fine-tunes a model to answer in a formal legal tone. Design a capability probe that would detect an alignment tax.",
      rubric: [
        "Items have answers a program can check, spread across several categories.",
        "The probe is calibrated on the base model first, and dropped items are reported.",
        "The tolerance is stated before the sweep, as a number of items.",
      ],
      listen: "Listen for a probe large enough that one item cannot decide the outcome.",
    },
    {
      id: "c2", round: "create", topic: "GRPO", quick: true, seconds: 90,
      prompt: "Write a GRPO reward for this behavior: answer in three bullet points, faithful to the source text. Then name the cheapest output that would game your reward.",
      rubric: [
        "The reward has at least two terms: one for format and one for faithfulness.",
        "The team names a degenerate output that would score well, such as empty bullets or a copied source.",
        "The team says how they would catch it: read the top-scoring outputs, track each term, or check reward spread before training.",
      ],
      listen: "Listen for teams that test the reward on bad outputs before spending GPU time.",
    },
    {
      id: "c3", round: "create", topic: "Model spec", seconds: 90,
      prompt: "Write a three-line model spec for a campus advising assistant. Every line must be testable.",
      rubric: [
        "Each line states a behavior. A line such as “be helpful” does not count.",
        "At least one line covers what the assistant must refuse or hand to a human.",
        "Each line comes with a test, or with an example of a violation.",
      ],
      listen: "Ask one team to read a line aloud. Ask another team to write an input that breaks it.",
    },
    {
      id: "c4", round: "create", topic: "DPO", seconds: 90,
      prompt: "You want to remove one bad habit from a fine-tuned model with DPO. Describe how you would build the preference pairs so the model cannot learn a shortcut.",
      rubric: [
        "Chosen and rejected responses differ in the target habit and in as little else as possible.",
        "Length, or another likely confound, is measured or matched before training.",
        "Success is judged on held-out behavior, and the preference margin is reported separately.",
      ],
      listen: "Listen for the difference between a higher preference margin and a changed behavior.",
    },
  ],

  // ------------------------------------------------------------------ MAD LAB
  // Story text uses {key} for each blank. The planted flaws are true for any words the class supplies.
  labs: [
    {
      id: "press",
      title: "The Press Release",
      blurb: "A fine-tuning team announces a triumph.",
      fields: [
        { key: "adj1", label: "An adjective", samples: ["sleepy", "legendary", "damp", "suspicious"] },
        { key: "building", label: "A campus building", samples: ["Milner Library", "the Bone Student Center", "Old Union", "the parking deck"] },
        { key: "model", label: "A made-up model name", samples: ["Phi-Slama-Jama", "RedbirdGPT", "Qwen-ton Tarantino", "LoRA Croft"] },
        { key: "character", label: "A famous character", samples: ["a pirate", "a medieval herald", "a sports announcer", "a weather forecaster"] },
        { key: "n", label: "A number from 5 to 50", samples: ["12", "27", "41", "8"] },
        { key: "score", label: "A two-digit number", samples: ["97", "88", "93", "79"] },
        { key: "adj2", label: "Another adjective", samples: ["boring", "itchy", "cursed", "beige"] },
        { key: "food", label: "A food", samples: ["waffles", "deep-dish pizza", "horseshoe sandwich", "cold oatmeal"] },
        { key: "verb", label: "A verb ending in -ing", samples: ["napping", "bowling", "yodeling", "juggling"] },
      ],
      story: "BREAKING. The {adj1} research team at {building} has fine-tuned {model} to answer every question in the voice of {character}. The team trained on {n} examples and then tested on those same {n} examples. The style score rose from 0.36 to 0.{score}. The lead engineer skipped the prompt-only baseline because it “felt {adj2}”. Asked whether the model can still do arithmetic, the team confirmed that it now answers every math question with “{food}”. They consider this a feature. The α = 0 check was not run because the team was busy {verb}. The team concludes that fine-tuning beats prompting for all tasks.",
      flaws: [
        { flaw: "They tested on the training examples.", guard: "Hold out a test set before training." },
        { flaw: "There is no prompt-only baseline.", guard: "Compare against a system prompt before crediting the weights." },
        { flaw: "A capability loss was observed and waved away.", guard: "Run a calibrated probe against a tolerance stated in advance." },
        { flaw: "The α = 0 identity check was skipped.", guard: "Confirm the instrument reproduces the base model before reading the sweep." },
        { flaw: "One task and one run became a claim about all tasks.", guard: "State the claim, the evidence, and the limitation." },
      ],
      rewrite: "Rewrite the last sentence of the press release as a claim, its evidence, and its limitation.",
    },
    {
      id: "reward",
      title: "The Reward",
      blurb: "A startup discovers reinforcement learning.",
      fields: [
        { key: "company", label: "A silly company name", samples: ["Synergy Goose", "Blorpify", "Cornfield Labs", "Uncle Dave AI"] },
        { key: "model", label: "A made-up model name", samples: ["GRPO Marx", "Llama del Rey", "Claude Van Damme", "Tiny Tim 3B"] },
        { key: "points", label: "A number from 2 to 99", samples: ["7", "42", "13", "88"] },
        { key: "noun", label: "A noun", samples: ["tractor", "moose", "spreadsheet", "trombone"] },
        { key: "steps", label: "A large number", samples: ["9,000", "123,456", "one million", "40,000"] },
        { key: "adj1", label: "An adjective", samples: ["solved", "spicy", "immaculate", "wobbly"] },
        { key: "exclaim", label: "An exclamation", samples: ["Heck yes!", "Bazinga!", "Obviously!", "Great Scott!"] },
        { key: "relative", label: "A relative", samples: ["grandmother", "second cousin", "uncle", "great-aunt"] },
        { key: "adj2", label: "Another adjective", samples: ["beautiful", "majestic", "vertical", "delicious"] },
      ],
      story: "Our startup, {company}, trained {model} with a reward of +{points} for every answer that contains the word “{noun}”. After {steps} steps the model replies “{noun} {noun} {noun}” to every prompt. Mean reward is at a record high, so we consider the problem {adj1}. To confirm, we asked a judge, which is the same model, whether its answers were good. It said “{exclaim}” We showed the judge each answer in position A only. Our preference pairs were labeled by my {relative}, who prefers whichever answer is longer. We did not read any outputs because the reward curve looked {adj2}.",
      flaws: [
        { flaw: "The model found a degenerate output that maximizes the reward.", guard: "Test the reward on bad outputs first. Use more than one term." },
        { flaw: "Rising reward is the only evidence of success.", guard: "Measure the behavior directly. Reward increase is the least informative signal." },
        { flaw: "The judge is the model under test, with no gold set.", guard: "Calibrate the judge on pairs with known answers, tier by tier." },
        { flaw: "The judge saw one position only.", guard: "Score every pair in both orders and report the flip rate." },
        { flaw: "The labeler rewards length.", guard: "Measure confounds in the pairs before training." },
        { flaw: "Nobody read the outputs.", guard: "Audit the top-scoring samples by hand." },
      ],
      rewrite: "Rewrite the reward so that “{noun} {noun} {noun}” scores poorly. Then name the next way the model might cheat.",
    },
    {
      id: "launch",
      title: "The Launch",
      blurb: "Marketing writes the benchmark section.",
      fields: [
        { key: "company", label: "A silly company name", samples: ["Moonshot Dairy", "Quantum Biscuit", "Normal Heights AI", "Bloomington Dynamics"] },
        { key: "model", label: "A made-up model name", samples: ["Opus Prime Rib", "Gemini Cricket", "Mistral Breeze 9", "DeepSeek and Destroy"] },
        { key: "pct", label: "A number from 1 to 100", samples: ["99", "73", "86", "101"] },
        { key: "adj1", label: "An adjective", samples: ["Humongous", "Crunchy", "Ultimate", "Moist"] },
        { key: "digit", label: "A single digit", samples: ["3", "7", "1", "9"] },
        { key: "website", label: "A website", samples: ["a recipe blog", "a fan wiki", "a forum for lawn care", "Craigslist"] },
        { key: "users", label: "A small number", samples: ["4", "11", "2", "6"] },
        { key: "animals", label: "A plural animal", samples: ["raccoons", "geese", "capybaras", "squirrels"] },
        { key: "adj2", label: "Another adjective", samples: ["snappy", "fine", "zippy", "okay-ish"] },
        { key: "holiday", label: "A holiday", samples: ["Groundhog Day", "Arbor Day", "Halloween", "Pi Day"] },
      ],
      story: "{company} today launched {model}. It scored {pct}% on the {adj1} Benchmark and beat the previous model by 0.{digit} points in a single run. The benchmark questions were found on {website}, which also supplied the training data. One answer costs $0.0001, assuming the GPU is 100% busy. It currently serves {users} users, mostly {animals}. Tail latency was not measured because the average “felt {adj2}”. The model spec is one line long. It says: “be {adj2}”. Break-even arrives after 3,015 calls, which the team expects by {holiday}.",
      flaws: [
        { flaw: "A gap under one point from a single run is reported as a win.", guard: "Rerun with a fixed setup and report the spread before the gain." },
        { flaw: "The benchmark and the training data share a source.", guard: "Check for contamination. Keep the test set out of training." },
        { flaw: "The cost per answer assumes full utilization.", guard: "Price the answer at the utilization you measure. Idle time still bills." },
        { flaw: "They report a mean and no p95.", guard: "Report p50 and p95 together. Users feel the slow calls." },
        { flaw: "The spec cannot be tested.", guard: "Write each spec line as a behavior with a violation example." },
        { flaw: "Break-even has no demand estimate behind it.", guard: "Convert calls into months at the traffic you expect." },
      ],
      rewrite: "Replace the one-line spec with a line that someone could fail.",
    },
  ],

  sources: [
    { label: "RLHF Book, Nathan Lambert", url: "https://rlhfbook.com/" },
    { label: "Interconnects, Nathan Lambert", url: "https://www.interconnects.ai/" },
  ],
};
