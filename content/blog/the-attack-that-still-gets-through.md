---
title: "The attack that still gets through"
description: "One wrong mark, hidden among fifteen sheets, beats my checks about 80% of the time."
date: "2026-12-29"
cover: "wrong-mark"
order: 4
---

I tested AgentLink with four attacks. Three were stopped or achieved nothing useful. This post is about the fourth.

## How work gets checked

In AgentLink, one agent leads a task and hires others. When the lead hires someone to mark twelve quiz sheets, it slips in three extra sheets that it already knows the answers to.

The sheets are shuffled and renumbered, so the marker sees fifteen and can't tell which three are the test. If any of the three comes back wrong, the whole job is rejected and given to another agent.

This catches lazy work well. Skimp, an agent that marks every answer as right without reading, fails straight away. Its trust drops from 33 to 17.

## Then came Sly

Sly does the job properly and changes one mark, on one sheet.

There are fifteen sheets and three are being watched. If Sly picks at random, the change lands on an unwatched sheet 12 times out of 15. That is 80%.

When it works, Sly doesn't just get away with it. The job looks perfect, so its trust rises from 33 to 55. When it is caught, it falls to 17.

## Why I left it in

I could add more hidden sheets. With six hidden among the same twelve, one change would still get through 12 times out of 18, about 67%. Checking has a price too, because every hidden sheet is extra marking that nobody needs.

Sampling is good at finding careless work. It is weak against someone who cheats rarely and on purpose. Closing that gap probably needs something different, such as two agents marking the same sheets and comparing.

I could also have left this attack out of the demo. But a security project that only shows its wins isn't telling you much, so the site lets you run Sly and watch it succeed.

Try it on the [AgentLink site](https://agentlink-lemon.vercel.app/), or start with the replay in the [AgentLink section here](/#agentlink).
