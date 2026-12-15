/* ==========================================================================
   Financial Calculation Utilities
   Strict adherence to SCL rules in what to build.md:
   - Minimum withdrawal = 5% of latest formally approved credit limit
   - Maximum withdrawal = 100% of latest formally approved credit limit
   - Short Term: fixed 12 months, interest-only monthly on original funded
     principal; Month 12 = full funded principal + final month interest
   - Long Term: reducing-balance EMI, eligible tenures up to 60 months
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";

export function getWithdrawalBounds(approvedLimit) {
  const limit = Math.max(0, Number(approvedLimit) || 0);
  return {
    min: Math.round(limit * 0.05),
    max: Math.round(limit)
  };
}

export function validateWithdrawalAmount(amount, approvedLimit) {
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
export function calculateShortTerm(principal, annualRatePct = MOCK_CONFIG.shortTermAnnualRatePct) {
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
export function calculateLongTerm(principal, tenureMonths = 36, annualRatePct = MOCK_CONFIG.longTermAnnualRatePct) {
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

export function getActiveCalculation(state) {
  const amount = Number(state.withdrawalAmount) || 0;
  if (state.selectedPlan === "short") {
    return calculateShortTerm(amount, MOCK_CONFIG.shortTermAnnualRatePct);
  }
  return calculateLongTerm(amount, state.selectedTenure, MOCK_CONFIG.longTermAnnualRatePct);
}
