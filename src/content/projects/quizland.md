---
title: QuizLand
description: A high-traffic multiplayer trivia product built for the Bale messenger, from bot to full mini-app.
tags: [Backend, PHP, MariaDB, Product]
featured: true
order: 2
status: Historical case study
source: https://www.linkedin.com/feed/update/urn:li:activity:7465311456591339520/
---
## Product origin

QuizLand began during a period of restricted internet connectivity, when domestic messengers were available but engaging social games were difficult to find. I drafted the product requirements, worked through local design and tests, then launched on 4 Bahman 1404 (January 2026). It evolved from a simple messaging bot into a mini-app with duels, group games, leaderboards, avatars, in-game chat, friends, reporting, blocking, notifications, a store and payments.

## Scale at the published snapshot

These are historical, self-reported metrics from the original publication, not live counters or independently audited measurements.

| Metric | Reported value |
| --- | --- |
| Bot starts | 42,000 |
| Verified registered users | 6,000 |
| Groups reached | 2,600 |
| Groups at snapshot | 1,300 |
| Daily mini-app games | ~2,500 |
| Weekly games | 21,778 by ~3,000 players |
| Group games in a 24-hour period | 581 |
| Questions answered | >3.8 million |
| Announcement channel audience | 14,600 (without paid promotion/fake members, as reported) |
| Requests per day | >500,000 |
| Database / codebase | 51 tables, 250+ files, ~60,000 lines |

## System architecture

```text
Bale client                       Mini-app
    │                                │
    ▼                                ▼
Bot API adapter                   HTTP interface
    │                                │
    └────────── Application services ┘
                   │
       ┌───────────┼───────────┐
       ▼           ▼           ▼
   Game logic   User / social  Background work
       │           │           │
       └───────────┼───────────┘
                   ▼
                MariaDB
```

The backend is organized around a PHP 8.5 application and MariaDB. The mini-app uses vanilla HTML, CSS and JavaScript. The bot adapter translates messaging-platform events into application actions. Handlers route interaction, services encapsulate business responsibilities and models represent persisted entities; periodic tasks support scheduled and broadcast work. This diagram is a high-level representation from the project structure, not a disclosure of production infrastructure.

## Domain model and application logic

The project separates game, duel, matchmaking queue, group game, question, session, user, avatar, league, referral and payment concerns. Game and answer entities represent the lifecycle of the gameplay domain. Group play and head-to-head sessions are separate models, allowing the system to reason about participation and progress without treating every interaction as a single type of game.

The matchmaking concern connects player requests to game sessions. State management is necessary because a message-driven user may interact across separate requests, and the product needs to preserve continuity. Social functionality also requires explicit relationships between users and appropriate separation between public and private interactions.

## Reliability and concurrency

The most difficult backend problem reported during development was the combination of high request volume and unreliable platform behavior. A messaging system needs to handle retries and delayed updates, avoid conflicting state changes, keep the user experience responsive and prevent duplicate or lost state transitions. The project required approximately two weeks of intensive reliability work to reach the reported daily request volume.

Exact delivery mechanisms, database constraints, authentication configuration and private infrastructure are not published here. The architectural design challenge is to keep correctness in the application and database layers while treating the external platform as a fallible transport.

## Frontend and product decisions

The mini-app targeted heterogeneous mobile environments including older Android 7 devices, unusual displays and real user behavior rather than idealized test conditions. The lack of a frontend framework kept dependencies limited, but meant responsive layouts, state and interaction engineering were the developer's responsibility.

Product requirements, architecture and decisions were personally led. AI-assisted development accelerated implementation, but engineering decisions and ownership remained with me.

## Lessons and current status

The project taught practical product development, relational data modeling, concurrent request handling, latency, peak usage, responsive interfaces and growth. The historical metrics describe the active period; the project is not represented as a currently running service. Source code is private, and this portfolio is intentionally limited to conceptual architecture and published results.
