/* Unpublished verification-only page. Never calls an account-deletion API. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const status = $("verification-status");
  const confirm = $("confirm-mailbox");
  const verify = $("verify-ownership");
  const cancel = $("cancel-verification");
  let material = null;
  let busy = false;
  const show = (message) => {
    status.textContent = message;
  };
  const clear = () => {
    material = null;
    confirm.checked = false;
    verify.disabled = true;
    confirm.disabled = true;
  };
  // A mail link can target this already-open tab as same-document navigation.
  // Reinitialize rather than keeping an earlier result or an unchecked URL.
  window.addEventListener("hashchange", () => window.location.reload());
  cancel.addEventListener("click", () => {
    if (busy) return;
    clear();
    show(
      "Verification cancelled on this page. Your account has not been changed.",
    );
  });

  // Remove the fragment before validation, network access or user interaction.
  const fragment = window.location.hash.slice(1);
  const hadQuery = !!window.location.search;
  try {
    window.history.replaceState(null, "", window.location.pathname);
  } catch {
    clear();
    show(
      "This link cannot be handled safely here. Contact LumiTale support for a fresh link.",
    );
    return;
  }
  try {
    const parts = new URLSearchParams(fragment);
    const entries = [...parts.keys()].sort();
    if (hadQuery || entries.join(",") !== "case,token") {
      throw new Error("invalid");
    }
    const caseId = parts.get("case");
    const token = parts.get("token");
    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        caseId || "",
      ) || !/^[A-Za-z0-9_-]{43}$/.test(token || "")
    ) throw new Error("invalid");
    material = { case_id: caseId, token };
  } catch {
    clear();
  }

  const config = window.LUMITALE_OWNERSHIP_CONFIG || {};
  let endpoint;
  try {
    endpoint = new URL(config.endpoint);
    const key = config.publishableKey;
    if (
      typeof key !== "string" ||
      !/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(key)
    ) throw new Error("invalid");
    if (
      endpoint.username || endpoint.password || endpoint.search ||
      endpoint.hash || endpoint.pathname !== "/functions/v1/support-ownership"
    ) throw new Error("invalid");
    const localPage = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(
      window.location.origin,
    );
    const localEndpoint = localPage &&
      endpoint.origin === window.location.origin;
    const preparation =
      endpoint.origin === "https://bpqqbwyiwgafeorsdsth.supabase.co";
    if (!preparation && !localEndpoint) throw new Error("invalid");
  } catch {
    clear();
    show(
      "Verification is not available. Contact LumiTale support for help; do not email passwords or codes.",
    );
    return;
  }
  if (!material) {
    clear();
    show(
      "This verification link is unavailable. Ask LumiTale support for a fresh link.",
    );
    return;
  }
  confirm.disabled = false;
  confirm.checked = false;
  verify.disabled = true;
  show(
    "Review this request. Verifying control of your email does not delete your account or approve deletion.",
  );
  confirm.addEventListener("change", () => {
    verify.disabled = busy || !material || !confirm.checked;
  });
  verify.addEventListener("click", async () => {
    if (busy || !material || !confirm.checked) return;
    busy = true;
    verify.disabled = true;
    confirm.disabled = true;
    cancel.disabled = true;
    const payload = { ...material, confirm: true };
    material = null;
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 15000);
    show("Checking this request…");
    try {
      const response = await fetch(endpoint.href, {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        headers: {
          "Content-Type": "application/json",
          apikey: config.publishableKey,
        },
        body: JSON.stringify(payload),
        signal: abort.signal,
      });
      const body = await response.json().catch(() => null);
      if (
        response.status === 200 && body && !Array.isArray(body) &&
        body.ownership_verified === true &&
        body.deletion_authorized === false && body.account_deleted === false
      ) {
        show(
          "Email ownership verified for this support request. Your account has not been deleted. Support will explain the next steps.",
        );
      } else {
        show(
          "Verification was not confirmed. Contact LumiTale support for a fresh link. Your account has not been deleted by this page.",
        );
      }
    } catch {
      show(
        "The verification result could not be confirmed. Contact support for a fresh link. This page has not requested account deletion.",
      );
    } finally {
      clearTimeout(timeout);
      clear();
      busy = false;
      cancel.disabled = false;
    }
  });
  // Returning from browser history must not restore a token or actionable form.
  window.addEventListener("pagehide", clear);
})();
