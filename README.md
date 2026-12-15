# Sundaram Credit Line (SCL) — Mobile Journey Prototype

A responsive, mobile-first clickable prototype implementing all **14 unique screen templates** for the Sundaram Credit Line customer journey, following `what to build.md`, `how to build.md`, `Project starter Harness.md`, and `Enterprise Design System.md`.

## How to run

Double-click `index.html` to open the prototype directly in your browser (uses `js/bundle.js`, no server required).

Alternatively, you can serve the folder locally:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Demo controls & test data

Click **Demo controls** in the top-right header to:
- Jump directly to any of the 14 screen templates (`01`–`14`).
- Switch **01 Secure link** state (`valid`, `validating`, `invalid`, `expired`, `unavailable`).
- Fill valid demo OTP (`482910`), trigger expired OTP, or hit resend limit.
- Set **04 Higher limit** mock outcome (`pending`, `approved`, `declined`) or bump limit to `₹15,00,000`.
- Set **07 Account Aggregator** mock outcome (`success`, `failed`, `cancelled`).
- Set **10 DDE execution** mock outcome (`success`, `failed`).
- Switch **14 Disbursement** status (`processing`, `success`, `failed`).
- Reset the entire journey (`sessionStorage` state).

## Mocked integrations & assumptions

All data and backend responses are simulated locally in `js/data/mockData.js`:
- **OTP authentication**: Assumed 6-digit OTP to registered mobile number (demo code `482910`). No SMS sent.
- **Commercial values (illustrative placeholders)**:
  - Initial approved credit limit: `₹10,00,000`
  - Short Term annual interest rate: `12.0% p.a.` (fixed 12 months, monthly interest-only on original funded principal; Month 12 = full principal + final interest)
  - Long Term annual interest rate: `13.5% p.a.` (reducing-balance EMI; illustrative eligible tenures `18, 24, 36, 48, 60` months)
  - Permitted repayment dates: `5th`, `10th`, `15th`, `20th`
  - Charges: listed as illustrative placeholders pending final sanction schedule
- **Account Aggregator (AA)**: External consent/discovery flow is mocked inside a modal.
- **DDE execution**: Provider/signing mechanism not yet supplied; mocked as pending/success/failed.
- **NACH mandate**: External bank authentication is mocked inside a modal.
- **Disbursement status**: Simulated as processing, success, or failed; kept separate from NACH success.
