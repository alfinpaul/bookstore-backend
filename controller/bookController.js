const books = require("../models/bookModel");
const stripe = require('stripe')('sk_test_51T5fwWF4SD5zeh2KNjdRdIBObLZjJUmA2Tc6oXc1vb1jIw0bxu4QuW3AsIZ7JQdTLDqQLqlaSlndc2O0n5ehujwP00RiciHB0a')

exports.addBookController = async (req, res) => {
    console.log("Inside Add book Controller");

    // console.log(req.body);
    // console.log(req.files);

    const { title, author, noofpages, imageURL, price, discountPrice,
        abstract, publisher, language, isbn, category } = req.body

    console.log(title, author, noofpages, imageURL, price, discountPrice,
        abstract, publisher, language, isbn, category);


    /**** */
    const uploadImages = req.files
    console.log(uploadImages);

    var uploadImg = []

    req.files.map(item => uploadImg.push(item.filename))

    console.log(uploadImg);

    const userMail = req.payload

    try {
        console.log("try logic")
        const existingBook = await books.findOne({ title, userMail })
        console.log(existingBook);

        if (existingBook) {

            res.status(401).json("You have already added this book!!!")

        }
        else {

            const newBook = new books({

                title,
                author,
                noofpages,
                imageURL,
                price,
                discountPrice,
                abstract,
                publisher,
                language,
                isbn,
                category,
                uploadImages: uploadImg,
                userMail

            })

            await newBook.save()

            res.status(200).json(newBook)

        }

    }
    catch (error) {

        res.status(500).json(error)

    }

}
//get home books
exports.getHomeBooksController =async (req,res)=>{
    console.log("inside get home books controller");
    try
    {
        const homeBooks =await books.find().sort({_id : -1}).limit(4)
        res.status(200).json(homeBooks)
    }catch(error)
    {
        res.status(500).json(error)
    }
}

//get all book fpr logged user
exports.getAllBooksController = async (req, res) => {
    console.log("inside All Books controller");
    const searchKey = req.query.search || "";
    console.log(req.query.search);
    
    try
    {
        const allBooks =await books.find({title: {$regex: searchKey, $options: "i" }})
        res.status(200).json(allBooks)
    }catch(error)
    {
        res.status(500).json(error)
    }
}

//get all user added books
exports.getAllUserAddedBooksController = async (req, res)=>{
    console.log("inside Get All user added Books controller");
    const userMail = req.payload
    try
    {
        const allUserBooks = await books.find({ userMail })
        res.status(200).json(allUserBooks)
    }catch(error)
    {
        res.status(500).json(error)
    }
}
// remove user added books
exports.removeUserAddedbook = async (req, res)=>{
    console.log("Inside Remove User Book");
    console.log(req.params);
    const{id} =req.params
    try{
        const removebook = await books.findByIdAndDelete({_id : id })
        res.status(200).json(`Book deleted`)
    }
    catch(error)
    {
        res.status(500).json(error)
    }
}
//get user brought book
exports.getUserBoughtBookController = async (req, res) =>{
    console.log("Inside get user bought book");
    const userMail = req.payload
    try{
        const userBoughtBook = await books.find({boughtby : userMail })
        res.status(200).json(userBoughtBook)
    }catch (error)  {
        res.status(500).json(error)
    }
}


//view Book
// view book
exports.viewBookController = async (req, res) => {
    console.log("Inside view book controller");
    const { id } = req.params
    try {
        const bookDetails = await books.findById({ _id: id })
        res.status(200).json(bookDetails)
    } catch (error) {
        res.status(500).json(error)
    }
}


//---------admin---------------
// approve book
exports.approveBookController = async (req, res) => {
  console.log("Inside Approve Book Controller");

  const { id } = req.params;

  try {
    const updateBook = await books.findByIdAndUpdate(
      { _id: id },
      { status: "approved" },
      { new: true }
    );

    res.status(200).json(updateBook);
  } catch (error) {
    res.status(500).json(error);
  }
}


//payment user side
exports.makePaymentController = async (req, res) => {
  console.log("Inside Make Payment Controller");

  const {
    _id,
    title,
    author,
    noOfPages,
    imageURL,
    price,
    discountPrice,
    abstract,
    publisher,
    language,
    isbn,
    category,
    userMail,
    uploadImages
  } = req.body;

  const email = req.payload;
  console.log(email);

  try {

    const updateBookDetails = await books.findByIdAndUpdate(
      { _id },
      { status: "sold", boughtBy: email },
      { new: true }
    );
 

    const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: title,
            description: `${author} | ${publisher}`,
              metadata: {
              title,
              author,
              noOfPages,
              imageURL,
              price,
              discountPrice,
              abstract,
              publisher,
              language,
              isbn,
              category,
              userMail,
              status: "sold",
              boughtBy: email
            }
          },
          unit_amount: Math.round(discountPrice * 100)
        },
        quantity: 1
      }
    ];

    // stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      success_url: "http://localhost:5173/payment-success",
      cancel_url: "http://localhost:5173/payment-error",
      line_items,
      mode: "payment",
    });

    console.log("session", session);

    res.status(200).json({ checkoutSessionURL: session.url });

  } catch (error) {
    res.status(500).json(error);
  }
}
