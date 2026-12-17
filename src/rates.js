/*
 * Live gold rate source. The design says "From the rate API" but does not name one.
 *
 * Two ways to wire it up:
 * 1. Set VITE_GOLD_RATE_URL to your own endpoint returning:
 *      { "rate24k": <INR per gram>, "source": "...", "updatedAt": "..." }
 * 2. Set VITE_METAL_PRICE_API_KEY to a metalpriceapi.com key and this file
 *    calls it directly and converts troy-ounce INR price to per-gram 24k.
 *
 * Without either, the estimator shows the "rate cannot be loaded" state from the design.
 */
const TROY_OUNCE_IN_GRAMS = 31.1034768;

export async function fetchRate() {
  const url = import.meta.env.VITE_GOLD_RATE_URL;
  if (url) {
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    return Number(data.rate24k) > 0 ? data : null;
  }

  const apiKey = import.meta.env.VITE_METAL_PRICE_API_KEY;
  if (!apiKey) return null;

  const endpoint = `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=XAU&currencies=INR`;
  const response = await fetch(endpoint);
  if (!response.ok) return null;
  const data = await response.json();
  const ouncePriceInr = Number(data?.rates?.INR);
  if (!(ouncePriceInr > 0)) return null;

  return {
    rate24k: ouncePriceInr / TROY_OUNCE_IN_GRAMS,
    source: 'metalpriceapi.com',
    updatedAt: data.timestamp
      ? new Date(data.timestamp * 1000).toLocaleString('en-IN')
      : new Date().toLocaleString('en-IN'),
  };
}
