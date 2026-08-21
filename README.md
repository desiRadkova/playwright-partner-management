# Avtoikonom E2E Automation

End-to-End automation project for the Partner Management workflow of the
Avtoikonom Admin platform.

The project is implemented using Playwright and TypeScript and covers the
main Partner lifecycle, including creation, validation and updating of an
existing Partner.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Git
- Playwright HTML Report

---

## Project Scope

The automation covers the following business workflow:

1. Login to the platform
2. Navigate to the Partners section
3. Open the Create Partner form
4. Populate the required Partner information
5. Upload a Partner logo
6. Save the Partner
7. Verify that the Partner was created successfully
8. Search for an existing Partner
9. Open the Partner actions menu
10. Edit the Partner
11. Save the changes
12. Verify that the updated information is persisted

---

## Test Coverage

### Login

#### Positive

- `PMLOG001` - Login with valid email and valid password.

#### Negative

- `PMLOG002` - Login with empty email and empty password.
- `PMLOG003` - Login with empty email and valid password.
- `PMLOG004` - Login with valid email and empty password.
- `PMLOG005` - Login with valid email format and invalid password.
- `PMLOG006` - Login with invalid email format.

### Create Partner

#### Positive

- `PMPART001` - User can create a new Partner with a valid PNG image.

#### Negative

- `PMPART002` - Partner creation is prevented when a GIF image is uploaded.
- `PMPART003` - Partner creation is prevented when an SVG image is uploaded.

### Update Partner

#### Positive

- `PMPUTPART001` - User can update the Partner contact person.

#### Negative

- `PMPUTPART002` - User cannot update the Partner with an empty contact person.

---

## Project Structure

```text
.
├── config/
│   └── environments.ts
│
├── helpers/
│   ├── login-helper.ts
│   └── navigate-to-partners.ts
│
├── test-data/
│   └── images/
│
│
├── tests/
│   └── FrontEndTests/
│       ├── CreatePartner.spec.ts
│       ├── Login.spec.ts
│       ├── UpdatePartner.spec.ts
│       └── ...
|
|
├── .gitignore
├── package.json
├── playwright.config.ts
├── OpenQuestions.md
└── README.md

## Open Questions

During both manual and automated testing, several questions and observations
came up regarding the expected application behavior and business rules.

These questions are documented separately in `OpenQuestions.md`.

Examples include:

- Session expiration behavior
- Default language and localization
- Supported Partner logo formats
- Telephone and country code behavior
- Phone number validation
- Name validation rules
- Description length limits
- Number of services that can be selected

The purpose of documenting these questions is to identify areas where the
expected behavior or business requirements are not fully clear, rather than
making assumptions without confirmation.

---

## Future Enhancements

Given additional time, I would consider extending the project with several
improvements.

### AI-Assisted Test Generation

One potential enhancement would be introducing a dedicated `skills` folder
containing project-specific guidelines for AI agents.

These skills could help an AI agent generate new tests while following the
existing project conventions and architecture.

For example, the skills could define:

- Test naming conventions
- File naming conventions
- Variable naming conventions
- Test structure and organization
- Locator and selector conventions
- Assertion guidelines
- Test data conventions
- Existing reusable helpers
- Code formatting and style guidelines
- Guidelines for positive and negative test scenarios

A possible structure could be:

```text
skills/
├── test-writing.md
├── naming-conventions.md
├── locator-guidelines.md
├── test-data-guidelines.md
└── code-style.md
