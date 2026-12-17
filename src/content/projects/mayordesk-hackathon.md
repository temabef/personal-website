---
title: "MayorDesk: helping town halls answer faster"
summary: My team, Ypsilon, won a 24-hour hackathon with a prototype that helps Czech town halls handle information requests and respond to false claims and threats online.
status: Done
kind: Hackathon
award: 1st place
started: 2026-11-13
order: 0
links:
  - label: Article by the organisers (in Czech)
    url: https://www.smocr.cz/cs/novinky/a/starosta-neni-terc-za-24-hodin-vzniklo-sest-nastroju-proti-zahlceni-uradu-a-utokum-na-sitich
  - label: TV report (video)
    url: https://www.youtube.com/watch?v=xPXNTiJyZ-Y
---

In November 2026 I joined **Starosta není terč** ("The mayor is not a target"), a hackathon held at the University of South Bohemia in České Budějovice. Thirty people in six teams had 24 hours to build a working prototype. Our team, **Ypsilon**, came first.

<figure>
  <img src="/images/mayordesk-team.webp" alt="The five members of team Ypsilon working on laptops around a shared table, with a whiteboard of notes behind them" width="1500" height="693" />
  <figcaption>Team Ypsilon at work during the hackathon.</figcaption>
</figure>

## The problem
Town halls get squeezed from two sides. A single freedom-of-information request can contain dozens of questions for several departments. Meanwhile, the same false claim can spread across several Facebook discussions, and a real threat can get lost among the comments.

## What we built
**MayorDesk** is built around one idea: **answer once**. A fact the town hall has checked should answer the next letter and the next Facebook rumour. It keeps a shared database of verified information, which staff can use both to answer information requests and to respond to false claims online.

It also:
- sorts comments and groups claims that keep repeating
- flags possible threats
- drafts replies based on the checked facts

The AI only sorts and drafts. A person approves, edits or rejects every reply, and honest criticism is never hidden automatically. We demonstrated it on made-up requests and comments, using real public information about the Czech town of Stonařov.

Under the hood, it's a Python (FastAPI) and PostgreSQL backend with a React and TypeScript interface, and a language model for sorting and drafting.

## My part
I worked on the product and user experience: what MayorDesk should do, and how it should feel to use for someone in a busy town office. I also worked on the documentation, and on the cost analysis with Anmol.

## The team
Aadish Parashar (team leader), Anmol Rawat, Allabakash Gulamohammed Ghodesawar, Chinmoy Jyoti Bora and me.

The hackathon was organised by the Union of Towns and Municipalities of the Czech Republic, together with the University of South Bohemia and Transfera.cz.
