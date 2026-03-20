# Reading Time Analysis Function

[Explore all examples](https://github.com/sanity-io/sanity/tree/main/examples)

## Problem

Editorial teams and product teams often publish pages with mixed module types (hero blocks, rich text, feature grids, docs snippets, and more), but they lack a consistent way to estimate reading effort. This makes it difficult to set user expectations and compare content complexity across pages.

## Solution

This Sanity Function uses AI to analyze all modules on a page and writes:

- A base `readingTimeRange` object with:
  - `minMinutes`
  - `maxMinutes`
- An advanced `comprehensionTable` array for reader types:
  - `developers`
  - `enterprise customers`
  - `editorial leaders`

Each comprehension item includes:

- `name`
- `averageTimeRange` (`minMinutes` and `maxMinutes`)
- `description` (short explanation of why this audience has that time range)

## Benefits

- **Consistent reading-time estimates** across all page modules
- **Audience-aware guidance** with role-based comprehension ranges
- **Better UX expectations** by surfacing approximate time-to-read
- **Editorial insight** for identifying pages that may need simplification
- **Scalable automation** with no manual time estimation per page

## Compatible Templates

This function is compatible with any project that has a `page` document type containing a `modules` array. It works especially well for editorial or documentation-style pages where modules carry most of the page content.

### Adding required schema fields to your project

Add these fields to your `page` schema:

```typescript
defineField({
  name: 'readingTimeRange',
  title: 'Reading Time Range',
  type: 'object',
  fields: [
    defineField({
      name: 'minMinutes',
      title: 'Minimum Minutes',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'maxMinutes',
      title: 'Maximum Minutes',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!value || typeof value.minMinutes !== 'number' || typeof value.maxMinutes !== 'number') {
        return true
      }
      return value.minMinutes <= value.maxMinutes
        ? true
        : 'Minimum minutes must be less than or equal to maximum minutes'
    }),
  description: 'AI-estimated reading time range for all modules on the page',
  readOnly: true,
}),

defineField({
  name: 'comprehensionTable',
  title: 'Comprehension Table',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Reader Type',
          type: 'string',
          options: {
            list: [
              {title: 'Developers', value: 'developers'},
              {title: 'Enterprise Customers', value: 'enterprise customers'},
              {title: 'Editorial Leaders', value: 'editorial leaders'},
            ],
          },
        }),
        defineField({
          name: 'averageTimeRange',
          title: 'Average Time Range',
          type: 'object',
          fields: [
            defineField({
              name: 'minMinutes',
              title: 'Minimum Minutes',
              type: 'number',
            }),
            defineField({
              name: 'maxMinutes',
              title: 'Maximum Minutes',
              type: 'number',
            }),
          ],
          validation: (Rule) =>
            Rule.custom((value) => {
              if (!value || typeof value.minMinutes !== 'number' || typeof value.maxMinutes !== 'number') {
                return true
              }
              return value.minMinutes <= value.maxMinutes
                ? true
                : 'Minimum minutes must be less than or equal to maximum minutes'
            }),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
        }),
      ],
      preview: {
        select: {
          title: 'name',
          min: 'averageTimeRange.minMinutes',
          max: 'averageTimeRange.maxMinutes',
        },
        prepare({title, min, max}) {
          return {
            title: title || 'Reader type',
            subtitle:
              typeof min === 'number' && typeof max === 'number'
                ? `${min}-${max} minutes`
                : 'No range',
          }
        },
      },
    }),
  ],
  validation: (Rule) => Rule.max(3),
  description: 'AI-generated comprehension time ranges by reader type',
  readOnly: true,
}),
```

Deploy your updated schema from your studio folder:

```bash
# In studio/
npx sanity schema deploy
npx sanity schema list
```

Use the schema ID from `npx sanity schema list` in `index.ts` if your project requires a custom schema ID.

## Implementation

**Important:** Run these commands from the root of your project (not inside the `studio/` folder).

1. **Initialize the example**

   For a new project:

   ```bash
   npx sanity blueprints init --example reading-time-analysis
   ```

   For an existing project:

   ```bash
   npx sanity blueprints add function --example reading-time-analysis
   ```

2. **Add configuration to your blueprint**

   ```ts
   // sanity.blueprint.ts
   import {defineBlueprint, defineDocumentFunction} from '@sanity/blueprints'

   export default defineBlueprint({
     resources: [
       defineDocumentFunction({
         name: 'reading-time-analysis',
         src: './functions/reading-time-analysis',
         memory: 2,
         timeout: 30,
         event: {
           on: ['create', 'update'],
           filter:
             "_type == 'page' && (delta::changedAny(modules) || (delta::operation() == 'create' && defined(modules)))",
           projection: '{_id}',
         },
       }),
     ],
   })
   ```

3. **Install dependencies**

   Install dependencies in the project root:

   ```bash
   npm install
   ```

   And install function dependencies:

   ```bash
   npm install @sanity/functions
   cd functions/reading-time-analysis
   npm install
   cd ../..
   ```

4. **Add required fields to your schema**

   Follow the schema instructions in the "Compatible Templates" section above.

5. **Deploy your schema**

   ```bash
   # From the studio/ folder
   cd studio
   npx sanity schema deploy
   cd ..
   ```

## Testing the function locally

You can test the `reading-time-analysis` function locally before deploying to production.

**Important:** Document function tests require an existing document ID in your dataset.

### 1. Basic function test

```bash
npx sanity functions test reading-time-analysis --document-id <insert-document-id> --dataset production --with-user-token
```

Replace `<insert-document-id>` with an actual page document ID and `production` with your dataset name.

### 2. Interactive development mode

```bash
npx sanity functions dev
```

This opens an interactive playground for function testing.

### 3. Test with custom file input

Use the sample payload in this example folder:

```bash
npx sanity functions test reading-time-analysis --file examples/functions/reading-time-analysis/document.json --dataset production --with-user-token
```

If needed, update `_id` in the file to a real page ID from your dataset.

### 4. Test with real document export

```bash
# From studio/
cd studio
npx sanity documents query "*[_type == 'page' && defined(modules)][0]" > ../test-reading-page.json

# Back to project root
cd ..
npx sanity functions test reading-time-analysis --file test-reading-page.json --dataset production --with-user-token
```

### 5. Enable debugging

Watch logs while testing:

```bash
npx sanity functions logs reading-time-analysis --watch
```

### Testing tips

- **Use real page IDs** for document function tests
- **Test module changes** to confirm trigger conditions
- **Verify both outputs** (`readingTimeRange` and `comprehensionTable`) in Studio
- **Check local mode behavior** (`context.local`) where writes are skipped
- **Use Node.js v22.x** locally to match production runtime

## Requirements

- A Sanity project with Functions enabled
- A `page` document type with a `modules` field
- Added schema fields:
  - `readingTimeRange` object (`minMinutes`, `maxMinutes`)
  - `comprehensionTable` array with reader-specific range + description
- Access to Sanity AI features (Agent Actions)
- Node.js v22.x for local development

## Usage example

When a page document is created or its `modules` field changes, the function:

1. **Triggers** on `create` and `update` for matching `page` documents
2. **Analyzes** all page modules to estimate a reading-time range
3. **Writes** `readingTimeRange` with `minMinutes` and `maxMinutes`
4. **Generates** a 3-row comprehension table for:
   - developers
   - enterprise customers
   - editorial leaders
5. **Writes** `comprehensionTable` with range + short explanation per audience

**Result:** Your page gets both a general read-time estimate and audience-specific comprehension guidance.

## Customization

### Change reader categories

Update the instruction in `index.ts` to include your own audience types.

### Tune estimation strictness

Adjust the instruction to produce tighter or wider minute ranges.

### Write only one output

If you only need the base range, remove the second `agent.action.generate` call.

### Expand comprehension details

Add schema fields (for example, `difficulty` or `confidence`) and update the instruction accordingly.

## Deploying your function

Once local testing is complete:

1. Ensure your schema is deployed
2. Ensure your `sanity.blueprint.ts` includes `reading-time-analysis`
3. Deploy your blueprint:

```bash
npx sanity blueprints deploy
```

After deployment, publish or update a matching page and verify fields are populated.

## Troubleshooting

### Common issues

**Error: "AI Assistant feature not enabled"**

- Cause: AI features are not enabled for your project
- Solution: Enable AI features in project settings

**Error: "Field not found" for `readingTimeRange` or `comprehensionTable`**

- Cause: Schema changes are missing or not deployed
- Solution: Add fields to schema and run `npx sanity schema deploy`

**Function runs but fields are not updated**

- Cause: Running in local mode (`context.local`) where writes are intentionally disabled
- Solution: Deploy and test in non-local execution, or inspect local logs only

**No trigger on document changes**

- Cause: Blueprint event filter does not match your document type or changed fields
- Solution: Confirm `_type == 'page'` and that `modules` changed

**Invalid minute range values**

- Cause: Output returned with `minMinutes > maxMinutes`
- Solution: Keep validation in schema and tighten instruction constraints in `index.ts`

## Related examples

- [Auto-Summary Function](../auto-summary/README.md) - Generate summaries from content fields
- [Sentiment Analysis Function](../sentiment-analysis/README.md) - Classify text sentiment with AI
- [Stale Products Analysis Function](../stale-products-analysis/README.md) - Analyze structured module data on page updates
