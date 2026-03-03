const users = require("../models/userModel")
const jwt = require('jsonwebtoken');

// REGISTER controller
exports.registerController = async (req, res) => {
  console.log("Inside Register Controller")
  console.log(req.body)

  const { username, email, password } = req.body
  console.log(username, email, password)
  //logic
  try {

    const existingUser = await users.findOne({ email })

    if (existingUser) {
      return res.status(401).json("User already exists. Please login")
    }
    else {
      const newUser = new users({
        username: username,
        email,
        password
      })

      await newUser.save()
      res.status(200).json(newUser)
    }
  } catch (error) {
    res.status(500).json(error)
  }
}

// LOGIN controller
exports.loginController = async (req, res) => {
  console.log("Inside Login Controller")
  const { email, password } = req.body
  console.log(email, password)
  try {
    const existingUser = await users.findOne({ email })
    console.log(existingUser)
    if (existingUser) {
      if (existingUser.password == password) {
        const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtSecretKey)
        console.log(token);
        res.status(200).json({
          existingUser,
          token
        })

      } else {
        res.status(401).json("Invalid Credentials...")
      }

    } else {
      res.status(401).json("User Not Found.... Please Register")
    }
  } catch (error) {

    res.status(500).json(error)
  }
}
//update User Profile

exports.updateUserProfileController = async (req, res) => {
  console.log("inside update user profile controler");
  const { username, password, bio, profileImage } = req.body
  const userMail = req.payload
  const profileImg = req.file ? req.file.filename : profileImage
  console.log(username, password, bio, profileImage, userMail);
  try {
    const updateUser = await users.findOneAndUpdate({ email: userMail }, { username, password, profileImg, bio }, { new: true }

    )
    await updateUser.save()
    res.status(200).json(updateUser)
  } catch (error) {
    res.status(500).json(error)
  }
}

/////

//update admin Profile

exports.updateAdminProfileController = async (req, res) => {
  console.log("inside update admin profile controler");
  const { username, password, profileImage } = req.body
  const userMail = req.payload
  const profileImg = req.file ? req.file.filename : profileImage
  console.log(username, password, profileImage, userMail);
  try {
    const updateAdmin = await users.findOneAndUpdate({ email: userMail },
      { username, password, profileImg }, { new: true }

    )

    res.status(200).json(updateAdmin)
  } catch (error) {
    res.status(500).json(error)
  }

}



//get all users - admin
exports.getAllUsersController = async (req, res) => {
  console.log("inside get all user controller");
  try {
    const allUsers = await users.find({ email: { $ne: userMail } })
    res.status(200).json(allUsers)
  } catch (error) {
    res.status(500).json(error)
  }
}

// google Login
exports.googleLoginController = async (req, res) => {
  console.log(`inside google login controller`)
  const { username, password, email, profileImg } = req.body
  console.log(username, password, email, profileImg);
  try {
    const existingUser = await users.findOne({ email })
    if (existingUser) {
      const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtSecretKey)
      console.log(token);
      res.status(200).json({ existingUser, token })

    } else {
      const newUser = new users({
        username,
        email,
        password,
        profileImg
      })

      await newUser.save()
      const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtSecretKey)
      console.log(token);
      res.status(200).json({ newUser, token })

    }

  } catch (error) {
    res.status(500).json(error)

  }
}
