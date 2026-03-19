# Sanity Function Recipes

[Sanity Functions](https://www.sanity.io/docs/functions) let you run server-side code in response to document changes — no infrastructure to manage. This repo is a collection of ready-to-use recipes that you can add to your project and customize: AI-powered content enrichment, third-party integrations, social media automation, and more.

Add a recipe to your project in one command:

```sh
npx sanity functions add --example <recipe-name>
```

Each recipe includes a function handler, blueprint configuration, and a README with setup instructions. Browse the categories below or check out the [Sanity Exchange](https://www.sanity.io/exchange/type=recipes/by=sanity) for a visual overview.

## Recipes

### AI

| Recipe | Trigger | Description |
| --- | --- | --- |
| [auto-summary](./auto-summary) | create/update | Generate document summaries using AI |
| [auto-tag](./auto-tag) | create/update | Automatically tag documents using AI |
| [brand-voice-validator](./brand-voice-validator) | create/update | Validate content against brand voice guidelines |
| [capture-tone-of-voice](./capture-tone-of-voice) | create/update | Capture and analyze tone of voice |
| [media-library-auto-alt-text](./media-library-auto-alt-text) | create | Generate alt text for images using AI |
| [sentiment-analysis](./sentiment-analysis) | create/update | Analyze sentiment of content |

### Integrations

| Recipe | Trigger | Description |
| --- | --- | --- |
| [algolia-document-sync](./algolia-document-sync) | create/update/delete | Sync documents to Algolia search index |
| [klaviyo-campaign-create](./klaviyo-campaign-create) | create | Create Klaviyo email campaigns |
| [klaviyo-campaign-send](./klaviyo-campaign-send) | create | Send Klaviyo campaigns |
| [slack-notify](./slack-notify) | create | Send Slack notifications on document events |
| [telegram-notify](./telegram-notify) | create | Send Telegram notifications |

### Social

| Recipe | Trigger | Description |
| --- | --- | --- |
| [bluesky-post](./bluesky-post) | create | Cross-post to Bluesky |
| [mastodon-post](./mastodon-post) | create | Cross-post to Mastodon |
| [social-media-crosspost](./social-media-crosspost) | create | Cross-post to multiple social platforms |

### Automation

| Recipe | Trigger | Description |
| --- | --- | --- |
| [auto-changelog](./auto-changelog) | create/update | Generate changelog entries automatically |
| [auto-redirect](./auto-redirect) | create/update | Create redirects automatically |
| [first-published](./first-published) | create | Track first publication date |
| [prettier-format-code](./prettier-format-code) | create/update | Format code blocks with Prettier |
| [product-mapping](./product-mapping) | create/update | Map products across systems |
| [stale-products-analysis](./stale-products-analysis) | scheduled | Analyze stale product data |

## How it works

Each recipe is a self-contained blueprint with a function handler, configuration, and README explaining setup and required environment variables. When you run `sanity functions add --example <recipe-name>`, the CLI copies the recipe into your project and registers the function with your Sanity dataset.

Recipes respond to document lifecycle events (`create`, `update`, `delete`) or run on a schedule. See each recipe's README for trigger details and configuration.

## Resources

- [Sanity Functions documentation](https://www.sanity.io/docs/functions)
- [Contributing](./CONTRIBUTING.md)
