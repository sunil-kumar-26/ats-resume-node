import geminiProvider from "./providers/geminiProvider.js";
import groqProvider from "./providers/groqProvider.js";

// Order = priority. Put whichever you want as primary first.
const PROVIDERS = [geminiProvider, groqProvider];

function isRetryableError(err) {
  const status = err?.status ?? err?.response?.status ?? err?.code;
  if ([429, 500, 502, 503, 504].includes(Number(status))) return true;

  const msg = (err?.message || "").toLowerCase();
  return (
    msg.includes("rate limit") ||
    msg.includes("resource_exhausted") ||
    msg.includes("quota") ||
    msg.includes("overloaded") ||
    msg.includes("timeout") ||
    msg.includes("econnreset")
  );
}

export async function analyzeResume(params) {
  const errors = [];

  for (const provider of PROVIDERS) {
    try {
      const result = await provider.analyze(params);
      return { result, providerUsed: provider.name };
    } catch (err) {
      console.error(`[aiOrchestrator] ${provider.name} failed:`, err.message);
      errors.push({ provider: provider.name, message: err.message });

      if (!isRetryableError(err)) {
        // Non-retryable (bad input, schema violation, etc.) — don't waste
        // a call on the fallback provider, fail fast.
        throw err;
      }
      // otherwise fall through to next provider
    }
  }

  const aggregate = new Error(
    `All AI providers failed: ${errors.map((e) => `${e.provider} (${e.message})`).join("; ")}`,
  );
  aggregate.providerErrors = errors;
  throw aggregate;
}
