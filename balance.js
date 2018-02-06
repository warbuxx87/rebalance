"use strict";
var api = require('etherscan-api').init('H71M9JNYQTQE1WW7AZFTHDCP7GSGVXUYAF');
const ccxt = require('ccxt'),
  settings = require('./credentials.json')
const asTable = require('as-table').configure({
  maxTotalWidth: 25,
  delimiter: ' | '
})
const log = require('ololog').configure({
  locate: false
})

require('ansicolor').nice

let sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const enableRateLimit = true

async function connect() {

  try {

    const ids = ccxt.exchanges.filter(id => id in settings)

    const exchanges = ccxt.indexBy(await Promise.all(ids.map(async id => {

      // instantiate the exchange
      let exchange = new ccxt[id](ccxt.extend({
        enableRateLimit
      }, settings[id]))

      // load markets
      await exchange.loadMarkets()

      // check the balance
      //if (exchange.apiKey) {
      //  let balance = await exchange.fetchBalance()
        //console.log(exchange.id, balance['free'])
    //  }

      return exchange
    })), 'id')

    // when all of them are ready, do your other things
    console.log('Loaded exchanges:', Object.keys(exchanges).join(', '))


    let bitfinex = await exchanges.bitfinex.fetchBalance();
    log.bright.green('Bitfinex : ', bitfinex['free'].BTC, ' BTC | $', bitfinex['free'].USD, ' USD');

    let bittrex = await exchanges.bittrex.fetchBalance();
    log.bright.blue('Bittrex : ', bittrex['free'].BTC, ' BTC | $', bittrex['free'].USDT, ' USDT');

    let binance = await exchanges.binance.fetchBalance();
    log.bright.yellow('Binance : ', binance['free'].BTC, ' BTC | $', binance['free'].USDT, ' USDT');

    let quadriga = await exchanges.quadrigacx.fetchBalance();
    log.bright.red('QuadrigaCX : ', quadriga['free'].BTC, ' BTC | $', quadriga['free'].USD, ' USD');

  } catch (e) {

    if (e instanceof ccxt.DDoSProtection || e.message.includes('ECONNRESET')) {
      log.bright.red('[DDoS Protection] ' + e.message)
    } else if (e instanceof ccxt.RequestTimeout) {
      log.bright.blue('[Request Timeout] ' + e.message)
    } else if (e instanceof ccxt.AuthenticationError) {
      log.bright.red('[Authentication Error] ' + e.message)
    } else if (e instanceof ccxt.ExchangeNotAvailable) {
      log.bright.yellow('[Exchange Not Available Error] ' + e.message)
    } else if (e instanceof ccxt.ExchangeError) {
      log.bright.yellow('[Exchange Error] ' + e.message)
    } else if (e instanceof ccxt.NetworkError) {
      log.bright.red('[Network Error] ' + e.message)
    } else {
      throw e;
    }
  }
}

//connect to all exchanges
connect()


// // check wallet balance on ethereum
// function ethBalance (wallet){
//   var balance = api.account.balance(wallet);
//   balance.then(function(balanceData){
//     var result;
//     result = parseFloat(balanceData.result);
//     result = result * .000000000000000001;
//     console.log('Wallet Balance: ', result.toFixed(2), ' ETH');
//   });
//
// }
//
// //set wallet Address
// var wallet1 = '0x86587327a9dbea6ef2d4fbc142be241801b858b2';
//
// //check wallet balance
// ethBalance(wallet1);
//
// var gas = api.proxy.eth_gasPrice();
//
// gas.then(function(gasPrice){
//   var result;
//   result = gasPrice.result;
//   console.log('Ether Gas Price: ', result);
// });
