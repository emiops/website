# EmiOps website development

## Start in GitHub

- Use [GitHub Issues](https://github.com/emiops/website/issues) as the development record for every meaningful feature, fix, design, content, asset, test, documentation or infrastructure change. Search for an existing issue before creating one. Add small related requests to the same active issue when that keeps the scope clear.
- At the start of a session, check Git status, branch, recent commits and PRs. Read the [roadmap reference](docs/project/ROADMAP.md), open issues, work in progress, blocked dependencies and active milestones. Use the linked Project board when it is configured.
- Choose the highest-priority actionable work by owner direction, business impact, milestone outcome and prerequisites. P0 is critical production, security or business functionality. P1 is high impact or an essential dependency. P2 is standard work. P3 is optional. Raise priority only when the evidence supports it.
- Put the objective, current and expected behavior, value, plan, acceptance criteria, dependencies, tests and relevant visuals on the issue. Assign the milestone, type, area and priority. Use native sub-issues and dependency links for larger initiatives where available. Reflect changes to scope and acceptance criteria in the issue history.
- Set the issue to In Progress and confirm its plan and dependencies before editing implementation files. Use a branch such as `codex/issue-42-hero-spacing` and reference the issue in commits and the PR. Record newly discovered work as related issues.

## Status and handover

- Track Backlog, Ready, In Progress, Blocked, In Review, Testing, Ready for Deployment and Done in the Project. Until the board is available, record the same status with one `status: …` label or the `blocked` label. Keep the exact reason and dependency on a blocked issue.
- Use In Review when feedback or owner review is pending. Use Ready for Deployment when implementation and validation are complete and a deployment is pending. Close issues only when the acceptance criteria and any applicable release verification are complete. On release PRs, use `Refs #number` so a merge does not close the issue before post-deployment verification.
- Before handing over, update issue statuses, dependencies and test results. Include implementation details, affected paths, relevant commits and PRs, visual evidence, limitations and the next actionable work. Keep the local roadmap at phase and link level. GitHub holds the individual task status and progress.
- When tooling is missing, discover existing connectors, MCP servers, plugins and authenticated GitHub CLI sessions before requesting access. Verify the repository and account on writes. Record any remaining blocker in GitHub and continue independent work.

## Design, testing and assets

- Keep the public site lightweight. Build on the static HTML, CSS and JavaScript. Reuse the shared colors, typography, spacing and components. Check real screens for hierarchy, measured section spacing, clarity, mobile readability, contrast and keyboard access.
- For a meaningful visual change, capture comparable before and after desktop and mobile views. Include relevant tablet states, measured spacing or other evidence as appropriate. Use issue or PR attachments, optimized repository evidence or approved artifact storage. Keep raw exports out of the production change.
- Run tests appropriate to the issue. For public UI changes, render the site in a browser and check narrow and wide layouts, navigation, focus, reduced motion and affected links or interactions. Record browser, viewport, inputs, outcomes and any checks that remain unverified. For performance changes compare the same conditions against the baseline.
- For Gemini assets, first confirm the authorized account, model and intended usage. Log the issue, prompt, generation method, source and optimized locations, target usage, dimensions, bytes and licensing in GitHub. Compare against the existing imagery and verify the optimized asset in the rendered site. Keep raw assets outside the production tree.

## Git and production

- Preserve existing work, history and release configuration. Use a focused review branch and reference the issue in every meaningful change. Preserve the current public decision to omit prices and the calculator unless the owner explicitly changes it.
- GitHub Pages publishes from `main`. Require explicit owner approval before merging a release PR, pushing changes to `main` or otherwise deploying to production. Keep review and testing on branches until then. After an approved release, verify the deployed commit, Pages status, affected live functionality and rollback reference.
