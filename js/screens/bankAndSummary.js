/* ==========================================================================
   Screen 07 — Bank Account Selection (split light header + visual)
   Screen 08 — Contract Summary (split light header + visual)
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { setState, navigate, getState } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, formatOrdinal } from "../utils/format.js";
import { getActiveCalculation } from "../utils/finance.js";
import { getSelectedAccount } from "../utils/agreement.js";
import { renderAlert, renderActionBar, openModal, openRepaymentBreakdownModal } from "../components/ui.js";

/* --------------------------------------------------------------------------
   07 — Bank Account Selection
   -------------------------------------------------------------------------- */
export function renderBankAccount(state) {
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
export function renderContractSummary(state) {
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
