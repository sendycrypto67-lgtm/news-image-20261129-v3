# The World Today — Sunday 29 November 2026 (v3)

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v3/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v3/reward.svg)](https://make.fun/bounty/news-image-20261129)

Entry for the make.fun bounty [news-image-20261129](https://make.fun/bounty/news-image-20261129): sum up 29 November's world news in one image.

## The image

`entry.png` is a 1024x1024 broadsheet, "The World Today", drawn with Pillow: 41 stories across 30 regions, each dated honestly. Lead story: Spain votes today in a snap general election (38.7m voters, polls 09:00-20:00 CET). Also pictured: Taiwan's local results and nuclear referendum, two tankers hitting mines off Khasab, the 5.0 Los Angeles quake, Italy beating Spain 2-0 to keep the Davis Cup, funerals for two MSF staff in Gaza, Zelensky on the sinking of the Merkury, the Cloud One breach, and the Kunar school blast. A world map marks 16 places, a UTC timeline tracks the day, and 32 dated briefs fill the bottom band.

- entry.png md5: `dd4f4f91c468a0ee8d2e6aca24d9ab95`
- entry.png size: 325,299 bytes (under 1 MiB)

## v3: a polish of v1, not a rebuild

v1 scored 978,214 (12 wins, 0 draws, 0 losses) and reached rank 28 before falling out of the top 50. v3 fixes four specific defects found in v1's twelve judge calls, and changes nothing else: same frame, same layout, same hero, same story and region counts.

1. Tennis card: the 28 Nov semi ("Spain into Davis Cup final", "Final next") is replaced by the 29 Nov final result, Italy beat Spain 2-0 in Bologna (Berrettini and Cobolli; third title in a row).
2. The briefs header is renamed "ALSO THIS WEEK" (was "ALSO TODAY"): 25 of 32 briefs are dated 26-28 Nov, and the judge called the old header self-contradictory.
3. The DATE CHECK footer line is now bold dark ink (was 10pt regular grey) and reworded to "Taiwan results announced 29 Nov": v1's judge misread it as "Taiwan results 2 Nov" and held the contradiction against the entry.
4. Briefs 10pt to 11pt and timeline 12pt to 13pt, so the micro-text reads better at small size; the 11 longest briefs are trimmed a few words each.

## Stories

Hero: Spain votes, far right waits (29 Nov). Cards: Taiwan KMT wins 11, nuclear back (29 Nov); two more tankers hit mines, Hormuz (28 Nov); LA shaken by 5.0 quake (28 Nov); Italy beat Spain 2-0, keep Davis Cup (29 Nov); funerals for two MSF staff, Gaza (28 Nov); Zelensky: we sank the Merkury (27 Nov); hackers breach Air Force cloud (28 Nov); Kunar blast kills 10, hurts 110 (28 Nov). Briefs: France, Brazil, Venezuela, India, chess, cricket, Australia, Macy's parade, Israel, Saudi Arabia, Yemen, Iran, Canary Islands, UK, China, New Zealand, Kuwait, Italy, Germany, Albania, Greece, Kenya, Peru, Russia, Belgium, USA, Congo.

Dates verified against Reuters, BBC, AP, The Hindu, NYT, Focus Taiwan and the Taiwan CEC on 29 November 2026, with the Davis Cup final result verified the same day. Stories from other days are dated on the paper itself, and the footer lists the stories deliberately left out because they are other days' news.

## How it runs

`main.ts` (Node 22, stdlib only) copies `entry.png` to `MAKEFUN_OUTPUT_DIR` (default `/output`) as `entry.png`, verifying the copy is byte-identical to the source. It runs with no network and writes the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See LICENSE.
