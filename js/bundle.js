(function () {
  "use strict";

// ===== js/data/mockData.js =====
/* ==========================================================================
   Mock Data — Clearly labelled illustrative values for prototype use only.
   No real lending, bureau, AA, DDE, NACH, or disbursement connections.
   ========================================================================== */

const MOCK_CONFIG = {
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

// ===== js/utils/format.js =====
/* ==========================================================================
   Formatting & Safe Text Utilities
   ========================================================================== */

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const inrExactFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function formatINR(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "₹0";
  return inrFormatter.format(Math.round(num));
}

function formatINRExact(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "₹0.00";
  return inrExactFormatter.format(num);
}

function formatNumberIN(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "0";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(num));
}

function formatOrdinal(day) {
  const n = Number(day);
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseCurrencyInput(raw) {
  const cleaned = String(raw ?? "").replace(/[^0-9]/g, "");
  if (!cleaned) return NaN;
  return parseInt(cleaned, 10);
}

function formatTimestampNow() {
  return new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// ===== js/utils/icons.js =====
/* ==========================================================================
   Inline Lucide Icons (24x24 viewBox, clean stroke, zero emojis)
   ========================================================================== */

const PATHS = {
  "arrow-left": `<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,
  "arrow-right": `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,
  "chevron-right": `<path d="m9 18 6-6-6-6"/>`,
  "chevron-down": `<path d="m6 9 6 6 6-6"/>`,
  "shield-check": `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>`,
  "lock": `<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  "check": `<path d="M20 6 9 17l-5-5"/>`,
  "check-circle": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
  "alert-circle": `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>`,
  "alert-triangle": `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
  "info": `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,
  "x": `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
  "x-circle": `<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>`,
  "clock": `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  "calendar": `<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>`,
  "building": `<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>`,
  "file-text": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
  "download": `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>`,
  "edit": `<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>`,
  "refresh": `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
  "sliders": `<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>`,
  "trending-up": `<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>`,
  "list": `<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>`,
  "smartphone": `<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>`,
  "link-2-off": `<path d="M9 17H7A5 5 0 0 1 7 7"/><path d="M15 7h2a5 5 0 0 1 4 8"/><line x1="8" x2="12" y1="12" y2="12"/><line x1="2" x2="22" y1="2" y2="22"/>`,
  "landmark": `<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>`,
  "plus": `<path d="M5 12h14"/><path d="M12 5v14"/>`
};

function icon(name, sizeClass = "") {
  const path = PATHS[name] || PATHS["info"];
  const cls = sizeClass ? `icon ${sizeClass}` : "icon";
  return `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

// ===== js/utils/finance.js =====
/* ==========================================================================
   Financial Calculation Utilities
   Strict adherence to SCL rules in what to build.md:
   - Minimum withdrawal = 5% of latest formally approved credit limit
   - Maximum withdrawal = 100% of latest formally approved credit limit
   - Short Term: fixed 12 months, interest-only monthly on original funded
     principal; Month 12 = full funded principal + final month interest
   - Long Term: reducing-balance EMI, eligible tenures up to 60 months
   ========================================================================== */

function getWithdrawalBounds(approvedLimit) {
  const limit = Math.max(0, Number(approvedLimit) || 0);
  return {
    min: Math.round(limit * 0.05),
    max: Math.round(limit)
  };
}

function validateWithdrawalAmount(amount, approvedLimit) {
  const { min, max } = getWithdrawalBounds(approvedLimit);
  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      valid: false,
      error: "Enter a withdrawal amount to continue."
    };
  }
  if (amount < min) {
    return {
      valid: false,
      error: `Minimum withdrawal is 5% of your approved limit (₹${min.toLocaleString("en-IN")}).`
    };
  }
  if (amount > max) {
    return {
      valid: false,
      error: `Maximum withdrawal is 100% of your approved limit (₹${max.toLocaleString("en-IN")}).`
    };
  }
  return { valid: true, error: "" };
}

/**
 * Short Term repayment schedule:
 * Fixed 12 months. Monthly interest calculated on original funded principal.
 * Principal remains outstanding throughout the term; Month 12 includes full principal.
 */
function calculateShortTerm(principal, annualRatePct = MOCK_CONFIG.shortTermAnnualRatePct) {
  const P = Math.max(0, Number(principal) || 0);
  const r = (Number(annualRatePct) || 0) / 100 / 12;
  const tenure = 12;
  const monthlyInterest = P * r;

  const schedule = [];
  let totalInterest = 0;

  for (let month = 1; month <= tenure; month++) {
    const isMaturity = month === tenure;
    const interest = monthlyInterest;
    const principalPaid = isMaturity ? P : 0;
    const totalDue = principalPaid + interest;
    const closingPrincipal = isMaturity ? 0 : P;
    totalInterest += interest;

    schedule.push({
      month,
      openingPrincipal: P,
      principalComponent: principalPaid,
      interestComponent: interest,
      payment: totalDue,
      closingPrincipal,
      isMaturity
    });
  }

  const maturityPayment = P + monthlyInterest;
  const totalRepayment = P + totalInterest;

  return {
    plan: "short",
    label: "Short Term",
    tenure,
    annualRatePct,
    monthlyInterest,
    monthlyPayment: monthlyInterest,
    maturityPayment,
    totalInterest,
    totalRepayment,
    schedule
  };
}

/**
 * Long Term repayment schedule:
 * Standard reducing-balance EMI method.
 */
function calculateLongTerm(principal, tenureMonths = 36, annualRatePct = MOCK_CONFIG.longTermAnnualRatePct) {
  const P = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Math.min(60, Number(tenureMonths) || 36));
  const r = (Number(annualRatePct) || 0) / 100 / 12;

  let emi = 0;
  if (r === 0) {
    emi = P / n;
  } else {
    const factor = Math.pow(1 + r, n);
    emi = (P * r * factor) / (factor - 1);
  }

  const schedule = [];
  let remaining = P;
  let totalInterest = 0;
  let totalPaid = 0;

  for (let month = 1; month <= n; month++) {
    const opening = remaining;
    const interest = opening * r;
    let principalPaid = emi - interest;
    let payment = emi;

    if (month === n || principalPaid > opening) {
      principalPaid = opening;
      payment = principalPaid + interest;
    }

    const closing = Math.max(0, opening - principalPaid);
    remaining = closing;
    totalInterest += interest;
    totalPaid += payment;

    schedule.push({
      month,
      openingPrincipal: opening,
      principalComponent: principalPaid,
      interestComponent: interest,
      payment,
      closingPrincipal: closing,
      isMaturity: month === n
    });
  }

  return {
    plan: "long",
    label: "Long Term",
    tenure: n,
    annualRatePct,
    monthlyPayment: emi,
    totalInterest,
    totalRepayment: totalPaid,
    schedule
  };
}

function getActiveCalculation(state) {
  const amount = Number(state.withdrawalAmount) || 0;
  if (state.selectedPlan === "short") {
    return calculateShortTerm(amount, MOCK_CONFIG.shortTermAnnualRatePct);
  }
  return calculateLongTerm(amount, state.selectedTenure, MOCK_CONFIG.longTermAnnualRatePct);
}

// ===== js/state/store.js =====
/* ==========================================================================
   Journey State Store — Single source of truth for the SCL prototype.
   Persists progress across navigation in sessionStorage so refreshes
   within the session preserve customer selections.
   ========================================================================== */


const STORAGE_KEY = "scl_prototype_state_v1";

function createInitialState() {
  const initialLimit = MOCK_CONFIG.initialApprovedLimit;
  const defaultWithdrawal = Math.round(initialLimit * 0.5);

  return {
    // Current template id (1..14)
    currentScreen: "link-landing",

    // Screen 01: Secure link landing
    linkStatus: "valid", // validating | valid | invalid | expired | unavailable

    // Screen 02: OTP authentication
    isAuthenticated: false,
    otpDigits: ["", "", "", "", "", ""],
    otpStatus: "idle", // idle | verifying | incorrect | expired | resend-limit | verified
    otpError: "",
    otpAttempts: 0,
    otpResendCount: 0,
    otpResendTimer: 0,

    // Screen 03 & 04: Offer & higher-limit request
    approvedLimit: initialLimit, // SINGLE SOURCE OF TRUTH
    higherLimitStatus: "none", // none | submitting | pending | approved | declined
    higherLimitRequestedAmount: "",
    higherLimitReason: "Home renovation or planned expense",
    higherLimitMockOutcome: "pending", // pending | approved | declined (controlled via demo panel)
    higherLimitLastRequested: null,

    // Screen 05 & 06: Withdrawal, plan, repayment configuration
    withdrawalAmount: defaultWithdrawal,
    withdrawalInputRaw: String(defaultWithdrawal),
    withdrawalError: "",
    selectedPlan: "short", // short | long
    selectedTenure: 36, // eligible long-term tenure
    repaymentDate: 5, // permitted date

    // Screen 07: Bank account & AA
    aaAccounts: [],
    selectedAccountId: MOCK_CONFIG.registeredAccount.id,
    aaStatus: "idle", // idle | consent | fetching | success | failed | cancelled
    aaMockOutcome: "success", // success | failed | cancelled
    bankAccountLocked: false,

    // Screen 09: Guided DDE review
    ddeStepIndex: 0, // 0..7
    ddeVisitedSteps: [0],

    // Screen 10 & 11: Agreement acknowledgement & execution
    agreementAcknowledged: false,
    ddeExecutionStatus: "idle", // idle | pending | success | failed
    ddeMockOutcome: "success", // success | failed
    ddeFailureReason: "",
    agreementRef: MOCK_CONFIG.offerReference,
    agreementExecutedAt: null,

    // Screen 12 & 13: NACH mandate registration & outcome
    nachStatus: "idle", // idle | authenticating | success | failed | cancelled
    nachRef: "NACH-MOCK-782410",
    nachFailureReason: "",

    // Screen 14: Disbursement status
    disbursementStatus: "processing", // processing | success | failed
    disbursementRef: "UTR-MOCK-90341827",
    disbursementDate: "15 Dec 2026",
    disbursementFailureReason: "Beneficiary bank rejected the credit request (simulated). No funds have been debited or credited.",

    // UI state
    demoPanelOpen: false
  };
}

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return { ...createInitialState(), ...parsed, demoPanelOpen: false };
  } catch {
    return createInitialState();
  }
}

function saveState() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

function getState() {
  return state;
}

function setState(patch, notify = true) {
  state = { ...state, ...patch };
  saveState();
  if (notify) emit();
}

function updateApprovedLimit(newLimit) {
  const limit = Math.max(0, Math.round(Number(newLimit) || MOCK_CONFIG.initialApprovedLimit));
  const { min, max } = getWithdrawalBounds(limit);
  let nextWithdrawal = state.withdrawalAmount;
  if (nextWithdrawal < min) nextWithdrawal = min;
  if (nextWithdrawal > max) nextWithdrawal = max;

  setState({
    approvedLimit: limit,
    withdrawalAmount: nextWithdrawal,
    withdrawalInputRaw: String(nextWithdrawal),
    withdrawalError: ""
  });
}

function resetJourney() {
  state = createInitialState();
  saveState();
  emit();
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  listeners.forEach((fn) => fn(state));
}

function navigate(screenId) {
  setState({ currentScreen: screenId });
  window.scrollTo({ top: 0, behavior: "instant" });
}

// ===== js/utils/agreement.js =====
/* ==========================================================================
   Agreement Content Generator & Download Helper
   Builds the 8 guided DDE sections and the full illustrative original text
   dynamically from the latest confirmed customer configuration.
   ========================================================================== */



function getSelectedAccount(state) {
  const all = [MOCK_CONFIG.registeredAccount, ...state.aaAccounts];
  return all.find((a) => a.id === state.selectedAccountId) || MOCK_CONFIG.registeredAccount;
}

function getDdeSections(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const isShort = calc.plan === "short";

  return [
    {
      index: 1,
      title: "Credit facility, approved limit, and plan",
      summary: "This section confirms the credit line granted to you, your latest formally approved limit, and the repayment plan structure you selected.",
      details: [
        { label: "Facility", value: "Sundaram Credit Line (SCL)" },
        { label: "Offer reference", value: MOCK_CONFIG.offerReference },
        { label: "Approved credit limit", value: formatINR(state.approvedLimit) },
        { label: "Selected plan", value: isShort ? "Short Term (12 months)" : `Long Term (${calc.tenure} months)` }
      ],
      legalNote: "Clause 1 (Illustrative): The Lender grants a revolving/drawdown credit facility up to the formally approved limit subject to compliance with sanction conditions and execution of required documentation."
    },
    {
      index: 2,
      title: "Withdrawal amount",
      summary: "This is the exact amount you have chosen to draw down from your approved limit in this transaction. It stays within the permitted 5% to 100% range.",
      details: [
        { label: "Withdrawal amount", value: formatINR(state.withdrawalAmount) },
        { label: "Approved credit limit", value: formatINR(state.approvedLimit) },
        { label: "Remaining unutilised limit", value: formatINR(Math.max(0, state.approvedLimit - state.withdrawalAmount)) }
      ],
      legalNote: "Clause 2 (Illustrative): Disbursement proceeds equal to the confirmed withdrawal amount shall be remitted to the designated bank account after completion of agreement execution and mandate registration."
    },
    {
      index: 3,
      title: "Interest rate and calculation",
      summary: isShort
        ? "For Short Term, interest is calculated monthly on the full original funded principal across all 12 months because principal is repaid at maturity."
        : "For Long Term, interest is calculated using the reducing-balance method. As each EMI reduces your principal, the interest share declines over time.",
      details: [
        { label: "Interest rate (illustrative)", value: `${calc.annualRatePct.toFixed(2)}% per annum` },
        { label: "Calculation method", value: isShort ? "Monthly on original funded principal" : "Reducing balance EMI" },
        { label: "Total estimated interest", value: formatINR(calc.totalInterest) }
      ],
      legalNote: "Clause 3 (Illustrative): Interest accrues as specified in the sanction schedule. Actual commercial rates confirmed by Sundaram Finance apply over illustrative prototype values."
    },
    {
      index: 4,
      title: "Repayment model, tenure, and date",
      summary: isShort
        ? `You pay interest only each month (${formatINR(calc.monthlyInterest)} illustrative). In Month 12, you must repay the full principal plus the final month's interest.`
        : `You repay equal monthly instalments (EMI) combining principal and interest across ${calc.tenure} months. There is no separate interest-only payment.`,
      details: isShort
        ? [
            { label: "Tenure", value: "Fixed 12 months" },
            { label: "Months 1–11 payment", value: `${formatINR(calc.monthlyInterest)} / month (interest only)` },
            { label: "Month 12 maturity payment", value: formatINR(calc.maturityPayment) },
            { label: "Preferred repayment date", value: `${formatOrdinal(state.repaymentDate)} of every month` },
            { label: "Total repayment", value: formatINR(calc.totalRepayment) }
          ]
        : [
            { label: "Tenure", value: `${calc.tenure} months` },
            { label: "Monthly EMI", value: `${formatINR(calc.monthlyPayment)} / month` },
            { label: "Preferred repayment date", value: `${formatOrdinal(state.repaymentDate)} of every month` },
            { label: "Total repayment", value: formatINR(calc.totalRepayment) }
          ],
      legalNote: "Clause 4 (Illustrative): Repayments fall due on the selected monthly repayment date subject to the final disbursement date and banking clearing cycles."
    },
    {
      index: 5,
      title: "Charges",
      summary: "All applicable fees and charges will be confirmed in the final schedule before disbursement. Prototype values below are placeholders.",
      details: MOCK_CONFIG.charges.map((c) => ({ label: c.label, value: c.value })),
      legalNote: "Clause 5 (Illustrative): Any statutory taxes, stamp duties, or revised charges notified in the final sanction letter shall be payable by the Borrower as applicable."
    },
    {
      index: 6,
      title: "Bank account",
      summary: "The bank account below is locked for this agreement. The same account is used for both disbursement credit and automated repayment debit.",
      details: [
        { label: "Bank name", value: account.bankName },
        { label: "Account holder", value: account.accountHolder },
        { label: "Account number", value: account.accountNumberMasked },
        { label: "IFSC", value: account.ifsc },
        { label: "Purpose", value: "Disbursement (credit) & repayment (debit)" }
      ],
      legalNote: "Clause 6 (Illustrative): The Borrower confirms ownership of the designated account and authorises registration of a NACH mandate against it for collection of dues."
    },
    {
      index: 7,
      title: "Default clauses and missed-payment consequences",
      summary: "Missing a monthly payment or the Short Term Month 12 maturity payment can lead to overdue charges, negative credit reporting, and recovery action under the agreement.",
      details: [
        { label: "Short Term maturity obligation", value: "Full principal due at Month 12 along with final interest" },
        { label: "Missed debit consequence", value: "Overdue charges and NACH return fees may apply" },
        { label: "Credit bureau impact", value: "Delays or defaults may be reported to credit bureaus" },
        { label: "Remedies on default", value: "Lender may recall the facility per agreement terms" }
      ],
      legalNote: "Clause 7 (Illustrative): Failure to honour repayment obligations on the due date constitutes an Event of Default entitling the Lender to exercise remedies including recall, penal charges as permitted by regulation, and credit bureau reporting."
    },
    {
      index: 8,
      title: "Key terms and customer obligations",
      summary: "Please ensure sufficient funds are maintained in your registered bank account before each due date and keep your contact information updated.",
      details: [
        { label: "Account balance obligation", value: "Maintain sufficient funds prior to each debit date" },
        { label: "Communication", value: "Keep registered mobile and email updated" },
        { label: "Lawful use", value: "Use disbursed funds solely for permitted purposes" },
        { label: "Governing document", value: "Complete original agreement governs over summaries" }
      ],
      legalNote: "Clause 8 (Illustrative): This guided summary is provided solely for borrower comprehension and does not replace, alter, or supersede the complete legal wording of the executed Credit Line Agreement."
    }
  ];
}

function buildFullAgreementText(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const sections = getDdeSections(state);
  const isShort = calc.plan === "short";

  const lines = [
    "Sundaram Credit Line — Complete Original Agreement (Illustrative Prototype)",
    "======================================================================",
    `Reference: ${state.agreementRef || MOCK_CONFIG.offerReference}`,
    `Generated: ${formatTimestampNow()}`,
    `Borrower: ${MOCK_CONFIG.customerName}`,
    `Registered mobile: ${MOCK_CONFIG.registeredMobileMasked}`,
    "",
    "IMPORTANT NOTICE",
    "This document is a clearly labelled illustrative prototype representation.",
    "Commercial interest rates, charges, execution mechanisms, and legal wording",
    "are placeholders pending final confirmation.",
    "",
    "COMMERCIAL SUMMARY",
    `Approved credit limit: ${formatINR(state.approvedLimit)}`,
    `Withdrawal amount: ${formatINR(state.withdrawalAmount)}`,
    `Selected plan: ${isShort ? "Short Term (12 months, interest-only + balloon maturity)" : `Long Term (${calc.tenure} months, reducing-balance EMI)`}`,
    `Illustrative interest rate: ${calc.annualRatePct.toFixed(2)}% per annum`,
    isShort
      ? `Monthly interest (Months 1-11): ${formatINRExact(calc.monthlyInterest)}`
      : `Monthly EMI: ${formatINRExact(calc.monthlyPayment)}`,
    ...(isShort ? [`Month 12 maturity payment: ${formatINRExact(calc.maturityPayment)}`] : []),
    `Total estimated interest: ${formatINRExact(calc.totalInterest)}`,
    `Total repayment: ${formatINRExact(calc.totalRepayment)}`,
    `Preferred repayment date: ${formatOrdinal(state.repaymentDate)} of every month`,
    `Designated bank account: ${account.bankName} ${account.accountNumberMasked} (${account.ifsc})`,
    "",
    "AGREEMENT CLAUSES"
  ];

  sections.forEach((sec) => {
    lines.push("", `${sec.index}. ${sec.title}`);
    lines.push(sec.legalNote);
    sec.details.forEach((d) => {
      lines.push(`   - ${d.label}: ${d.value}`);
    });
  });

  if (state.agreementExecutedAt) {
    lines.push("", "EXECUTION STATUS", `Executed (mocked): ${state.agreementExecutedAt}`);
  }

  return lines.join("\n");
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ===== js/components/ui.js =====
/* ==========================================================================
   Reusable UI Component Helpers
   Header, Progress Strip, Sticky Action Bar, Alerts, Modals/Sheets,
   and the single reusable Repayment Breakdown Pattern.
   ========================================================================== */





function renderHeader(state, { canGoBack = false, backScreen = null } = {}) {
  const backBtn = canGoBack && backScreen
    ? `<button type="button" class="btn-icon" data-nav="${backScreen}" aria-label="Go back">${icon("arrow-left")}</button>`
    : "";

  return `
    <header class="app-header">
      <div class="app-header-inner">
        <div class="header-left">
          ${backBtn}
          <a href="#" class="brand-lockup" data-action="brand-home" aria-label="Sundaram Credit Line">
            <img src="assets/logos/scl-mark.svg" alt="" width="26" height="26">
            <span>Sundaram Credit Line</span>
          </a>
        </div>
        <div class="header-right">
          <button type="button" class="btn-icon" data-action="toggle-demo" aria-label="Demo controls" title="Demo controls" aria-expanded="${state.demoPanelOpen ? "true" : "false"}">
            ${icon("sliders", "icon-sm")}
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderProgressStrip(currentScreenId) {
  const idx = MOCK_CONFIG.screenOrder.findIndex((s) => s.id === currentScreenId);
  if (idx < 0) return "";
  const total = MOCK_CONFIG.screenOrder.length;
  const pct = Math.round(((idx + 1) / total) * 100);

  return `
    <div class="journey-progress-strip" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Journey progress">
      <div class="journey-progress-fill" style="width:${pct}%"></div>
    </div>
  `;
}

function renderAlert({ type = "info", title = "", message = "", iconName = null }) {
  const defaultIcons = {
    info: "info",
    success: "check-circle",
    warning: "alert-triangle",
    error: "alert-circle"
  };
  const ic = iconName || defaultIcons[type] || "info";
  return `
    <div class="alert alert-${type}" role="${type === "error" ? "alert" : "status"}">
      ${icon(ic)}
      <div class="alert-content">
        ${title ? `<div class="alert-title">${escapeHtml(title)}</div>` : ""}
        <div>${escapeHtml(message)}</div>
      </div>
    </div>
  `;
}

function renderActionBar({ primaryHtml, metaLeft = "", metaRight = "", wide = false, secondaryHtml = "" }) {
  const metaHtml = (metaLeft || metaRight)
    ? `<div class="action-bar-meta"><span>${metaLeft}</span><span>${metaRight}</span></div>`
    : "";
  return `
    <div class="action-bar ${wide ? "is-wide" : ""}">
      <div class="action-bar-inner">
        ${metaHtml}
        <div class="action-bar-buttons">
          ${secondaryHtml}
          ${primaryHtml}
        </div>
      </div>
    </div>
  `;
}

function renderPrototypeNote() {
  return "";
}

/* Modal / Sheet manager */
function openModal({ title, bodyHtml, footerHtml = "", onClose = null }) {
  const root = document.getElementById("modal-root");
  if (!root) return;

  root.innerHTML = `
    <div class="modal-backdrop" id="active-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-text">
      <div class="modal-sheet">
        <div class="modal-header">
          <h2 id="modal-title-text" class="section-heading">${escapeHtml(title)}</h2>
          <button type="button" class="btn-icon" id="modal-close-btn" aria-label="Close modal">${icon("x")}</button>
        </div>
        <div class="modal-body">
          ${bodyHtml}
        </div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
      </div>
    </div>
  `;

  const close = () => {
    root.innerHTML = "";
    document.body.style.overflow = "";
    if (typeof onClose === "function") onClose();
  };

  document.body.style.overflow = "hidden";
  document.getElementById("modal-close-btn")?.addEventListener("click", close);
  document.getElementById("active-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "active-modal-backdrop") close();
  });
  root.querySelectorAll("[data-modal-close]").forEach((btn) => btn.addEventListener("click", close));

  return { close, root };
}

/**
 * Reusable Repayment Breakdown Sheet (used for both Short Term & Long Term).
 */
function openRepaymentBreakdownModal(state) {
  const calc = getActiveCalculation(state);
  const isShort = calc.plan === "short";

  const summaryHtml = isShort
    ? `
      <div class="metrics-grid cols-3">
        <div class="metric-cell">
          <span class="metric-cell-label">Months 1–11 (interest)</span>
          <span class="metric-cell-value">${formatINR(calc.monthlyInterest)}</span>
          <span class="metric-cell-sub">Per month</span>
        </div>
        <div class="metric-cell">
          <span class="metric-cell-label">Month 12 maturity</span>
          <span class="metric-cell-value">${formatINR(calc.maturityPayment)}</span>
          <span class="metric-cell-sub">Principal + final interest</span>
        </div>
        <div class="metric-cell">
          <span class="metric-cell-label">Total interest</span>
          <span class="metric-cell-value">${formatINR(calc.totalInterest)}</span>
          <span class="metric-cell-sub">Total repaid ${formatINR(calc.totalRepayment)}</span>
        </div>
      </div>
      ${renderAlert({
        type: "info",
        title: "Illustrative Short Term schedule (fixed 12 months)",
        message: `Interest is calculated monthly on the full funded principal of ${formatINR(state.withdrawalAmount)} at ${calc.annualRatePct.toFixed(2)}% p.a. (illustrative). Principal remains outstanding until Month 12.`
      })}
    `
    : `
      <div class="metrics-grid cols-3">
        <div class="metric-cell">
          <span class="metric-cell-label">Monthly EMI</span>
          <span class="metric-cell-value">${formatINR(calc.monthlyPayment)}</span>
          <span class="metric-cell-sub">${calc.tenure} months</span>
        </div>
        <div class="metric-cell">
          <span class="metric-cell-label">Total interest</span>
          <span class="metric-cell-value">${formatINR(calc.totalInterest)}</span>
          <span class="metric-cell-sub">${calc.annualRatePct.toFixed(2)}% p.a. illustrative</span>
        </div>
        <div class="metric-cell">
          <span class="metric-cell-label">Total repayment</span>
          <span class="metric-cell-value">${formatINR(calc.totalRepayment)}</span>
          <span class="metric-cell-sub">Principal + interest</span>
        </div>
      </div>
      ${renderAlert({
        type: "info",
        title: "Illustrative Long Term reducing-balance schedule",
        message: `Each EMI includes both principal and interest on the ${formatOrdinal(state.repaymentDate)} of every month. There is no separate monthly interest-only payment.`
      })}
    `;

  const rowsHtml = calc.schedule
    .map((row) => `
      <tr class="${row.isMaturity && isShort ? "is-maturity" : ""}">
        <td>Month ${row.month}${row.isMaturity && isShort ? " (maturity)" : ""}</td>
        <td>${formatINRExact(row.payment)}</td>
        <td>${formatINRExact(row.principalComponent)}</td>
        <td>${formatINRExact(row.interestComponent)}</td>
        <td>${formatINRExact(row.closingPrincipal)}</td>
      </tr>
    `)
    .join("");

  const tableHtml = `
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>${isShort ? "Total due" : "EMI"}</th>
            <th>Principal</th>
            <th>Interest</th>
            <th>Closing balance</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  openModal({
    title: isShort ? "Short Term repayment breakdown" : "Long Term repayment breakdown",
    bodyHtml: `${summaryHtml}${tableHtml}`,
    footerHtml: `<button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close breakdown</button>`
  });
}

/**
 * Full original illustrative agreement viewer modal (used across Screen 09, 10, 11).
 */
function openFullAgreementModal(state) {
  const text = buildFullAgreementText(state);
  const modal = openModal({
    title: "Complete agreement (illustrative)",
    bodyHtml: `
      ${renderAlert({
        type: "info",
        title: "Prototype document",
        message: "Guided explanations summarise clauses for clarity and do not replace or alter the full legal wording."
      })}
      <div class="agreement-doc">${escapeHtml(text)}</div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" id="modal-download-agreement">
        ${icon("download", "icon-sm")}
        <span class="btn-label">Download copy</span>
      </button>
      <button type="button" class="btn btn-primary btn-sm" data-modal-close>Done</button>
    `
  });

  modal?.root.querySelector("#modal-download-agreement")?.addEventListener("click", () => {
    downloadTextFile(`${state.agreementRef || "SCL-Agreement"}-illustrative.txt`, text);
  });
}

// ===== js/components/demoControls.js =====
/* ==========================================================================
   Collapsible Prototype Demo Controls
   Allows reviewers to test every required state (errors, pending, cancelled,
   failed, approved higher limit, etc.) without cluttering customer screens.
   ========================================================================== */



function renderDemoControls(state) {
  const root = document.getElementById("demo-root");
  if (!root) return;

  if (!state.demoPanelOpen) {
    root.innerHTML = "";
    return;
  }

  const jumpBtns = MOCK_CONFIG.screenOrder
    .map((s) => `
      <button type="button" class="demo-chip ${state.currentScreen === s.id ? "is-active" : ""}" data-demo-nav="${s.id}">
        ${s.num}
      </button>
    `)
    .join("");

  root.innerHTML = `
    <aside class="demo-panel" aria-label="Prototype simulation controls">
      <div class="inline-between">
        <span class="section-heading" style="font-size:0.9375rem;">Prototype demo controls</span>
        <button type="button" class="btn-icon" data-demo-close aria-label="Close demo controls">${icon("x", "icon-sm")}</button>
      </div>
      <p class="field-hint">Switch mock integration outcomes or jump directly between the 14 screen templates. Simulated prototype only.</p>

      <div class="demo-group">
        <span class="demo-group-label">Jump to screen (01–14)</span>
        <div class="demo-btn-row">${jumpBtns}</div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">01 Secure link state</span>
        <div class="demo-btn-row">
          ${["valid", "validating", "invalid", "expired", "unavailable"].map((v) => `
            <button type="button" class="demo-chip ${state.linkStatus === v ? "is-active" : ""}" data-demo-set="linkStatus" data-val="${v}">${v}</button>
          `).join("")}
        </div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">02 OTP quick actions (Demo OTP: ${MOCK_CONFIG.demoOtp})</span>
        <div class="demo-btn-row">
          <button type="button" class="demo-chip" data-demo-otp="fill">Fill valid OTP</button>
          <button type="button" class="demo-chip" data-demo-otp="expired">Trigger expired</button>
          <button type="button" class="demo-chip" data-demo-otp="limit">Resend limit</button>
        </div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">04 Higher limit mock outcome</span>
        <div class="demo-btn-row">
          ${["pending", "approved", "declined"].map((v) => `
            <button type="button" class="demo-chip ${state.higherLimitMockOutcome === v ? "is-active" : ""}" data-demo-set="higherLimitMockOutcome" data-val="${v}">${v}</button>
          `).join("")}
          <button type="button" class="demo-chip" data-demo-bump-limit="1500000">Set limit ₹15L</button>
        </div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">07 Account Aggregator mock outcome</span>
        <div class="demo-btn-row">
          ${["success", "failed", "cancelled"].map((v) => `
            <button type="button" class="demo-chip ${state.aaMockOutcome === v ? "is-active" : ""}" data-demo-set="aaMockOutcome" data-val="${v}">${v}</button>
          `).join("")}
        </div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">10 DDE execution mock outcome</span>
        <div class="demo-btn-row">
          ${["success", "failed"].map((v) => `
            <button type="button" class="demo-chip ${state.ddeMockOutcome === v ? "is-active" : ""}" data-demo-set="ddeMockOutcome" data-val="${v}">${v}</button>
          `).join("")}
        </div>
      </div>

      <div class="demo-group">
        <span class="demo-group-label">14 Disbursement status</span>
        <div class="demo-btn-row">
          ${["processing", "success", "failed"].map((v) => `
            <button type="button" class="demo-chip ${state.disbursementStatus === v ? "is-active" : ""}" data-demo-set="disbursementStatus" data-val="${v}">${v}</button>
          `).join("")}
        </div>
      </div>

      <hr class="divider">
      <button type="button" class="btn btn-secondary btn-sm btn-full" data-demo-reset>
        ${icon("refresh", "icon-sm")}
        <span class="btn-label">Reset entire journey</span>
      </button>
    </aside>
  `;

  root.querySelector("[data-demo-close]")?.addEventListener("click", () => {
    setState({ demoPanelOpen: false });
  });

  root.querySelectorAll("[data-demo-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-demo-nav");
      setState({ demoPanelOpen: false }, false);
      navigate(target);
    });
  });

  root.querySelectorAll("[data-demo-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-demo-set");
      const val = btn.getAttribute("data-val");
      setState({ [key]: val });
    });
  });

  root.querySelector("[data-demo-bump-limit]")?.addEventListener("click", (e) => {
    const val = Number(e.currentTarget.getAttribute("data-demo-bump-limit"));
    updateApprovedLimit(val);
    setState({ higherLimitStatus: "approved", higherLimitLastRequested: val });
  });

  root.querySelectorAll("[data-demo-otp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.getAttribute("data-demo-otp");
      if (act === "fill") {
        setState({
          otpDigits: MOCK_CONFIG.demoOtp.split(""),
          otpStatus: "idle",
          otpError: "",
          currentScreen: "otp-auth"
        });
      } else if (act === "expired") {
        setState({
          otpStatus: "expired",
          otpError: "This OTP has expired. Request a new code to continue.",
          currentScreen: "otp-auth"
        });
      } else if (act === "limit") {
        setState({
          otpStatus: "resend-limit",
          otpResendCount: 3,
          otpError: "Maximum resend attempts reached. Please try again later.",
          currentScreen: "otp-auth"
        });
      }
    });
  });

  root.querySelector("[data-demo-reset]")?.addEventListener("click", () => {
    resetJourney();
  });

  // Ensure store stays live
  void getState;
}

// ===== js/screens/entry.js =====
/* ==========================================================================
   Screen 01 — Secure Link Landing (minimal onboarding + 3D visual)
   Screen 02 — OTP Authentication (minimal onboarding + 3D visual)
   ========================================================================== */





/* --------------------------------------------------------------------------
   01 — Secure Link Landing
   -------------------------------------------------------------------------- */
function renderLinkLanding(state) {
  const status = state.linkStatus;

  if (status === "validating") {
    return {
      backScreen: null,
      showProgress: false,
      html: `
        <div class="screen-stack is-centered">
          <div class="spinner spinner-lg" role="status" aria-label="Validating link"></div>
          <h1>Checking your link</h1>
          <p class="screen-subtitle">Just a moment.</p>
        </div>
      `,
      bind() {}
    };
  }

  if (status !== "valid") {
    const map = {
      invalid: {
        title: "Link isn’t valid",
        body: "Please open the latest link sent to you.",
        iconName: "link-2-off"
      },
      expired: {
        title: "Link expired",
        body: "You’ll need a valid link to continue.",
        iconName: "clock"
      },
      unavailable: {
        title: "Unable to verify link",
        body: "Please try again in a moment.",
        iconName: "alert-triangle"
      }
    };
    const info = map[status] || map.invalid;

    return {
      backScreen: null,
      showProgress: false,
      html: `
        <div class="screen-stack is-centered">
          <div class="state-icon-circle is-warning">${icon(info.iconName, "icon-xl")}</div>
          <div class="screen-header">
            <h1>${escapeHtml(info.title)}</h1>
            <p class="screen-subtitle">${escapeHtml(info.body)}</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-retry-link">${icon("refresh", "icon-sm")}<span class="btn-label">Try again</span></button>`
        })}
      `,
      bind() {
        document.getElementById("btn-retry-link")?.addEventListener("click", () => {
          setState({ linkStatus: "validating" });
          setTimeout(() => {
            if (getState().currentScreen === "link-landing") {
              setState({ linkStatus: "valid" });
            }
          }, 700);
        });
      }
    };
  }

  return {
    backScreen: null,
    showProgress: false,
    html: `
      <div class="screen-stack is-centered" style="padding-top:var(--space-6);">
        <div class="media-stage-light">
          <img src="assets/images/screen-01-secure-link.png" alt="Verified secure link document">
        </div>
        <div class="screen-header" style="max-width:340px;">
          <h1>Sundaram Credit Line</h1>
          <p class="screen-subtitle">Your link is verified. Confirm your mobile number to view your offer.</p>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-start-auth"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-start-auth")?.addEventListener("click", () => {
        setState({ otpResendTimer: 30, otpStatus: "idle", otpError: "" }, false);
        navigate("otp-auth");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   02 — OTP Authentication
   -------------------------------------------------------------------------- */
let resendIntervalId = null;

function startResendTimer() {
  if (resendIntervalId) clearInterval(resendIntervalId);
  resendIntervalId = setInterval(() => {
    const s = getState();
    if (s.currentScreen !== "otp-auth" || s.otpResendTimer <= 0) {
      clearInterval(resendIntervalId);
      resendIntervalId = null;
      return;
    }
    const next = Math.max(0, s.otpResendTimer - 1);
    setState({ otpResendTimer: next }, false);
    const el = document.getElementById("otp-timer-text");
    const btn = document.getElementById("btn-resend-otp");
    if (el) el.textContent = next > 0 ? `Resend in ${next}s` : "";
    if (btn && next === 0 && s.otpStatus !== "resend-limit") {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "pointer";
    }
  }, 1000);
}

function renderOtpAuth(state) {
  const digits = state.otpDigits;
  const code = digits.join("");
  const isVerifying = state.otpStatus === "verifying";
  const isLimit = state.otpStatus === "resend-limit";
  const isExpired = state.otpStatus === "expired";
  const hasError = Boolean(state.otpError);

  const boxesHtml = digits
    .map((d, i) => `
      <input
        type="text"
        inputmode="numeric"
        autocomplete="${i === 0 ? "one-time-code" : "off"}"
        maxlength="1"
        class="otp-box ${hasError ? "is-error" : ""}"
        data-otp-index="${i}"
        value="${escapeHtml(d)}"
        aria-label="Digit ${i + 1} of 6"
        ${isVerifying ? "disabled" : ""}
      >
    `)
    .join("");

  return {
    backScreen: "link-landing",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="media-stage-dark is-compact">
          <img src="assets/images/screen-02-otp-auth.png" alt="Mobile OTP security illustration">
        </div>

        <div class="screen-header">
          <h1>Verify your mobile</h1>
          <p class="screen-subtitle">Enter the code sent to ${escapeHtml(MOCK_CONFIG.registeredMobileMasked)}</p>
        </div>

        <div class="field-group">
          <div class="otp-row">${boxesHtml}</div>
          <div class="field-error" id="otp-error-msg">${hasError ? `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(state.otpError)}</span>` : ""}</div>
        </div>

        <div class="inline-between">
          <span class="field-hint" id="otp-timer-text">
            ${isLimit ? "Resend limit reached" : state.otpResendTimer > 0 ? `Resend in ${state.otpResendTimer}s` : ""}
          </span>
          <button
            type="button"
            class="btn-link"
            id="btn-resend-otp"
            ${isLimit || isVerifying || state.otpResendTimer > 0 ? "disabled" : ""}
            style="${isLimit || state.otpResendTimer > 0 ? "opacity:0.45; cursor:not-allowed;" : ""}"
          >
            Resend OTP
          </button>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `
          <button type="button" class="btn btn-primary btn-full" id="btn-verify-otp" ${code.length !== 6 || isVerifying || isExpired ? "disabled" : ""}>
            ${isVerifying ? `<span class="spinner" aria-hidden="true"></span><span class="btn-label">Verifying…</span>` : `<span class="btn-label">Verify</span>`}
          </button>
        `
      })}
    `,
    bind() {
      if (state.otpResendTimer > 0 && !isLimit) {
        startResendTimer();
      }

      const inputs = Array.from(document.querySelectorAll("[data-otp-index]"));
      const verifyBtn = document.getElementById("btn-verify-otp");
      if (inputs[0]) inputs[0].id = "otp-first-box";

      inputs.forEach((input, idx) => {
        input.addEventListener("input", (e) => {
          const val = e.target.value.replace(/\D/g, "").slice(-1);
          e.target.value = val;
          const nextDigits = [...getState().otpDigits];
          nextDigits[idx] = val;
          setState({ otpDigits: nextDigits, otpError: "", otpStatus: getState().otpStatus === "expired" ? "expired" : "idle" }, false);
          if (val && inputs[idx + 1]) inputs[idx + 1].focus();
          const full = nextDigits.join("");
          if (verifyBtn) verifyBtn.disabled = full.length !== 6 || getState().otpStatus === "expired";
          const errEl = document.getElementById("otp-error-msg");
          if (errEl) errEl.innerHTML = "";
          inputs.forEach((el) => el.classList.remove("is-error"));
        });

        input.addEventListener("keydown", (e) => {
          if (e.key === "Backspace" && !input.value && inputs[idx - 1]) {
            inputs[idx - 1].focus();
          }
          if (e.key === "Enter" && getState().otpDigits.join("").length === 6) {
            document.getElementById("btn-verify-otp")?.click();
          }
        });

        input.addEventListener("paste", (e) => {
          const text = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
          if (text.length === 6) {
            e.preventDefault();
            setState({ otpDigits: text.split(""), otpError: "", otpStatus: "idle" });
          }
        });
      });

      document.getElementById("btn-resend-otp")?.addEventListener("click", () => {
        const s = getState();
        if (s.otpResendCount >= 2) {
          setState({
            otpResendCount: s.otpResendCount + 1,
            otpStatus: "resend-limit",
            otpError: "Maximum resend attempts reached."
          });
          return;
        }
        setState({
          otpResendCount: s.otpResendCount + 1,
          otpDigits: ["", "", "", "", "", ""],
          otpStatus: "idle",
          otpError: "",
          otpResendTimer: 30
        });
      });

      document.getElementById("btn-verify-otp")?.addEventListener("click", () => {
        const s = getState();
        if (s.otpStatus === "verifying" || s.otpStatus === "expired") return;
        const entered = s.otpDigits.join("");
        if (entered.length !== 6) return;

        setState({ otpStatus: "verifying", otpError: "" });
        setTimeout(() => {
          if (getState().currentScreen !== "otp-auth") return;
          if (entered === MOCK_CONFIG.demoOtp) {
            setState({ isAuthenticated: true, otpStatus: "verified", otpError: "" }, false);
            navigate("offer-overview");
          } else {
            setState({
              otpStatus: "incorrect",
              otpAttempts: getState().otpAttempts + 1,
              otpError: "Incorrect code. Please try again."
            });
          }
        }, 700);
      });
    }
  };
}

// ===== js/screens/offer.js =====
/* ==========================================================================
   Screen 03 — Offer Overview (flagship obsidian hero card)
   Screen 04 — Higher Limit Request (dark studio banner)
   ========================================================================== */





/* --------------------------------------------------------------------------
   03 — Offer Overview
   -------------------------------------------------------------------------- */
function renderOfferOverview(state) {
  let statusBanner = "";
  if (state.higherLimitStatus === "pending") {
    statusBanner = renderAlert({
      type: "warning",
      title: `Request for ${formatINR(state.higherLimitLastRequested)} pending`,
      message: "Your current approved limit remains active."
    });
  } else if (state.higherLimitStatus === "approved") {
    statusBanner = renderAlert({
      type: "success",
      title: "Limit updated",
      message: `Approved limit is now ${formatINR(state.approvedLimit)}.`
    });
  } else if (state.higherLimitStatus === "declined") {
    statusBanner = renderAlert({
      type: "info",
      title: "Current limit active",
      message: "The higher limit wasn’t approved right now."
    });
  }

  return {
    backScreen: "otp-auth",
    showProgress: true,
    html: `
      <div class="screen-stack">
        ${statusBanner}

        <div class="hero-obsidian-card">
          <img src="assets/images/screen-03-offer-limit.png" alt="Sundaram Credit Line card and limit visual">
          <span class="limit-label">Approved credit limit</span>
          <div class="limit-amount">${formatINR(state.approvedLimit)}</div>
          <span class="field-hint">Total facility limit, not your withdrawal</span>
        </div>

        <div class="card card-compact">
          <div class="summary-row-tight">
            <span class="kv-label">Plans</span>
            <span class="kv-value">Short Term (12m) · Long Term (≤60m)</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Withdrawal</span>
            <span class="kv-value">5% – 100% of limit</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Valid until</span>
            <span class="kv-value">${escapeHtml(MOCK_CONFIG.offerValidUntil)}</span>
          </div>
        </div>

        <div style="text-align:center;">
          <button type="button" class="btn-link" id="btn-request-higher" style="font-size:0.9375rem;">
            <span>Want more than the approved limit?</span>
          </button>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-continue-offer"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-request-higher")?.addEventListener("click", () => {
        navigate("higher-limit");
      });
      document.getElementById("btn-continue-offer")?.addEventListener("click", () => {
        navigate("withdrawal-plan");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   04 — Higher Limit Request
   -------------------------------------------------------------------------- */
function renderHigherLimit(state) {
  const isSubmitting = state.higherLimitStatus === "submitting";
  const entered = parseCurrencyInput(state.higherLimitRequestedAmount);
  const current = state.approvedLimit;
  const maxReassess = MOCK_CONFIG.maxIllustrativeReassessmentLimit;

  let errorMsg = "";
  if (state.higherLimitRequestedAmount !== "") {
    if (!Number.isFinite(entered) || entered <= current) {
      errorMsg = `Enter a total above ${formatINR(current)}.`;
    } else if (entered > maxReassess) {
      errorMsg = `Enter up to ${formatINR(maxReassess)}.`;
    }
  }
  const canSubmit = Number.isFinite(entered) && entered > current && entered <= maxReassess && !isSubmitting;
  const delta = Number.isFinite(entered) && entered > current ? entered - current : 0;

  return {
    backScreen: "offer-overview",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="media-stage-dark is-compact">
          <img src="assets/images/screen-04-higher-limit.png" alt="Higher credit limit growth visual">
        </div>

        <div class="screen-header">
          <h1>Request a higher limit</h1>
          <p class="screen-subtitle">Current approved limit: ${formatINR(current)}</p>
        </div>

        <div class="field-group">
          <label class="field-label" for="higher-limit-input">Desired total credit limit</label>
          <div class="input-wrap">
            <span class="amount-hero-prefix">₹</span>
            <input
              id="higher-limit-input"
              type="text"
              inputmode="numeric"
              class="amount-input-hero ${errorMsg ? "is-error" : ""}"
              placeholder="15,00,000"
              value="${escapeHtml(state.higherLimitRequestedAmount ? Number(parseCurrencyInput(state.higherLimitRequestedAmount) || 0).toLocaleString("en-IN") : "")}"
              ${isSubmitting ? "disabled" : ""}
            >
          </div>
          <div class="field-error" id="higher-limit-error">${errorMsg ? `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(errorMsg)}</span>` : ""}</div>
          <span class="field-hint" id="higher-limit-delta">
            ${delta > 0 ? `+${formatINR(delta)} above current limit` : "Enter the total limit you want, subject to reassessment."}
          </span>
        </div>
      </div>
      ${renderActionBar({
        secondaryHtml: `<button type="button" class="btn btn-secondary" data-nav="offer-overview" ${isSubmitting ? "disabled" : ""}><span class="btn-label">Cancel</span></button>`,
        primaryHtml: `
          <button type="button" class="btn btn-primary btn-full" id="btn-submit-higher" ${canSubmit ? "" : "disabled"}>
            ${isSubmitting ? `<span class="spinner" aria-hidden="true"></span><span class="btn-label">Submitting…</span>` : `<span class="btn-label">Submit request</span>`}
          </button>
        `
      })}
    `,
    bind() {
      const input = document.getElementById("higher-limit-input");
      const submitBtn = document.getElementById("btn-submit-higher");
      const errEl = document.getElementById("higher-limit-error");
      const deltaEl = document.getElementById("higher-limit-delta");

      input?.addEventListener("input", () => {
        const rawDigits = input.value.replace(/[^0-9]/g, "");
        const num = rawDigits ? parseInt(rawDigits, 10) : NaN;
        setState({ higherLimitRequestedAmount: rawDigits }, false);
        if (rawDigits) input.value = Number(rawDigits).toLocaleString("en-IN");

        let err = "";
        if (rawDigits) {
          if (!Number.isFinite(num) || num <= current) {
            err = `Enter a total above ${formatINR(current)}.`;
          } else if (num > maxReassess) {
            err = `Enter up to ${formatINR(maxReassess)}.`;
          }
        }
        input.classList.toggle("is-error", Boolean(err));
        if (errEl) errEl.innerHTML = err ? `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(err)}</span>` : "";
        if (deltaEl) {
          deltaEl.textContent = (!err && Number.isFinite(num) && num > current)
            ? `+${formatINR(num - current)} above current limit`
            : "Enter the total limit you want, subject to reassessment.";
        }
        if (submitBtn) submitBtn.disabled = !(Number.isFinite(num) && num > current && num <= maxReassess);
      });

      submitBtn?.addEventListener("click", () => {
        const s = getState();
        const reqAmt = parseCurrencyInput(s.higherLimitRequestedAmount);
        if (!Number.isFinite(reqAmt) || reqAmt <= s.approvedLimit) return;

        setState({ higherLimitStatus: "submitting" });
        setTimeout(() => {
          const latest = getState();
          if (latest.higherLimitMockOutcome === "approved") {
            updateApprovedLimit(reqAmt);
            setState({ higherLimitStatus: "approved", higherLimitLastRequested: reqAmt }, false);
          } else if (latest.higherLimitMockOutcome === "declined") {
            setState({ higherLimitStatus: "declined", higherLimitLastRequested: reqAmt }, false);
          } else {
            setState({ higherLimitStatus: "pending", higherLimitLastRequested: reqAmt }, false);
          }
          navigate("offer-overview");
        }, 800);
      });
    }
  };
}

// ===== js/screens/configure.js =====
/* ==========================================================================
   Screen 05 — Withdrawal and Plan Selection (split dark banner + controls)
   Screen 06 — Repayment Configuration (split dark metric card + schedule)
   ========================================================================== */






/* --------------------------------------------------------------------------
   05 — Withdrawal and Plan Selection
   -------------------------------------------------------------------------- */
function renderWithdrawalPlan(state) {
  const { min, max } = getWithdrawalBounds(state.approvedLimit);
  const validation = validateWithdrawalAmount(state.withdrawalAmount, state.approvedLimit);
  const safeAmt = validation.valid ? state.withdrawalAmount : Math.min(Math.max(state.withdrawalAmount || min, min), max);

  const shortPreview = calculateShortTerm(safeAmt, MOCK_CONFIG.shortTermAnnualRatePct);
  const longPreview = calculateLongTerm(safeAmt, state.selectedTenure, MOCK_CONFIG.longTermAnnualRatePct);

  const presets = [
    { label: "5%", value: min },
    { label: "25%", value: Math.round(max * 0.25) },
    { label: "50%", value: Math.round(max * 0.5) },
    { label: "75%", value: Math.round(max * 0.75) },
    { label: "100%", value: max }
  ];

  return {
    backScreen: "offer-overview",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="split-obsidian-card">
          <div class="split-obsidian-copy">
            <span class="limit-label">Approved limit</span>
            <div class="limit-amount">${formatINR(state.approvedLimit)}</div>
            <span class="field-hint">Available: ${formatINR(min)} – ${formatINR(max)}</span>
          </div>
          <div class="split-obsidian-media">
            <img src="assets/images/screen-05-withdrawal-plans.png" alt="Wallet and repayment plans illustration">
          </div>
        </div>

        <div class="field-stack">
          <div class="field-group">
            <label class="field-label" for="withdrawal-amount-input">How much do you need?</label>
            <div class="input-wrap">
              <span class="amount-hero-prefix">₹</span>
              <input
                id="withdrawal-amount-input"
                type="text"
                inputmode="numeric"
                class="amount-input-hero ${validation.valid ? "" : "is-error"}"
                value="${escapeHtml(state.withdrawalInputRaw ? Number(state.withdrawalInputRaw).toLocaleString("en-IN") : "")}"
              >
            </div>
            <div class="field-error" id="withdrawal-error">${validation.valid ? "" : `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(validation.error)}</span>`}</div>
          </div>

          <input
            type="range"
            id="withdrawal-slider"
            class="slider-input"
            min="${min}"
            max="${max}"
            step="5000"
            value="${safeAmt}"
            aria-label="Withdrawal amount slider"
          >

          <div class="choice-grid cols-5">
            ${presets.map((p) => `
              <button
                type="button"
                class="choice-btn ${state.withdrawalAmount === p.value ? "is-selected" : ""}"
                data-preset-amount="${p.value}"
              >${p.label}</button>
            `).join("")}
          </div>
        </div>

        <div class="field-group">
          <span class="field-label">Repayment plan</span>
          <div class="plan-grid">
            <button
              type="button"
              class="option-card ${state.selectedPlan === "short" ? "is-selected" : ""}"
              data-select-plan="short"
            >
              <div class="option-card-head">
                <div>
                  <div class="plan-title">Short Term</div>
                  <div class="plan-desc">12 months · Interest only</div>
                </div>
                <span class="option-radio" aria-hidden="true"></span>
              </div>
              <div class="plan-metrics-row">
                <div>
                  <div class="plan-figure" id="plan-short-monthly">${formatINR(shortPreview.monthlyInterest)} / mo</div>
                  <div class="plan-figure-sub">Months 1–11</div>
                </div>
                <div class="plan-metric-right">
                  <div class="plan-figure" id="plan-short-maturity">${formatINR(shortPreview.maturityPayment)}</div>
                  <div class="plan-figure-sub">Month 12 maturity</div>
                </div>
              </div>
            </button>

            <button
              type="button"
              class="option-card ${state.selectedPlan === "long" ? "is-selected" : ""}"
              data-select-plan="long"
            >
              <div class="option-card-head">
                <div>
                  <div class="plan-title">Long Term</div>
                  <div class="plan-desc">Up to 60 months · EMI</div>
                </div>
                <span class="option-radio" aria-hidden="true"></span>
              </div>
              <div class="plan-metrics-row">
                <div>
                  <div class="plan-figure" id="plan-long-monthly">${formatINR(longPreview.monthlyPayment)} / mo</div>
                  <div class="plan-figure-sub">${state.selectedTenure}-month EMI</div>
                </div>
                <div class="plan-metric-right">
                  <div class="plan-figure" id="plan-long-total">${formatINR(longPreview.totalInterest)}</div>
                  <div class="plan-figure-sub">Total interest</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-to-repayment" ${validation.valid ? "" : "disabled"}><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      const input = document.getElementById("withdrawal-amount-input");
      const slider = document.getElementById("withdrawal-slider");
      const errEl = document.getElementById("withdrawal-error");
      const nextBtn = document.getElementById("btn-to-repayment");

      function sync(amt) {
        const v = validateWithdrawalAmount(amt, state.approvedLimit);
        const safe = v.valid ? amt : Math.min(Math.max(amt || min, min), max);
        const sp = calculateShortTerm(safe, MOCK_CONFIG.shortTermAnnualRatePct);
        const lp = calculateLongTerm(safe, getState().selectedTenure, MOCK_CONFIG.longTermAnnualRatePct);

        const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
        set("plan-short-monthly", `${formatINR(sp.monthlyInterest)} / mo`);
        set("plan-short-maturity", formatINR(sp.maturityPayment));
        set("plan-long-monthly", `${formatINR(lp.monthlyPayment)} / mo`);
        set("plan-long-total", formatINR(lp.totalInterest));

        if (errEl) errEl.innerHTML = v.valid ? "" : `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(v.error)}</span>`;
        input?.classList.toggle("is-error", !v.valid);
        if (nextBtn) nextBtn.disabled = !v.valid;
        document.querySelectorAll("[data-preset-amount]").forEach((b) => {
          b.classList.toggle("is-selected", Number(b.getAttribute("data-preset-amount")) === amt);
        });
      }

      input?.addEventListener("input", () => {
        const rawDigits = input.value.replace(/[^0-9]/g, "");
        const num = rawDigits ? parseInt(rawDigits, 10) : NaN;
        if (rawDigits) input.value = num.toLocaleString("en-IN");
        setState({ withdrawalInputRaw: rawDigits, withdrawalAmount: Number.isFinite(num) ? num : 0 }, false);
        if (slider && Number.isFinite(num)) slider.value = String(Math.min(Math.max(num, min), max));
        sync(Number.isFinite(num) ? num : 0);
      });

      slider?.addEventListener("input", () => {
        const num = parseInt(slider.value, 10);
        if (input) input.value = num.toLocaleString("en-IN");
        setState({ withdrawalAmount: num, withdrawalInputRaw: String(num) }, false);
        sync(num);
      });

      document.querySelectorAll("[data-preset-amount]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = Number(btn.getAttribute("data-preset-amount"));
          setState({ withdrawalAmount: val, withdrawalInputRaw: String(val) });
        });
      });

      document.querySelectorAll("[data-select-plan]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setState({ selectedPlan: btn.getAttribute("data-select-plan") });
        });
      });

      document.getElementById("btn-to-repayment")?.addEventListener("click", () => {
        const s = getState();
        if (!validateWithdrawalAmount(parseCurrencyInput(s.withdrawalInputRaw), s.approvedLimit).valid) return;
        navigate("repayment-config");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   06 — Repayment Configuration
   -------------------------------------------------------------------------- */
function renderRepaymentConfig(state) {
  const calc = getActiveCalculation(state);
  const isShort = calc.plan === "short";

  return {
    backScreen: "withdrawal-plan",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="screen-header">
          <div class="inline-between">
            <h1>Repayment details</h1>
            <button type="button" class="btn-link" id="btn-switch-plan">${isShort ? "Switch to Long Term" : "Switch to Short Term"}</button>
          </div>
          <p class="screen-subtitle">${formatINR(state.withdrawalAmount)} · ${isShort ? "Short Term (12 months)" : `Long Term (${calc.tenure} months)`}</p>
        </div>

        ${!isShort ? `
          <div class="field-group">
            <label class="field-label">Tenure</label>
            <div class="choice-grid cols-5">
              ${MOCK_CONFIG.eligibleLongTermTenures.map((t) => `
                <button type="button" class="choice-btn ${state.selectedTenure === t ? "is-selected" : ""}" data-select-tenure="${t}">${t}m</button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="split-obsidian-card">
          <div class="split-obsidian-copy">
            <span class="limit-label">${isShort ? "Months 1–11 (interest)" : "Monthly EMI"}</span>
            <div class="limit-amount">${formatINR(calc.monthlyPayment)}<span style="font-size:0.9375rem; font-weight:400; color:var(--text-secondary);"> / mo</span></div>
            <span class="field-hint">
              ${isShort
                ? `Month 12 maturity: ${formatINR(calc.maturityPayment)}`
                : `Total interest: ${formatINR(calc.totalInterest)}`
              }
            </span>
          </div>
          <div class="split-obsidian-media">
            <img src="assets/images/screen-06-repayment-schedule.png" alt="Repayment calendar checklist illustration">
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Monthly repayment date</label>
          <div class="choice-grid cols-4">
            ${MOCK_CONFIG.permittedRepaymentDates.map((d) => `
              <button type="button" class="choice-btn ${state.repaymentDate === d ? "is-selected" : ""}" data-select-date="${d}">${formatOrdinal(d)}</button>
            `).join("")}
          </div>
        </div>

        <div style="text-align:center;">
          <button type="button" class="btn-link" id="btn-open-breakdown" style="font-size:0.9375rem;">
            ${icon("list", "icon-sm")}
            <span>View repayment breakdown</span>
          </button>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-to-bank"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-switch-plan")?.addEventListener("click", () => {
        setState({ selectedPlan: isShort ? "long" : "short" });
      });
      document.querySelectorAll("[data-select-tenure]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setState({ selectedTenure: Number(btn.getAttribute("data-select-tenure")) });
        });
      });
      document.querySelectorAll("[data-select-date]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setState({ repaymentDate: Number(btn.getAttribute("data-select-date")) });
        });
      });
      document.getElementById("btn-open-breakdown")?.addEventListener("click", () => {
        openRepaymentBreakdownModal(getState());
      });
      document.getElementById("btn-to-bank")?.addEventListener("click", () => {
        navigate("bank-account");
      });
    }
  };
}

// ===== js/screens/bankAndSummary.js =====
/* ==========================================================================
   Screen 07 — Bank Account Selection (split light header + visual)
   Screen 08 — Contract Summary (split light header + visual)
   ========================================================================== */







/* --------------------------------------------------------------------------
   07 — Bank Account Selection
   -------------------------------------------------------------------------- */
function renderBankAccount(state) {
  const locked = state.bankAccountLocked;
  const accounts = [MOCK_CONFIG.registeredAccount, ...state.aaAccounts];

  let statusBanner = "";
  if (locked) {
    statusBanner = renderAlert({
      type: "warning",
      title: "Account locked",
      message: "Cannot be changed after entering agreement review."
    });
  } else if (state.aaStatus === "failed") {
    statusBanner = renderAlert({
      type: "error",
      title: "Could not link account",
      message: "Your registered account stays selected."
    });
  } else if (state.aaStatus === "cancelled") {
    statusBanner = renderAlert({
      type: "warning",
      title: "Account linking cancelled",
      message: "Your registered account stays selected."
    });
  }

  return {
    backScreen: "repayment-config",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="split-light-header">
          <div class="screen-header">
            <h1>Bank account</h1>
            <p class="screen-subtitle">For disbursement &amp; repayment.</p>
          </div>
          <div class="split-light-media">
            <img src="assets/images/screen-07-bank-account.png" alt="Verified bank account illustration">
          </div>
        </div>

        ${statusBanner}

        <div class="field-stack">
          ${accounts.map((acc) => {
            const isSelected = acc.id === state.selectedAccountId;
            return `
              <button
                type="button"
                class="option-card ${isSelected ? "is-selected" : ""}"
                data-select-account="${escapeHtml(acc.id)}"
                ${locked ? "disabled" : ""}
              >
                <div class="option-card-head">
                  <div style="display:flex; gap:var(--space-3); align-items:center;">
                    <span class="icon" style="color:var(--blue-600);">${icon("landmark")}</span>
                    <div>
                      <div class="plan-title">${escapeHtml(acc.bankName)}</div>
                      <div class="plan-desc">${escapeHtml(acc.accountNumberMasked)} · ${escapeHtml(acc.ifsc)}</div>
                    </div>
                  </div>
                  <span class="option-radio" aria-hidden="true"></span>
                </div>
              </button>
            `;
          }).join("")}
        </div>

        ${!locked ? `
          <div style="text-align:center;">
            <button type="button" class="btn-link" id="btn-open-aa" style="font-size:0.9375rem;">
              ${icon("plus", "icon-sm")}
              <span>Use another account via Account Aggregator</span>
            </button>
          </div>
        ` : ""}
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-to-summary"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.querySelectorAll("[data-select-account]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (getState().bankAccountLocked) return;
          setState({ selectedAccountId: btn.getAttribute("data-select-account") });
        });
      });

      document.getElementById("btn-open-aa")?.addEventListener("click", () => {
        const modal = openModal({
          title: "Link another account",
          bodyHtml: `<p class="screen-subtitle">Approve simulated Account Aggregator consent to fetch eligible bank accounts.</p>`,
          footerHtml: `
            <button type="button" class="btn btn-secondary btn-sm" id="aa-cancel-btn">Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" id="aa-approve-btn">Approve</button>
          `
        });

        modal?.root.querySelector("#aa-cancel-btn")?.addEventListener("click", () => {
          modal.close();
          setState({ aaStatus: "cancelled" });
        });

        modal?.root.querySelector("#aa-approve-btn")?.addEventListener("click", () => {
          const btn = modal.root.querySelector("#aa-approve-btn");
          if (btn) {
            btn.disabled = true;
            btn.innerHTML = `<span class="spinner"></span>`;
          }
          setTimeout(() => {
            modal.close();
            const outcome = getState().aaMockOutcome;
            if (outcome === "success") {
              setState({ aaAccounts: MOCK_CONFIG.aaDiscoveredAccounts, aaStatus: "success" });
            } else if (outcome === "cancelled") {
              setState({ aaStatus: "cancelled" });
            } else {
              setState({ aaStatus: "failed" });
            }
          }, 700);
        });
      });

      document.getElementById("btn-to-summary")?.addEventListener("click", () => {
        navigate("contract-summary");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   08 — Contract Summary
   -------------------------------------------------------------------------- */
function renderContractSummary(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const isShort = calc.plan === "short";
  const locked = state.bankAccountLocked;

  return {
    backScreen: "bank-account",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="split-light-header">
          <div class="screen-header">
            <h1>Review summary</h1>
            <p class="screen-subtitle">Check everything before the agreement.</p>
          </div>
          <div class="split-light-media">
            <img src="assets/images/screen-08-contract-summary.png" alt="Contract summary checklist illustration">
          </div>
        </div>

        <div class="card card-compact">
          <div class="summary-section-head" style="margin-bottom:var(--space-2);">
            <span class="section-heading">Facility</span>
            <button type="button" class="btn-link" data-nav="withdrawal-plan">Edit</button>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Approved limit</span>
            <span class="kv-value">${formatINR(state.approvedLimit)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Withdrawal</span>
            <span class="kv-value">${formatINR(state.withdrawalAmount)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Plan</span>
            <span class="kv-value">${isShort ? "Short Term · 12m" : `Long Term · ${calc.tenure}m`}</span>
          </div>
        </div>

        <div class="card card-compact">
          <div class="summary-section-head" style="margin-bottom:var(--space-2);">
            <span class="section-heading">Repayment</span>
            <button type="button" class="btn-link" data-nav="repayment-config">Edit</button>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">${isShort ? "Months 1–11" : "Monthly EMI"}</span>
            <span class="kv-value">${formatINR(calc.monthlyPayment)} / mo</span>
          </div>
          ${isShort ? `
            <div class="summary-row-tight">
              <span class="kv-label">Month 12 maturity</span>
              <span class="kv-value">${formatINR(calc.maturityPayment)}</span>
            </div>
          ` : ""}
          <div class="summary-row-tight">
            <span class="kv-label">Total interest</span>
            <span class="kv-value">${formatINR(calc.totalInterest)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Debit date</span>
            <span class="kv-value">${formatOrdinal(state.repaymentDate)} monthly</span>
          </div>
          <div style="padding-top:var(--space-2);">
            <button type="button" class="btn-link" id="btn-summary-breakdown">View breakdown</button>
          </div>
        </div>

        <div class="card card-compact">
          <div class="summary-section-head" style="margin-bottom:var(--space-2);">
            <span class="section-heading">Bank account</span>
            ${locked
              ? `<span class="status-line is-warning">${icon("lock", "icon-sm")}<span>Locked</span></span>`
              : `<button type="button" class="btn-link" data-nav="bank-account">Edit</button>`
            }
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">${escapeHtml(account.bankName)}</span>
            <span class="kv-value">${escapeHtml(account.accountNumberMasked)}</span>
          </div>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-enter-dde"><span class="btn-label">Proceed to agreement</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-summary-breakdown")?.addEventListener("click", () => {
        openRepaymentBreakdownModal(getState());
      });
      document.getElementById("btn-enter-dde")?.addEventListener("click", () => {
        setState({ bankAccountLocked: true }, false);
        navigate("dde-review");
      });
    }
  };
}

// ===== js/screens/dde.js =====
/* ==========================================================================
   Screen 09 — Guided DDE Review (split obsidian header + 8 sections)
   Screen 10 — Agreement Acknowledgement and Execution (dark e-sign stage)
   Screen 11 — Documentation Completion (verified document visual)
   ========================================================================== */






/* --------------------------------------------------------------------------
   09 — Guided DDE Review
   -------------------------------------------------------------------------- */
function renderDdeReview(state) {
  const sections = getDdeSections(state);
  const idx = Math.max(0, Math.min(sections.length - 1, state.ddeStepIndex || 0));
  const sec = sections[idx];
  const isFirst = idx === 0;
  const isLast = idx === sections.length - 1;
  const visited = new Set(state.ddeVisitedSteps || [0]);
  visited.add(idx);

  const sidebarHtml = sections
    .map((s, i) => `
      <button
        type="button"
        class="dde-step-nav-btn ${i === idx ? "is-active" : ""} ${visited.has(i) && i !== idx ? "is-visited" : ""}"
        data-dde-jump="${i}"
      >
        <span class="dde-step-num">${visited.has(i) && i !== idx ? "✓" : s.index}</span>
        <span>${escapeHtml(s.title)}</span>
      </button>
    `)
    .join("");

  const detailsRows = sec.details
    .map((d) => `
      <div class="summary-row-tight">
        <span class="kv-label">${escapeHtml(d.label)}</span>
        <span class="kv-value" style="text-align:right;">${escapeHtml(d.value)}</span>
      </div>
    `)
    .join("");

  const mobileDotsHtml = sections
    .map((s, i) => `
      <button
        type="button"
        class="dde-mobile-dot ${i === idx ? "is-active" : ""} ${visited.has(i) && i !== idx ? "is-visited" : ""}"
        data-dde-jump="${i}"
        aria-label="Section ${s.index}: ${escapeHtml(s.title)}"
      >${s.index}</button>
    `)
    .join("");

  return {
    backScreen: "contract-summary",
    showProgress: true,
    wide: true,
    html: `
      <div class="screen-stack">
        <div class="split-obsidian-card is-dde-mobile">
          <div class="split-obsidian-copy">
            <span class="limit-label">Agreement review · ${idx + 1} of ${sections.length}</span>
            <h1 style="font-size:1.3125rem; line-height:1.25;">${escapeHtml(sec.title)}</h1>
            <div style="display:flex; gap:var(--space-4); margin-top:4px; flex-wrap:wrap;">
              <button type="button" class="btn-link" id="btn-view-full-doc">
                ${icon("file-text", "icon-sm")}
                <span>Full agreement</span>
              </button>
              <button type="button" class="btn-link" id="btn-download-doc">
                ${icon("download", "icon-sm")}
                <span>Download</span>
              </button>
            </div>
          </div>
          <div class="split-obsidian-header-row">
            <div class="split-obsidian-media">
              <img src="assets/images/screen-09-dde-review.png" alt="Agreement review magnifying glass illustration">
            </div>
          </div>
        </div>

        <div class="dde-mobile-steps" aria-label="Agreement sections">${mobileDotsHtml}</div>

        <div class="dde-layout">
          <nav class="dde-sidebar" aria-label="Agreement sections">
            ${sidebarHtml}
          </nav>

          <div class="card field-stack">
            <p class="screen-subtitle" style="font-size:0.9375rem;">${escapeHtml(sec.summary)}</p>

            <div style="padding:var(--space-2) 0;">
              ${detailsRows}
            </div>

            <div class="card-muted" style="background-color:var(--bg-canvas); font-size:var(--font-size-body-sm); color:var(--text-secondary); line-height:1.55;">
              ${escapeHtml(sec.legalNote)}
            </div>
          </div>
        </div>
      </div>
      ${renderActionBar({
        wide: true,
        secondaryHtml: isFirst
          ? `<button type="button" class="btn btn-secondary" data-nav="contract-summary"><span class="btn-label">Summary</span></button>`
          : `<button type="button" class="btn btn-secondary" id="btn-dde-prev"><span class="btn-label">Back</span></button>`,
        primaryHtml: isLast
          ? `<button type="button" class="btn btn-primary" id="btn-dde-finish"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
          : `<button type="button" class="btn btn-primary" id="btn-dde-next"><span class="btn-label">Next</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-view-full-doc")?.addEventListener("click", () => {
        openFullAgreementModal(getState());
      });
      document.getElementById("btn-download-doc")?.addEventListener("click", () => {
        const s = getState();
        downloadTextFile(`${s.agreementRef}-illustrative.txt`, buildFullAgreementText(s));
      });
      document.querySelectorAll("[data-dde-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = Number(btn.getAttribute("data-dde-jump"));
          const nextVisited = Array.from(new Set([...(getState().ddeVisitedSteps || []), target]));
          setState({ ddeStepIndex: target, ddeVisitedSteps: nextVisited });
        });
      });
      document.getElementById("btn-dde-prev")?.addEventListener("click", () => {
        setState({ ddeStepIndex: Math.max(0, getState().ddeStepIndex - 1) });
      });
      document.getElementById("btn-dde-next")?.addEventListener("click", () => {
        const nextIdx = Math.min(sections.length - 1, getState().ddeStepIndex + 1);
        const nextVisited = Array.from(new Set([...(getState().ddeVisitedSteps || []), nextIdx]));
        setState({ ddeStepIndex: nextIdx, ddeVisitedSteps: nextVisited });
      });
      document.getElementById("btn-dde-finish")?.addEventListener("click", () => {
        navigate("agreement-execution");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   10 — Agreement Acknowledgement and Execution
   -------------------------------------------------------------------------- */
function renderAgreementExecution(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const isShort = calc.plan === "short";
  const isPending = state.ddeExecutionStatus === "pending";
  const isFailed = state.ddeExecutionStatus === "failed";

  return {
    backScreen: "dde-review",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="media-stage-dark is-compact">
          <img src="assets/images/screen-10-agreement-sign.png" alt="Digital agreement signature illustration">
        </div>

        <div class="screen-header">
          <h1>Confirm agreement</h1>
          <p class="screen-subtitle">Review and acknowledge to execute.</p>
        </div>

        ${isFailed ? renderAlert({
          type: "error",
          title: "Execution failed",
          message: state.ddeFailureReason || "Please try again."
        }) : ""}

        <div class="card card-compact">
          <div class="summary-row-tight">
            <span class="kv-label">Withdrawal</span>
            <span class="kv-value">${formatINR(state.withdrawalAmount)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Plan</span>
            <span class="kv-value">${isShort ? "Short Term · 12m" : `Long Term · ${calc.tenure}m`}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">${isShort ? "Monthly interest" : "Monthly EMI"}</span>
            <span class="kv-value">${formatINR(calc.monthlyPayment)} / mo</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Account</span>
            <span class="kv-value">${escapeHtml(account.bankName)} ${escapeHtml(account.accountNumberMasked)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Debit date</span>
            <span class="kv-value">${formatOrdinal(state.repaymentDate)} monthly</span>
          </div>
          <div style="padding-top:var(--space-2);">
            <button type="button" class="btn-link" id="btn-exec-view-doc">View complete agreement</button>
          </div>
        </div>

        <label class="checkbox-row" for="ack-checkbox">
          <input type="checkbox" id="ack-checkbox" ${state.agreementAcknowledged ? "checked" : ""} ${isPending ? "disabled" : ""}>
          <span>I have reviewed the agreement and understand the repayment terms, charges, and obligations.</span>
        </label>
      </div>
      ${renderActionBar({
        primaryHtml: `
          <button type="button" class="btn btn-primary btn-full" id="btn-execute-dde" ${state.agreementAcknowledged && !isPending ? "" : "disabled"}>
            ${isPending
              ? `<span class="spinner" aria-hidden="true"></span><span class="btn-label">Executing…</span>`
              : `<span class="btn-label">${isFailed ? "Retry" : "Execute agreement"}</span>${icon("arrow-right", "icon-sm")}`
            }
          </button>
        `
      })}
    `,
    bind() {
      const ackBox = document.getElementById("ack-checkbox");
      const execBtn = document.getElementById("btn-execute-dde");

      ackBox?.addEventListener("change", () => {
        setState({ agreementAcknowledged: ackBox.checked }, false);
        if (execBtn) execBtn.disabled = !ackBox.checked || getState().ddeExecutionStatus === "pending";
      });

      document.getElementById("btn-exec-view-doc")?.addEventListener("click", () => {
        openFullAgreementModal(getState());
      });

      execBtn?.addEventListener("click", () => {
        const s = getState();
        if (!s.agreementAcknowledged || s.ddeExecutionStatus === "pending") return;

        setState({ ddeExecutionStatus: "pending", ddeFailureReason: "" });
        setTimeout(() => {
          const latest = getState();
          if (latest.ddeMockOutcome === "success") {
            setState({
              ddeExecutionStatus: "success",
              agreementExecutedAt: formatTimestampNow()
            }, false);
            navigate("doc-complete");
          } else {
            setState({
              ddeExecutionStatus: "failed",
              ddeFailureReason: "Agreement could not be finalised. Please retry."
            });
          }
        }, 900);
      });
    }
  };
}

/* --------------------------------------------------------------------------
   11 — Documentation Completion
   Uses verified signed-document asset (never shows "Disbursed" prematurely).
   -------------------------------------------------------------------------- */
function renderDocComplete(state) {
  if (state.ddeExecutionStatus !== "success") {
    return {
      backScreen: "agreement-execution",
      showProgress: true,
      html: `
        <div class="screen-stack is-centered">
          <div class="state-icon-circle is-warning">${icon("clock", "icon-xl")}</div>
          <div class="screen-header">
            <h1>Pending execution</h1>
            <p class="screen-subtitle">Complete agreement execution first.</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" data-nav="agreement-execution"><span class="btn-label">Go to execution</span></button>`
        })}
      `,
      bind() {}
    };
  }

  return {
    backScreen: null,
    showProgress: true,
    html: `
      <div class="screen-stack is-centered" style="padding-top:var(--space-6);">
        <div class="media-stage-light">
          <img src="assets/images/screen-08-contract-summary.png" alt="Signed documentation complete illustration">
        </div>
        <div class="screen-header" style="max-width:340px;">
          <h1>Documentation complete</h1>
          <p class="screen-subtitle">Next, register your NACH mandate for automatic repayments.</p>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-to-nach"><span class="btn-label">Set up NACH mandate</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-to-nach")?.addEventListener("click", () => {
        navigate("nach-register");
      });
    }
  };
}

// ===== js/screens/nachAndDisb.js =====
/* ==========================================================================
   Screen 12 — NACH Mandate Registration (dark calendar/bell stage)
   Screen 13 — Mandate Outcome (verified bank asset on success)
   Screen 14 — Disbursement Status (obsidian celebration card on success)
   ========================================================================== */






/* --------------------------------------------------------------------------
   12 — NACH Mandate Registration
   -------------------------------------------------------------------------- */
function renderNachRegister(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const isShort = calc.plan === "short";

  return {
    backScreen: "doc-complete",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="media-stage-dark is-compact">
          <img src="assets/images/screen-12-nach-mandate.png" alt="Scheduled NACH auto-debit illustration">
        </div>

        <div class="screen-header">
          <h1>Set up NACH mandate</h1>
          <p class="screen-subtitle">Auto-debit for your ${isShort ? "monthly interest" : "monthly EMI"}.</p>
        </div>

        <div class="card card-compact">
          <div class="summary-row-tight">
            <span class="kv-label">Bank</span>
            <span class="kv-value">${escapeHtml(account.bankName)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Account</span>
            <span class="kv-value">${escapeHtml(account.accountNumberMasked)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Amount</span>
            <span class="kv-value">${formatINR(calc.monthlyPayment)} / mo</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Debit date</span>
            <span class="kv-value">${formatOrdinal(state.repaymentDate)} monthly</span>
          </div>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-initiate-nach"><span class="btn-label">Authenticate with bank</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-initiate-nach")?.addEventListener("click", () => {
        const modal = openModal({
          title: "Bank authentication (mock)",
          bodyHtml: `<p class="screen-subtitle">Choose an outcome for ${escapeHtml(account.bankName)} ${escapeHtml(account.accountNumberMasked)}.</p>`,
          footerHtml: `
            <button type="button" class="btn btn-tertiary btn-sm" id="nach-sim-cancel">Cancel</button>
            <button type="button" class="btn btn-secondary btn-sm" id="nach-sim-fail">Fail</button>
            <button type="button" class="btn btn-primary btn-sm" id="nach-sim-success">Approve</button>
          `
        });

        modal?.root.querySelector("#nach-sim-cancel")?.addEventListener("click", () => {
          modal.close();
          setState({ nachStatus: "cancelled", nachFailureReason: "Authentication cancelled before completion." }, false);
          navigate("mandate-outcome");
        });

        modal?.root.querySelector("#nach-sim-fail")?.addEventListener("click", () => {
          modal.close();
          setState({ nachStatus: "failed", nachFailureReason: "Bank could not complete verification." }, false);
          navigate("mandate-outcome");
        });

        modal?.root.querySelector("#nach-sim-success")?.addEventListener("click", () => {
          const btn = modal.root.querySelector("#nach-sim-success");
          if (btn) {
            btn.disabled = true;
            btn.innerHTML = `<span class="spinner"></span>`;
          }
          setTimeout(() => {
            modal.close();
            setState({ nachStatus: "success", nachFailureReason: "", disbursementStatus: "processing" }, false);
            navigate("mandate-outcome");
          }, 700);
        });
      });
    }
  };
}

/* --------------------------------------------------------------------------
   13 — Mandate Outcome
   -------------------------------------------------------------------------- */
function renderMandateOutcome(state) {
  const account = getSelectedAccount(state);
  const status = state.nachStatus;

  if (status === "success") {
    return {
      backScreen: null,
      showProgress: true,
      html: `
        <div class="screen-stack is-centered" style="padding-top:var(--space-6);">
          <div class="media-stage-light">
            <img src="assets/images/screen-07-bank-account.png" alt="Mandate registered for bank account illustration">
          </div>
          <div class="screen-header" style="max-width:340px;">
            <h1>Mandate registered</h1>
            <p class="screen-subtitle">${escapeHtml(account.bankName)} ${escapeHtml(account.accountNumberMasked)} is linked. Funds will be disbursed separately.</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-to-disb"><span class="btn-label">View disbursement status</span>${icon("arrow-right", "icon-sm")}</button>`
        })}
      `,
      bind() {
        document.getElementById("btn-to-disb")?.addEventListener("click", () => {
          navigate("disbursement-status");
        });
      }
    };
  }

  const isCancelled = status === "cancelled";
  return {
    backScreen: "nach-register",
    showProgress: true,
    html: `
      <div class="screen-stack is-centered">
        <div class="state-icon-circle ${isCancelled ? "is-warning" : "is-error"}">
          ${icon(isCancelled ? "alert-triangle" : "x-circle", "icon-xl")}
        </div>
        <div class="screen-header" style="max-width:340px;">
          <h1>${isCancelled ? "Mandate cancelled" : "Mandate failed"}</h1>
          <p class="screen-subtitle">${escapeHtml(state.nachFailureReason || (isCancelled ? "No mandate was registered." : "Please try registering again."))}</p>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" data-nav="nach-register">${icon("refresh", "icon-sm")}<span class="btn-label">${isCancelled ? "Back to mandate setup" : "Try again"}</span></button>`
      })}
    `,
    bind() {}
  };
}

/* --------------------------------------------------------------------------
   14 — Disbursement Status
   -------------------------------------------------------------------------- */
function renderDisbursementStatus(state) {
  const calc = getActiveCalculation(state);
  const account = getSelectedAccount(state);
  const isShort = calc.plan === "short";
  const status = state.disbursementStatus;

  if (status === "processing") {
    return {
      backScreen: "mandate-outcome",
      showProgress: true,
      html: `
        <div class="screen-stack is-centered">
          <div class="spinner spinner-lg" role="status" aria-label="Disbursement processing"></div>
          <div class="screen-header" style="max-width:340px;">
            <h1>Disbursement processing</h1>
            <p class="screen-subtitle">${formatINR(state.withdrawalAmount)} to ${escapeHtml(account.bankName)} ${escapeHtml(account.accountNumberMasked)}. Not credited yet.</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-refresh-disb">${icon("refresh", "icon-sm")}<span class="btn-label">Refresh status</span></button>`
        })}
      `,
      bind() {
        document.getElementById("btn-refresh-disb")?.addEventListener("click", (e) => {
          const btn = e.currentTarget;
          btn.disabled = true;
          btn.innerHTML = `<span class="spinner"></span>`;
          setTimeout(() => {
            setState({
              disbursementStatus: "success",
              disbursementDate: formatTimestampNow().split(",")[0]
            });
          }, 700);
        });
      }
    };
  }

  if (status === "failed") {
    return {
      backScreen: "mandate-outcome",
      showProgress: true,
      html: `
        <div class="screen-stack is-centered">
          <div class="state-icon-circle is-error">${icon("x-circle", "icon-xl")}</div>
          <div class="screen-header" style="max-width:340px;">
            <h1>Disbursement failed</h1>
            <p class="screen-subtitle">No funds were credited. Reference ${escapeHtml(state.disbursementRef)}.</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-retry-disb">${icon("refresh", "icon-sm")}<span class="btn-label">Recheck status</span></button>`
        })}
      `,
      bind() {
        document.getElementById("btn-retry-disb")?.addEventListener("click", () => {
          setState({ disbursementStatus: "processing" });
        });
      }
    };
  }

  return {
    backScreen: null,
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="hero-obsidian-card">
          <img src="assets/images/screen-14-loan-disbursed.png" alt="Loan disbursed illustration">
          <span class="limit-label">Credited to ${escapeHtml(account.bankName)}</span>
          <div class="limit-amount">${formatINR(state.withdrawalAmount)}</div>
        </div>

        <div class="card card-compact">
          <div class="summary-row-tight">
            <span class="kv-label">Account</span>
            <span class="kv-value">${escapeHtml(account.accountNumberMasked)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Reference ID</span>
            <span class="kv-value">${escapeHtml(state.disbursementRef)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Date</span>
            <span class="kv-value">${escapeHtml(state.disbursementDate)}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Plan</span>
            <span class="kv-value">${isShort ? "Short Term · 12m" : `Long Term · ${calc.tenure}m`}</span>
          </div>
          <div class="summary-row-tight">
            <span class="kv-label">Debit date</span>
            <span class="kv-value">${formatOrdinal(state.repaymentDate)} monthly</span>
          </div>
          <div style="padding-top:var(--space-2);">
            <button type="button" class="btn-link" id="btn-download-receipt">Download receipt</button>
          </div>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-secondary btn-full" id="btn-back-offer"><span class="btn-label">Done</span></button>`
      })}
    `,
    bind() {
      document.getElementById("btn-download-receipt")?.addEventListener("click", () => {
        const s = getState();
        const text = [
          "Sundaram Credit Line — Disbursement Summary",
          `Reference ID: ${s.disbursementRef}`,
          `Date: ${s.disbursementDate}`,
          `Amount: ${formatINR(s.withdrawalAmount)}`,
          `Account: ${account.bankName} ${account.accountNumberMasked} (${account.ifsc})`,
          `Plan: ${isShort ? "Short Term (12m)" : `Long Term (${calc.tenure}m)`}`,
          `Debit date: ${formatOrdinal(s.repaymentDate)} monthly`
        ].join("\n");
        downloadTextFile(`${s.disbursementRef}-summary.txt`, text);
      });
      document.getElementById("btn-back-offer")?.addEventListener("click", () => {
        navigate("offer-overview");
      });
    }
  };
}

// ===== js/app.js =====
/* ==========================================================================
   Application Entry Point & Screen Renderer (14 Unique Mobile Templates)
   ========================================================================== */








const SCREENS = {
  "link-landing": renderLinkLanding,
  "otp-auth": renderOtpAuth,
  "offer-overview": renderOfferOverview,
  "higher-limit": renderHigherLimit,
  "withdrawal-plan": renderWithdrawalPlan,
  "repayment-config": renderRepaymentConfig,
  "bank-account": renderBankAccount,
  "contract-summary": renderContractSummary,
  "dde-review": renderDdeReview,
  "agreement-execution": renderAgreementExecution,
  "doc-complete": renderDocComplete,
  "nach-register": renderNachRegister,
  "mandate-outcome": renderMandateOutcome,
  "disbursement-status": renderDisbursementStatus
};

function renderApp(state) {
  const appEl = document.getElementById("app");
  if (!appEl) return;

  const renderer = SCREENS[state.currentScreen] || renderLinkLanding;
  const view = renderer(state);

  const headerHtml = renderHeader(state, {
    canGoBack: Boolean(view.backScreen),
    backScreen: view.backScreen
  });
  const progressHtml = view.showProgress ? renderProgressStrip(state.currentScreen) : "";

  appEl.innerHTML = `
    ${headerHtml}
    ${progressHtml}
    <main class="app-main ${view.wide ? "is-wide" : ""}">
      ${view.html}
    </main>
  `;

  // Global navigation hooks
  appEl.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.getAttribute("data-nav");
      if (target) navigate(target);
    });
  });

  appEl.querySelector('[data-action="brand-home"]')?.addEventListener("click", (e) => {
    e.preventDefault();
    navigate(getState().isAuthenticated ? "offer-overview" : "link-landing");
  });

  appEl.querySelector('[data-action="toggle-demo"]')?.addEventListener("click", () => {
    setState({ demoPanelOpen: !getState().demoPanelOpen });
  });

  // Bind screen-specific interactions
  if (typeof view.bind === "function") {
    view.bind();
  }

  // Render floating prototype demo controls
  renderDemoControls(state);
}

subscribe(renderApp);
renderApp(getState());

})();
