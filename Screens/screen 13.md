# Screen 13 — Mandate Outcome

## 1. Screen purpose
Present the verified outcome of the NACH mandate registration initiated on Screen 12. This screen communicates whether the mandate is successfully registered, still pending, or unsuccessful, and explains the next step in the customer journey.

This screen must reflect the latest status returned by the mandate provider or source system. It must not infer success from the customer returning from a bank flow or from a client-side interaction.

## 2. Entry conditions
- The customer arrives from Screen 12 — NACH Mandate Registration.
- Retrieve the mandate request and its latest provider/source status.
- Match the result to the current customer application and the bank account confirmed on Screen 7.
- If the status cannot be reliably matched or verified, show an unresolved status and provide a safe recovery path.

## 3. Information to display
Show only details confirmed by the provider/source:
- Mandate registration status.
- Bank name and masked account number.
- Repayment plan: Short Term or Long Term.
- Applicable monthly collection: interest for Short Term, or EMI for Long Term.
- Mandate reference/UMRN, if returned.
- Registration timestamp or effective date, only if returned and meaningful.
- Next step in the journey.

Do not invent or hardcode:
- UMRN, mandate reference, registration date, effective date, debit date, mandate amount, or frequency.
- Provider or bank-specific processing timelines.
- Confirmation that a debit has occurred.
- Confirmation that funds have been disbursed.

## 4. Outcome states

### Registered successfully
Show only when the provider/source explicitly confirms successful mandate registration.
- Use clear success language.
- Show returned confirmation details, if available.
- Confirm that the mandate is registered for the selected repayment account.
- Explain that this authorises the applicable monthly interest or EMI collection according to the selected plan.
- Provide the configured next-step action in the journey.
- Do not claim that the loan amount has been disbursed or that a repayment debit has already happened.

### Pending verification or processing
Show when the provider/source reports a pending state or when final confirmation is not yet available.
- Clearly state that mandate registration is not yet confirmed.
- Show the latest known status, if available.
- Provide a status refresh/check action only if supported by the integration.
- Do not show a success confirmation or advance the journey as if registration is complete.

### Registration failed
Show when the provider/source explicitly reports failure.
- State that the mandate was not registered.
- Display a provider-supplied reason only when it is safe and available.
- Offer retry or return to Screen 12 only if supported.
- Preserve the selected bank account and repayment configuration unless an authorised correction flow is provided.

### Customer cancelled
- State that the mandate registration was cancelled and is not complete.
- Provide a route back to Screen 12 if the journey permits another attempt.
- Do not treat cancellation as a failure reason supplied by the bank unless the source says so.

### Status unavailable or unknown
- Explain that the registration status could not be confirmed.
- Do not display a success state.
- Check the existing request status before allowing a new registration attempt.
- Provide a supported retry, refresh, or resume action without creating duplicate mandate requests.

## 5. Primary interactions
- **Refresh status:** available only when supported by the provider/source.
- **Retry registration:** return to Screen 12 or resume the existing request only when the integration supports it.
- **Continue:** enable only when the mandate is confirmed successful and the next journey step is configured.
- Prevent duplicate requests while a previous request remains pending or unresolved.

## 6. Business rules and validations
- The outcome must correspond to the current application, mandate request, and confirmed bank account.
- Only an explicit provider/source success response can produce the Registered Successfully state.
- A redirect return, customer acknowledgement, or local UI event is not sufficient proof of registration.
- Pending, failed, cancelled, and unknown outcomes must remain distinct.
- NACH mandate registration is separate from DDE documentation completion.
- NACH mandate registration is separate from loan disbursement.
- Do not imply that the mandate has already been used to collect a repayment.
- Do not change the selected bank account or repayment plan on this screen.

## 7. Navigation
- Entry: Screen 12 — NACH Mandate Registration.
- Confirmed success: continue to the next configured journey step.
- Pending, failed, cancelled, or unknown: remain on this screen or return to Screen 12 through a supported recovery path.
- Do not invent the next step beyond the approved SCL journey definition. If the next step is disbursement, show it only as the next process stage when that transition is confirmed by the product flow; do not claim disbursement has happened.

## 8. UI and accessibility requirements
- Follow the existing mobile-first design system and component library.
- Make the outcome and next action immediately understandable.
- Use status text and an appropriate icon; do not rely on colour alone.
- Keep bank account details masked.
- Provide accessible labels, logical focus order, sufficient contrast, and clear loading/error feedback.
- Keep the layout usable on narrow mobile viewports.

## 9. Completion criteria
- The screen displays the latest verified mandate outcome.
- Success is shown only after explicit provider/source confirmation.
- Pending, failed, cancelled, and unknown states are clearly differentiated.
- Confirmation details are displayed only when returned by the source.
- The customer is given only supported next actions.
- The screen does not falsely imply that funds have been disbursed or repayments collected.
