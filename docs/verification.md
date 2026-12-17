# Verification notes

The production build completed using Node 22.11.0 and Next.js 16.5.3. All nine public pages were statically prerendered along with the favicon, robots and sitemap endpoints.

## Responsive browser checks

Each of the nine pages was opened and measured at the following dimensions in an in-app Chromium browser. The checks covered document width, off-screen headings, text and controls, image errors on loaded images, and a single h1. No horizontal document overflow was found. This was browser viewport testing, not a physical device lab.

| Width | Height |
| --- | --- |
| 320 | 640 |
| 375 | 812 |
| 480 | 900 |
| 768 | 1024 |
| 1024 | 768 |
| 1440 | 900 |
| 1920 | 1080 |

Visually reviewed the slideshow, phone hero, sticky header, menu, introduction, service and pricing sections, gallery, form and footer at selected sizes. Adjusted banner contrast and mobile hero fade. Rechecked the affected layouts. All home images loaded.

## Interaction checks

- Verified automatic slide movement, pause and manual slide changes.
- Used the mobile menu to open the gallery. Filtered to Mehendi, opened a photo, advanced to the next, went back by keyboard and dismissed with Escape.
- Followed the Gold package button to the form and verified Marriage and Gold were preselected. Verified the separate Mehendi service selection.
- Confirmed invalid phone feedback and a local draft containing the entered fields with no external message sent.
- Checked the five draft service rates in development and their omission in the unconfigured production build.
- Ran seven automated tests covering preselection, URL serialization, date and contact validation, asset paths, pricing, and configured and unconfigured metadata. Configuration tests use isolated fixture data.

## Pending owner inputs

Live WhatsApp delivery, telephone destinations, studio media playback and final domain validation cannot be checked without the actual inputs. No live deployment or Search Console submission was performed.
