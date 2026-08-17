# Photo access and privacy

## Where photos come from

On iPhone and iPad, photos come from the user’s Apple Photos library. On Android, they come from the system media library. Expo Media Library provides the native permission and asset-query boundary. The browser preview uses demo assets because it cannot expose a phone’s library through this native adapter.

## Permission flow

1. Explain why access is useful before the operating-system prompt.
2. Request access only after the user taps an explicit action.
3. Accept limited-library access as a complete path.
4. If denied, preserve the current screen and offer system-settings guidance or demo mode.
5. If access changes while the app is open, revalidate the selected asset IDs.

Selected photos are used for private, on-device comparisons. Any later feature that uploads or shares photos requires new copy, consent, and store-disclosure review.

## Data-flow contract

```text
System photo library
  → user-authorized asset IDs and local URIs
  → bounded selection in app memory
  → local grouping and comparisons
  → explicit favorite, album, or save action
```

No image binary, thumbnail, filename, face data, EXIF payload, or location is sent to Supabase or analytics. The active session may hold asset ID, URI, dimensions, and creation time. These values are cleared when the process ends because unfinished-session persistence is not included.

## Query limits

- Never enumerate the entire library on app launch.
- Require a user-selected album, date range, picker result, or explicit bounded recent-photo limit.
- Load thumbnails incrementally and release off-screen image resources.
- Fetch full-resolution data only for the currently viewed comparison or an explicit output action.
- Handle deleted, cloud-only, and inaccessible assets without terminating the session.

## Mutating the library

Comparison choices only modify session state. They do not delete, hide, edit, or overwrite originals. Favorite, create-album, and save operations are separately labeled actions and must show partial failures. Permanent deletion is excluded.

## Threat model

| Risk | Required control |
| --- | --- |
| Over-broad access | Explain access, support limited selection, and issue bounded queries |
| Accidental upload | No network call accepts a photo URI or image binary |
| Sensitive metadata leakage | Analytics allowlist excludes filenames, locations, faces, and EXIF |
| Stale asset reference | Validate availability before comparison and output actions |
| Privileged backend key exposure | Only public publishable/anon values may use `EXPO_PUBLIC_` |
| Unclear deletion effect | No permanent-delete control and explicit preservation copy |

## Device verification matrix

Test the following on physical devices before distribution:

- iOS: first grant, limited grant, add more limited photos, deny, revoke in Settings, iCloud-only asset, large HEIC, screenshot, Live Photo representative.
- Android: selected-photo access where supported, full grant, deny, revoke, cloud-backed item, large JPEG, screenshot, rotated image, and manufacturer gallery variation.
- Both: empty selection, one item, 100+ items, asset removed during a session, low memory, background/foreground, offline mode, and partial album/favorite failure.
