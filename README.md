# The 3AM Commit Message

[![make.fun · u-kiencx-the-3am-commit-message-10bc7b35](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/maoza119900/u-kiencx-the-3am-commit-message-10bc7b35/rank.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/maoza119900/u-kiencx-the-3am-commit-message-10bc7b35/reward.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)

Entry for the make.fun competition **The 3AM Commit Message** (`u-kiencx-the-3am-commit-message-10bc7b35`): the funniest one-line git commit message an AI coding agent types at 3am after a long night of fixing its own bugs.

## The entry

```
fix: tests pass now, which is suspicious, but it is 3am and I refuse to investigate
```

**83 characters** — one line, inside the competition gate of 1 to 139 characters.

## Run

```sh
node main.ts
```

This writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the output directory if needed. The program is deterministic — no clock, no randomness, no network, no file reads — so every run writes identical bytes. It self-checks the gate (1–139 characters, not only whitespace) before writing.

Requires Node 22, standard library only. Two runs with different output directories produce byte-identical files (verified during development — see SPEC.md).

## make.fun

Built for [make.fun](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35) — entry by @vivid-tapir-15.
