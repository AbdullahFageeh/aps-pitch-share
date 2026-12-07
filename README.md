# Arab Psychedelic Society

> A culturally grounded digital platform for education, care, research, and community around psychedelic conversations in the Arab world.

![Arab Psychedelic Society project card](og-image.png)

## Meeting with APS? Start here

The [APS meeting pack](https://abdullahfageeh.github.io/aps-pitch-share/meeting/) is one page that shows the live website, the content kit, the posting timetable, the story designs, the logo options, and the admin control panel, with a working link for each. It also includes a 35-minute run sheet and the six decisions APS needs to make.

## Project card

| Area | Status |
|---|---|
| Public website | Live on GitHub Pages |
| Languages | English and Arabic with RTL support |
| Admin control panel | Built in a separate private repository |
| Content workflow | Draft, preview, save, and publish through the CMS |
| Website repository | This repository is the canonical public main repo |
| Legacy preview repo | Preserved in `archive/aps-preview` |

### Links

- **APS meeting pack:** <https://abdullahfageeh.github.io/aps-pitch-share/meeting/>
- **Live website:** <https://abdullahfageeh.github.io/aps-pitch-share/>
- **Visual project board:** <https://abdullahfageeh.github.io/aps-pitch-share/project-board.html>
- **Visual kit gallery:** <https://abdullahfageeh.github.io/aps-pitch-share/kit/>
- **Posting timetable:** <https://abdullahfageeh.github.io/aps-pitch-share/kit/posting-timetable.html>
- **CMS control panel:** <https://github.com/AbdullahFageeh/aps-control-panel> (private)
- **Archived preview history:** [`archive/aps-preview`](https://github.com/AbdullahFageeh/aps-pitch-share/tree/archive/aps-preview)
- **Volunteer application form:** <https://docs.google.com/forms/d/e/1FAIpQLSf6aXbrBKzg83o4gJu-sREYRGJejyDKkiKDLMjqD8WyI9t_gg/viewform>

## What has been built

### Public website

- Bilingual English/Arabic experience with an RTL Arabic mode.
- APS hero section with culturally grounded positioning and calls to action.
- Founder and team profiles for Haya Alhejailan, Dr. Nat Rustom, and Noor Ramadhan.
- Press and media section with external coverage and the Third Culture Therapy feature.
- Research updates with dated summaries and source links.
- Recommended watching section including *How to Change Your Mind* and *Mind Field: Ayahuasca*.
- Volunteer section connected to the APS Google Form.
- Safety and responsible-use guidance.
- Instagram, contact, sharing-image, favicon, and SEO metadata.
- Ambient oud-inspired audio with a visible on/off control.
- Responsive layouts and mobile-length cleanup.

### Accessibility and experience polish

- WCAG AA contrast improvements for key text and interface elements.
- Clearer calls to action and readable Arabic/English content.
- Keyboard-friendly native links and controls.
- Mobile layout fixes and reduced duplicate page paths.
- GitHub Pages deployment files, including `.nojekyll` and `robots.txt`.

### Brand and project materials

- Sand & Bloom logo direction.
- Arab Ribbons logo option and comparison page.
- Logo decision and comparison pages.
- Visual dashboard/showcase pages for presentations and meetings.
- Eight-week content calendar.
- Arabic QA report.
- Fact-check report.
- Pitch email draft.
- Carousel and FAQ visual assets.
- Team photography, ambient audio, favicon, and social sharing image.

## Repository structure

```text
.
├── index.html                 # Canonical public APS website
├── audio/                     # Ambient audio asset
├── team/                      # Founder portraits
├── kit/                       # Content, QA, fact-check, and pitch materials
├── meeting/                   # APS meeting pack: run sheet, screenshots, formatted reports
├── dashboard.html             # Project status and deliverables board
├── showcase.html              # Visual project showcase
├── project-board.html         # Full visual map of the project
├── logo-*.svg                 # Logo directions and brand assets
├── og-image.png               # Social sharing and project card image
├── .nojekyll                  # GitHub Pages configuration
├── robots.txt                 # Crawler guidance
└── REPOSITORY-MERGE.md        # Consolidation notes
```

## Repository consolidation

`aps-pitch-share` is the canonical public website repository and the only website source intended for normal editing. The former `aps-preview-ad5a39` repository has been preserved through the `archive/aps-preview` branch and its history is included in this repository.

The CMS/admin application is intentionally separate in the private [`aps-control-panel`](https://github.com/AbdullahFageeh/aps-control-panel) repository so admin code, authentication, database configuration, and public website assets remain clearly separated.

The legacy GitLab repository was checked during consolidation but requires separate GitLab authentication, so it has not been claimed as merged here.

## Current status

The public website is live and the CMS is implemented but has not replaced the public GitHub Pages site. CMS publication remains a separate, explicit step.

Before treating the site as final, APS still needs to confirm the official logo, contact details, team approvals, clinical/content review, and any public fundraising or partner information.

## Local preview

This is a static GitHub Pages site. From the repository root, run any simple local server, for example:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.
