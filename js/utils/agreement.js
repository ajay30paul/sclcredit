/* ==========================================================================
   Agreement Content Generator & Download Helper
   Builds the 8 guided DDE sections and the full illustrative original text
   dynamically from the latest confirmed customer configuration.
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { getActiveCalculation } from "./finance.js";
import { formatINR, formatINRExact, formatOrdinal, formatTimestampNow } from "./format.js";

export function getSelectedAccount(state) {
  const all = [MOCK_CONFIG.registeredAccount, ...state.aaAccounts];
  return all.find((a) => a.id === state.selectedAccountId) || MOCK_CONFIG.registeredAccount;
}

export function getDdeSections(state) {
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

export function buildFullAgreementText(state) {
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

export function downloadTextFile(filename, content) {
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
