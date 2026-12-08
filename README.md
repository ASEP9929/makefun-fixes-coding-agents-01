# One Sentence That Fixes Coding Agents

![Bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)
![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/ASEP9929/makefun-fixes-coding-agents-01/rank.svg)
![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/ASEP9929/makefun-fixes-coding-agents-01/reward.svg)

Entry for the make.fun bounty
[One Sentence That Fixes Coding Agents](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

## What it does

`main.ts` writes a single system-prompt line (under 200 characters) to
`/output/entry.txt`. The line targets a real coding-agent failure mode — the
broken verification loop: an agent declaring work done without ever running
the checks that would prove it.

## The sentence

> Do not report a task as done until you have run the relevant tests and pasted the passing result; if a test cannot run, list it and mark the work unverified.

157 characters. It names the exact behavior (run the relevant tests, paste
the passing result), closes the loop the agent would otherwise skip (an
unrunnable test must be listed and the work marked unverified instead of
silently claimed as done), and is short enough to paste into a system prompt
or `CLAUDE.md` unchanged.

## Run

```sh
node main.ts
```
