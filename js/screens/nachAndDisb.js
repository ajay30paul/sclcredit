/* ==========================================================================
   Screen 12 — NACH Mandate Registration (dark calendar/bell stage)
   Screen 13 — Mandate Outcome (verified bank asset on success)
   Screen 14 — Disbursement Status (obsidian celebration card on success)
   ========================================================================== */

import { setState, navigate, getState } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, formatOrdinal, formatTimestampNow } from "../utils/format.js";
import { getActiveCalculation } from "../utils/finance.js";
import { getSelectedAccount, downloadTextFile } from "../utils/agreement.js";
import { renderActionBar, openModal } from "../components/ui.js";

/* --------------------------------------------------------------------------
   12 — NACH Mandate Registration
   -------------------------------------------------------------------------- */
export function renderNachRegister(state) {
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
export function renderMandateOutcome(state) {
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
export function renderDisbursementStatus(state) {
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
