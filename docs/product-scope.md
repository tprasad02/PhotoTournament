# Product scope

## Product definition

Photo Tournament helps high-volume casual photographers reduce a large set of similar images to a confident keeper set. It reframes camera-roll cleanup as memory curation: the product helps people decide which images best represent a moment while leaving the final judgment with the user.

## Primary user

The primary user takes many photos during trips, celebrations, group events, and everyday moments. They commonly postpone choosing favorites because comparing nearly identical images is slow and mentally tiring. They value speed, confidence, privacy, and the ability to recover from a mistaken choice.

## Core promise

Turn hundreds of photos into a relatively small number of clear decisions without forcing the user to inspect every image repeatedly.

## Successful session

A session is successful when the user:

1. Selects a bounded photo set.
2. Understands how many comparisons are expected.
3. Completes all required decisions.
4. Reviews the keeper set.
5. Confirms, favorites, saves, or adds the keepers to an album.

## Initial release capability matrix

| Area | Included | Deferred | Excluded by principle |
| --- | --- | --- | --- |
| Onboarding | Concise product explanation and permission education | Personalized returning-user onboarding | Forced account creation |
| Photo input | Manual, bounded device-library selection with limited-access support | Automatic date and event suggestions | Scanning the entire library without intent |
| Grouping | User-reviewable grouping contract and manual correction | Automated similarity grouping | Hidden grouping with no correction path |
| Comparison | Left, right, Keep Both, Neither, Undo, zoom, clear progress text | Synchronized zoom and recommendation explanation | Automatic decisions presented as final |
| Results | Keeper gallery, non-winner review, restore, favorite/save, album creation | Sharing and resume | Permanent deletion without explicit confirmation |
| Intelligence | Architecture boundary only | Ranking, explanations, personalized preferences | Uploading photos merely to enable ranking |
| Monetization | None | RevenueCat paywall after value is proven | Blocking the first useful experience |
| Backend | Not required for the core local flow | Anonymous analytics or optional sync | Service-role credentials in the client |

## Safety and trust rules

- Source photographs remain unchanged during comparison.
- A comparison choice never deletes an original.
- Non-winners remain reviewable until the user leaves or explicitly clears the session.
- The user can undo the most recent decision.
- Saving, favoriting, album creation, and deletion are separate explicit actions.
- Photos stay on device by default.
- Any future upload requires a visible explanation, narrow purpose, and affirmative consent.
- Recommendations are advisory; the user remains the decision maker.

## Product measurements

| Measurement | Definition |
| --- | --- |
| Completed curation session | A tournament reaches results and the user confirms or acts on the keeper set |
| Decisions per 100 photos | Total explicit comparison actions divided by input count, normalized to 100 |
| Median decision time | Median elapsed time between a battle becoming ready and a choice |
| Session duration | Time from confirmed selection to keeper confirmation |
| Abandonment point | Last completed screen or battle before a session ends |
| Keeper action rate | Percentage of completed sessions followed by favorite, save, or album action |
| Undo rate | Undo actions divided by decisions, used as a confidence and usability signal |
| Recommendation agreement | Future metric: accepted recommendations divided by recommendations shown |

Analytics must never include image contents, filenames, precise locations, faces, or EXIF data.

## Acceptance summary

- Every named route is reachable and has a clear purpose.
- The user can understand where photos come from before granting access.
- Denied and limited permission states have recovery paths.
- Selection is bounded and never silently analyzes the full library.
- Progress is expressed with plain language rather than decorative loading blocks.
- Results separate keepers from other photos and allow restoration.
- No route uploads or deletes a photo.
- Environment configuration is documented and secrets are ignored.
- Product, architecture, privacy, quality, and release decisions are documented before feature implementation.
