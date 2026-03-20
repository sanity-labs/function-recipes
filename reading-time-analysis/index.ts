import {createClient} from '@sanity/client'
import {documentEventHandler} from '@sanity/functions'

export const handler = documentEventHandler(async ({context, event}) => {
  const client = createClient({
    ...context.clientOptions,
    apiVersion: 'vX', // vX currently required for Agent Actions
    useCdn: false,
  })

  const {data} = event
  const {local} = context // local is true when running locally

  try {
    const readingTimeRangeResult = await client.agent.action.generate({
      noWrite: Boolean(local), // if local is true, we don't write to the document, just return the result for logging
      instructionParams: {
        modules: {
          type: 'field',
          path: 'modules',
        },
      },
      instruction: `Review all of the $modules on this page and estimate how long it takes to read and understand them.
Return an object with exactly two numeric properties:
- minMinutes
- maxMinutes
Rules:
- Use whole numbers only
- minMinutes must be less than or equal to maxMinutes
- The range should be realistic and concise (for example 10 to 15 means 10-15 minutes)
- If there is very little readable content, use a small but non-zero range`,
      target: {
        path: 'readingTimeRange',
      },
      documentId: data._id,
      schemaId: '_.schemas.default', // See `npx sanity schema list` in your studio to get the schemaId
      forcePublishedWrite: true, // Write to published document even if draft exists
    })

    const comprehensionTableResult = await client.agent.action.generate({
      noWrite: Boolean(local), // if local is true, we don't write to the document, just return the result for logging
      instructionParams: {
        modules: {
          type: 'field',
          path: 'modules',
        },
        readingTimeRange: {
          type: 'field',
          path: 'readingTimeRange',
        },
      },
      instruction: `Create a comprehension table based on the page modules.
You must return an array with exactly 3 items for these reader types:
1) developers
2) enterprise customers
3) editorial leaders

Each item must include:
- name (string, exactly one of the names above)
- averageTimeRange (object with minMinutes and maxMinutes as whole numbers)
- description (short text explaining why this audience has that comprehension time)

Use realistic time ranges and keep descriptions brief and practical.`,
      target: {
        path: 'comprehensionTable',
      },
      documentId: data._id,
      schemaId: '_.schemas.default', // See `npx sanity schema list` in your studio to get the schemaId
      forcePublishedWrite: true, // Write to published document even if draft exists
    })

    console.log(
      local
        ? 'Generated reading analysis (LOCAL TEST MODE - Content Lake not updated):'
        : 'Generated reading analysis:',
      {
        readingTimeRange: readingTimeRangeResult.readingTimeRange,
        comprehensionTable: comprehensionTableResult.comprehensionTable,
      },
    )
  } catch (error) {
    console.error('Error occurred during reading time analysis:', error)
  }
})
