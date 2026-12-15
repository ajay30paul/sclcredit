/* ==========================================================================
   Application Entry Point & Screen Renderer (14 Unique Mobile Templates)
   ========================================================================== */

import { getState, setState, subscribe, navigate } from "./state/store.js";
import { renderHeader, renderProgressStrip } from "./components/ui.js";
import { renderDemoControls } from "./components/demoControls.js";

import { renderLinkLanding, renderOtpAuth } from "./screens/entry.js";
import { renderOfferOverview, renderHigherLimit } from "./screens/offer.js";
import { renderWithdrawalPlan, renderRepaymentConfig } from "./screens/configure.js";
import { renderBankAccount, renderContractSummary } from "./screens/bankAndSummary.js";
import { renderDdeReview, renderAgreementExecution, renderDocComplete } from "./screens/dde.js";
import { renderNachRegister, renderMandateOutcome, renderDisbursementStatus } from "./screens/nachAndDisb.js";

const SCREENS = {
  "link-landing": renderLinkLanding,
  "otp-auth": renderOtpAuth,
  "offer-overview": renderOfferOverview,
  "higher-limit": renderHigherLimit,
  "withdrawal-plan": renderWithdrawalPlan,
  "repayment-config": renderRepaymentConfig,
  "bank-account": renderBankAccount,
  "contract-summary": renderContractSummary,
  "dde-review": renderDdeReview,
  "agreement-execution": renderAgreementExecution,
  "doc-complete": renderDocComplete,
  "nach-register": renderNachRegister,
  "mandate-outcome": renderMandateOutcome,
  "disbursement-status": renderDisbursementStatus
};

function renderApp(state) {
  const appEl = document.getElementById("app");
  if (!appEl) return;

  const renderer = SCREENS[state.currentScreen] || renderLinkLanding;
  const view = renderer(state);

  const headerHtml = renderHeader(state, {
    canGoBack: Boolean(view.backScreen),
    backScreen: view.backScreen
  });
  const progressHtml = view.showProgress ? renderProgressStrip(state.currentScreen) : "";

  appEl.innerHTML = `
    ${headerHtml}
    ${progressHtml}
    <main class="app-main ${view.wide ? "is-wide" : ""}">
      ${view.html}
    </main>
  `;

  // Global navigation hooks
  appEl.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.getAttribute("data-nav");
      if (target) navigate(target);
    });
  });

  appEl.querySelector('[data-action="brand-home"]')?.addEventListener("click", (e) => {
    e.preventDefault();
    navigate(getState().isAuthenticated ? "offer-overview" : "link-landing");
  });

  appEl.querySelector('[data-action="toggle-demo"]')?.addEventListener("click", () => {
    setState({ demoPanelOpen: !getState().demoPanelOpen });
  });

  // Bind screen-specific interactions
  if (typeof view.bind === "function") {
    view.bind();
  }

  // Render floating prototype demo controls
  renderDemoControls(state);
}

subscribe(renderApp);
renderApp(getState());
