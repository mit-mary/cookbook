import assert from "node:assert/strict";
import test from "node:test";

import {
  applyOrder,
  estimateOrder,
  formatMoney,
  formatWeight,
  initialMarket,
  nextMarketTick,
  portfolioSnapshot,
  quotePrices,
} from "../src/trading-core.mjs";

test("quotes include a buy premium and sell discount", () => {
  assert.deepEqual(quotePrices(556.38), { buy: 556.83, sell: 555.93 });
});

test("buy orders reduce cash, increase grams, and update average cost", () => {
  const portfolio = { cash: 5000, grams: 2, averageCost: 500 };
  const order = estimateOrder({ side: "buy", grams: 3, price: 510, portfolio });
  const next = applyOrder(portfolio, order);

  assert.equal(order.ok, true);
  assert.equal(order.total, 1531.23);
  assert.equal(next.cash, 3468.77);
  assert.equal(next.grams, 5);
  assert.equal(next.averageCost, 506.25);
});

test("sell orders increase cash and reduce holdings", () => {
  const portfolio = { cash: 2000, grams: 8, averageCost: 500 };
  const order = estimateOrder({ side: "sell", grams: 2.5, price: 520, portfolio });
  const next = applyOrder(portfolio, order);

  assert.equal(order.ok, true);
  assert.equal(order.total, 1298.95);
  assert.equal(next.cash, 3298.95);
  assert.equal(next.grams, 5.5);
  assert.equal(next.averageCost, 500);
});

test("order validation rejects invalid amount, overspending, and overselling", () => {
  assert.deepEqual(
    estimateOrder({ side: "buy", grams: 0, price: 520, portfolio: initialMarket }),
    { ok: false, message: "请输入大于 0 的克重。" },
  );
  assert.deepEqual(
    estimateOrder({ side: "buy", grams: 100, price: 520, portfolio: { cash: 100, grams: 1 } }),
    { ok: false, message: "余额不足，无法完成买入。" },
  );
  assert.deepEqual(
    estimateOrder({ side: "sell", grams: 1.5, price: 520, portfolio: { cash: 1000, grams: 1 } }),
    { ok: false, message: "持仓不足，无法完成卖出。" },
  );
});

test("portfolio snapshot and market tick produce stable display data", () => {
  assert.deepEqual(portfolioSnapshot({ grams: 2, averageCost: 500 }, 520), {
    marketValue: 1040,
    profitLoss: 40,
  });
  assert.equal(nextMarketTick(1, 6) >= 1, true);
  assert.equal(formatMoney(1234.5), "¥1,234.50");
  assert.equal(formatWeight(3.4567), "3.457 克");
});
