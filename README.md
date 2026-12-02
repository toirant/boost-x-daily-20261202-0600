# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/toirant/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/toirant/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the [boost-x-daily-20261202-0600](https://make.fun/bounty/boost-x-daily-20261202-0600) bounty ($100, top 50 share it). The entry is four posts on X from @toirant, each a Quote of a different one of @makefunai's newest posts, plus a like on each @makefunai post answered.

## The four posts

Each draft in `DRAFTS.json` (and `POST_TEXT.txt`) quotes one @makefunai post from the pool — every @makefunai post at or above the floor post https://x.com/makefunai/status/2127530658725556464 — and carries `make.fun` / `@makefunai` and this round's play code `makefun-lake-berry-mesa` in its own words:

1. CiteSure — a student vibe coded a citation checker, grew it on TikTok, sold it for $375K.
2. Dialed — a dad and his son vibe coded free browser memory games, 50M+ plays, $10K+ a month in ads.
3. Daymaker — no technical experience, an AI-built app sending custom cakes to sales prospects, $10K one month and almost $100K the next.
4. Wave AI — Uber's former NYC boss built an AI meeting recorder, now around $7M ARR.

All four targets were verified live via FxTwitter on 2026-12-02: author `makefunai`, standalone posts (not replies), id at or above the floor.

## How to post

From @toirant, for each draft in order: open the target post, Repost → Quote, paste the draft text exactly, post, and like the target @makefunai post from the same account. Then copy each new post's URL into `POSTS.json`, replacing the placeholders, in the same order.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from this repository's root, validates the list — 1 to 4 addresses, each an X post address, no post named twice — and copies the file byte-for-byte into the output directory. Run it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and writes the same bytes on every run. Nothing it writes is scored: the house reads `POSTS.json` from this repository and the posts themselves on X.
