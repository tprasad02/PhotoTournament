# Decisions and assumptions

## Decisions made

### Expo managed workflow

Use Expo SDK 57 with TypeScript. 

### Optional Supabase configuration

Allow the app shell to run without backend credentials. The public client is isolated, authentication is disabled, and no schema is assumed. Photos are not uploaded to Supabase.

### Permission on intent

Do not request photo permission on launch. The photo-library adapter exists, but the Week 2 selection experience should request access only after explaining the value and receiving a user action.

## Assumptions

- iOS and Android are the primary platforms; web is useful for fast shell checks but cannot provide the native photo workflow.
- A Supabase publishable/anon key is acceptable in the client bundle; privileged keys are not.
- The project bundle identifier `com.phototournament.app` is a provisional unique identifier and may need to change before store submission.

## Unresolved decisions

- Exact grouping and tournament progression algorithm.
- Whether analysis is fully on device, hybrid, or server-assisted, subject to privacy and performance evaluation.
- Persistence model for resumable tournaments and whether anonymous local use remains the default.
- Whether goals beyond Overall Best belong in the MVP or the later AI milestone.
- Supabase tables, row-level security policies, and whether any backend storage is needed at all for the MVP.
- Final app identifiers, developer accounts, privacy disclosures, and store permission copy.
