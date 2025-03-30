require('dotenv').config();
const Alpaca = require('@alpacahq/alpaca-trade-api');

const alpaca = new Alpaca({
    keyId: process.env.APCA_API_KEY_ID,
    secretKey: process.env.APCA_API_SECRET_KEY,
    paper: true 
});

alpaca.getAccount().then((account) => {
    console.log(`Account: ${account.account_number} Logged In`);
}).catch(err => {
    console.log(err)
});

async function createOrders() {
    try {
        // Submit a market order to buy 1 share of Apple at market price
        await alpaca.createOrder({
            symbol: "AAPL",
            qty: 1,
            side: "buy",
            type: "market",
            time_in_force: "day",
        })
        console.log('AAPL Buy order test done');
        // Submit a limit order to attempt to sell 1 share of AMD at a
        // particular price ($20.50) when the market opens
        await alpaca.createOrder({
            symbol: "AMD",
            qty: 1,
            side: "sell",
            type: "limit",
            time_in_force: "opg",
            limit_price: 20.5,
        })
        console.log('AMD Sell order test done');
    } catch (error) {
        console.error('Error creating orders:', error);
        throw error;
    }
}
// gets some of the current orders
async function getAllOrders() {
    try {
        const orders = await alpaca.getOrders({
            status: 'open', // Get all open orders
        });
        // Map to extract only the desired fields
        const simplifiedOrders = orders.map(order => ({
            orderId: order.id,
            stockName: order.symbol,
            quantity: order.qty,
            action: order.side
        }));
        console.log('All Orders:', simplifiedOrders);
        return orders;
    } catch (error) {
        console.error('Error getting orders:', error);
        throw error;
    }
}
// cancels/deletes all open orders
async function cancelOpenOrders() {
    try {
      // Get all open orders
      const openOrders = await alpaca.getOrders({ status: 'open' });
  
      // If there are open orders, cancel each one
      if (openOrders.length > 0) {
        console.log(`Found ${openOrders.length} open order(s). Attempting to cancel them...`);
        for (let order of openOrders) {
          await alpaca.cancelOrder(order.id);
          console.log(`Cancelled order: ${order.id}`);
        }
      } else {
        console.log('No open orders to cancel.');
      }
    } catch (err) {
      console.error('Error fetching or canceling open orders:', err);
    }
}

async function run() {
    //creates test orders
    await createOrders();
    // gets some of the current orders
    await getAllOrders();
    // Run the function to cancel open orders
    await cancelOpenOrders();
}

run();
