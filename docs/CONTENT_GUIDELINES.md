# Content guidelines

- Every content item carries a `reviewStatus` (`draft`, `faculty-reviewed`, `published`, `retired`). Only faculty-reviewed or published items should ship in a public release.
- Content is validated against the Zod schemas in `src/types/schemas.ts`; a malformed file fails the tests.
- Never fabricate citations, numbers, learner accomplishments or translations. Numerical claims must trace to a reference in `src/content/references`.
- Clearly label illustrative simulations as not being published clinical results.
- Preserve the lecture's Question, Reflect, Connect and Teach terminology.
- Never associate race or ethnicity with insurance, adherence, communication style, socioeconomic status or personality in case templates.
