/* ==========================================================================
   Screen 01 — Secure Link Landing (minimal onboarding + 3D visual)
   Screen 02 — OTP Authentication (minimal onboarding + 3D visual)
   ========================================================================== */

import { MOCK_CONFIG } from "../data/mockData.js";
import { setState, navigate, getState } from "../state/store.js";
import { icon } from "../utils/icons.js";
import { escapeHtml } from "../utils/format.js";
import { renderActionBar } from "../components/ui.js";

/* --------------------------------------------------------------------------
   01 — Secure Link Landing
   -------------------------------------------------------------------------- */
export function renderLinkLanding(state) {
  const status = state.linkStatus;

  if (status === "validating") {
    return {
      backScreen: null,
      showProgress: false,
      html: `
        <div class="screen-stack is-centered">
          <div class="spinner spinner-lg" role="status" aria-label="Validating link"></div>
          <h1>Checking your link</h1>
          <p class="screen-subtitle">Just a moment.</p>
        </div>
      `,
      bind() {}
    };
  }

  if (status !== "valid") {
    const map = {
      invalid: {
        title: "Link isn’t valid",
        body: "Please open the latest link sent to you.",
        iconName: "link-2-off"
      },
      expired: {
        title: "Link expired",
        body: "You’ll need a valid link to continue.",
        iconName: "clock"
      },
      unavailable: {
        title: "Unable to verify link",
        body: "Please try again in a moment.",
        iconName: "alert-triangle"
      }
    };
    const info = map[status] || map.invalid;

    return {
      backScreen: null,
      showProgress: false,
      html: `
        <div class="screen-stack is-centered">
          <div class="state-icon-circle is-warning">${icon(info.iconName, "icon-xl")}</div>
          <div class="screen-header">
            <h1>${escapeHtml(info.title)}</h1>
            <p class="screen-subtitle">${escapeHtml(info.body)}</p>
          </div>
        </div>
        ${renderActionBar({
          primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-retry-link">${icon("refresh", "icon-sm")}<span class="btn-label">Try again</span></button>`
        })}
      `,
      bind() {
        document.getElementById("btn-retry-link")?.addEventListener("click", () => {
          setState({ linkStatus: "validating" });
          setTimeout(() => {
            if (getState().currentScreen === "link-landing") {
              setState({ linkStatus: "valid" });
            }
          }, 700);
        });
      }
    };
  }

  return {
    backScreen: null,
    showProgress: false,
    html: `
      <div class="screen-stack is-centered" style="padding-top:var(--space-6);">
        <div class="media-stage-light">
          <img src="assets/images/screen-01-secure-link.png" alt="Verified secure link document">
        </div>
        <div class="screen-header" style="max-width:340px;">
          <h1>Sundaram Credit Line</h1>
          <p class="screen-subtitle">Your link is verified. Confirm your mobile number to view your offer.</p>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `<button type="button" class="btn btn-primary btn-full" id="btn-start-auth"><span class="btn-label">Continue</span>${icon("arrow-right", "icon-sm")}</button>`
      })}
    `,
    bind() {
      document.getElementById("btn-start-auth")?.addEventListener("click", () => {
        setState({ otpResendTimer: 30, otpStatus: "idle", otpError: "" }, false);
        navigate("otp-auth");
      });
    }
  };
}

/* --------------------------------------------------------------------------
   02 — OTP Authentication
   -------------------------------------------------------------------------- */
let resendIntervalId = null;

function startResendTimer() {
  if (resendIntervalId) clearInterval(resendIntervalId);
  resendIntervalId = setInterval(() => {
    const s = getState();
    if (s.currentScreen !== "otp-auth" || s.otpResendTimer <= 0) {
      clearInterval(resendIntervalId);
      resendIntervalId = null;
      return;
    }
    const next = Math.max(0, s.otpResendTimer - 1);
    setState({ otpResendTimer: next }, false);
    const el = document.getElementById("otp-timer-text");
    const btn = document.getElementById("btn-resend-otp");
    if (el) el.textContent = next > 0 ? `Resend in ${next}s` : "";
    if (btn && next === 0 && s.otpStatus !== "resend-limit") {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "pointer";
    }
  }, 1000);
}

export function renderOtpAuth(state) {
  const digits = state.otpDigits;
  const code = digits.join("");
  const isVerifying = state.otpStatus === "verifying";
  const isLimit = state.otpStatus === "resend-limit";
  const isExpired = state.otpStatus === "expired";
  const hasError = Boolean(state.otpError);

  const boxesHtml = digits
    .map((d, i) => `
      <input
        type="text"
        inputmode="numeric"
        autocomplete="${i === 0 ? "one-time-code" : "off"}"
        maxlength="1"
        class="otp-box ${hasError ? "is-error" : ""}"
        data-otp-index="${i}"
        value="${escapeHtml(d)}"
        aria-label="Digit ${i + 1} of 6"
        ${isVerifying ? "disabled" : ""}
      >
    `)
    .join("");

  return {
    backScreen: "link-landing",
    showProgress: true,
    html: `
      <div class="screen-stack">
        <div class="media-stage-dark is-compact">
          <img src="assets/images/screen-02-otp-auth.png" alt="Mobile OTP security illustration">
        </div>

        <div class="screen-header">
          <h1>Verify your mobile</h1>
          <p class="screen-subtitle">Enter the code sent to ${escapeHtml(MOCK_CONFIG.registeredMobileMasked)}</p>
        </div>

        <div class="field-group">
          <div class="otp-row">${boxesHtml}</div>
          <div class="field-error" id="otp-error-msg">${hasError ? `${icon("alert-circle", "icon-sm")}<span>${escapeHtml(state.otpError)}</span>` : ""}</div>
        </div>

        <div class="inline-between">
          <span class="field-hint" id="otp-timer-text">
            ${isLimit ? "Resend limit reached" : state.otpResendTimer > 0 ? `Resend in ${state.otpResendTimer}s` : ""}
          </span>
          <button
            type="button"
            class="btn-link"
            id="btn-resend-otp"
            ${isLimit || isVerifying || state.otpResendTimer > 0 ? "disabled" : ""}
            style="${isLimit || state.otpResendTimer > 0 ? "opacity:0.45; cursor:not-allowed;" : ""}"
          >
            Resend OTP
          </button>
        </div>
      </div>
      ${renderActionBar({
        primaryHtml: `
          <button type="button" class="btn btn-primary btn-full" id="btn-verify-otp" ${code.length !== 6 || isVerifying || isExpired ? "disabled" : ""}>
            ${isVerifying ? `<span class="spinner" aria-hidden="true"></span><span class="btn-label">Verifying…</span>` : `<span class="btn-label">Verify</span>`}
          </button>
        `
      })}
    `,
    bind() {
      if (state.otpResendTimer > 0 && !isLimit) {
        startResendTimer();
      }

      const inputs = Array.from(document.querySelectorAll("[data-otp-index]"));
      const verifyBtn = document.getElementById("btn-verify-otp");
      if (inputs[0]) inputs[0].id = "otp-first-box";

      inputs.forEach((input, idx) => {
        input.addEventListener("input", (e) => {
          const val = e.target.value.replace(/\D/g, "").slice(-1);
          e.target.value = val;
          const nextDigits = [...getState().otpDigits];
          nextDigits[idx] = val;
          setState({ otpDigits: nextDigits, otpError: "", otpStatus: getState().otpStatus === "expired" ? "expired" : "idle" }, false);
          if (val && inputs[idx + 1]) inputs[idx + 1].focus();
          const full = nextDigits.join("");
          if (verifyBtn) verifyBtn.disabled = full.length !== 6 || getState().otpStatus === "expired";
          const errEl = document.getElementById("otp-error-msg");
          if (errEl) errEl.innerHTML = "";
          inputs.forEach((el) => el.classList.remove("is-error"));
        });

        input.addEventListener("keydown", (e) => {
          if (e.key === "Backspace" && !input.value && inputs[idx - 1]) {
            inputs[idx - 1].focus();
          }
          if (e.key === "Enter" && getState().otpDigits.join("").length === 6) {
            document.getElementById("btn-verify-otp")?.click();
          }
        });

        input.addEventListener("paste", (e) => {
          const text = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
          if (text.length === 6) {
            e.preventDefault();
            setState({ otpDigits: text.split(""), otpError: "", otpStatus: "idle" });
          }
        });
      });

      document.getElementById("btn-resend-otp")?.addEventListener("click", () => {
        const s = getState();
        if (s.otpResendCount >= 2) {
          setState({
            otpResendCount: s.otpResendCount + 1,
            otpStatus: "resend-limit",
            otpError: "Maximum resend attempts reached."
          });
          return;
        }
        setState({
          otpResendCount: s.otpResendCount + 1,
          otpDigits: ["", "", "", "", "", ""],
          otpStatus: "idle",
          otpError: "",
          otpResendTimer: 30
        });
      });

      document.getElementById("btn-verify-otp")?.addEventListener("click", () => {
        const s = getState();
        if (s.otpStatus === "verifying" || s.otpStatus === "expired") return;
        const entered = s.otpDigits.join("");
        if (entered.length !== 6) return;

        setState({ otpStatus: "verifying", otpError: "" });
        setTimeout(() => {
          if (getState().currentScreen !== "otp-auth") return;
          if (entered === MOCK_CONFIG.demoOtp) {
            setState({ isAuthenticated: true, otpStatus: "verified", otpError: "" }, false);
            navigate("offer-overview");
          } else {
            setState({
              otpStatus: "incorrect",
              otpAttempts: getState().otpAttempts + 1,
              otpError: "Incorrect code. Please try again."
            });
          }
        }, 700);
      });
    }
  };
}
