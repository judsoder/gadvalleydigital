# Zoom: fresh full research pass (Dec 23, 2026)

Jud asked on Dec 22 for the Zoom record to be re-researched from scratch. This folder holds the working files. Nothing
here is built into the site: `data/vendors/zoom.yaml` is unchanged until both passes are compared and Jud signs off.

- `claude-pass.yaml`: Claude's pass. A complete replacement for `data/vendors/zoom.yaml`: six feature entries instead
  of three and 139 quotes, each found word for word on the cited Zoom page in a browser on Dec 23, 2026.
- `gemini-prompt.md`: the prompt for Gemini's blind pass. Its output goes in `gemini-pass.yaml`.

Next: Gemini's pass, then Claude compares the two field by field, then Jud's sign-off (SPEC section 5).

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
