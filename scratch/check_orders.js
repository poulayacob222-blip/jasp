const Order = require('../backend/models/Order');

async function checkOrders() {
  try {
    const orders = await Order.findAll();
    console.log('Total Orders:', orders.length);
    orders.forEach(order => {
      console.log(`- Email: ${order.customerEmail}, Name: ${order.customerName}`);
    });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkOrders();
