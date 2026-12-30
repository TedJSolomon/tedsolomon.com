# Security review: House Hunt Tracker project page

Scope: staged diff against `origin/main` (static page, video, images, two list entries).

**Verdict: CLEAR WITH NOTES.** No Critical, High or Medium findings.

## Findings

| Severity | Where | Note | Suggested action |
|---|---|---|---|
| Low | `app/projects/house-hunt-tracker/page.js` (sign-in link) | The page publicly advertises the sign-in address of an invite-only app, so strangers can reach its email form. The app's own abuse protection is outside this diff and was not reviewed. | Confirm the app does not send email to unknown addresses and limits repeat requests. |
| Info | `public/projects/house-hunt-tracker/reel.mp4` | The visit form in the video shows a US time zone label. The end card shows the site owner's byline and site address. | None needed if intended. |

## Checked

- Secrets: none seen in the added code; no env files, keys or new `NEXT_PUBLIC_` values.
- Metadata: the JPEGs carry only a color profile and an encoder comment (no EXIF, XMP or GPS; no trailing data). The MP4 carries only encoder and handler tags. No names, local paths or locations found.
- Images and video frames: the household, people, addresses and listings appear made up. House pictures are illustrations.
- External links: one, to the app, with `rel="noopener noreferrer"`.
- Third-party requests: none added on page load. Video and images are served from this site.
- Noscript styles: fixed strings, scoped to this page, applied only without JavaScript.
- Dashboard and middleware: not touched. The new stylesheet is scoped to `.hht`.
- Input handling, data collection, dependencies, config: none added or changed.

## Not checked

- Video was sampled at one frame per second; the audio was not played, and music licensing was not reviewed.
- No build or browser run.

## Needs a human decision

Nothing blocking.
