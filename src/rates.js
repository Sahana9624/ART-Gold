/*
 * Live gold rate source. The design says "From the rate API" but does not name one.
 * Set VITE_GOLD_RATE_URL to an endpoint returning:
 *   { "rate24k": <INR per gram>, "source": "...", "updatedAt": "..." }
 * Without it, the estimator shows the "rate cannot be loaded" state from the design.
 */
export async function fetchRate() {
  const url = import.meta.env.VITE_GOLD_RATE_URL;
  if (!url) return null;
  const response = await fetch(url);
  if (!response.ok) return null;
  const data = await response.json();
  return Number(data.rate24k) > 0 ? data : null;
}
