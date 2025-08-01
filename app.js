const express = require("express");
const { connectToDB } = require("./connection");
const cookieParser = require('cookie-parser');
// setting up dotenv package
require("dotenv").config({
  quiet: true,
});
const homeRouter = require("./routes/index.js");
const userRouter = require("./routes/user.js");
const authRouter = require("./routes/auth.js");
const taskRouter = require("./routes/task.js");

const port = process.env.PORT;
const app = express();

// parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

// handle routes
app.use("/",homeRouter)
app.use("/user",userRouter)
app.use("/task",taskRouter)
app.use("/auth",authRouter)

app.listen(port ?? 3000, () => {
  // DB Connection
  connectToDB();
  console.log(`app running on port ${port}`);
});
