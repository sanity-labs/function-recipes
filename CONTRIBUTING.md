# Contributing to Sanity Function Recipes

Thanks for your interest in contributing! This repo contains production-ready function recipes for [Sanity Functions](https://www.sanity.io/docs/functions). Every recipe is a self-contained directory that users add to their projects with:

```sh
npx sanity functions add --example <recipe-name>
```

## Quick Start

```sh
# Clone the repo
git clone https://github.com/sanity-labs/function-recipes.git
cd function-recipes

# Navigate to a recipe
cd auto-summary

# Install dependencies
pnpm install

# Run the test
npx sanity functions test
```

## Recipe Structure

Every recipe is a directory at the repo root containing these **required** files:

```
my-recipe/
├── index.ts          # Function handler
├── package.json      # Dependencies + blueprint config
├── README.md         # Documentation
└── document.json     # Test fixture (REQUIRED)
```

### `index.ts` — Function Handler

Must export a default handler using `documentEventHandler` from `@sanity/functions`:

```ts
import { documentEventHandler } from "@sanity/functions";

export default documentEventHandler({
  on: "create",
  filter: '_type == "article"',
  async handler(event, context) {
    // Your logic here
  },
});
```

### `package.json` — Configuration

Must include `blueprintResourceItem` with the function's display name and description, plus `exampleInstructions` for post-install guidance:

```json
{
  "name": "my-recipe",
  "version": "1.0.0",
  "private": true,
  "dependencies": {},
  "blueprintResourceItem": {
    "type": "sanity.function.document",
    "displayName": "My Recipe",
    "description": "What this recipe does"
  },
  "exampleInstructions": "Set the MY_API_KEY environment variable..."
}
```

### `README.md` — Documentation

Follow this template structure:

```markdown
# Recipe Name

Brief one-liner description.

## Problem

What problem does this solve?

## Solution

How does this recipe solve it?

## Benefits

- Benefit 1
- Benefit 2

## Implementation

### Trigger

What document events trigger this function.

### Logic

Step-by-step explanation of what the handler does.

### Environment Variables

| Variable | Description | Required |
| --- | --- | --- |
| `MY_API_KEY` | API key for service X | Yes |

## Testing

npx sanity functions test

Explain what the test fixture covers and expected output.

## Deployment

npx sanity functions deploy
```

### `document.json` — Test Fixture ⚠️ REQUIRED

**Every recipe MUST include a `document.json` file.** This is the test fixture used by `npx sanity functions test` to verify the recipe works correctly. CI will fail without it.

The fixture should be a realistic document that triggers the function:

```json
{
  "_id": "drafts.test-article-123",
  "_type": "article",
  "_rev": "abc123",
  "_createdAt": "2025-01-01T00:00:00Z",
  "_updatedAt": "2025-01-01T00:00:00Z",
  "title": "Test Article",
  "body": "This is a test article for the recipe."
}
```

## Testing Locally

### Run the test fixture

```sh
cd my-recipe
npx sanity functions test
```

This runs the function handler against `document.json` and shows the output.

### Run in dev mode

```sh
cd my-recipe
npx sanity functions dev
```

This starts a local dev server that watches for changes and re-runs on file save.

### Type-check

```sh
cd my-recipe
npx tsc --noEmit
```

## Submitting a PR

### Before you submit

1. **Test passes** — `npx sanity functions test` runs successfully
2. **Type-check passes** — `npx tsc --noEmit` has no errors
3. **`document.json` included** — every recipe must have a test fixture
4. **README is complete** — follows the template above
5. **`package.json` has `blueprintResourceItem`** — with `displayName` and `description`

### Commit messages

Use [conventional commits](https://www.conventionalcommits.org/):

- `feat(auto-summary): add support for custom prompts`
- `fix(slack-notify): handle missing webhook URL`
- `docs(bluesky-post): clarify auth setup`
- `feat: add new recipe for webhook forwarding`

### PR process

1. Fork the repo and create a feature branch
2. Make your changes following the structure above
3. Ensure all checks pass locally
4. Open a PR — the template will guide you through the checklist
5. CI runs automatically — all recipe tests must pass
6. A maintainer will review and merge

### Adding a new recipe

1. Create a new directory at the repo root: `my-new-recipe/`
2. Add all four required files: `index.ts`, `package.json`, `README.md`, `document.json`
3. Follow an existing recipe as a reference (e.g., `auto-summary` or `slack-notify`)
4. Test locally before submitting

### Modifying an existing recipe

1. Update the handler in `index.ts`
2. Update `document.json` if the trigger or document shape changed
3. Update `README.md` to reflect any changes
4. Run `npx sanity functions test` to verify

## Code Style

- TypeScript for all handlers
- Use `async/await` over raw promises
- Handle errors gracefully — log and return, don't throw unhandled
- Keep recipes focused — one recipe, one responsibility
- Use environment variables for secrets and configuration

## Questions?

- [Sanity Community Slack](https://slack.sanity.io)
- [Sanity Functions docs](https://www.sanity.io/docs/functions)
- [Open an issue](https://github.com/sanity-labs/function-recipes/issues/new/choose)
