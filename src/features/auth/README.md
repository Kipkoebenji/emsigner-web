# Auth feature pattern

Keep backend requests and response types in `api.ts` and `types.ts`, with
validation and query keys in `schemas.ts` and `keys.ts`. Put reusable
server-state behavior in `hooks/`, and keep page-specific form UI and
interaction in `components/`. Export the feature's supported public API from
`index.ts`; app routes should import from `@/features/auth`, not feature
internals.
