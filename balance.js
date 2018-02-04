"use strict";

const ccxt     = require ('ccxt')
    , settings = require ('./credentials.json')
const asTable   = require ('as-table').configure ({ maxTotalWidth: 25, delimiter: ' | ' })
const log       = require ('ololog').configure ({ locate: false })

require ('ansicolor').nice

let sleep = (ms) => new Promise (resolve => setTimeout (resolve, ms))

const enableRateLimit = true

async function connect () {

    const ids = ccxt.exchanges.filter (id => id in settings)

    const exchanges = ccxt.indexBy (await Promise.all (ids.map (async id => {

        // instantiate the exchange
        let exchange = new ccxt[id] (ccxt.extend ({ enableRateLimit }, settings[id]))

        // load markets
        await exchange.loadMarkets ()

        // check the balance
        if (exchange.apiKey) {
            let balance = await exchange.fetchBalance ()
            console.log (exchange.id, balance['free'])
        }

        return exchange
    })), 'id')

    // when all of them are ready, do your other things
    console.log ('Loaded exchanges:', Object.keys (exchanges).join (', '))
}



async function balance () {
    try {
        // connect to exchanges
        connect ()

        // bittrex
        let bittrexBalance = await bittrex.fetchBalance ()
        console.log (bittrex.name.blue, 'balance', bittrexBalance )
        //binance
        let binanceBalance = await binance.fetchBalance ()
        console.log (binance.name.yellow, 'balance', binanceBalance )
        //bitfinex
        let bitfinexBalance = await bitfinex.fetchBalance ()
        console.log (bitfinex.name.green, 'balance', bitfinexBalance )


    } catch (e) {

        if (e instanceof ccxt.DDoSProtection || e.message.includes ('ECONNRESET')) {
            log.bright.yellow ('[DDoS Protection] ' + e.message)
        } else if (e instanceof ccxt.RequestTimeout) {
            log.bright.yellow ('[Request Timeout] ' + e.message)
        } else if (e instanceof ccxt.AuthenticationError) {
            log.bright.yellow ('[Authentication Error] ' + e.message)
        } else if (e instanceof ccxt.ExchangeNotAvailable) {
            log.bright.yellow ('[Exchange Not Available Error] ' + e.message)
        } else if (e instanceof ccxt.ExchangeError) {
            log.bright.yellow ('[Exchange Error] ' + e.message)
        } else if (e instanceof ccxt.NetworkError) {
            log.bright.yellow ('[Network Error] ' + e.message)
        } else {
            throw e;
        }
    }

}


balance ()
