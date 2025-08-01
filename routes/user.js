const mongoose = require("mongoose");
const express = require("express");
const { handleCreateUser, handleAllGetUsers } = require("../controller/user");
const { isLoggedIn /*isAdmin*/ } = require("../middlewares/auth");

const userRouter = express.Router();

// creates new user
userRouter.get("/listUsers", isLoggedIn, handleAllGetUsers);
userRouter.post("/new", isLoggedIn, handleCreateUser);

module.exports = userRouter;
