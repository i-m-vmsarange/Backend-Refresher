require("dotenv").config();
const connectToDb = require("./src/config/database.js");

const app = require("./src/app.js");

app.listen(3000, (req, res) => {
  console.log("Server is running on port no. 3000!!!");
});

connectToDb();
