# Sungen Test Automation

This project uses [Sungen v2.4.1](https://github.com/sun-asterisk/sungen) — a deterministic E2E test compiler.

## How it works

```
AI (Copilot/Claude + MCP Playwright) → visits URL → generates files
sungen generate → compiles Gherkin + selectors + data → Playwright .spec.ts
```

## Directory Structure

```
├── qa/screens/<name>/
│   ├── features/         # .feature files (Gherkin)
│   ├── selectors/        # Element locator YAML mappings
│   ├── test-data/        # Test data YAML values
│   └── requirements/     # Screen specs, UI designs, notes
│       ├── spec.md       # Structured screen specification
│       ├── ui/           # Screenshots, mockups, design images
│       └── test-viewpoint.md      # Edge cases, decisions (optional)
├── specs/
│   └── generated/        # Auto-generated Playwright tests
├── .claude/
│   ├── commands/sungen/  # Claude Code slash commands
│   └── skills/           # Claude Code auto-loaded skills
├── .github/
│   ├── copilot-instructions.md   # AI rules for GitHub Copilot
│   └── prompts/                  # Copilot slash commands
├── .vscode/
│   └── settings.json     # Copilot auto-attach settings
├── CLAUDE.md             # AI rules for Claude Code
└── playwright.config.ts  # Playwright config (timeout: 10s, workers: 2)
```

## Workflow

```
Step 1                Step 2                Step 3                Step 4
┌──────────┐         ┌──────────┐         ┌──────────┐         ┌──────────┐
│ /add-    │────────▶│ /create- │────────▶│ /run-    │────────▶│ /review  │
│ screen   │         │ test     │         │ test     │         │          │
└──────────┘         └──────────┘         └──────────┘         └──────────┘
 Scaffold              Pick sections        Generate             Review
 directories           → design TCs         selectors            syntax &
                       → generate           → compile            coverage
                       .feature +           → run tests          → score &
                       test-data            → auto-fix           auto-fix
```

Use AI commands (Claude Code or GitHub Copilot) to drive the workflow:

### Step 1: Add a screen

| Claude Code | GitHub Copilot (VS Code) |
|---|---|
| `/sungen:add-screen` | `/sungen-add-screen` |

Scaffolds `qa/screens/<name>/` with empty feature, selectors, test-data, and requirements files. Fill `requirements/spec.md` with screen specs before creating test cases for higher quality output.

### Step 2: Create test cases

| Claude Code | GitHub Copilot (VS Code) |
|---|---|
| `/sungen:create-test login` | `/sungen-create-test login` |

AI acts as a **Senior QA Engineer**:
1. Reads `requirements/spec.md` for screen specs (fields, validation, business rules, states)
2. Optionally explores the live page via Playwright MCP to verify and supplement
3. Identifies screen sections → asks user which to focus on
4. Generates **20+ scenarios per viewpoint** (UI/UX, Validation, Logic, Security) for each section
5. Confirms test plan before generating `.feature` + `test-data.yaml`

### Step 3: Compile & run tests

| Claude Code | GitHub Copilot (VS Code) |
|---|---|
| `/sungen:run-test login` | `/sungen-run-test login` |

AI acts as a **Senior Developer**:
1. Navigates to live page, takes snapshot, verifies DOM properties
2. Generates `selectors.yaml` from exact accessible names
3. Compiles Gherkin → Playwright `.spec.ts`
4. Runs tests, auto-fixes selectors on failure (up to 5 attempts)

### Step 4: Review test cases

| Claude Code | GitHub Copilot (VS Code) |
|---|---|
| `/sungen:review login` | `/sungen-review login` |

AI acts as a **Senior QA Reviewer**:
1. Validates syntax against all Gherkin rules
2. Scores coverage across viewpoint categories
3. Can auto-fix issues when `--fix` flag is used

### Auth setup

If any page requires authentication, the AI will ask you to **log in manually via the MCP browser** during Step 2 or Step 3. No separate auth command needed.

### Manual CLI commands

```bash
sungen add --screen <name> --path <path>     # Scaffold screen
sungen add --screen <name> --feature <name>  # Add feature to screen
sungen generate --screen <name>              # Compile to .spec.ts
sungen generate --all                        # Compile all screens
npx playwright test                          # Run all tests
npx playwright test --ui                     # Interactive mode
```

---

## VS Code Copilot Setup

Add to `.vscode/settings.json` to auto-load Gherkin syntax when editing `.feature` files:

```json
{
  "github.copilot.chat.codeGeneration.instructions": [
    {
      "file": ".github/prompts/sungen-gherkin-syntax.prompt.md",
      "applyTo": "**/*.feature"
    }
  ]
}
```

---

## Gherkin Quick Reference

### Syntax

```
[Keyword] User <action> [Target] <type> <in [Parent] parentType> <with {{value}}> <is state>
```

- `[Target]` → selector reference → lookup in `selectors/*.yaml`
- `{{value}}` → test data reference → lookup in `test-data/*.yaml`
- `<type>` → element type: button, link, field, heading, text, table, etc.
- `in [Parent] parentType` → optional parent scope for disambiguation

### Key Patterns

| Pattern | Example |
|---|---|
| Navigate | `User is on [login] page` |
| Navigate with data | `User is on [user detail] page with {{user_id}}` |
| Click | `User click [Submit] button` |
| Fill | `User fill [Email] field with {{email}}` |
| Select | `User select [Country] dropdown with {{country}}` |
| Check | `User check [Remember me] checkbox` |
| Upload | `User fill [Avatar] uploader with {{file}}` |
| Clear | `User clear [Search] field` |
| Hover | `User hover [Info] icon` |
| Keyboard | `User press Enter on [Search] field` |
| Scroll | `User scroll to [Footer] section` |
| Assert visible | `User see [Welcome] heading` |
| Assert hidden | `User see [Error] message is hidden` |
| Assert text | `User see [Title] heading with {{title}}` |
| Assert value | `User see [Email] field with {{email}}` |
| Assert state | `User see [Submit] button is disabled` |
| Contains text | `User see [Message] text contains {{partial}}` |
| Wait for | `User wait for [Modal] dialog` |
| Table row | `User see [Username] row in [Users] table with {{name}}` |
| Table cell | `User see [Status] column with {{status}}` (row scoped) |
| Table column | `User see [Email] column in [Users] table` |
| Table count | `User see [Users] table with {{count}}` |
| Table empty | `User see [Users] table is empty` |
| Table action | `User click [Edit] button in [Users] table with {{name}}` |
| Table match | `User see [Users] table match data:` + inline DataTable |
| Alert | `User click [OK] alert` |
| Frame | `User switch to [Payment] frame` |

### Table Match Data

Verify multiple rows exist using filter-based matching (resilient to data changes and row reordering):

```gherkin
Then User see [Users] table match data:
    | ID       | Name       | Status       |
    | {{id_1}} | {{name_1}} | {{status_1}} |
    | {{id_2}} | {{name_2}} | {{status_2}} |
```

First row = headers, remaining rows = expected data. For single-row verification + actions, use row scope patterns instead.

### States

`hidden` `visible` `disabled` `enabled` `checked` `unchecked` `focused` `empty` `loading` `selected` `sorted ascending` `sorted descending`

### Element Types

| Group | Types |
|---|---|
| **Context** | `page` `dialog` `modal` `drawer` `tab` `alert` `overlay` `step` |
| **Input** | `field` `textarea` `search` `dropdown` `option` `checkbox` `radio` `toggle` `uploader` `slider` `date-picker` |
| **Trigger** | `button` `link` `icon` `menuitem` `tag` |
| **Data** | `table` `row` `column` `cell` `list` `item` `card` `section` |
| **Feedback** | `message` `header` `label` `text` `tooltip` `badge` `breadcrumb` `image` |
| **System** | `key` `frame` `spinner` `progressbar` |

### Tags

| Tag | Purpose |
|---|---|
| `@auto` | Standard scenario, ready for automation |
| `@manual` | Skip scenario in generation |
| `@smoke` / `@regression` | Test suite grouping |
| `@auth:role` | Use Playwright storage state for auth |
| `@no-auth` | Disable inherited auth for this scenario |
| `@steps:name` | Define reusable step group |
| `@extend:name` | Inherit steps from another scenario |

### YAML Selector Keys

Keys are **lowercase with spaces**, Unicode preserved:
- `[Search Content]` → `search content:`
- `[Thời gian]` → `thời gian:`
- Same label, different types → `add campaign--button:` / `add campaign--text:`

### Selector Types

```yaml
search:
  type: 'placeholder'        # testid, role, placeholder, label, text, locator, page, upload, frame
  value: 'Search users'      # placeholder text, role name, CSS selector, etc.
  name: 'Search'             # accessible name (for role type)
  nth: 0                     # element index (for multiple matches)
  exact: true                # exact name matching
  columns:                   # table column config (for table type)
    status:
      index: 2
      header: Status
```

Priority: `data-testid` > `role+name` > `placeholder` > `label` > `text` > `CSS locator`

---

## Documentation

- [Sungen GitHub](https://github.com/sun-asterisk/sungen)
- [Playwright Documentation](https://playwright.dev)
