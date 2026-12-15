# Screen 1 — Secure Link Landing

## 1. Screen purpose

Provide a secure entry point for the Sundaram Credit Line (SCL) customer journey.

The screen must validate that the customer has arrived through a valid, unique, customer-bound link before allowing the journey to continue. Do not disclose offer details or credit-limit information on this screen.

## 2. Entry conditions

- The customer opens the SCL link received through the intended communication channel.
- The link contains a unique customer-bound token or identifier.
- The application validates the token before moving the customer to authentication.

The exact token format, validation endpoint, and link-expiry duration are not specified. Do not invent these details.

## 3. Screen content

### Valid-link state

Show a minimal, reassuring landing screen that:
- Identifies the experience as the Sundaram Credit Line journey.
- Briefly explains that the customer is accessing a secure application journey.
- Provides a clear **Continue** action to proceed to OTP authentication.
- Does not reveal the approved credit limit, offer amount, or other confidential offer details.

### Invalid-link state

If the link cannot be validated:
- Explain that the link is invalid or cannot be used.
- Do not allow the customer to proceed.
- Provide a clear next-step message without inventing a support number, contact channel, or recovery process.

### Expired-link state

If the link has expired:
- Clearly explain that the link has expired.
- Do not allow the customer to proceed.
- Explain that the customer needs a valid link to continue. Do not invent a link-resend workflow unless it is confirmed by the product requirements.

## 4. Behaviour and interactions

1. On opening the screen, validate the customer-bound link/token.
2. While validation is in progress, show a loading state and prevent premature continuation.
3. If validation succeeds, show the valid-link state and enable **Continue**.
4. When the customer selects **Continue**, navigate to Screen 2 — OTP Authentication.
5. If validation fails, show the appropriate invalid or expired state and keep the journey blocked.

## 5. Validation and security rules

- A valid customer-bound link is required to proceed.
- Do not expose offer information before OTP authentication.
- Do not treat an unvalidated or missing token as valid.
- Do not expose sensitive token values in visible UI.
- Prevent the customer from bypassing link validation through the Continue action.

## 6. UI and responsive guidance

- Design mobile-first.
- Keep the layout simple and focused on secure entry.
- Use the existing project design system, tokens, typography, and components.
- Do not introduce new global design tokens or modify the design system for this screen.
- Ensure readable content, clear action hierarchy, keyboard accessibility, and WCAG AA contrast.

## 7. Required states

| State | Expected UI behaviour |
|---|---|
| Validating | Show progress; prevent continuation. |
| Valid link | Show secure-entry information and enable Continue. |
| Invalid link | Show an invalid-link message; block continuation. |
| Expired link | Show an expired-link message; block continuation. |
| Validation error | Show a clear failure message; do not assume the link is valid. |

## 8. Out of scope / unresolved details

The following details have not been confirmed and must not be invented:
- Link delivery channel.
- Token structure and validation API.
- Link expiry duration.
- Whether a replacement link can be requested from this screen.
- Customer support contact details.
- Any offer or credit-limit information.

If implementation requires a real backend integration that is unavailable, use a clearly identified mock validation response. Keep the UI states and navigation testable.

## 9. Completion criteria

- The screen supports valid, invalid, expired, loading, and validation-error states.
- The customer can proceed only after successful link validation.
- Continue navigates to Screen 2 — OTP Authentication.
- No offer or credit-limit information is displayed.
- The layout works on mobile and adapts to larger viewports.
- All visible controls work and all states can be tested in the prototype.
