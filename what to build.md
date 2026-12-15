# What to build
## Sundaram Credit Line — Mobile Journey
### Product brief for Antigravity

## 1. What to build

Build a responsive, mobile-first, customer-facing prototype for the Sundaram Credit Line (SCL) journey. The journey starts with a unique customer-specific link and continues through authentication, offer review, withdrawal configuration, repayment selection, bank-account confirmation, agreement review and execution, NACH mandate registration, and disbursement status.

Implement **14 unique mobile screen templates**. Reuse layouts for related states rather than creating separate templates for every loading, error, success, or content variation.

### Primary UX goals
1. Make customer-specific link entry and OTP authentication secure and understandable.
2. Make the approved credit limit prominent and provide a clear way to request a higher total limit.
3. Explain Short Term versus Long Term repayment implications, including total interest and maturity obligations.
4. Guide customers through important DDE information before final acknowledgement and execution.

Be transparent about financial obligations, charges, repayment consequences, and customer commitments. Do not hide material terms.

### Screen inventory

#### 01 — Secure link landing
Validate the customer-specific link and secure token. Show a concise welcome and explain that identity verification is required before revealing the offer. Handle invalid, expired, or unavailable links clearly. Do not expose offer details before authentication.

#### 02 — OTP authentication
Provide OTP entry, resend, retry, and verification feedback. OTP to the registered mobile number is the intended pattern, subject to confirmation of the existing business rule. Include incorrect, expired, and resend-limit states. Preserve progress after successful verification.

#### 03 — Offer overview
Make the latest formally approved credit limit prominent. Present relevant offer details and a clear next action. Include **“Want more than the approved limit?”** Clearly distinguish the approved limit from the intended withdrawal amount.

#### 04 — Higher limit request
Let the customer enter the **total credit limit they want**, not just the additional amount. Submit for eligibility reassessment. Until formally approved, the existing approved limit remains applicable. If approved, refresh the offer and dependent values. Keep pending-request behaviour simple; its detailed continuation flow is not yet specified.

#### 05 — Withdrawal and plan selection
Allow a custom withdrawal amount within the latest approved limit.
- Minimum withdrawal = **5% of the latest formally approved credit limit**.
- Maximum withdrawal = **100% of the latest formally approved credit limit**.
- Validate in real time and explain the valid range.
- Recalculate dependent financial values whenever the amount changes.
- Present **Short Term** (fixed 12 months) and **Long Term** (system-eligible tenures up to 60 months).
Do not imply that the lowest monthly payment is necessarily the cheapest option.

#### 06 — Repayment configuration
For Long Term, show only system-eligible tenures, up to 60 months. Help customers compare monthly affordability, total interest, total repayment, and duration. Let the customer select a preferred monthly repayment date from system-permitted dates. Provide **“View repayment breakdown”** for both plans using one reusable breakdown pattern. Recalculate when amount or tenure changes.

**Short Term rules**
- Fixed 12-month tenure.
- Monthly interest-only payments.
- Principal remains outstanding throughout the term.
- Month 12 payment = full funded principal + final month's interest.
- Interest is calculated monthly on the original funded principal for all 12 months.
- Prominently explain monthly interest and the maturity payment.
- Show all 12 months in the breakdown.

**Long Term rules**
- Reducing-balance method, eligible tenure up to 60 months.
- Each EMI includes principal and interest; no separate monthly interest-only payment.
- Principal reduces with each EMI.
- Breakdown shows EMI, principal component, interest component, closing outstanding principal, total interest, and total repayment.

Do not invent rates, charges, EMI values, dates, or eligibility results. Use clearly labelled illustrative/mock values only when needed to demonstrate the UI.

#### 07 — Bank account selection
Show the existing registered account, preselected. The same selected account is used for disbursement (credit) and repayment (debit). Allow choosing another account through Account Aggregator (AA), subject to consent and successful account discovery/linking. Successfully fetched eligible accounts become selectable. If AA fails or is cancelled, retain the existing account and allow continuation. Account changes are allowed only before final agreement execution / entry into DDE. Clearly state that the selected account is used for both disbursement and repayment. Treat provider-specific AA screens as external or mocked unless details are supplied.

#### 08 — Contract summary
Provide a read-only review of the latest confirmed approved limit, withdrawal amount, plan, tenure, interest and repayment details, repayment date, and bank account. Allow going back to edit before DDE. If configuration changes, recalculate values and regenerate the summary. Never proceed with stale agreement details.

#### 09 — Guided DDE review
Represent the DDE agreement within the application. Guide the customer through key information using Next/Back and a progress indicator (e.g. “Step 3 of 8”). Use one reusable guided-review layout with dynamic sections, not a separate screen template per section. Cover:
1. Credit facility, approved limit, and plan
2. Withdrawal amount
3. Interest rate and calculation
4. Repayment model, tenure, and date
5. Charges
6. Bank account
7. Default clauses and missed-payment consequences
8. Key terms and customer obligations

Provide access to the complete original agreement throughout, including download. Explanations must not replace, alter, or misrepresent legal wording.

#### 10 — Agreement acknowledgement and execution
Provide one final acknowledgement after the guided review, not separate acknowledgements for every section. Continue into DDE execution only after acknowledgement. Represent execution as pending, successful, or failed according to the available prototype response. Do not invent the execution provider or authentication mechanism.

#### 11 — Documentation completion
Show confirmation only after successful DDE execution. State that the agreement is executed and documentation is complete. Explain that NACH registration is next and provide a clear CTA.

#### 12 — NACH mandate registration
Reuse the selected bank account and display it for verification. Explain that the mandate enables automatic collection of monthly interest (Short Term) or EMI (Long Term). Initiate supported banking authentication, or represent it as an external/mock integration. Do not show success before confirmation.

#### 13 — Mandate outcome
Use one layout for success, failure, and cancellation. Success confirms registration and allows continuation. Failure explains the available reason and offers retry where appropriate. Cancellation returns to the mandate step; it must not be marked successful.

#### 14 — Disbursement status
Use one layout for processing, successful credit, and failure. Mandate success is not disbursement success. Show processing while pending; show credited only after confirmed success. On success, show withdrawal amount, bank account, transaction/reference ID, disbursement date, plan, and repayment details when available. On failure, explain status and next step without implying funds were credited.

### Journey sequence
Secure link landing → OTP authentication → Offer overview → optional Higher limit request → Withdrawal and plan selection → Repayment configuration → Bank account selection → Contract summary → Guided DDE review → Agreement acknowledgement and execution → Documentation completion → NACH mandate registration → Mandate outcome → Disbursement status.

The higher-limit request is optional. The customer may continue using the current approved limit unless a higher limit is formally approved. Do not invent additional journey branches.

---

## 2. How to build

### Implementation intent
Create a working, clickable prototype, not static mock screens. Users must be able to navigate the primary journey, change inputs, see dependent values update, inspect repayment details, and experience meaningful loading, pending, success, and error states.

### Build approach
1. Read this file fully and understand the 14 templates, journey sequence, and business rules.
2. Inspect the existing repository before changing anything. Preserve its framework, dependencies, scripts, conventions, and working code. Do not reinitialise or replace a working project without a clear need and approval.
3. Build mobile-first, then adapt thoughtfully for tablet and desktop.
4. Reuse components for repeated patterns: fields, amount inputs, plan options, repayment breakdowns, account rows, review sections, progress indicators, alerts, and buttons.
5. Separate screen composition, reusable UI, journey state, mock data, validation, and calculation utilities. Avoid oversized single-file implementations.
6. Use realistic mock data where integrations are unavailable. Clearly identify mocked responses; do not imply a connection to real lending, credit bureau, AA, DDE, NACH, or disbursement services.
7. Make every visible control functional: buttons, links, inputs, date choices, navigation, accordions, breakdown views, retries, and confirmations.
8. Preserve inputs across navigation. When a customer edits an amount, plan, tenure, date, or account, all dependent summaries and calculations must update.
9. Include relevant default, selected, disabled, loading, error, success, pending, and read-only states. Keep validation messages close to their fields/actions.
10. Run available checks, launch and inspect the prototype where possible, and fix blocking issues.

### Business logic and state rules
- Maintain one source of truth for the latest approved credit limit.
- Minimum withdrawal = 5% × latest formally approved credit limit.
- Maximum withdrawal = latest formally approved credit limit.
- Pending/rejected higher-limit requests do not change the current approved limit.
- An approved higher limit updates the limit and recalculates withdrawal bounds and dependent financial values.
- Short Term is 12 months, interest-only monthly, with principal plus final interest due in month 12.
- Long Term uses reducing-balance EMIs and only system-eligible tenures up to 60 months.
- Do not fabricate financial formulas or commercial values not supplied. If an unknown rate is needed, use a clearly labelled mock input/placeholder and document the assumption.
- The selected bank account is used for both disbursement and repayment.
- Lock account selection after the customer enters DDE.
- Contract summary and guided agreement content must reflect the latest confirmed configuration.
- NACH success and disbursement success are separate states.
- Disbursement remains pending until a confirmed success response is represented.

### Interaction expectations
- Provide a clear primary action on each step and a way back where allowed.
- Validate amounts inline.
- Make plan comparisons understandable before commitment.
- Let users open/close repayment breakdowns without losing selections.
- Make guided DDE navigable with Next/Back, visible progress, and full-agreement access.
- Prevent duplicate submissions during loading.
- Give clear feedback for failed or cancelled mocked integrations.
- No dead-end buttons or inert interactive-looking controls.

### Scope boundaries and assumptions
This is a prototype specification, not a backend/API contract. Do not invent products, screens, eligibility rules, financial terms, or process steps. AA, banking authentication, DDE execution, NACH, and disbursement may use clearly labelled mock states until actual providers/contracts are supplied. OTP to registered mobile is an intended assumption if not confirmed by the existing project. Exact rates, fees, eligible dates, eligible Long Term tenures, maturity-date calculation, and provider-specific execution details have not been supplied. Document assumptions so they can be replaced when confirmed.

### Completion criteria
- All 14 templates are implemented.
- The primary journey is clickable from secure entry through disbursement status.
- Higher-limit request does not prematurely alter the approved limit.
- Withdrawal limits and dependent values update correctly.
- Short Term and Long Term models are clearly differentiated.
- Repayment breakdowns and contract summary reflect current selections.
- Account selection and DDE lock behaviour are represented.
- DDE review, acknowledgement, documentation completion, NACH, and disbursement states are navigable.
- Mock integrations are clearly identified.
- Mobile and wider responsive layouts are checked.
- No visible control is inert and no known blocking runtime errors remain.

This file defines **what the SCL prototype should build and how its journey should behave**. After this file has been read and understood, execute the instructions in `how to build.md` before implementing the prototype.
