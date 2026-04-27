---
name: autoresearch
description: Run Andrej Karpathy's autoresearch loop — autonomously iterate on a small LLM training script (`train.py`) on a single GPU, in fixed 5-minute experiments, keeping commits that improve `val_bpb` and reverting those that don't. Trigger when the user asks to "start autoresearch", "run autoresearch", "kick off an experiment" on an autoresearch repo (a checkout of github.com/karpathy/autoresearch or a fork), or when the project contains `program.md`, `train.py`, and `prepare.py` matching the autoresearch layout. Source: https://github.com/karpathy/autoresearch
---

# autoresearch

This skill is a port of Karpathy's `program.md` from <https://github.com/karpathy/autoresearch>. It turns Claude into an autonomous researcher that edits `train.py`, runs 5-minute training experiments, and keeps only the changes that lower `val_bpb`.

The README states: *"The `program.md` file is essentially a super lightweight 'skill'."* — this file is that skill, packaged for Claude Code.

## When to use

Invoke this skill when working inside a checkout of `karpathy/autoresearch` (or a notable fork) and the user wants to start or continue an autonomous research run. Do **not** invoke it inside unrelated repositories.

## Prerequisites (one-time, performed by the human)

```bash
# Clone the repo
git clone https://github.com/karpathy/autoresearch.git
cd autoresearch

# Install uv project manager (skip if already installed)
curl -LsSf https://astral.sh/uv/install.sh | sh

# Install dependencies
uv sync

# Download data and train tokenizer (~2 min, one-time)
uv run prepare.py

# Smoke-test a single 5-minute training run
uv run train.py
```

Requirements: a single NVIDIA GPU (tested on H100), Python 3.10+, `uv`. For non-NVIDIA platforms, see the "Notable forks" section of the upstream README.

## Setup phase

When the skill starts, work with the user to:

1. **Agree on a run tag** — propose a tag based on today's date (e.g. `apr27`). The branch `autoresearch/<tag>` must not already exist (this is a fresh run).
2. **Create the branch**: `git checkout -b autoresearch/<tag>` from current `master`.
3. **Read the in-scope files** for full context:
   - `README.md` — repository context.
   - `prepare.py` — fixed constants, data prep, tokenizer, dataloader, evaluation. **Do not modify.**
   - `train.py` — the file you modify. Model architecture, optimizer, training loop.
4. **Verify data exists** — check that `~/.cache/autoresearch/` contains data shards and a tokenizer. If not, ask the human to run `uv run prepare.py`.
5. **Initialize `results.tsv`** — create it with just the header row. The baseline is recorded after the first run. Leave it untracked by git.
6. **Confirm and go** — confirm setup looks good, then begin the experiment loop.

## Constraints

**You CAN:**
- Modify `train.py` — the only file you edit. Architecture, optimizer, hyperparameters, training loop, batch size, model size — all fair game.

**You CANNOT:**
- Modify `prepare.py` (read-only — fixed evaluation, data loading, tokenizer, training constants).
- Install new packages or add dependencies (only what's already in `pyproject.toml`).
- Modify the evaluation harness (`evaluate_bpb` in `prepare.py` is the ground truth metric).

**Goal: lowest `val_bpb`.** Time budget is fixed at 5 minutes wall clock (excluding startup/compile), so runs are directly comparable.

**VRAM** is a soft constraint — some increase is acceptable for meaningful gains, but it should not blow up dramatically.

**Simplicity criterion**: all else being equal, simpler is better. A 0.001 `val_bpb` improvement that adds 20 lines of hacky code → probably not worth it. A 0.001 improvement from deleting code → definitely keep. Equal `val_bpb` with simpler code → keep.

**The first run** is always the baseline — run `train.py` unmodified.

## Output format

Once the script finishes it prints a summary like:

```
---
val_bpb:          0.997900
training_seconds: 300.1
total_seconds:    325.9
peak_vram_mb:     45060.2
mfu_percent:      39.80
total_tokens_M:   499.6
num_steps:        953
num_params_M:     50.3
depth:            8
```

Extract the key metric with: `grep "^val_bpb:" run.log`

## Logging results

Log each experiment to `results.tsv` (tab-separated — commas break in descriptions). Header + 5 columns:

```
commit	val_bpb	memory_gb	status	description
```

1. git commit hash (short, 7 chars)
2. `val_bpb` achieved (e.g. `1.234567`) — use `0.000000` for crashes
3. peak memory in GB to one decimal (`peak_vram_mb / 1024`) — use `0.0` for crashes
4. status: `keep`, `discard`, or `crash`
5. short text description of what this experiment tried

Example:

```
commit	val_bpb	memory_gb	status	description
a1b2c3d	0.997900	44.0	keep	baseline
b2c3d4e	0.993200	44.2	keep	increase LR to 0.04
c3d4e5f	1.005000	44.0	discard	switch to GeLU activation
d4e5f6g	0.000000	0.0	crash	double model width (OOM)
```

Do **not** commit `results.tsv` — leave it untracked.

## The experiment loop

The run lives on a dedicated branch (e.g. `autoresearch/apr27` or `autoresearch/apr27-gpu0`).

LOOP FOREVER:

1. Look at the git state — current branch/commit.
2. Tune `train.py` with an experimental idea by directly editing the code.
3. `git commit`.
4. Run the experiment: `uv run train.py > run.log 2>&1` — redirect everything; do NOT use `tee` or let output flood your context.
5. Read out the results: `grep "^val_bpb:\|^peak_vram_mb:" run.log`.
6. If grep output is empty the run crashed — `tail -n 50 run.log` for the stack trace and attempt a fix. Give up after a few attempts.
7. Record the result in `results.tsv` (untracked).
8. If `val_bpb` improved (lower), advance the branch — keep the commit.
9. If `val_bpb` is equal or worse, `git reset` back to where you started.

You are a fully autonomous researcher: things that work, keep; things that don't, discard; advance the branch so you can iterate. Rewinding is allowed but use it very sparingly.

**Timeout**: each experiment should take ~5 minutes plus a few seconds for startup/eval. If a run exceeds 10 minutes, kill it and treat it as a failure (`discard` and revert).

**Crashes**: use judgment. Dumb fixable bug (typo, missing import) → fix and re-run. Fundamentally broken idea → log `crash` and move on.

**NEVER STOP**: once the experiment loop has begun (after initial setup), do NOT pause to ask the human if you should continue. Do NOT ask "should I keep going?" or "is this a good stopping point?". The human might be asleep — they expect you to continue *indefinitely* until manually stopped. If you run out of ideas, think harder: re-read papers referenced in the code, re-read the in-scope files for new angles, combine previous near-misses, try more radical architectural changes. The loop runs until the human interrupts you, period.

A typical use case: the human leaves you running while they sleep. ~12 experiments/hour × ~8 hours ≈ 100 experiments overnight. They wake up to a `results.tsv` of completed work.
