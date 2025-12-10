// src/utils/mockPayment.js
module.exports = {
  process: async ({ userId, amount, card }) => {
    // simulate latency and success; in tests you can mock this
    await new Promise(r => setTimeout(r, 100)); // 100ms
    return true; // always success for mock
  }
};
