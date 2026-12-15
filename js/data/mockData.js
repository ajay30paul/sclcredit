/* ==========================================================================
   Mock Data — Clearly labelled illustrative values for prototype use only.
   No real lending, bureau, AA, DDE, NACH, or disbursement connections.
   ========================================================================== */

export const MOCK_CONFIG = {
  isMocked: true,
  disclaimer: "Illustrative prototype data — simulated responses only, not a real offer or live banking connection.",

  // Customer identity (revealed only after OTP verification where appropriate)
  customerName: "Ananya Krishnan",
  registeredMobileMasked: "+91 ••••• ••418",
  demoOtp: "482910",

  // Initial formally approved credit limit (single source of truth lives in store.js)
  initialApprovedLimit: 1000000, // ₹10,00,000 illustrative
  offerReference: "SCL-2026-004812",
  offerValidUntil: "31 Dec 2026",

  // Illustrative interest rates (annual reducing / monthly simple equivalent)
  // Clearly flagged as mock/illustrative inputs pending commercial confirmation.
  shortTermAnnualRatePct: 12.0, // illustrative
  longTermAnnualRatePct: 13.5,  // illustrative

  // Illustrative eligible Long Term tenures (months, up to 60)
  eligibleLongTermTenures: [18, 24, 36, 48, 60],

  // Illustrative system-permitted monthly repayment dates
  permittedRepaymentDates: [5, 10, 15, 20],

  // Illustrative charges placeholder
  charges: [
    {
      label: "Processing fee",
      value: "Illustrative placeholder — confirmed in final schedule"
    },
    {
      label: "Late payment fee",
      value: "Illustrative placeholder — as per agreement clause"
    },
    {
      label: "NACH return charge",
      value: "Illustrative placeholder — per failed debit instance"
    },
    {
      label: "Prepayment / foreclosure",
      value: "Illustrative placeholder — subject to sanction terms"
    }
  ],

  // Higher limit request mock ceiling
  maxIllustrativeReassessmentLimit: 2500000,

  // Existing registered bank account
  registeredAccount: {
    id: "acc-registered",
    bankName: "HDFC Bank",
    accountHolder: "Ananya Krishnan",
    accountNumberMasked: "•••• •••• 6142",
    ifsc: "HDFC0000412",
    accountType: "Savings account",
    branch: "Adyar, Chennai",
    source: "Registered on file"
  },

  // Accounts discovered if Account Aggregator mock fetch succeeds
  aaDiscoveredAccounts: [
    {
      id: "acc-aa-icici",
      bankName: "ICICI Bank",
      accountHolder: "Ananya Krishnan",
      accountNumberMasked: "•••• •••• 9037",
      ifsc: "ICIC0000106",
      accountType: "Savings account",
      branch: "Mylapore, Chennai",
      source: "Linked via Account Aggregator (mock)"
    },
    {
      id: "acc-aa-axis",
      bankName: "Axis Bank",
      accountHolder: "Ananya Krishnan",
      accountNumberMasked: "•••• •••• 2284",
      ifsc: "UTIB0000044",
      accountType: "Salary account",
      branch: "T. Nagar, Chennai",
      source: "Linked via Account Aggregator (mock)"
    }
  ],

  // Journey screen catalog (14 unique templates)
  screenOrder: [
    { id: "link-landing", num: "01", title: "Secure link", group: "Verification" },
    { id: "otp-auth", num: "02", title: "Verify mobile", group: "Verification" },
    { id: "offer-overview", num: "03", title: "Offer overview", group: "Offer" },
    { id: "higher-limit", num: "04", title: "Higher limit", group: "Offer" },
    { id: "withdrawal-plan", num: "05", title: "Withdrawal and plan", group: "Configure" },
    { id: "repayment-config", num: "06", title: "Repayment details", group: "Configure" },
    { id: "bank-account", num: "07", title: "Bank account", group: "Review" },
    { id: "contract-summary", num: "08", title: "Contract summary", group: "Review" },
    { id: "dde-review", num: "09", title: "Agreement review", group: "Agreement" },
    { id: "agreement-execution", num: "10", title: "Execute agreement", group: "Agreement" },
    { id: "doc-complete", num: "11", title: "Documentation done", group: "Agreement" },
    { id: "nach-register", num: "12", title: "NACH mandate", group: "Mandate" },
    { id: "mandate-outcome", num: "13", title: "Mandate status", group: "Mandate" },
    { id: "disbursement-status", num: "14", title: "Disbursement", group: "Disbursement" }
  ]
};
