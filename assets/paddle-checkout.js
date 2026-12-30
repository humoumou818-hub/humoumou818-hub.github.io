/* HADE LINK — Paddle.js checkout (second purchase entry alongside Waffo Pancake).
 *
 * The live_ value below is a PADDLE CLIENT-SIDE TOKEN, which Paddle designs to be
 * embedded in frontend JavaScript. Never put a Paddle API key, webhook secret or
 * delivery token in this file.
 *
 * Paddle.js also handles the default payment link flow automatically: if the page
 * URL carries ?_ptxn=txn_..., Paddle.Initialize() below triggers the checkout.
 */
(function () {
  var CLIENT_TOKEN = 'live_b9b7cd8b461a3dfd9bf8f5e5c3a';
  var PRICE_ID = 'pri_01mb42m5h6fcazx77ywqt8bb9b';

  if (typeof window.Paddle === 'undefined') {
    console.warn('[HADE LINK] Paddle.js did not load; Paddle checkout is unavailable.');
    return;
  }

  // Live (production) is the default environment for a live_ client-side token.
  window.Paddle.Initialize({ token: CLIENT_TOKEN });

  document.querySelectorAll('[data-paddle-checkout]').forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      window.Paddle.Checkout.open({
        items: [{ priceId: PRICE_ID, quantity: 1 }]
      });
    });
  });
})();
