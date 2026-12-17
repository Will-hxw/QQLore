## Summary

<!-- Briefly describe what this PR changes and why. -->

Related Issue: #

## Type of Change

- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Refactor / Performance improvement
- [ ] Documentation / Configuration update
- [ ] Breaking change (explain migration impact below)

## Scope

<!-- Check the affected packages -->

- [ ] `common`
- [ ] `applications/ai-model`
- [ ] `applications/data-provider`
- [ ] `applications/preprocessing`
- [ ] `applications/orchestrator`
- [ ] `applications/webui-backend`
- [ ] `applications/webui-frontend`
- [ ] `applications/webui-forwarder` / `applications/db-cli`
- [ ] `docker` / `scripts` / `docs`

## Verification

<!-- Describe how you tested these changes (commands run, scenarios validated). -->

- [ ] Built `common` and verified `npx tsc --noEmit` passes in all modified packages
- [ ] Executed relevant unit / integration tests
- [ ] Verified no secrets, personal chat logs, or temporary debug statements are included
- [ ] Followed monorepo isolation rules (no cross-application imports; `pnpm install` run only at root)
- [ ] Updated affected documentation (`README.md`, sub-package READMEs, or `docs/`)
