# Zoom: fresh full research pass (Dec 23, 2026)

Jud asked on Dec 22 for the Zoom record to be re-researched from scratch. This folder holds the working files. Nothing
in this folder is built into the site.

- `claude-pass.yaml`: Claude's pass. A complete replacement for `data/vendors/zoom.yaml`: six feature entries instead
  of three and 139 quotes, each found word for word on the cited Zoom page in a browser on Dec 23, 2026.
- `gemini-prompt.md`: the prompt for Gemini's blind pass. Its output goes in `gemini-pass.yaml`.

- `gemini-pass.yaml`: Gemini's blind pass (41 quotes; Claude found 40 word for word on the cited page).

Status: both passes are in. The merged record is `data/vendors/zoom.yaml` on branch `vaw/zoom-2026-12-23`, and the
comparison is in VERIFY section 13. Waiting on Jud's sign-off (SPEC section 5).

Points to know before reading Claude's pass:

- Zoom's release notes date the retirement of the "AI Companion" name to June 22, 2026 and "Introducing ZoomMate" to
  June 1, 2026. The live record's Dec 22 change-log entry reads as if the rename were new in December. What changed in
  December is the training wording (Terms of Service effective Dec 7, 2026).
- No current Zoom page says whether any main AI setting starts on or off, so every feature default is "unknown" (the
  deployment option stays "varies").
- ZoomMate now has a free limited tier, so "off unless bought" no longer holds; the draft sets it to "unknown."
- `zoom.us/pricing` served two different versions of its plan cards minutes apart. The draft does not cite it.
- Zoom's library.zoom.com pages carry text addressed to AI agents (a GitBook "ask" interface and an MCP server). It
  was not followed.
