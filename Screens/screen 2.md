# Screen 2 — OTP Authentication

## 1. Screen purpose

Authenticate the customer before displaying any Sundaram Credit Line (SCL) offer or credit-limit information.

The customer must verify the registered mobile number using an OTP before proceeding to the Offer Overview screen.

## 2. Entry conditions

- The customer has successfully passed Screen 1 — Secure Link Landing.
- The customer has selected **Continue**.
- The customer-bound link/token has been validated.
- The registered mobile number is available to the authentication flow.

The exact OTP provider, delivery mechanism, masked-number format, OTP length, and expiry duration have not been confirmed. Do not invent these as fixed business rules.

## 3. Screen content

Show:
- A clear heading indicating mobile-number verification.
- Brief supporting text explaining that an OTP will be sent to the customer's registered mobile number.
- The registered mobile number in a masked format, if the application provides it.
- OTP input fields or a single OTP input, following the existing design system and implementation conventions.
- A **Verify** action.
- A **Resend OTP** action with an appropriate cooldown only if supported by the authentication implementation.
- A way to correct or confirm the mobile number only if that capability is part of the approved flow. Do not assume the customer can edit the registered number.

Do not display offer amount, approved credit limit, or other offer details before successful authentication.

## 4. Behaviour and interactions

1. On entering the screen, initiate or prepare OTP delivery through the configured authentication flow.
2. Clearly indicate when the OTP has been sent, without exposing the OTP itself.
3. Allow the customer to enter the OTP.
4. Enable **Verify** when the input meets the configured OTP format.
5. On successful verification, navigate to Screen 3 — Offer Overview.
6. On an incorrect OTP, show a clear inline error and allow the customer to correct the entry.
7. On an expired OTP, explain that the code has expired and provide a resend path if the configured authentication flow supports it.
8. On resend, show the resend/loading state and prevent repeated submissions while the request is in progress.
9. On network or service failure, show a recoverable error and allow retry where supported.

## 5. Validation and security rules

- OTP verification is required before the customer can access offer details.
- Never display or log the OTP in visible UI.
- Do not allow navigation to Screen 3 unless verification succeeds.
- Validate the entered OTP against the configured authentication response; do not treat any arbitrary value as successful.
- Respect provider-defined expiry, retry, and attempt-limit rules.
- Do not invent an OTP length, expiry time, resend cooldown, or maximum attempt count.
- Avoid exposing the full registered mobile number unless explicitly required and approved.

## 6. Required states

| State | Expected UI behaviour |
|---|---|
| Sending OTP | Show progress and prevent duplicate send actions. |
| OTP sent | Show confirmation and allow OTP entry. |
| Empty/incomplete input | Keep Verify disabled or show required-field guidance. |
| Incorrect OTP | Show an inline error and allow correction. |
| Expired OTP | Explain expiry and offer resend if supported. |
| Verifying | Show progress and prevent duplicate verification submissions. |
| Verification success | Continue to Screen 3 — Offer Overview. |
| Attempt limit reached | Show a clear blocked state based on provider response; do not invent an unlock process. |
| Network/service error | Show a recoverable error and retry path where supported. |

## 7. UI and responsive guidance

- Design mobile-first, with an input layout that works comfortably on small screens.
- Use the existing project design system for typography, spacing, fields, buttons, focus states, and feedback.
- Support keyboard entry, paste, and accessible focus management where the chosen OTP component permits.
- Ensure errors are announced accessibly and are not communicated by colour alone.
- Maintain WCAG AA contrast and clear touch targets.
- Do not modify global design tokens or components for this screen.

## 8. Mock implementation guidance

If no OTP service is connected:
- Implement a clearly identified mock authentication adapter.
- Make success, incorrect OTP, expiry, attempt-limit, and service-error outcomes testable.
- Do not imply that a mock verification is a real SMS or production authentication.
- Keep the UI independent of the mock so a real provider can be integrated later.

## 9. Out of scope / unresolved details

The following are not confirmed and must not be invented:
- OTP provider or SMS gateway.
- Exact registered mobile-number display format.
- OTP length and validity duration.
- Resend cooldown and resend limits.
- Maximum verification attempts and lockout duration.
- Whether the customer can change the registered mobile number.
- Support or recovery contact details.

## 10. Completion criteria

- The screen supports OTP sending, entry, verification, and relevant failure states.
- The registered mobile number is masked when displayed.
- Offer details remain hidden until successful verification.
- Only a successful verification response allows navigation to Screen 3 — Offer Overview.
- Retry and resend behaviour follows the configured provider rules.
- The screen is responsive, accessible, and fully testable in the prototype.
