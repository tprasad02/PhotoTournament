# Architecture

## Project structure

```text
src/
  components/              Reusable, presentation-only building blocks
  constants/               Theme tokens and stable app constants
  features/
    onboarding/            First-run product introduction
    home/                  Tournament entry point
    photo-selection/       Permission and selection UI boundary
    analysis/              Photo organization and analysis status
    tournament/            Preview, goal, and battle routes
    results/               Keeper results and non-winner review
  hooks/                   Public hooks consumed by features
  navigation/              Root navigator, route types, navigation theme
  services/
    photo-library/         Native photo access interface and Expo adapter
    supabase/              Isolated backend client construction
  state/                   Small in-memory application state
  types/                   Cross-cutting TypeScript declarations
  utils/                   Dependency-free helpers
```

## Navigation

```text
Onboarding → Home → Choose Photos → Analyzing → Tournament Preview
  → Goal Selection → Photo Battle → Tournament Results → Review Others
```