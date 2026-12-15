/* ==========================================================================
   Reusable UI Component Helpers
   Header, Progress Strip, Sticky Action Bar, Alerts, Modals/Sheets,
   and the single reusable Repayment Breakdown Pattern.
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, formatINRExact, formatOrdinal } from "../utils/format.js";
import { getActiveCalculation } from "../utils/finance.js";
import { buildFullAgreementText, downloadTextFile } from "../utils/agreement.js";

export function renderHeader(state, { canGoBack = false, backScreen = null } = {}) {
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

export function renderProgressStrip(currentScreenId) {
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

export function renderAlert({ type = "info", title = "", message = "", iconName = null }) {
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

export function renderActionBar({ primaryHtml, metaLeft = "", metaRight = "", wide = false, secondaryHtml = "" }) {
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

export function renderPrototypeNote() {
  return "";
}

/* Modal / Sheet manager */
export function openModal({ title, bodyHtml, footerHtml = "", onClose = null }) {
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
export function openRepaymentBreakdownModal(state) {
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
export function openFullAgreementModal(state) {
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
