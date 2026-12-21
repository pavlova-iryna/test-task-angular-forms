# Test Task: Angular Forms

Test assignment for the Angular Developer position. The full task description is in [docs/test-task.pdf](docs/test-task.pdf).

> **Why a PDF?** The task description is kept in a PDF on purpose. GitHub code search doesn't index text inside PDFs, so people searching
> for the task by its wording are less likely to land on this repository and its solution. This keeps the task useful for future candidates.
> Please don't copy the task text into Markdown files, issues or commit messages.

## The task

Build a page where a user fills in several user forms and submits them together:

1. An array of form cards that are submitted as one request.
2. After submit, a 5-second timer with an option to cancel the submission.
3. A directive that shows a validation message under an invalid input.

Each card has three inputs:

| Input    | Rules                                                                                       |
| -------- | ------------------------------------------------------------------------------------------- |
| Country  | Text input with suggestions from the `Country` enum. Only enum values are valid.            |
| Username | Checked by the backend (`/api/checkUsername`). Only names that contain `new` are available. |
| Birthday | Date picker. Dates in the future are not allowed.                                           |

## Getting started

Requirements: Node.js and npm.

```bash
npm ci      # install dependencies
npm start   # start the dev server at http://localhost:4200
```

There is no real backend. All HTTP requests are handled by `src/app/shared/mock-backend/mock-backend.interceptor.ts`.

## How to try it

1. Fill in a card. For a valid username, type something that contains `new`, for example `newUser`.
2. Click the large **+** card to add another form (up to 10). Click **x** on a card to remove it.
3. While any form is invalid, **Submit all forms** is disabled and the number of invalid forms is shown next to it.
4. Click **Submit all forms**. The forms are locked and a 5-second timer starts.
   - Click **Cancel** to stop the timer and edit the forms again.
   - When the timer ends, the data is sent to `/api/submitForm` and the forms are cleared.

## Where things are

```
src/app/
├── app.component.*                        # Root component, renders the users form
├── feature-users/
│   ├── components/
│   │   ├── users-form/                    # Form array, submit timer, cancel, add/remove cards
│   │   └── user-card/                     # One card with Country, Username and Birthday inputs
│   ├── directives/
│   │   └── input-validation.directive.ts  # Marks the input and adds "Please provide a correct …"
│   ├── models/user.model.ts               # User and form types
│   ├── services/user.service.ts           # Calls /api/checkUsername and /api/submitForm
│   └── validators/                        # Country, Birthday and Username (async) validators
└── shared/
    ├── enum/country.ts                    # Country enum and the COUNTRIES list
    ├── mock-backend/                      # Fake backend (HTTP interceptor)
    └── models/                            # Request and response types
```

## Scripts

| Command                    | What it does                   |
| -------------------------- | ------------------------------ |
| `npm start`                | Start the dev server           |
| `npm run build`            | Production build               |
| `npm test`                 | Run unit tests (Karma)         |
| `npm run lint:all`         | Run ESLint on `src/`           |
| `npm run lint:all:fix`     | Run ESLint and fix what it can |
| `npm run prettier:all`     | Check formatting               |
| `npm run prettier:all:fix` | Format all files               |

## Tech stack

Angular 18 (standalone components, signals, reactive forms), RxJS, Bootstrap 5, ESLint, Prettier.
