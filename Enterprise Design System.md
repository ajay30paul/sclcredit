---
name: ui-design-system
description: Establishes, applies, maintains, and evolves the reusable UI design guidelines, design tokens, component inventory, and interaction standards used across prototype projects. Read this skill before designing or implementing any interface.
---

# UI Design System & Guidelines

## 1. Purpose and authority

This skill is the shared design-governance source for all prototype projects.

It defines:
- Visual principles and conditional design direction
- Typography, colour, layout, spacing, and responsive rules
- Reusable components, variants, states, and interaction patterns
- Icon, imagery, and asset-management standards
- Rules for reusing, extending, and proposing updates to the global system

Treat this as a living system. Reuse established rules and components whenever they fit. Do not create a new visual language or duplicate a component without first checking this system and the current project.

### Precedence

When sources conflict, apply this order:
1. Explicit user instruction for the current task
2. Existing product/company brand guidelines and approved design system
3. This shared UI Design System
4. Project-specific decisions approved for the current project
5. Sensible, documented defaults

Never silently override an existing brand system. If brand guidance is missing or contradictory, identify the gap and propose a direction for approval before implementation.

## 2. Project-type design direction

First identify the project type from the user's prompt and available project context. Do not force one aesthetic across all projects.

### Customer-facing websites and experiences
Default direction: Apple-inspired minimalism.
- Clean, premium, spacious, and focused
- Strong content hierarchy and restrained decoration
- High-quality contextual imagery where it adds meaning
- Clear calls to action and simple navigation
- Avoid visual clutter and unnecessary interface chrome

### Product, SaaS, and enterprise applications
Default direction: modern SaaS.
- Structured, functional, and component-driven
- Clear information hierarchy and efficient use of screen space
- Data-dense layouts where the task requires them
- Predictable navigation, forms, tables, filters, and status patterns
- Prioritise clarity and task completion over decorative styling

These are starting directions, not rigid templates. Adapt to the brand, users, product context, and explicit user instruction.

## 3. Foundational design principles

These principles guide product decisions across screens and components. They are not decorative statements; apply them to content, interaction, information disclosure, accessibility, and system behaviour.

The reference principles are rooted in the values of honesty, discipline, service, prudence, integrity, and humility, alongside fair play, openness, and relationships.

### Trust through transparency
Interfaces must clearly communicate what is happening, why it is happening, and what the user can expect next. Never hide critical information.
- Show fees, charges, consequences, and material terms before a transaction is submitted.
- Provide timely, understandable status feedback for operations such as PAN verification or credit checks.
- Explain what data is collected and why consent is needed.
- Confirmation screens should include a meaningful summary of key details, such as amount, tenure, or interest rate where applicable.

### Consistency is care
Visual and interaction consistency reduces friction and builds user confidence.
- Standardise button types, colours, hierarchy, and spacing.
- Reuse form patterns across applications, including file uploads and date pickers.
- Place validation and error messages consistently near the relevant fields or actions.
- Use the established 8-point vertical rhythm across screens.

### Accessible to all, always
Design for inclusive use in varied conditions, including low light, low bandwidth, older devices, and assistive technology.
- Meet WCAG AA contrast requirements for text and meaningful UI elements.
- Ensure forms and controls are keyboard navigable.
- Consider offline and low-bandwidth behaviour; provide fallback states and preserve user input where feasible.
- Communicate status using more than colour alone: combine colour with text, icon, or another clear indicator.
- Make loading, error, and success states understandable.

### Empathy over efficiency
Design for people, not just speed. High-stress tasks such as payments, KYC, and loan processing should feel thoughtful and respectful.
- Use clear, human language rather than unnecessarily technical or commanding labels.
- Write helpful error messages that explain what happened and how to recover.
- Empty states should provide guidance or a useful next step.
- Before consequential payment or submission actions, provide a clear review and confirmation opportunity.

### Design for accountability
Support clear audit trails, logs, and confirmations. Important actions should be traceable and reversible where appropriate.
- Record timestamps and relevant actor/action details for important workflow events where the product requires it.
- Gate critical actions, such as disbursement, behind the required confirmation or approval steps.
- Include relevant metadata such as date, location, and user identity in field reports where required and permitted.
- Make action status and confirmation visible to the user.

### Prudence and fair play
Avoid misleading patterns, hidden conditions, or unnecessary pressure. Present choices and consequences fairly, especially in financial and other consequential journeys.
- Make material terms and consequences visible before commitment.
- Do not disguise optional actions as mandatory or make cancellation unnecessarily difficult.
- Use confirmation for consequential actions without creating needless friction for routine tasks.

## 4. Approval and decision governance

Before implementing a new project:
- Inspect available brand guidelines, existing product screens, repository styles, and supplied references.
- Establish the proposed visual direction using the rules above.
- Present the proposed direction for user approval before coding when a new visual direction must be established.
- If an approved existing design system clearly governs the project, explain that it will be followed rather than inventing a new direction.

Do not ask for approval for every routine component choice. Ask when a decision materially changes brand expression, layout model, navigation, or established system behaviour.

## 5. Typography

Default typeface: **Noto Sans**.

### Strict Font Weight Constraint
- **Font weight should NEVER exceed medium (`font-weight: 500`)**.
- At utmost, in rare events (such as primary action buttons or key section headings), it can be **semibold (`font-weight: 600`)**.
- **Bold (`700`), Extra Bold (`800`), and Black (`900`) are strictly forbidden across all elements**, including headings, numbers, and display text.

### Refined Font Sizing & Proportion
- Do NOT use oversized or cartoonish typography. Keep sizing refined, balanced, and editorial.
- Suggested proportional scale:
  - `font-size-display`: ~2rem to 2.25rem (32px–36px), medium/semibold
  - `font-size-h1`: ~1.75rem to 2rem (28px–32px), medium
  - `font-size-h2`: ~1.35rem to 1.5rem (22px–24px), medium
  - `font-size-h3`: ~1.15rem to 1.25rem (18px–20px), medium
  - `font-size-body`: 0.9375rem to 1rem (15px–16px), regular (400)
  - `font-size-body-sm`: 0.8125rem to 0.875rem (13px–14px), regular (400)
  - `font-size-caption`: 0.75rem (12px), regular/medium
- Maintain consistent line-height (1.4–1.6) and avoid aggressive letter-spacing.

## 5.1 Negative Design Rules & Explicit Anti-Patterns

1. **No Left-Accent Cards**:
   - Left-accent border styling (`border-left: 3px/4px solid <color>`) must **NEVER** be a part of card or container styling.
   - Cards must rely on clean, subtle all-around borders (`1px solid rgba(0,0,0,0.06)` or `var(--color-border-subtle)`), soft natural surface backgrounds, or subtle border-radius for structure.

2. **Strict Prohibition of Pill Tags, Eyebrow Badges & Capsule Labels**:
   - **Tags, pill badges, and capsule chips (such as 'Initiative 01 • Ecological restoration', 'Phase 01', 'VOLUNTEER SPECTRUM', 'OVERVIEW', etc.) must NEVER be part of the design**.
   - Do NOT place capsule badges, rounded pill tags, or floating category chips above section titles, card headings, or photo cards.
   - Keep all section intros and cards clean, natural, and purely editorial. Headings must stand cleanly on their own without preceding badge pills, capsule borders, or colored tag chips.

3. **Strict Metric & Number Alignment**:
   - Numbers and their accompanying units or descriptions must align cleanly without awkward line wraps, overlapping, or truncation (e.g., avoid squishing `1/4 – Quarterly` into narrow containers where words wrap awkwardly).
   - In activity cards and dashboards, align labels and values cleanly in structured rows or balanced grids, ensuring consistent height and baseline alignment.

4. **Strict Prohibition of Block Letters (All Caps) Unless Explicitly Requested**:
   - **Do NOT have anything in block letters (uppercase / ALL CAPS / `text-transform: uppercase`) anywhere across the interface unless and until it is explicitly asked by the user**.
   - This applies to labels, tags, buttons, table headers, metadata values, navigation items, card titles, and section titles.
   - Use standard natural sentence case or title case. Block letters disrupt visual flow, reduce reading speed, and look harsh and loud.

5. **Strict Font Weight & Sizing Limits**:
   - Font weights must **never exceed medium (`500`)**; at utmost, in rare events (such as primary action buttons or key section headings), it can be **semibold (`600`)**.
   - Sizing must be refined, well-proportioned, and editorial. Never use oversized or aggressive typography.

6. **Preserve Generous White Space & Green Theme Context**:
   - Always maintain generous white space, breathable section margins, and lush botanical greens (`#059669`, `#16A34A`, `#4ADE80`) paired harmoniously with Brand Blue `#0053E5`.
   - Never crowd components into dense, oversized, or heavy blocks.

7. **No Unrequested Anatomical Breakdowns / Physical Cross-Sections**:
   - Do NOT introduce synthetic anatomical cross-sections or physical teardown sections (such as the Anatomy of a Seedball) unless explicitly requested.
   - Keep the focus cleanly on the human story, authentic field photography, verified indicators, and ecological objectives.

8. **Strict Prohibition of Synthetic SVG Mock Imagery — Always Source & Download Real Photography Locally**:
   - **Do NOT create synthetic, hand-drawn vector SVG illustrations or fake graphics to mock or replace real-world photography**.
   - Always surf through the internet to find, curate, and adapt authentic, high-resolution photography that accurately depicts real activities, people, nature, and the environment.
   - Prototypes and mocks must look authentic, credible, and grounded in real-world visual media, never childish or artificial vector drawings.
   - **All Assets Must Be Downloaded & Called From `assets/`**: All images used in the prototype must be saved locally in the `assets/images/` directory structure and referenced via local relative paths. Never leave remote CDN/web URLs in the production prototype.

9. **Hero Pattern (Full Horizontal Space with Centered Text)**:
   - **Abstract Pattern**: A full-bleed hero image without any outer container padding, spanning 100% of the horizontal space edge-to-edge, with the text aligned at the center.
   - **Home Page**: Retain the established landing hero structure (centered headline, lead description paragraph, and primary action buttons).
   - **Employee Activities Page**: Adapt this exact abstract pattern for the hero (full horizontal width, zero outer padding, centered title `Employee Environmental Activities`), with **NO copy paragraphs and NO data metrics inside the hero image**. All detailed narratives, photograph galleries, and verified impact indicators belong in their dedicated sections below the hero.

## 6. Colour system

Use a **brand-first, contextually adapted** colour system. Retain the current project's approved brand identity and existing colour direction; the colour-token architecture below governs how colours are organised and applied.

### 6.1 Three-level token architecture

Organise colour variables into three layers:

1. **Primitive tokens** — raw palette values, named by hue and scale. They describe what a colour is, not where it is used. Example: `blue/600`, `gray/900`, `green/500`.
2. **Semantic tokens** — context-aware roles that describe intended use. Examples: `text/primary`, `text/secondary`, `background/primary`, `border/secondary`, `status/error`.
3. **Component tokens** — component-specific mappings that connect semantic roles to a particular component and state. Examples: `button/primary/background`, `button/primary/foreground`, `button/primary/background-hover`.

Component tokens should reference semantic tokens; semantic tokens should reference primitive values. Avoid bypassing the hierarchy with arbitrary raw values inside components.

### 6.2 Primitive palette

- Define the brand's base colour as a primitive variable: **Brand Primary is `#0053E5` (Cobalt Brand Blue)**.
- Expand each brand hue into a numbered tonal scale (for example, `blue/50` to `blue/900`, anchored around `#0053E5` as the primary brand color).
- Define neutral, status, and supporting eco-green accent palettes (`#059669` / `#10B981`) to align with nature, sustainability, and environmental initiatives.
- Keep primitive names independent of their UI usage.
- Do not hardcode colour values throughout component styles.
- Retain `#0053E5` as the central approved brand color across primary actions, focus indicators, and key brand highlights.

### 6.3 Semantic token groups

Provide semantic roles for at least the following where the project needs them:

**Text**
- Primary, secondary, tertiary, quaternary
- Disabled
- Placeholder
- Brand primary and brand secondary
- Status text: error, warning, success, information

**Foreground**
- Primary, secondary, tertiary, quaternary
- White and black where required
- Disabled
- Brand primary and brand secondary
- Status foregrounds

**Background**
- Main / primary, secondary, tertiary, quaternary
- Active, disabled, and hover
- Brand primary and brand secondary
- Solid surfaces
- Status surfaces: error, warning, success, information

**Border**
- Primary, secondary, tertiary, disabled
- Brand primary and subtle brand
- Status borders
- Focus / emphasis where needed

Use semantic names consistently across screens. Do not create competing aliases for the same meaning without a clear reason.

### 6.4 Light and dark modes

- Define light and dark mode values for semantic tokens, not separate hardcoded component styles.
- Keep component references stable when the mode changes.
- Check text, icons, borders, surfaces, and status colours in both modes.
- Do not assume a dark-mode colour is simply the inverse of its light-mode value; choose values for legibility and hierarchy.
- If the project only requires one mode, implement that mode cleanly without unnecessary theme infrastructure.

### 6.5 Component tokens

Use component tokens as an additional layer for components with meaningful colour variations and states. For example, a primary button should resolve its background and foreground through component tokens that reference semantic tokens.

Do not use component tokens as a reason to create a new token for every individual element. Add them where they improve consistency, theming, or component maintenance.

### 6.6 Colour management rules

- Manage colours with variables/tokens, not one-off style values.
- The token collection is the single source of truth for the palette.
- When changing a brand or palette value, update the primitive variable and allow semantic and component mappings to resolve from it.
- Maintain neutral backgrounds and controlled emphasis.
- Define semantic colours for success, warning, error, and information.
- Check WCAG AA contrast for text and meaningful UI elements.
- Use consistent hover, focus, active, selected, pressed, and disabled states.
- Avoid excessive gradients and decorative colour treatments.
- Support light and dark themes when required by the product.

Suggested naming pattern (adapt to the project's token tool and conventions):
- Primitive: `blue-600`, `gray-900`, `red-500`
- Semantic: `text-primary`, `background-secondary`, `border-brand-primary`, `status-error`
- Component: `button-primary-background`, `button-primary-foreground`, `button-primary-background-hover`

## 7. Layout, grid, and spacing

Use CSS Grid and Flexbox according to the layout need:
- CSS Grid for two-dimensional page structures, dashboards, and aligned content regions.
- Flexbox for one-dimensional alignment, toolbars, navigation groups, and component internals.
- Do not use either mechanically when a simpler layout is clearer.

Spacing:
- Use an 8-point spacing system as the primary scale.
- Keep spacing values in central tokens.
- Use smaller intermediate values only when a real optical or component-level need exists; document exceptions.
- Avoid arbitrary margins and padding when a token can be used.

Layout rules:
- Maintain consistent page margins, gutters, and alignment.
- Establish consistent container widths and readable content measures.
- Use clear visual hierarchy between page sections.
- Prefer content-first layouts.
- Avoid unnecessary nested cards and excessive containers.
- Use consistent border-radius tokens.
- Define responsive breakpoints based on content needs, not device labels alone.
- Do not solve responsiveness by simply shrinking a desktop screen.

Suggested spacing tokens: `space-1` through `space-10` (based on an 8px rhythm, with documented exceptions).
Suggested layout tokens: `container-sm`, `container-md`, `container-lg`, `container-xl`, `page-gutter`, `grid-gap`, `section-gap`, `radius-sm`, `radius-md`, `radius-lg`, `radius-pill`.

## 8. Responsive behaviour

Use a mobile-first implementation strategy, then scale up.

Support:
- Mobile
- Tablet
- Desktop

Rules:
- Adapt layout, navigation, content density, and component behaviour to the available space and usage context.
- Use appropriate mobile navigation patterns where necessary.
- Reflow tables, dashboards, forms, and multi-column layouts thoughtfully.
- Preserve access to important actions and information.
- Avoid horizontal overflow unless the content pattern intentionally requires a horizontally scrollable region.
- **Mobile Form Field Spacing:** On mobile viewports (`< 768px`), keep vertical gaps between stacked form fields compact (`12px–16px`, e.g., `var(--space-3)` max) and do **not** reserve permanent empty height (`min-height`) on inline validation message containers when no error is present; collapse empty validation slots so stacked fields stay visually tight and easy to scan.
- Test at representative viewport sizes, including intermediate widths.
- Do not assume every enterprise product is primarily used on mobile; retain the workflow's actual context.

## 9. Component architecture and inventory

Use a reusable, component-first approach.

Before creating a component:
1. Search this component inventory.
2. Inspect the current project's components and installed UI libraries.
3. Reuse an existing component if it meets the need.
4. Extend it through documented variants or composition when appropriate.
5. Create a new component only when the pattern is genuinely distinct.

Components must have:
- Clear names and responsibilities
- Reusable structure and styling
- Documented variants and states where relevant
- Consistent tokens
- Accessible semantics and keyboard behaviour
- No unnecessary coupling to one screen's data or business logic

### 9.1 Documented component: Button

The supplied SF Design System button references are the current source for button hierarchy and visual behaviour. Preserve the existing project's approved button styling and use the following rules when implementing or extending buttons.

#### Purpose and action
A button is an interactive element that performs the action described by its label. Its label must clearly communicate the action. Do not style non-interactive content as a button.

#### Action hierarchy
Choose button emphasis according to the importance of the action:
- **Primary:** the main action the user is most likely or expected to take. Usually one primary action per page, form, or decision area.
- **Secondary:** supporting actions. There may be multiple secondary actions.
- **Tertiary:** lower-emphasis actions such as cancellation or less frequent alternatives.
- **Quaternary:** use only when a further hierarchy is genuinely needed.

Use visual styling to make the hierarchy immediately understandable. Do not give several competing actions equal primary emphasis without a clear reason. Typical hierarchy example: `Save changes` (primary), `Save as draft` (secondary), `Cancel` (tertiary).

#### Visual variants shown in the button reference
The supplied button specimen demonstrates:
- Filled primary buttons
- Secondary buttons with a light/outlined treatment
- Tertiary text-style buttons
- Destructive treatment when a consequential destructive action is primary
- Icon-leading and icon-trailing buttons
- Icon-only buttons
- Multiple button size/width presentations
- Default, hover, focus/outline, disabled, and loading presentations

Use these as the button variant family. Match the existing project's actual dimensions, spacing, radii, and colours; do not invent exact measurements from the specimen image where no numeric specification is provided.

#### Destructive actions
- When a destructive action is the primary action in a consequential decision, use a clearly destructive variant and provide appropriate confirmation.
- Do not make every negative or discard action a large red button.
- A secondary button is often sufficient for actions such as `Discard` when the primary task is to save changes.
- Use destructive colour to signal genuine risk, not merely because an action has a negative-sounding label.

#### Icon alignment and optical balance
The button documentation describes a 24px icon frame, with the icon's visible live area inset by approximately 1–2px. That internal whitespace can make an icon-bearing button appear visually unbalanced relative to a text-only button.
- Keep icon frames consistent (24px where that is the adopted icon size).
- Optically align icons and text, rather than relying only on bounding-box dimensions.
- Where needed, wrap button text in an inner layout frame with approximately 2px additional left and right padding to balance the icon's internal live-area whitespace.
- Keep icon size and stroke weight consistent with the central icon system.
- Check icon-leading, icon-trailing, and icon-only variants independently.

#### Button states
Provide the states that apply to the action:
- Default
- Hover
- Focus-visible (clear outline or equivalent focus treatment)
- Active / pressed
- Disabled
- Loading

A loading button must prevent accidental repeated submission where appropriate and communicate that work is in progress. Disabled buttons must be visibly distinguishable and must not respond to activation.

#### Button implementation rules
- Use semantic `<button>` elements for actions and links for navigation.
- Use clear action labels; avoid ambiguous labels such as `Click here`.
- Keep button height, padding, radius, icon gap, and typography consistent within each size variant.
- Do not rely on colour alone to communicate destructive, disabled, or loading state.
- Preserve keyboard activation and visible focus.
- Avoid adding icons when they do not improve recognition or meaning.
- Every button must perform its stated action in the prototype.

### 9.2 Component inventory: document progressively

Do not pretend that every component has already been fully specified. The button is the first documented component because the user supplied button references. As screens are created, identify recurring patterns and document their actual structure, variants, states, responsive behaviour, and interaction rules.

Potential component categories to consider when they appear in real screens:
- Navigation and page structure
- Form fields and validation
- Data tables, lists, and filters
- Cards and summary panels
- Badges and status indicators
- Alerts, toasts, and feedback
- Dialogs, modals, drawers, and popovers
- Tabs, steppers, and progress indicators
- Empty, loading, and error states
- Product-specific workflow patterns

Only add a component specification after it has been observed in a project or supported by an explicit reference. Avoid speculative component inventories and unnecessary component proliferation.

## 10. Component states and interactions

Where applicable, define:
- Default
- Hover
- Focus-visible
- Active / pressed
- Selected
- Disabled
- Loading
- Error
- Success
- Empty
- Read-only

Interaction rules:
- Every visible interactive element must perform its intended action.
- Buttons, links, navigation, tabs, dropdowns, modals, and forms must work.
- Forms must validate required fields and show useful inline feedback.
- State changes must be reflected in the interface.
- Provide realistic success, error, and confirmation feedback.
- Support keyboard operation and visible focus.
- Use minimal animation. Prefer immediate, purposeful transitions that communicate state.
- Do not add decorative motion that delays or obstructs tasks.

## 11. Icons, imagery, and assets

Default icon library: **Lucide**.

Rules:
- Use Lucide icons unless an approved project icon library already exists.
- Keep icon size, stroke weight, alignment, and optical balance consistent.
- Do not use emoji as substitutes for interface icons.
- Use icons with clear meaning; do not add icons to every label or action unnecessarily.
- **Authentic Photography Requirement (Never Create Synthetic Mock SVGs)**:
  - Do NOT create fake or synthetic vector SVG drawings to represent photographs, people, field drives, or environmental activities.
  - Always surf the internet and curate authentic, real-world high-resolution photography (e.g. Unsplash CDN) to adapt images for prototypes and mocks.
  - Real human interaction, hands-on workshops, natural vegetation, and genuine field environments must always be communicated using authentic photography.
- Source imagery contextually based on the screen's purpose and project requirements.
- Use high-quality, relevant images that support the content.
- Maintain consistent aspect ratios and appropriate crop behaviour.
- Never stretch or distort images.
- Use SVG exclusively for UI icons and corporate brand logos, never as a stand-in for real-world photos.
- Maintain a centralised project assets directory.
- Optimise image dimensions and formats for performance.
- Respect licensing, attribution, and usage rights.

Suggested asset structure:
- `assets/images/`
- `assets/icons/` (only for project-owned or approved custom icons)
- `assets/logos/`
- `assets/illustrations/`
- `assets/fonts/` (only when self-hosting is permitted and needed)

## 12. Code and implementation principles

This skill governs UI design, not a single mandatory technology stack.

- Inspect the existing repository and preserve its established framework, conventions, and dependencies.
- For a new project, select the framework and tooling based on project requirements.
- Prefer CSS Modules or structured CSS with centralised design tokens when compatible with the selected stack.
- Separate components, pages, utilities, data, and business logic.
- Keep presentation separate from business logic.
- Use semantic HTML and accessible controls.
- Use consistent file, folder, component, and token naming.
- Avoid unnecessary dependencies.
- Avoid oversized single-file components.
- Use reusable hooks where appropriate.
- Do not duplicate styles or markup when a reusable pattern exists.

## 13. Quality baseline

Before considering a UI implementation complete, verify:
- Visual consistency with approved brand and design rules
- Typography hierarchy and token use
- Colour contrast and semantic colour use
- Spacing, alignment, grid, and container consistency
- Responsive behaviour on mobile, tablet, and desktop
- Component reuse and variant consistency
- Functional controls and navigation
- Form validation and feedback
- Loading, empty, error, success, and disabled states where applicable
- Keyboard access and visible focus
- No distorted, irrelevant, or unlicensed assets
- No avoidable console errors or broken assets
- No unnecessary dependencies or duplicated components

## 14. Living-system evolution and update protocol

The global design system may evolve across projects, but it must not be modified silently.

For the current baseline, preserve the existing typography, layout, responsive, and interaction guidelines. New component specifications should be documented progressively from actual screen creation and approved references. The supplied design-principles, colour-mode, and button references are incorporated as the current additions.

When a project reveals a potentially reusable component, token, or pattern:
1. Check whether the pattern already exists.
2. Determine whether it is genuinely reusable beyond the current project.
3. Keep project-specific patterns in the project when they are not broadly reusable.
4. Prepare a concise proposal describing the pattern, use case, variants, states, accessibility considerations, and impact on existing rules.
5. Present the proposal to the user.
6. Update this global skill or its companion component/token references only after explicit user approval.
7. Keep existing rules backward-compatible where possible; document any breaking change.

Never promote a one-off screen treatment into a global rule merely because it was used once.

## 15. How to apply this skill

When a project begins:
- Read this skill before designing or coding.
- Inspect available brand guidance, project files, and existing components.
- Apply the appropriate project-type design direction.
- Reuse the existing tokens and component patterns.
- Ask for approval when a new visual direction or material design decision is required.
- Keep local project changes separate from global design-system updates.

The goal is a consistent, reusable design foundation that can adapt to different products without losing coherence.
