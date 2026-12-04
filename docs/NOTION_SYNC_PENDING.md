# Approach copy update — 2026-10-02

Implemented the owner-approved English copy in the Hero Approach card and all four Approach section cards. The introduction uses the final designer-focused version; Management and Cycle use the accepted lively versions; Design ends with getting behind bold ideas shaped together. Hero contains three matching principles and the “How I work ↓” link.

Current source of truth: the Hero Approach card copy in `source/components/WhiteboardHeader/WhiteboardHeader.tsx`. That component left the site in the v4 redesign and was deleted on 2026-12-04; read the copy from git history (commit `333ef5f`). The unused four-card `ApproachStatement` component was removed in the local design-system cleanup; its historical wording remains in Git history.

Notion synchronization is pending: both the main PDP page (352e1b36867a80729589ed3970874d5d) and the existing portfolio task (384e1b36867a813ca916e86ae898540c) returned access-related 404 responses again on 2026-10-02. When access is restored, fetch the task again and append a concise result, publication status, and source paths to Owner Notes, preserving existing notes and the broader task status. No full editable copy of the text is needed in Notion.

The site was published to `aslozhkin-86/lozhkin.cc` on 2026-10-02 in commit `2ca2615` (`origin/main`). The live page at `https://lozhkin.cc/` was checked after deployment: each Approach card has three paragraphs with a computed 12 px gap (0.5 of the 24 px body line height).

The four Approach cards now group the approved copy into three semantic paragraphs each. Paragraph spacing is 0.5lh (half the computed line height). Wording is unchanged. Include this formatting update when Notion access is restored.
