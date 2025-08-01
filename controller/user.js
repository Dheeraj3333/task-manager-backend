const mongoose = require("mongoose");
const userModel = require("../model/user.js");


// create user
async function handleCreateUser(req, res) {
  try {
    const { username, password, role } = req.body;
    if (!username || !password || !role) {
     return res.send("please enter all the details");
    }

    const newUser = await userModel.create({
      username,
      password,
      role,
    });

   return res.json(newUser);
  } catch (error) {
    console.log(error)
   return res.status(500).json({error:error.message});
  }
}

// all users
async function handleAllGetUsers(req, res) {
  try {
    const users = await userModel.find();

    return res.json(users);
  } catch (e) {
    console.log(e,'==========>e')
    res.status(500).json({error:e.message});
  }
}

module.exports = {
  handleCreateUser,
  handleAllGetUsers,
};
