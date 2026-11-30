<div align="center">

# 42.195

**A cinematic, scroll-driven atlas of the world's marathons.**

Seven Majors, the races beyond them, and the 42,195 metres they all share.

[**View the live site →**](https://noahymurphy-ctrl.github.io/world-marathons/)

<br>

<img src="docs/screens/hero.jpg" alt="Hero: thousands of runners streaming toward the Brandenburg Gate under the headline 'Forty-two kilometres, one hundred and ninety-five metres.'" width="100%">

</div>

<br>

## What's inside

A single static page, built as a fun experiment in motion design. Every section is driven by a different scroll or pointer animation.

| | |
|---|---|
| <img src="docs/screens/majors.jpg" alt="The Seven Majors curtain slider showing Boston"> | <img src="docs/screens/landmarks.jpg" alt="Stacking photo cards of landmarks on marathon courses"> |
| **The Seven Majors.** A full-bleed curtain slider: Tokyo, Boston, London, Sydney, Berlin, Chicago and New York. | **The course is the city.** Landmark cards stack up and sink away as you scroll. |
| <img src="docs/screens/pace.jpg" alt="Elite runners with a data-glyph overlay"> | <img src="docs/screens/beyond.jpg" alt="Diagonal gallery of bucket-list marathons"> |
| **Pace.** A WebGL glyph overlay blooms across an elite pack as you scroll. | **Beyond the Majors.** Athens, Big Sur, the Great Wall, Everest and more on a diagonal gallery. |
| <img src="docs/screens/index.jpg" alt="Hover index of marathon cities with a preview card"> | <img src="docs/screens/faces.jpg" alt="Scale slider of runner photos"> |
| **The Index.** Seventeen races worth the airfare; your cursor is the spotlight. | **Faces of the road.** A draggable strip of runners from every start line. |

<div align="center">
<img src="docs/screens/finale.jpg" alt="Finale: 'The start line is waiting.' with landmark photos flying toward the viewer" width="100%">
</div>

## The page, section by section

1. **Gooey preloader** that melts into the hero
2. **Floating navbar** that folds into a pill, plus a **two-level drawer** of every race
3. **Text reveal** of how the distance was set in 1908
4. **Rotating words** wheel of host cities
5. **Echo headline**: "42.195" grows a 3D slab of copies
6. **Curtain slider** for the Seven Majors
7. **Split-flap departures board** (click it)
8. **Stacking cards** of course landmarks
9. **Process rail**: the anatomy of race day, from the gun to the line
10. **ASCII / WebGL overlay** on an elite pack
11. **Feature dialog**: why the marathon is 42.195 km
12. **Diagonal gallery** of bucket-list races
13. **Hover index** of seventeen cities
14. **Scale slider** of runners
15. **Magnetic tag cloud** to sweep through
16. **Accordion** FAQ
17. **Image fly-in** finale

## Run it locally

No build step. Any static server works:

```bash
cd world-marathons
python3 -m http.server 8642
```

Then open <http://localhost:8642>. It is tuned for a 14" laptop screen (about 1512 × 860) and holds up on larger displays.

## Built with

- [GSAP](https://gsap.com) and its plugins (ScrollTrigger, SplitText, Draggable, and others), plus [three.js](https://threejs.org) for the glyph overlay
- Animation components from the free [Annnimate](https://annnimate.com) starter pack, restyled and wired together in `css/site.css` and `js/`
- Type: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [Switzer](https://www.fontshare.com/fonts/switzer)

```
index.html        page markup
css/site.css      theme, layout and component overrides
js/content.js     race data that builds each section's markup
js/faq-menu.js    FAQ entries and drawer menu
js/site.js        preloader lock, menu wiring, deep links
vendor/           the animation components
assets/img/       photography (2800px and 1600px)
```

## Credits

All photographs come from [Wikimedia Commons](https://commons.wikimedia.org) under Creative Commons and similar licences. Each photographer and licence is listed in the site footer under **Photo credits** and in `assets/credits.json`.

This is a fan project. It is not affiliated with Abbott World Marathon Majors or any race organiser. Dates and details change, so check each race's official site before you book.
