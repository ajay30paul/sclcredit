/* ==========================================================================
   Journey State Store — Single source of truth for the SCL prototype.
   Persists progress across navigation in sessionStorage so refreshes
   within the session preserve customer selections.
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { getWithdrawalBounds } from "../utils/finance.js";

const STORAGE_KEY = "scl_prototype_state_v1";

export function createInitialState() {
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

export function getState() {
  return state;
}

export function setState(patch, notify = true) {
  state = { ...state, ...patch };
  saveState();
  if (notify) emit();
}

export function updateApprovedLimit(newLimit) {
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

export function resetJourney() {
  state = createInitialState();
  saveState();
  emit();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  listeners.forEach((fn) => fn(state));
}

export function navigate(screenId) {
  setState({ currentScreen: screenId });
  window.scrollTo({ top: 0, behavior: "instant" });
}
