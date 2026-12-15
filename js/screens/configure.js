/* ==========================================================================
   Screen 05 — Withdrawal and Plan Selection (split dark banner + controls)
   Screen 06 — Repayment Configuration (split dark metric card + schedule)
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { setState, navigate, getState } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml, formatINR, formatOrdinal, parseCurrencyInput } from "../utils/format.js";
import {
  getWithdrawalBounds,
  validateWithdrawalAmount,
  calculateShortTerm,
  calculateLongTerm,
  getActiveCalculation
} from "../utils/finance.js";
import { renderActionBar, openRepaymentBreakdownModal } from "../components/ui.js";

/* --------------------------------------------------------------------------
   05 — Withdrawal and Plan Selection
   -------------------------------------------------------------------------- */
export function renderWithdrawalPlan(state) {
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
export function renderRepaymentConfig(state) {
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
