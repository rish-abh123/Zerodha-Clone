const {model} = require("mongoose");
const {OrdersSchema} = require("../schemas/ordersSchema");

const OrdersModel =  model("orders",OrdersSchema);
module.exports = {OrdersModel};

