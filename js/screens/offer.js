/* ==========================================================================
   Screen 03 — Offer Overview (flagship obsidian hero card)
   Screen 04 — Higher Limit Request (dark studio banner)
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { setState, navigate, getState, updateApprovedLimit } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, parseCurrencyInput } from "../utils/format.js";
import { renderAlert, renderActionBar } from "../components/ui.js";

/* --------------------------------------------------------------------------
   03 — Offer Overview
   -------------------------------------------------------------------------- */
export function renderOfferOverview(state) {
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
export function renderHigherLimit(state) {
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
