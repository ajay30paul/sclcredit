/* ==========================================================================
   Collapsible Prototype Demo Controls
   Allows reviewers to test every required state (errors, pending, cancelled,
   failed, approved higher limit, etc.) without cluttering customer screens.
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { getState, setState, navigate, resetJourney, updateApprovedLimit } from "../state/store.js";
import { icon } from "../utils/icons.js";

export function renderDemoControls(state) {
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
