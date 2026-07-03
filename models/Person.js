// Import mongoose
const mongoose = require("mongoose");

// Create the Person schema
const personSchema = new mongoose.Schema({
  // Person's name 
  name: {
    type: String,
    required: true,
  },

  // Person's age
  age: {
    type: Number,
  },

  // Array of favorite foods
  favoriteFoods: {
    type: [String],
  },
});

// Create the Person model
const Person = mongoose.model("Person", personSchema);

// Export the model
module.exports = Person;