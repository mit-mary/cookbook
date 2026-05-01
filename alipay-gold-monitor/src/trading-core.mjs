export const initialMarket = {
  basePrice: 556.38,
  openPrice: 552.92,
  spreadRate: 0.0008,
  cash: 20000,
  grams: 12.5,
  averageCost: 548.72,
};

export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function roundWeight(value) {
  return Math.round((value + Number.EPSILON) * 1000) / 1000;
}

export function formatMoney(value) {
  return `¥${roundMoney(value).toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatWeight(value) {
  return `${roundWeight(value).toLocaleString("zh-CN", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })} 克`;
}

export function quotePrices(price, spreadRate = initialMarket.spreadRate) {
  const spread = price * spreadRate;
  return {
    buy: roundMoney(price + spread),
    sell: roundMoney(price - spread),
  };
}

export function estimateOrder({ side, grams, price, portfolio }) {
  const weight = Number(grams);
  if (!["buy", "sell"].includes(side)) {
    return { ok: false, message: "请选择买入或卖出。" };
  }
  if (!Number.isFinite(weight) || weight <= 0) {
    return { ok: false, message: "请输入大于 0 的克重。" };
  }

  const quotes = quotePrices(price);
  const unitPrice = side === "buy" ? quotes.buy : quotes.sell;
  const total = roundMoney(unitPrice * weight);

  if (side === "buy" && total > portfolio.cash) {
    return { ok: false, message: "余额不足，无法完成买入。" };
  }
  if (side === "sell" && weight > portfolio.grams) {
    return { ok: false, message: "持仓不足，无法完成卖出。" };
  }

  return {
    ok: true,
    side,
    grams: roundWeight(weight),
    unitPrice,
    total,
  };
}

export function applyOrder(portfolio, order) {
  if (!order.ok) {
    throw new Error(order.message);
  }

  if (order.side === "buy") {
    const nextGrams = roundWeight(portfolio.grams + order.grams);
    const invested = portfolio.averageCost * portfolio.grams + order.total;
    return {
      ...portfolio,
      cash: roundMoney(portfolio.cash - order.total),
      grams: nextGrams,
      averageCost: roundMoney(invested / nextGrams),
    };
  }

  return {
    ...portfolio,
    cash: roundMoney(portfolio.cash + order.total),
    grams: roundWeight(portfolio.grams - order.grams),
  };
}

export function portfolioSnapshot(portfolio, price) {
  const marketValue = roundMoney(portfolio.grams * price);
  const costValue = roundMoney(portfolio.grams * portfolio.averageCost);
  return {
    marketValue,
    profitLoss: roundMoney(marketValue - costValue),
  };
}

export function nextMarketTick(currentPrice, index) {
  const cycle = Math.sin(index / 2.7) * 1.62;
  const pulse = Math.cos(index / 5.1) * 0.58;
  const drift = ((index % 9) - 4) * 0.05;
  return roundMoney(Math.max(1, currentPrice + cycle + pulse + drift));
}
