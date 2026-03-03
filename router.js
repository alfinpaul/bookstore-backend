const express = require("express")
const { registerController, loginController, updateUserProfileController, updateAdminProfileController, getAllUsersController, googleLoginController } = require("./controller/userController")
const jwtMiddleware = require("./middlewares/jwtMiddleware")
const { addBookController, getHomeBooksController, getAllBooksController, getAllUserAddedBooksController, removeUserAddedbook, getUserBoughtBookController, viewBookController, approveBookController, makePaymentController } = require("./controller/bookController")
const multerConfig = require("./middlewares/imageMulterMiddleware")
const adminjwtMiddleware = require("./middlewares/AdminJWTMiddleware")
const router = express.Router()

//register
router.post("/register", registerController)
//login
router.post("/login", loginController)

//add Book
router.post("/add-book",jwtMiddleware,multerConfig.array("uploadImages",3), addBookController)

//get home books
router.get("/home-books",getHomeBooksController)

//get all books
router.get("/all-books", jwtMiddleware, getAllBooksController)

//get all user added books
router.get("/user-books", jwtMiddleware, getAllUserAddedBooksController)

//remove user added books
router.delete("/remove-book/:id", jwtMiddleware, removeUserAddedbook)

// get user bought book

router.get("/user-boughtbook",jwtMiddleware,getUserBoughtBookController)
//view book details
router.get("/view-book/:id",jwtMiddleware,viewBookController)

//update user profile
router.put("/update-profile",jwtMiddleware, multerConfig.single("profileImage"), updateUserProfileController)


//payment
router.post("/make-payment", jwtMiddleware, makePaymentController)

//admin
router.get("/admin-allbooks", adminjwtMiddleware, getAllBooksController)


//update book status
router.put("/admin-updatebook/:id", adminjwtMiddleware, approveBookController)

//update admin profile
router.put("/admin-updateprofile", adminjwtMiddleware, multerConfig.single("profileImage"), updateAdminProfileController)


//get all users
router.get("/admin-allusers",adminjwtMiddleware, getAllUsersController)

// google-login-path
router.post("/google-login", googleLoginController)

module.exports = router