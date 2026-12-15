# Screen 12 — NACH Mandate Registration

## 1. Screen purpose
Enable the customer to register a NACH mandate for the selected repayment bank account after successful completion of the DDE documentation stage.

This is a separate step from agreement execution. A mandate must not be treated as registered until the mandate provider or source system returns an explicit success result.

## 2. Entry conditions
- Customer has reached this screen after Screen 11 — Documentation Completion.
- Screen 11 is available only after confirmed DDE success.
- Retrieve the latest confirmed repayment configuration and the bank account selected on Screen 7.
- Use the same selected bank account for mandate registration; do not silently substitute another account.
- If required account or repayment details are unavailable or inconsistent, stop the flow and show a recoverable error rather than inventing values.

## 3. Information to display
Show a concise mandate setup summary using confirmed application data:
- Bank name.
- Masked account number.
- Account holder name, only if available and appropriate to display.
- Repayment plan: Short Term or Long Term.
- Applicable monthly collection: interest for the Short Term plan, or EMI for the Long Term plan.
- Any mandate amount or frequency only when supplied by the approved mandate configuration/provider.

Explain in plain language that the NACH mandate authorises collection of the applicable monthly interest or EMI from the selected bank account, according to the chosen repayment plan.

Do not invent or hardcode:
- NACH provider or bank-specific authentication method.
- Mandate amount, maximum limit, frequency, start/end dates, or debit date.
- UMRN or mandate reference.
- Bank account details or customer identity data.
- Authentication steps, OTP rules, retry limits, or provider-specific status wording.

## 4. Primary interaction
1. Present the mandate purpose and the confirmed bank account details.
2. Provide a clear action to start NACH mandate registration.
3. On selection, initiate the configured mandate registration integration.
4. If the integration redirects or opens a bank/provider authentication experience, preserve the application context and return path.
5. Display the result based on the provider/source response.
6. Do not allow the customer to continue to the mandate outcome screen until registration success is explicitly confirmed.

If the real provider integration is unavailable in the prototype, use a clearly identified mock flow. Do not present simulated completion as a real bank/provider confirmation.

## 5. Screen states

### Ready
- Show the selected account and repayment-plan summary.
- Explain the purpose of the mandate.
- Enable the registration action only when required confirmed data is present.

### Initiating
- Show progress while the registration request is being created.
- Prevent repeated taps from creating duplicate requests.
- Keep the state recoverable if the request times out or the result is unknown.

### Bank/provider authentication
- Show the configured provider experience or a clearly labelled prototype simulation.
- Do not fabricate a specific bank screen, OTP, PIN, or authentication method.

### Pending
- Use when the provider/source indicates that the mandate request is still being processed.
- Explain that registration is not yet confirmed.
- Do not advance to Screen 13 while status remains pending.

### Success
- Show only after an explicit successful registration response.
- Display a mandate reference or other confirmation detail only if returned by the source.
- Provide a clear continuation action to Screen 13 — Mandate Outcome.
- Do not imply that funds have been disbursed.

### Failure
- Show when the provider/source explicitly reports failure.
- Explain that the mandate has not been registered.
- Offer retry only if the integration supports a new attempt.
- Preserve the selected bank account and repayment configuration.

### Customer cancellation
- Treat cancellation as not registered unless the provider/source separately confirms success.
- Return the customer to a recoverable state on this screen.
- Do not advance to Screen 13.

### Network or service error
- Explain that the registration result could not be confirmed.
- If the outcome is unknown, check the existing request status before creating another request.
- Avoid duplicate mandate requests.
- Allow the customer to retry or resume only through supported integration behaviour.

## 6. Validation and business rules
- The mandate must use the same bank account confirmed on Screen 7.
- The mandate must correspond to the latest confirmed repayment plan and configuration.
- Short Term collections relate to monthly interest; the principal remains payable as defined in the approved repayment schedule.
- Long Term collections relate to the monthly reducing-balance EMI.
- Do not treat DDE completion as NACH registration.
- Do not treat NACH registration as disbursement.
- Do not mark the mandate successful based only on a button click, redirect, local animation, or client-side assumption.
- Prevent duplicate submission while a request is being initiated or its status is unresolved.

## 7. Navigation
- Entry: Screen 11 — Documentation Completion.
- Successful registration: Continue to Screen 13 — Mandate Outcome.
- Pending, failed, cancelled, or uncertain result: Remain on this screen.
- Do not navigate directly to disbursement from this screen.

## 8. UI and accessibility requirements
- Follow the existing mobile-first design system and component library.
- Use clear, concise language and a prominent primary action.
- Mask sensitive bank account information.
- Provide visible progress, status, and error feedback.
- Ensure controls have accessible labels, logical focus order, and sufficient contrast.
- Do not rely on colour alone to communicate status.
- Keep the screen usable on narrow mobile viewports.

## 9. Completion criteria
- The customer sees the same confirmed bank account selected earlier in the journey.
- The purpose of the NACH mandate and the applicable repayment collection are clear.
- The registration request is initiated through the configured integration or an explicitly labelled mock.
- Pending, success, failure, cancellation, and service-error outcomes are handled distinctly.
- Only explicit source-confirmed success enables navigation to Screen 13.
- No unsupported provider, mandate, banking, or disbursement details are fabricated.
