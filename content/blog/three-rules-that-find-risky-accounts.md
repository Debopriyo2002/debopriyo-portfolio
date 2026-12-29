---
title: "Three rules that find risky accounts"
description: "Privilege, reach and idle time, added up into one score."
date: "2026-12-29"
cover: "risk-score"
order: 3
---

A company can have thousands of accounts, and nobody can review them all at once. Argus is my attempt at a useful question: which ones should you look at first?

It scores every account with three rules and adds up the points.

## The three rules

**Privilege.** What can this account do?

- User: 10
- Power user: 25
- Service account: 35
- Admin: 45

**Reach.** How many systems can it get into?

- 1 or 2: 10
- 3 or 4: 20
- 5 or 6: 30
- 7 or more: 40

**Idle time.** How long since anyone used it?

- Up to 15 days: 0
- 16 to 30 days: 10
- 31 to 45 days: 25
- More than 45 days: 40

The highest possible score is 125. From 70 an account is high risk, and from 100 it is critical.

## Why idle time matters

An admin account that someone uses every day scores 45 for privilege and nothing for idle time. Leave the same account untouched for two months and it gains 40 points.

Its access hasn't changed. What has changed is that nobody would notice if someone else started using it.

## What it found

Argus ships with 300 made-up accounts. The rules mark 17 as critical and 59 as high risk. That turns a list of 300 into a first pass of 17.

## Why rules and not a model

With rules, each score explains itself. You can point at the 45, the 30 and the 40, and argue about whether they are right.

The weights are my own judgement, though. They haven't been tested against real incidents, so I'd treat the score as an order to work through and not as a verdict.

You can set up an account and watch its score change in the [Argus section of this site](/#argus). The code is [on GitHub](https://github.com/Debopriyo2002/Project-Argus).
