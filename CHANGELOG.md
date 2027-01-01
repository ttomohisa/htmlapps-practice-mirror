# Changelog

## Unreleased

- Keep camera and Review messages in the selected language during startup, preparation, suspension and after Stop.
- Allow Cancel save, Back to practice and Stop during clip creation. Discard incomplete exports and release the camera on Stop.
- Fix very short clips that could finish recording before the first video frame was captured.
- Check the recorded WebM before download and keep the selection available for retry if recording ended early.
- Remove the obsolete app version from bundled credits and align Review readiness and footer checks with the current behavior.

## [1.2.1] - 2026-12-26

- Distinguish insecure pages from a missing camera API or denied permission. Refresh the current instructions when switching languages.
- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a Copy version info action with a manual fallback when clipboard access is denied.

## [1.2.0] - 2026-12-05

### Added

- Display-only Review zoom (1–4×), pinch, pan, and reset.
- Change delay (1–30 seconds) during Practice without reacquiring the camera; rebuild history with the new delay.

### Changed

- Compact delay timeline and clearer bilingual setup labels.
- Dark phone camera workspace, direct Stop/Fullscreen controls, larger portrait Review and Speed / Save shortcut.
- Build information in Help; consistent desktop footer and no header version badge.

### Fixed

- Preserve the displayed aspect ratio when reducing processing quality or reconnecting.
- Prevent conflicting Review and live transitions, stale Review completion after Stop, and disabled delay controls after live recovery.

### Validation

- Added source and synthetic-camera browser regression coverage. Physical-device and long-duration checks remain owner review gates.

## [1.1.1] - 2026-11-11

### Fixed

- Prevented background/resume and screen Wake Lock races when a session is stopped or the tab is switched.
- Decoded Review exports from the nearest preceding key frame instead of the beginning of long retained history.
- Made frame stepping follow actual encoded-frame timestamps when frames are dropped.
- Switched multiple desktop cameras using real device IDs when facing-mode switching is unavailable or selects the same camera.
- Fixed the Japanese camera-interruption notice while reviewing.
- Preserved guides added after Clear when Undo restores the previously cleared guides.

### Validation

- Source and distributed single-HTML files updated together, keeping the synchronized Canvas rendering change from v1.1.0.
- Browser CI and physical-device checks must be reviewed before merge; Android tearing was confirmed resolved by the app owner.


## [1.1.0] - 2026-11-06

- Added camera positioning preview before practice.
- Kept Review visible and tappable throughout Practice; only auxiliary tools auto-hide.
- Anchored review to the displayed frame with bounded history.
- Disabled low-latency front-buffer canvas presentation, which can introduce line-like tearing during delayed playback.
- Added range selection, looping and selected-range WebM export.
- Paired range times with their actions and made loop ON/OFF visible in text and a switch.
- Simplified mobile layout, landscape side controls and explicit guide editing.
- Reworked phone preparation and session screens into a flat media workspace with a centered play control, adjacent seek bar, quiet speed selector and consistent disclosures.

- Moved the existing footer version into Help while retaining its visibility rules.
- Fixed range input rounding rejecting an unchanged full-clip endpoint.
- Added main-only version tagging and GitHub Release publication after full validation, with both standalone HTML variants and SHA-256 checksums.

## [1.0.2] - 2026-10-22

### Fixed

- Removed the redundant outer help scrollbar and locked background page scrolling while help is open, retaining a fixed header and fully scrollable help content.
- Refined Japanese introductory text and shortened the English introduction without clipping or forcing a single line on phones.
- Hid the footer on smartphones and stabilized title sizing across Japanese/English switches.
- Kept landscape Practice/Review controls below the video instead of a right-hand panel.
- Added camera-free bilingual responsive regression checks, including short-view help reachability and repeated dismissal.

## [1.0.1] - 2026-10-08

### Added

- Quick 10 / 30 / 60 / 180 second Review-history presets, with the existing custom field retained.
- Camera-free source-level regression tests for timing drafts, preset selection, persistence, and bilingual header labels.

### Fixed

- Language changes no longer replace invalid or empty timing drafts with the last saved value or hide custom delay entry.
- A custom delay equal to a preset remains editable instead of unexpectedly collapsing.
- The header keeps its version badge visible at 320px instead of clipping it alongside the app name.
- The language button identifies its destination in localized accessible labels/tooltips, Help exposes a matching tooltip, and its hit target stays at least 44 pixels.

## [1.0.0] - 2026-10-07

### Stable release

- Promoted the v0.9.0 release-candidate feature set to the first stable Practice Mirror release.
- Published the verified GitHub Pages demo and repository-root single HTML download path.
- Rewrote Japanese / English README files using the public-app structure established by PDF Organizer: demo, quick start, usage, Pages publishing, build layout, privacy, limitations, dependencies, and contribution guidance.
- The release includes the generated repository-root `practice-mirror.html`; release CI regenerates and verifies the current Japanese / English desktop/mobile screenshots.
- Core behavior remains: configurable delayed Practice, 10–180 second Review history, frame inspection, guides/Mirror, seekable WebM save, adaptive performance, reliability recovery, and mobile/accessibility support.


## [0.9.0] - 2026-10-07

### Fixed

- Review playback recreates the decoder from the nearest actual key frame after seek/flush, preventing `VideoDecoder` delta-frame restart failures.
- Review export now prioritizes seekability: MediaRecorder creates one WebM Blob, then embedded `fix-webm-duration` 1.0.6 repairs duration metadata before download.
- Fullscreen centers the video horizontally and aligns the control rows with the video width.
- Review mode constrains video height so the complete video and seek bar fit in the normal desktop/mobile viewport.

### Added

- Configurable Review history from 10 to 180 seconds, defaulting to 10 seconds and persisted locally.
- Review remains available after about 10 seconds even when a longer maximum is selected.
- 2x Review playback.
- Smartphone Practice tools toggle with the panel closed by default.
- Collapsed Review Save section.
- Pinned `fix-webm-duration` dependency and lock entry.

### Changed

- Long Review history reuses encoded packet payloads when freezing Review and batches history pruning to avoid unnecessary long-buffer overhead.
- Review controls are grouped into a compact Review dock with Back to practice and Stop together.
- Review saving is WebM-only in v0.9.0 so the file can be post-processed locally for seekability.
- Release documentation and checklist updated for the revised Review/save behavior.
- User-approved Practice Mirror SVG remains the canonical favicon/header icon.

## [0.8.0] - 2026-10-07

### Added

- Dedicated polite screen-reader status region.
- Keyboard-aware Practice auto-hide.
- 44px-class touch targets and mobile accessibility test matrix.

### Changed

- Smartphone/landscape layout, focus transitions, guide ARIA semantics, safe-area handling, and Review accessibility were polished.

## [0.7.0] - 2026-10-07

### Added

- Generation-safe media callbacks, bounded queues, live watchdog, limited recovery, background/resume lifecycle, Review decoder isolation, and reliability test matrix.

## [0.6.0] - 2026-10-07

### Added

- Capability tiers, four-second performance monitoring, and adaptive processing profiles down to lower FPS/resolution targets.

## [0.5.0] - 2026-10-07

### Added

- 1–30 second delay controls, camera switching, Fullscreen, Screen Wake Lock, Practice auto-hide, and landscape layout.

## [0.4.0] - 2026-10-07

### Added

- Explicit local Review clip saving and editable output filename.

## [0.3.0] - 2026-10-07

### Added

- 0.25x playback, frame stepping, guides, and Mirror.

## [0.2.0] - 2026-10-07

### Added

- Fixed previous-10-second Review with playback, seek, and return-to-practice.

## [0.1.0] - 2026-10-07

### Added

- Initial delayed-camera implementation, local-only CSP, Japanese/English UI, and standalone build.
