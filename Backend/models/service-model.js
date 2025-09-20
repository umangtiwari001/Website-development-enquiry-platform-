import mongoose from "mongoose";


const serviceSchema = new mongoose.Schema({
  service: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: String, required: true }, 
  provider: { type: String, required:true},
});

// Service Model
const Service = mongoose.model("Service", serviceSchema,"services");

export default Service;



