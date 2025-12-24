const mongoose = require("mongoose");

const formDataSchema = new mongoose.Schema({  

  make: { type: String, required: true },
 model: { type: String, required: true },
  price: { type: String, required: true },
  date: { type: String, required: true }
});





