# Practice Mirror — Application Specification

Status: Released
Current version: v1.2.1
Target: Browser Kitty

## Current behavior (v1.2.1)

- Start camera opens a live positioning preview. Start practice begins delayed processing. Changing the delay (1–30 seconds) during practice keeps the camera active and rebuilds the buffer and Review history.
- Review becomes available once the displayed frame has decodable history spanning at least one frame interval. The 10–180 second setting limits how much can be reviewed and defaults to 10 seconds. Even a short clip can be reviewed. Retained compressed history includes the delay and is bounded by time, packet count and 64 MiB.
- Review opens paused at the displayed endpoint. Zoom (1–4×) and pan affect only the display. Select a range for looping or original-speed, seekable WebM export. Export excludes audio, guides and display mirroring.
- Phone sessions use a dark media workspace with direct Stop and Fullscreen controls. Short landscape puts controls beside the aspect-preserving video. Review stays visible when auxiliary tools auto-hide.
- Guide movement requires explicit editing. Returning to practice rebuilds the delay while showing the live view.
- Distinguish insecure pages from a missing camera API or denied permission. Refresh the current instructions when switching languages.
- Earlier version sections below describe historical behavior. Release verification uses the current behavior above and RELEASE_CHECKLIST.md.

## Unreleased interaction fixes

- Switching Japanese and English keeps the active camera request, stopped notice, pause, warm-up and Review preparation messages in sync with the current state. Preserve progress, durations and technical details.
- During export, Cancel save discards the pending file and keeps the paused Review, selected range and edited filename. Back to practice cancels the export and rebuilds the delay. Stop cancels the export and releases the camera immediately. Keep Stop reachable on desktop, phones and in fullscreen.
- Cancel, Stop, returning to practice and background suspension release temporary export resources. An interrupted export must never download a partial file or change the status of a later export, even if recording or WebM duration repair finishes late.
- A completed WebM must contain playable video even for the shortest valid range. Schedule the last frame at the selected endpoint so a slow decoder flush does not extend the clip. Wait for the recorder to start before stopping it. Keep cancellation available throughout.
- Before download, check the local WebM for a video track and a finite positive duration. Allow for normal frame timing jitter. If the file is unreadable or ends more than 0.3 seconds early, retain the selection and filename and explain how to retry. Cancellation during this check must release the temporary media and suppress the download.

## Product definition

Practice Mirror is a local-first delayed camera mirror for self-practice.

Move → delayed view → Review if needed → adjust → move again.

## Shared build-information placement

- Show the version in the desktop footer and in About this app at the end of Help. Keep the localized processing note accessible.
- Make About this app available even when reviewing footage or using a short screen.

## v1.1.0 responsive polish

- Help uses one scrollable body and a fixed dialog header; background page scrolling is locked only while the dialog is open; the final item remains reachable on short screens.
- The Japanese tagline is “動いた直後にさっきの自分を確認する”; the subtitle is “1〜30秒の遅延表示と振り返り”.
- The concise English introduction fits one line at desktop width and wraps normally on phones.
- Smartphone portrait and landscape hide the footer and retain the same brand title size when switching languages. Browser text inflation is normalized without disabling user zoom.
- Practice and Review place controls beside the video in short landscape viewports.
- Automated Chromium coverage includes 320/390px portrait, 844/932px landscape, desktop, and short desktop in Japanese and English. These are emulated viewports, not physical-device certification.

## v1.0.1 settings polish

- Review settings offers 10 / 30 / 60 / 180 second presets alongside the existing 10–180 second integer field.
- Presets commit immediately to local storage and clear any invalid Review draft. Only the last valid setting is restored after reload.
- Language changes preserve unfinished/invalid delay and Review drafts, custom delay mode, and localized validation messages. A custom delay that matches a preset remains editable during the current editing session, including language changes. Reload restores the saved value using the matching preset when available.
- The Review summary shows the last valid maximum; no preset is highlighted for a different or invalid draft.
- Language control displays the destination EN / JA with localized destination `aria-label` / `title`; Help has a matching localized title.
- No camera capture, microphone, codec, export, persistence-key, or network boundary changes.
- Camera-free settings behavior is covered by source-level unit tests; physical-camera capture, timing/latency, and device-specific checks remain separate manual gates.

## v1.0.0 release scope

v1.0.0 promotes the validated v0.9.0 release-candidate behavior without adding a new product category.

- Delayed Practice: 3 / 5 / 10 / 15 second presets and custom 1–30 seconds.
- Review history: default 10 seconds, configurable 10–180 seconds.
- Review playback: 0.25x / 0.5x / 1x / 2x, seek, frame stepping, key-frame-safe decoder restart.
- Review export: seekable WebM with embedded `fix-webm-duration` 1.0.6.
- Guides, Mirror, camera switching, Fullscreen, Screen Wake Lock.
- Adaptive performance, bounded compressed queues, limited live recovery, background/resume handling.
- Mobile-first layout, keyboard access, focus management, and screen-reader status announcements.
- Japanese / English UI in the same standalone HTML.
- No microphone capture and no runtime external connection from the standalone app.

## Distribution

The normal build generates:

- `dist/index.html` — readable standalone / GitHub Pages artifact.
- `practice-mirror.html` — byte-identical repository-root copy.
- `dist/index.self-extract.html` — gzip self-extracting standalone.

The v1.0.0 release branch includes the generated `practice-mirror.html`. The screenshot workflow regenerates and verifies the Japanese/English desktop/mobile screenshots on release PRs.

## Privacy boundary

- CSP contains `connect-src 'none'`.
- Camera capture uses `audio:false`.
- Camera frames and Review data remain in browser memory.
- `fix-webm-duration` is exact-version pinned, SHA-256 locked, and embedded at build time.
- Export uses temporary local Canvas / MediaRecorder / Blob URLs only after explicit Save.
- No app analytics, telemetry, CDN runtime, or media-upload endpoint.

## Release validation

`RELEASE_CHECKLIST.md`, `MOBILE_ACCESSIBILITY_TEST_MATRIX.md`, and `RELIABILITY_TEST_MATRIX.md` remain the release validation references. Static CI verifies packaging, runtime-network boundaries, key-frame restart safety, seekable WebM output, Review layout, configurable Review history, icon consistency, and accessibility/reliability regression markers.

Manual device checks must not be represented as completed unless they were actually run.

## Review control clarity

Start and end each group their numeric time (seconds) with a current-position action. Narrow screens use separate rows; full-range reset is secondary. Loop shows ON/OFF text and a switch position alongside its localized label, synchronized with aria-pressed through language changes.

## Phone visual hierarchy

At widths up to 760px, preparation is left aligned with underlined delay presets and one full-width start action. Sessions use a flat media workspace without nested cards. Review puts seek/time before centered play and frame controls; playback speed uses a quiet segmented row. Return, range, export and settings retain text labels, keyboard access and 44px targets. The loop ON/OFF state remains explicit. Camera geometry and media behavior are unchanged.

## Video presentation

The shared Practice/Review video canvas requests synchronized compositing (`desynchronized:false`). Front-buffer rendering must not be requested: it can expose partial frame updates as tearing. Camera acquisition, codec selection, delay timestamps, guides and exported video are unchanged. A Chromium regression checks the effective canvas context attributes before the camera workflow. Physical Android display scanout still requires device verification.

## Persistent Review action

During Practice, auto-hide affects only auxiliary tools. The Review action and delay summary stay visible, pointer-accessible and in the accessibility tree, including after idle time and in fullscreen. Hidden auxiliary tools remain inert and leave the tab order; tapping the video restores them. Preview, warm-up, Review and keyboard interaction retain their existing auto-hide guards.

## Range input precision and release pipeline

Range fields show milliseconds and preserve exact microsecond timestamps when an unchanged endpoint is reparsed. Their native step and maximum match the displayed precision. Out-of-range/reversed/empty ranges remain invalid. The main-only release workflow tests the revision before tagging and publishes both standalone variants with SHA-256 checksums. PR runs validate/package only; release mutation is restricted to main. See docs/RELEASING.md.

## Offline application information

- Keep the app title, language switch and Help in the header. Use the desktop footer for the version, the app license and the configured GitHub link. At 820 CSS pixels or less hide the informational footer, preserving controls and operational notices.
- Finish Help with a collapsed **アプリ情報 / About this app** section. Show the same release version, a UTC build timestamp and the original license. Keep the source address readable offline. A repository link opens only at the user's request.
- Copy only the public app name, version, build time, variant and source revision when available. If clipboard access fails, offer the same text for manual copying. Never read the clipboard or include file paths or user input in this operation.
- Test both languages with a keyboard, a narrow viewport and a clean offline browser. Verify the last line of the license is reachable, Escape closes Help and keyboard focus returns to the trigger.
- Keep `src/app-info.json` aligned with `LICENSE`, the repository configuration and the actual distributed components. The builder reads these files locally through `scripts/expand-app-info.ps1`. Review the original attribution, license, notice, applicable source and distribution terms before changing a component or its recorded digest. Bundled text hashes use UTF-8 without BOM, trimmed and with LF line endings.
