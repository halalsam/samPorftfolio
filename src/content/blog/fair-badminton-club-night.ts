import { image } from '../media';
import type { PostSource } from '@/lib/blog';

// DRAFT, written from the CourtPilot case study and docs/blog-topics.md (#3).
// Check every line, set the real publish date, then remove `draft`.

const post: PostSource = {
  slug: 'fair-badminton-club-night',
  title: 'How to run a fair badminton club night without a peg board',
  description:
    'Why peg boards feel unfair, what a fair club night actually means, a rotation you can run on paper tonight, and when an app is worth it.',
  published: '2026-12-30',
  reader: 'client',
  cover: image('/projects/courtpilot/court-zoom.jpg', 'CourtPilot showing four courts, the players on each and why they were picked', 1600, 1000),
  project: 'courtpilot',
  tags: ['badminton', 'club night', 'court rotation', 'peg board'],
  draft: true,
  body: `
Most badminton clubs still decide who plays next with a peg board. Players hang their peg in a queue, the next four pegs go on court, and a volunteer keeps it moving. It works, in the sense that games happen. But ask around at the end of the night and you will hear the same complaints every week.

I spent a lot of this year on that problem while building [CourtPilot](/projects/courtpilot), a desktop app that runs club nights. This post is what I learned, including the parts you can use tonight with a pen and paper.

## Why a peg board feels unfair

A peg board only knows the order people joined the queue. It doesn't know anything else, so the same problems come back every session:

- **Uneven court time.** Someone who arrives early and someone who pegs in late can end the night several games apart.
- **The same partners.** Friends peg in together, so they play together, again and again.
- **Lopsided games.** Four pegs in a row can mean your two strongest players against two beginners. Nobody enjoys that game, including the winners.
- **It depends on one volunteer.** When they are busy or away, the board drifts and arguments start.

None of this is anyone's fault. The board simply can't see skill, history or who has been waiting longest.

## What "fair" means on a club night

Before fixing anything, it helps to write down what fair means. When I wrote the spec for CourtPilot, it came down to four rules:

1. **Equal games.** By the end of the night, nobody should be more than one game behind anyone else.
2. **Nobody sits out twice in a row.** Waiting is fine. Waiting two rounds back to back is what makes people leave early.
3. **Balanced teams.** Each game should be close enough that either side could win.
4. **Variety.** Partners and opponents should change, so nobody plays with the same person all evening.

These rules pull against each other. The most balanced game might need someone who just played, and the fairest queue might produce a lopsided four. Any system, paper or software, is a trade-off between them.

## A rotation you can run on paper tonight

You don't need software to do better than a peg board. You need a sheet of paper and two columns.

1. **Give everyone a rough grade** from 1 to 10 when they arrive. It doesn't have to be exact. Strong, average and learning is enough to start.
2. **Keep a tally of games played** next to each name.
3. **When a court frees up, pick the four people with the fewest games.** If there is a tie, take whoever has been waiting longest.
4. **Split the four to balance the game.** Rank them by grade and pair the strongest with the weakest, against the middle two.
5. **Glance at the last round.** If two of the four just partnered, swap the pairs around.

It takes a minute per court. It already fixes most of what people complain about, because the queue now follows games played instead of who pegged in first.

## When software is worth it

Paper starts to struggle once you have more than three or four courts, players arriving and leaving all evening, or a volunteer who wants to play too. That is where an app helps.

Apps like ePegboard, Badmatch and Kourt already exist. If your club just wants the queue off the wall, try one of them first. A ready-made app costs far less than anything custom.

Custom software makes sense when your club has rules the existing apps don't handle, needs to work without internet in a hall with no signal, or wants check-in, fees and reports in the same place.

## What the simulations showed

The part of CourtPilot I'm proudest of is that it wasn't tuned by feel. I simulated whole club nights with players of hidden "true" skill, replayed them on fixed seeds, and only accepted settings that passed a strict bar:

- games played never more than **one** apart
- nobody sitting out two rounds in a row
- **80%** of courts within a 40 to 60 predicted balance
- no partner pair repeating more than twice in a night

The surprise: my first weights failed. When balance mattered too much, the engine kept picking the "perfect" game and some players fell three or four games behind. Fairness to the queue had to count for more than a perfect match-up. If you run a paper rotation, the same lesson applies: **games played comes first, balance second.**

## Want this for your club?

CourtPilot runs a whole club night on one Windows PC, fully offline, with a TV screen that tells everyone where to go. It isn't on general sale. If you run a club and want to talk about it, or you have a different problem that needs building, [send me an enquiry](/contact).
`,
};

export default post;
