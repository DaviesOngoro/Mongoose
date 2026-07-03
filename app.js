// Load environment variables from the .env file
require("dotenv").config();

// Import Mongoose
const mongoose = require("mongoose");

// Import the Person model
const Person = require("./models/Person");

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI);

// Run code after a successful connection
mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB Atlas!");

  /*
   * TASK 1: Create and Save One Person
  */

  /*
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["Pizza", "Burger"],
  });

  person
    .save()
    .then((data) => {
      console.log("Person saved successfully!");
      console.log(data);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 2: Create Many Records
  */

  /*
  const arrayOfPeople = [
    {
      name: "John Doe",
      age: 25,
      favoriteFoods: ["Pizza", "Burger"],
    },
    {
      name: "Mary",
      age: 30,
      favoriteFoods: ["Burritos", "Rice"],
    },
    {
      name: "James",
      age: 22,
      favoriteFoods: ["Hamburger", "Fries"],
    },
  ];

  Person.create(arrayOfPeople)
    .then((data) => {
      console.log("People added successfully!");
      console.log(data);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 3: Find All People Named "John Doe"
   */

  /*
  Person.find({ name: "John Doe" })
    .then((data) => {
      console.log(data);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 4: Find One Person by Favorite Food
   */

  /*
  Person.findOne({ favoriteFoods: "Burritos" })
    .then((data) => {
      console.log(data);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 5: Find One Person by ID
   */

  /*
  const personId = "6a47f91331a4df476bec5225";

  Person.findById(personId)
    .then((data) => {
      console.log(data);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 6: Find, Edit and Save
   */

  /*
  const personId = "6a47f91331a4df476bec5225";

  Person.findById(personId)
    .then((person) => {
      person.favoriteFoods.push("hamburger");
      return person.save();
    })
    .then((updatedPerson) => {
      console.log(updatedPerson);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 7: Find One and Update
  */

  /*
  const personName = "John Doe";

  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }
  )
    .then((updatedPerson) => {
      console.log(updatedPerson);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 8: Delete One Person by ID
   */

  /*
  const personId = "6a47f91331a4df476bec5225";

  Person.findByIdAndDelete(personId)
    .then((deletedPerson) => {
      console.log(deletedPerson);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /**
   * TASK 9: Delete All People Named "Mary"
   **/

  /*
  Person.deleteMany({ name: "Mary" })
    .then((result) => {
      console.log(result);
      mongoose.connection.close();
    })
    .catch((err) => console.error(err));
  */

  /*
   * TASK 10: Chain Search Query Helpers
   */

  Person.find({ favoriteFoods: "Burritos" })
    .sort({ name: 1 })      // Sort by name (ascending)
    .limit(2)               // Return only 2 documents
    .select("-age")         // Exclude the age field
    .exec()
    .then((data) => {
      console.log("Query Results:");
      console.log(data);

      mongoose.connection.close();
    })
    .catch((err) => {
      console.error(err);
    });

});

// Handle connection errors
mongoose.connection.on("error", (err) => {
  console.error("Connection error:", err);
});