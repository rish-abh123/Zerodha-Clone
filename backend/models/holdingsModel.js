const {model} = require("mongoose");
const {HoldingsSchema} = require("../schemas/holdingsSchema");

const HoldingsModel = model("holdings",HoldingsSchema);
module.exports = {HoldingsModel};