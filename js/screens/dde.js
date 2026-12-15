/* ==========================================================================
   Screen 09 — Guided DDE Review (split obsidian header + 8 sections)
   Screen 10 — Agreement Acknowledgement and Execution (dark e-sign stage)
   Screen 11 — Documentation Completion (verified document visual)
   ========================================================================== */

import { setState, navigate, getState } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, formatOrdinal, formatTimestampNow } from "../utils/format.js";
import { getActiveCalculation } from "../utils/finance.js";
import {
  getDdeSections,
  getSelectedAccount,
  buildFullAgreementText,
  downloadTextFile
} from "../utils/agreement.js";
import { renderAlert, renderActionBar, openFullAgreementModal } from "../components/ui.js";

/* --------------------------------------------------------------------------
   09 — Guided DDE Review
   -------------------------------------------------------------------------- */
export function renderDdeReview(state) {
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
export function renderAgreementExecution(state) {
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
export function renderDocComplete(state) {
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
