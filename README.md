# Rebalance

> Inter-exchange wallet rebalancer that checks BTC/USD balances across exchanges and moves funds to keep target allocations. Node.js · CCXT.

<p>
<img src="https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
</p>

A small CLI that reads balances across several exchanges through [CCXT](https://github.com/ccxt/ccxt) and works out the transfers needed to bring each venue back to its target BTC/USD allocation.

## How it works

- `balance.js` runs a single recursive loop that fetches balances, compares them to targets and plans or executes transfers.
- Credentials come from a local `credentials.json`, which is never committed. See `credentials-example.json`.

## Stack

Node.js

## Running locally

```bash
npm install
cp credentials-example.json credentials.json   # add your own keys
node balance.js
```

## Credits

Built by me, 2018.

---
<sub>Part of <a href="https://github.com/warbuxx87">Ryan Breen's</a> work · <a href="https://www.linkedin.com/in/breen-ryan/">LinkedIn</a></sub>
