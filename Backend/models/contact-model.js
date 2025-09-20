import mongoose from "mongoose";

// Destructure Schema and model
const { Schema, model } = mongoose;

// Create contact schema
const contactSchema = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    minlength: 3,
    maxlength: 255,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
  },
  message: {
    type: String,
    required: [true, "Message is required"],
    trim: true,
    minlength: 10,
    maxlength: 2000,
  },
}, { timestamps: true }); // createdAt, updatedAt automatically add honge

// Create model
const Contact = model("Contact", contactSchema);

export default Contact;
