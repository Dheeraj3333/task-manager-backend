const userModel = require("../model/user.js");
const jwt = require("jsonwebtoken");

// login handler
async function handleLogin(req, res) {
  try {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username: username });

    // check for user existence in DB
    if (!user) {
     return res.json({ message: "No user found with this username" });
    }
    //   check for password
    if (password !== user.password) {
      return res.json({ message: "Password didn't match" });
    }

    //   creating token
    const token = jwt.sign(
      {
        username: username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    // setting token to response headers
    // no return statement because res.cookie doesn't end the request-response cycle
    res.cookie("token", token, {
      httpOnly: true,
    });

    res.json({ mesasge: "Login Success", token: token });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
}

function handleLogout(req, res) {
  try {
    res.clearCookie("token");
    res.json({ message: "Logged out Successfully !" });
  } catch (error) {
    console.log(error);
    res.status(500).json({error:error.mesasge})
  }
}

module.exports = {
  handleLogin,
  handleLogout,
};
