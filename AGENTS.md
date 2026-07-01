# AGENTS.md — sungen

This project uses **sungen** (Gherkin → Playwright test compiler). Its workflow and
reference skills are installed under `.agents/skills/sungen-*`. Codex auto-discovers them;
pick a workflow step with `/skills` or `$sungen-create-test`, or just describe the task
(e.g. "create a test for the login screen") and the matching skill triggers by description.

Workflow order: add-screen → create-test → review → run-test → delivery.
