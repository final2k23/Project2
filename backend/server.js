const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/menu", require("./routes/menuRoutes"));
app.use("/attendance", require("./routes/attendanceRoutes"));
app.use("/expense", require("./routes/expenseRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
