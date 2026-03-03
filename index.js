// 7. import dotenv
require("dotenv").config()

// 1. import express
const express = require("express")

// import router
const router = require("./router")

// 5. import cors
const cors = require("cors")

// import connecting file
require("./connection")
//
const path = require("path")

// 2. to create server
const BookStoreServer = express()

// 6. tell server to use CORS
BookStoreServer.use(cors())

//8. parse data
BookStoreServer.use(express.json())


// tell server to use router
BookStoreServer.use(router)
// SERVE IMAGES

BookStoreServer.use("/imageUploads", express.static(path.join(__dirname, "imageUploads")))

// 3. Port
const PORT = 3000

// 4. tell server to listen
BookStoreServer.listen(PORT, () => {
  console.log(`Bookstore Server started at PORT ${PORT}, and waiting for client Request`)
})

BookStoreServer.get("/", (req, res) => {
  res.status(200).send("Bookstore Server Started and waiting for client Request")
})

BookStoreServer.post("/", (req, res) => {
  res.status(200).send("This is POST Request")
})
