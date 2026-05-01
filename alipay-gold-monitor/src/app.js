import {
  applyOrder,
  estimateOrder,
  formatMoney,
  formatWeight,
  initialMarket,
  nextMarketTick,
  portfolioSnapshot,
  quotePrices,
  roundMoney,
} from "./trading-core.mjs";

const state = {
  tick: 0,
  side: "buy",
  price: initialMarket.basePrice,
  portfolio: {
    cash: initialMarket.cash,
    grams: initialMarket.grams,
    averageCost: initialMarket.averageCost,
  },
  orders: [],
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const elements = {
  currentPrice: $("#current-price"),
  priceDirection: $("#price-direction"),
  marketStatus: $("#market-status"),
  buyQuote: $("#buy-quote"),
  sellQuote: $("#sell-quote"),
  updatedAt: $("#updated-at"),
  cashBalance: $("#cash-balance"),
  goldHolding: $("#gold-holding"),
  marketValue: $("#market-value"),
  totalValue: $("#total-value"),
  avgCost: $("#avg-cost"),
  profitLoss: $("#profit-loss"),
  tabs: $$(".trade-tab"),
  grams: $("#trade-grams"),
  alertPrice: $("#alert-price"),
  preview: $("#trade-preview"),
  message: $("#trade-message"),
  submit: $("#submit-trade"),
  alertBox: $("#alert-box"),
  orderList: $("#order-list"),
};

function renderMarket() {
  const quotes = quotePrices(state.price);
  const change = roundMoney(state.price - initialMarket.openPrice);
  const changePercent = ((change / initialMarket.openPrice) * 100).toFixed(2);
  const direction = change >= 0 ? "up" : "down";

  elements.currentPrice.textContent = `${formatMoney(state.price).replace("¥", "")} 元/克`;
  elements.priceDirection.textContent = `${change >= 0 ? "+" : ""}${change.toFixed(2)} / ${changePercent}%`;
  elements.priceDirection.className = `quote-change ${direction}`;
  elements.marketStatus.textContent = "每 2.5 秒刷新";
  elements.buyQuote.textContent = formatMoney(quotes.buy);
  elements.sellQuote.textContent = formatMoney(quotes.sell);
  elements.updatedAt.textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
}

function renderPortfolio() {
  const snapshot = portfolioSnapshot(state.portfolio, state.price);
  const totalValue = roundMoney(state.portfolio.cash + snapshot.marketValue);

  elements.cashBalance.textContent = formatMoney(state.portfolio.cash);
  elements.goldHolding.textContent = formatWeight(state.portfolio.grams);
  elements.marketValue.textContent = formatMoney(snapshot.marketValue);
  elements.totalValue.textContent = formatMoney(totalValue);
  elements.avgCost.textContent = `${formatMoney(state.portfolio.averageCost)}/克`;
  elements.profitLoss.textContent = formatMoney(snapshot.profitLoss);
  elements.profitLoss.className = snapshot.profitLoss >= 0 ? "profit" : "loss";
}

function currentEstimate() {
  return estimateOrder({
    side: state.side,
    grams: elements.grams.value,
    price: state.price,
    portfolio: state.portfolio,
  });
}

function renderTrade() {
  const quotes = quotePrices(state.price);
  const order = currentEstimate();
  const sideText = state.side === "buy" ? "买入" : "卖出";
  const unitPrice = state.side === "buy" ? quotes.buy : quotes.sell;

  elements.submit.textContent = `确认${sideText}`;
  elements.submit.className = `trade-submit ${state.side}`;
  elements.preview.innerHTML = order.ok
    ? `<div class="summary-line"><span>${sideText}克重</span><strong>${formatWeight(order.grams)}</strong></div>
       <div class="summary-line"><span>参考成交价</span><strong>${formatMoney(order.unitPrice)}/克</strong></div>
       <div class="summary-line"><span>预计金额</span><strong>${formatMoney(order.total)}</strong></div>`
    : `<div class="summary-line"><span>参考${sideText}价</span><strong>${formatMoney(unitPrice)}/克</strong></div>
       <div class="summary-line"><span>提示</span><strong>${order.message}</strong></div>`;
}

function renderAlert() {
  const target = Number(elements.alertPrice.value);
  if (!Number.isFinite(target) || target <= 0) {
    elements.alertBox.textContent = "请输入有效的目标价。";
    elements.alertBox.className = "summary-box warning";
    return;
  }

  const reached = state.price >= target;
  elements.alertBox.textContent = reached
    ? `已触达目标价 ${formatMoney(target)}，当前 ${formatMoney(state.price)}。`
    : `监测中：距离目标价 ${formatMoney(target)} 还差 ${formatMoney(target - state.price)}。`;
  elements.alertBox.className = `summary-box ${reached ? "hit" : ""}`;
}

function renderOrders() {
  elements.orderList.innerHTML =
    state.orders
      .map(
        (order) => `
          <li class="order">
            <span class="order-type ${order.side}">${order.side === "buy" ? "买入" : "卖出"}</span>
            <span class="order-meta">${formatWeight(order.grams)} @ ${formatMoney(order.unitPrice)}/克<br>${order.createdAt}</span>
            <strong class="order-total">${formatMoney(order.total)}</strong>
          </li>
        `,
      )
      .join("") || '<li class="empty">暂无订单，提交买入或卖出后会显示在这里。</li>';
}

function render() {
  renderMarket();
  renderPortfolio();
  renderTrade();
  renderAlert();
  renderOrders();
}

function selectSide(side) {
  state.side = side;
  elements.tabs.forEach((tab) => {
    const active = tab.dataset.side === side;
    tab.classList.toggle("active", active);
    tab.classList.toggle("buy", active && side === "buy");
    tab.classList.toggle("sell", active && side === "sell");
  });
  elements.message.textContent = "";
  renderTrade();
}

function submitOrder(event) {
  event.preventDefault();
  const order = currentEstimate();
  if (!order.ok) {
    elements.message.textContent = order.message;
    elements.message.className = "notice error";
    return;
  }

  state.portfolio = applyOrder(state.portfolio, order);
  state.orders.unshift({
    ...order,
    createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
  });
  elements.message.textContent = `${order.side === "buy" ? "买入" : "卖出"}成功，成交金额 ${formatMoney(order.total)}。`;
  elements.message.className = "notice success";
  render();
}

function quickTrade(side, grams) {
  selectSide(side);
  elements.grams.value = grams;
  $("#trade-form").requestSubmit();
}

function tick() {
  state.tick += 1;
  state.price = nextMarketTick(state.price, state.tick);
  render();
}

elements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => selectSide(tab.dataset.side));
});
elements.grams.addEventListener("input", renderTrade);
elements.alertPrice.addEventListener("input", renderAlert);
$("#trade-form").addEventListener("submit", submitOrder);
$("[data-quick-buy]").addEventListener("click", (event) => quickTrade("buy", event.currentTarget.dataset.quickBuy));
$("[data-quick-sell]").addEventListener("click", (event) => quickTrade("sell", event.currentTarget.dataset.quickSell));

render();
setInterval(tick, 2500);
