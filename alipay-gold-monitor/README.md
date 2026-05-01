# Alipay Gold Monitor

A browser-only prototype for monitoring an Alipay-style gold price and simulating buy/sell orders.

## Features

- Live price ticker with simulated bid/ask movement.
- Buy and sell forms with balance, holding, and fee checks.
- Portfolio cards for cash, gold grams, market value, P/L, and average cost.
- Order history for every successful trade.

## Run

```bash
npm start
```

Open <http://localhost:4173>.

## Test

```bash
npm test
```

## Notes

This prototype uses simulated market data and paper trading only. It is not connected to Alipay APIs and must not be used for real financial orders without licensed market data, broker integration, authentication, compliance controls, and risk disclosures.
