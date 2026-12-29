---
name: handoff
description: Prepare a clean cross-tool or teammate handoff for PrintXpress whenever finishing a feature, switching AI models (e.g., Antigravity to Codex), or pausing work.
---

# PrintXpress Handoff Skill

Follow these steps in order before ending a session, switching tools/models, or handing a branch off to a teammate.

## 1. Review Repository State
Run from the repository root:
```bash
git status
git diff --stat
git diff
```
Check that no secrets (`.env`, `CARD_CSV`, API keys, OAuth tokens) or unrelated scratch files are staged or modified.

## 2. Run Verification Checks
Run the relevant build and test checks:
- **Frontend (always if `src/`, `index.html`, `package.json`, or `tailwind.config.js` changed):**
  ```bash
  npm run build
  ```
  *(No lint script is currently configured in `package.json`; `npm run build` runs `tsc -b && vite build`.)*
- **Backend (if anything under `backend/` changed):**
  ```bash
  python3 -m unittest test_cards
  ```
  *(Run with working directory `backend/`.)*

If any check fails, fix the issue or explicitly record the failure in `STATE.md` and the handoff summary — never claim a check passed without running it.

## 3. Update `STATE.md`
Update `STATE.md` in the repository root with:
- Today's date under `Last updated`.
- Newly completed items moved to **Completed Features** (with exact modified file paths).
- Updated **Active Work / Ownership** table (clear your completed row or note the active branch/PR).
- Any newly discovered bugs, API mismatches, or blockers under **Known Issues / Next Steps**.
- The exact **next concrete step** for the incoming agent or developer.
- Actual results under **Recent Build & Test Status**.

## 4. Output Handoff Summary
End your response with:
1. A clean **5-bullet handoff summary**:
   - **Completed:** What was finished and verified.
   - **Files changed:** Exact key file paths touched.
   - **Build / test status:** Pass/fail results for each command run.
   - **Known issues / notes:** Any caveats, previews, or unverified items.
   - **Next step:** Single concrete action for the next agent/teammate.
2. The exact `git add`, `git commit`, and `git push` commands to run before switching tools (using a descriptive conventional commit message and current feature branch).
