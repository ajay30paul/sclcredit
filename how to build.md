# How to build
## Sundaram Credit Line — Antigravity implementation instructions

## Purpose

This file tells Antigravity how to proceed after it has read `what to build.md`. It establishes the execution sequence and identifies the next project instruction files that must be read before any interface implementation begins.

This file does not replace the Project Starter Harness or the Enterprise Design System. It explicitly directs Antigravity to read and follow both.

## Mandatory execution order

1. **Read `what to build.md` completely.** Understand the SCL journey, all 14 screen templates, business rules, user interactions, assumptions, and completion criteria.
2. **Read the Project Starter Harness file completely.** Use the supplied `Project starter Harness` instructions as the implementation workflow and repository-execution guide.
3. **Read the Enterprise Design System file completely.** Use the supplied `Enterprise Design System` instructions as the authority for visual design, tokens, typography, colour, spacing, components, responsive behaviour, accessibility, and interaction standards.
4. **Read any additional token, component, or pattern references** that the Enterprise Design System itself identifies.
5. **Inspect the actual project/repository** and understand its framework, package manager, scripts, dependencies, folder structure, styling, assets, existing components, and conventions.
6. **Prepare a concise implementation plan** based on the product brief, project harness, design system, and inspected repository.
7. **Only then begin implementation** of the screens and interactions in `what to build.md`.

Do not start designing or coding screens before completing steps 1–5. Do not ask the user to repeat instructions already present in these files.

## Responsibilities of each source file

| File | Authority and responsibility |
|---|---|
| `what to build.md` | Defines what the SCL product prototype must contain: screens, journey, business rules, interactions, assumptions, and acceptance criteria. |
| `how to build.md` | Defines this execution sequence and directs Antigravity to the next two instruction sources. |
| Project Starter Harness | Defines how to inspect the project, preserve or choose the stack, scaffold, implement, validate, and report the prototype. |
| Enterprise Design System | Defines the visual and interaction system: brand, tokens, typography, components, layout, responsive behaviour, accessibility, and design constraints. |

Treat these sources as complementary. The product brief must not be rewritten to fit an implementation convenience. The harness must not be treated as permission to invent new business workflows. The design system must not be silently modified as part of this project.

## How to apply the Project Starter Harness

Follow its instructions to:

- Inspect the existing project before making changes.
- Preserve the current framework, dependencies, package manager, scripts, structure, and conventions when a working project already exists.
- Avoid reinitialising or replacing a working project without a clear need and user approval.
- If this is a new project, choose a suitable technology stack based on the screen count, shared state, navigation, data flow, and interaction complexity. Do not blindly default to a framework.
- Create only the scaffold needed by this prototype.
- Implement the requested screens and interactions without adding unrequested modules or process steps.
- Keep presentation, journey state, mock data, validation, and calculation logic appropriately separated.
- Use clearly identified mock data and mock integration states where real services are unavailable.
- Validate the running prototype and report what was and was not tested.

The harness is an implementation guide, not a separate business-analysis exercise. The requirements are already documented in `what to build.md`.

## How to apply the Enterprise Design System

Read and apply the supplied Enterprise Design System before creating or modifying any interface.

- Reuse its approved brand guidance, design tokens, typography, colours, spacing, components, and interaction patterns wherever applicable.
- Inspect existing project styles and components before creating alternatives.
- Follow its responsive, accessibility, component-state, and quality-baseline requirements.
- Respect every explicit negative design rule and anti-pattern in the design system.
- Follow the established visual direction; do not invent a competing visual language.
- Create SCL-specific patterns locally in this project when necessary.
- Do not modify the shared/global Enterprise Design System or its skill files unless the user explicitly approves that change.

If the Enterprise Design System or a linked reference cannot be located or read, do not silently invent a replacement. Report what is missing and ask for its location if it is necessary to proceed reliably.

## Before implementation: required plan

After reading the required files and inspecting the repository, provide a short plan confirming:

1. The existing stack and structure that will be preserved, or the proposed stack if the repository is new.
2. The 14 screen templates and the intended primary journey sequence.
3. The reusable components and shared state needed for the journey.
4. Any implementation-critical unknowns that cannot safely be represented with mock data.

Do not turn this into a lengthy discovery questionnaire. Resolve minor, reversible implementation decisions using the supplied instructions and document assumptions. Ask the user only when a missing decision materially changes the implementation or prevents reliable progress.

## Implementation guardrails

- Build the experience mobile-first, then adapt it for wider viewports.
- Make every visible interactive control functional.
- Preserve customer selections and entered values across navigation.
- Ensure dependent values and summaries reflect the latest confirmed configuration.
- Clearly label mock integrations; never imply that a mock response is a real backend confirmation.
- Keep the approved credit limit, withdrawal constraints, repayment rules, bank-account lock, DDE, NACH, and disbursement states consistent with `what to build.md`.
- Do not fabricate rates, fees, eligibility, dates, or provider-specific behaviour.
- Do not add screens or workflows that the product brief does not request.
- Do not promote project-specific components into the global design system without explicit approval.

## Completion and handoff

Follow the Project Starter Harness definition of done. Before reporting completion, verify the primary journey, relevant form validation and states, responsive layouts, asset loading, and runtime behaviour to the extent the environment allows.

At handoff, briefly report:
- What was implemented.
- Which screens and interactions work.
- How to run or preview the prototype.
- Which integrations are mocked.
- Any assumptions, limitations, or checks that could not be completed.

**Execution instruction:** `what to build.md` is the product brief. This file is the build sequence. The Project Starter Harness and Enterprise Design System are the next required instruction sources and must be read before implementation.
