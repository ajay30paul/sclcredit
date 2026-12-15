---
name: project-starter-harness
description: Scaffolds and implements a functional prototype from the user's screen or product prompt. It reads the shared UI Design System skill and applies its rules; it does not act as a separate business-analysis or requirements-discovery agent.
---

# Project Starter Harness

## 1. Purpose

Use this skill to initialise or continue a prototype project and implement the screens requested by the user.

The user prompt should describe the screens, product capability, workflow, or functionality to create. It does not need to repeat typography, colours, spacing, component, or visual-style instructions. Those come from the shared **UI Design System & Guidelines** skill.

This harness is an execution layer. It is not a standalone business analyst and must not turn every project prompt into a lengthy discovery exercise.

## 2. Mandatory prerequisite: read the design system

Before creating or modifying UI:
1. Locate and read the `ui-design-system` skill.
2. Read any linked token, component, or pattern references it identifies.
3. Inspect the current repository for existing brand guidance, design tokens, components, styles, assets, and conventions.
4. Apply the design system and existing project conventions together.
5. If the design system skill cannot be found, do not silently invent a competing global system. Use available project guidance, clearly state the missing prerequisite, and ask for the skill location if it is needed to proceed reliably.

Do not ask the user to restate guidelines already defined in the design system.

## 3. Scope boundary

The harness should:
- Create or adapt project scaffolding.
- Implement the screens and interactions requested in the user's prompt.
- Reuse design tokens and components from the design system.
- Create project-local components and assets where needed.
- Validate the resulting prototype.
- Identify patterns that may be useful additions to the global design system.

The harness should not:
- Run a separate, exhaustive business-discovery process.
- Invent screens, modules, or workflows that the user did not request.
- Reinterpret the user's prompt as permission to redesign the business process.
- Automatically modify the global design-system skill.
- Force a single framework or stack across all projects.

Follow the user's prompt. Resolve only implementation-critical ambiguity. If a missing detail can be handled safely with a conventional, reversible implementation choice, proceed and document the assumption briefly. Ask a concise question only when implementation cannot reasonably proceed or a choice would materially change the requested result.

## 4. Repository and technology selection

### Existing repository
If the user has provided or opened an existing project:
- Inspect its framework, package manager, scripts, folder structure, styling approach, installed dependencies, and existing components.
- Preserve the current stack and conventions.
- Reuse existing components and libraries where appropriate.
- Do not replace, reinitialise, or restructure a working project without a clear need and user approval.
- Avoid adding dependencies when the existing stack can meet the requirement.

### New project
For a new project with no existing repository:
- Select the framework and tooling based on the user's requested functionality, project complexity, runtime environment, and maintainability.
- Do not default blindly to React, vanilla JavaScript, or any other single stack.
- Prefer a lightweight implementation when the requested prototype is simple.
- Use a component-capable framework when the screen count, shared state, routing, data flow, or interaction complexity justifies it.
- Use CSS Modules or structured CSS with centralised design tokens where compatible with the chosen stack.
- Explain a non-obvious technology choice briefly; do not burden the user with a long stack-selection report.

## 5. Project scaffold

Create a clear, maintainable structure appropriate to the selected stack. Adapt names and conventions to the framework rather than forcing one exact tree.

For a simple vanilla HTML/CSS/JS project, a suitable starting structure is:

```text
project/
├── index.html
├── pages/
│   └── ...
├── css/
│   ├── tokens.css
│   ├── global.css
│   ├── components/
│   └── pages/
├── js/
│   ├── app.js
│   ├── data/
│   ├── components/
│   └── utils/
├── assets/
│   ├── images/
│   ├── logos/
│   ├── illustrations/
│   └── icons/
└── README.md
```

For a framework-based project, use its standard conventions and maintain equivalent separation between:
- Application entry point
- Pages or routes
- Reusable components
- Styles and design tokens
- Data and mock data
- Utilities and hooks
- Static assets

Do not create empty folders or boilerplate files that the project does not need. Keep the scaffold proportionate to the prototype.

## 6. Implementation workflow

### Step 1 — Interpret the requested build
Extract the concrete screens, sections, controls, interactions, and output explicitly requested by the user. This is implementation scoping, not a separate business-analysis phase.

Do not add unrequested features. If the prompt names screens but leaves minor layout decisions open, use the design system and established product conventions.

### Step 2 — Map to the design system
For each requested screen:
- Identify applicable design tokens.
- Identify reusable components and patterns.
- Identify responsive rules.
- Identify relevant interaction and state patterns.
- Note any genuinely missing component or pattern.

### Step 3 — Establish the visual direction gate
If the project already has approved brand guidance or an established product UI, follow it.
If a new visual direction must be established, prepare a concise proposal using the design-system rules and obtain user approval before implementation.
Do not ask for approval for routine token or component reuse.

### Step 4 — Scaffold
Create the minimum useful folder and file structure for the selected stack. Set up the required entry point, styles, scripts, routes, and asset locations.

### Step 5 — Build screens
Implement the screens in the user's prompt:
- Use existing components first.
- Create reusable project-local components for repeated patterns.
- Use the design system's tokens, typography, colours, spacing, radii, and responsive rules.
- **Strict Brand & Negative Design Rules**:
  - Brand color is `#0053E5`.
  - **Do NOT have anything in block letters (uppercase / ALL CAPS / `text-transform: uppercase`) unless and until explicitly requested by the user**. Use natural sentence case or title case.
  - Font weight must **never exceed medium (`500`)**; at utmost in rare events, **semibold (`600`)**.
  - **No left-accent cards** (`border-left: 3px/4px solid <color>` is strictly prohibited).
  - **Strict Prohibition of Tags, Pill Badges & Capsule Labels**: Tags, pill badges, and capsule chips (such as 'Initiative 01 • Ecological restoration', 'Phase 01', etc.) must NEVER be part of the design. Headings and cards must stand cleanly on their own without preceding badge pills or capsule borders.
  - **Strict metric alignment**: numbers and labels must align cleanly in balanced grids without awkward word wraps.
  - **Theme & White Space**: Preserve generous breathable white space and lush botanical greens.
  - **No unrequested anatomical breakdowns**: Keep focus on initiative story, authentic photography, indicators, and ecological objectives.
  - **No Synthetic SVG Mock Imagery — Download All Assets Locally**: Do NOT generate artificial vector SVG drawings as photo substitutes. All real photography must be downloaded into `assets/images/` and called from `assets/` only.
  - **Hero Pattern**: Spans full horizontal width (100% edge-to-edge) without outer padding, with text centered. Zero copy text and zero data metrics in the hero image. Followed directly by the sticky switcher navigation.
- Use semantic markup and accessible controls.
- Keep data, business logic, and presentation appropriately separated.
- Use realistic contextual mock data when backend integration is not available.
- Do not imply that a mock action is connected to a real backend.

### Step 6 — Implement interactions
All visible interactive controls must work as represented:
- Navigation and links
- Buttons and icon buttons
- Forms and validation
- Search, filters, and sorting where requested
- Tabs, dropdowns, drawers, and modals
- State changes and confirmation feedback

Implement relevant default, hover, focus, active, selected, disabled, loading, empty, success, and error states. Use minimal, purposeful animation.

### Step 7 — Responsive implementation
Use mobile-first implementation, then scale up to tablet and desktop. Adapt layout, navigation, and component behaviour to the viewport; do not merely shrink the desktop design.

### Step 8 — Validate
Run the available project checks and inspect the running prototype where possible. Fix issues rather than only listing them.

### Step 9 — Report completion
Briefly report:
- What was created or changed
- Which screens and interactions are implemented
- How to run or preview the prototype
- Any known limitations, assumptions, or mocked integrations
- Any candidate patterns proposed for the global design system

## 7. Reuse and component policy

- Reuse global design-system components and tokens whenever they fit.
- Reuse existing repository components before creating new ones.
- Keep project-specific components inside the project.
- Create variants or composition rather than near-duplicate components.
- Avoid duplicated markup, styles, and interaction logic.
- Do not copy the entire global component library into every project unless the technology or deployment setup requires a local implementation.
- If the global system is available as a package or shared source, use the established integration method. Do not invent a package or import path.

## 8. Project isolation and asset handling

Each project must remain independently understandable and maintainable:
- Keep project-specific components, styles, mock data, and assets within the project.
- Do not modify the global design-system skill or shared source files during normal project implementation.
- Keep assets in a centralised project asset directory, organised by type.
- Use Lucide icons unless the existing project or approved design system specifies another library.
- Source imagery contextually, preserve aspect ratios, and optimise assets.
- **Strict Photography Sourcing**: Always surf the internet and curate authentic, real-world photography (e.g. Unsplash CDN) to adapt images for mocks. Never create or generate synthetic SVG mock drawings to represent real photographs or people.
- Use SVG exclusively for UI icons and corporate brand logos, never as a mock photo substitute.
- Do not use emoji as UI icons.
- Respect licensing and usage rights.
- Use clearly identified placeholders only when real assets are unavailable.

## 9. Global design-system contribution workflow

At the end of implementation, consider whether the project introduced a reusable pattern, component, token, or interaction rule.

Only propose a global update when:
- The pattern is likely to be useful across more than one project.
- It is not already covered by the design system.
- It can be described with a clear purpose, API/variants, states, and responsive behaviour.

When a candidate exists:
1. Keep it project-local for the current implementation.
2. Prepare a concise proposal with rationale, screenshots or examples when available, variants, states, accessibility, and potential impact.
3. Present the proposal to the user.
4. Wait for explicit approval.
5. Only then update the global design-system skill or its companion references.

Never silently modify the global design system. A user's approval to build a project is not approval to change the shared design system.

## 10. Definition of done

A prototype is ready to present when:
- Requested screens are implemented.
- The shared design system has been read and applied.
- Existing project conventions and technology choices have been respected.
- Components are reused appropriately and code is maintainable.
- Visible controls perform their intended prototype actions.
- Navigation and requested journeys work.
- Forms validate and provide useful feedback.
- Relevant loading, empty, error, success, and disabled states exist.
- Mobile, tablet, and desktop layouts have been checked.
- Images and icons are appropriate, correctly rendered, and legally usable.
- There are no known blocking runtime errors or broken assets.
- The user receives run/preview instructions and a concise limitations note.

Do not claim full validation if the prototype could not be run or inspected. State exactly what was and was not checked.
