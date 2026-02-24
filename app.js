if(process.env.NODE_ENV != "production"){
require('dotenv').config();
}

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/ExpressError.js');

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
// multer are used to upload the file
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// use ejs-locals for all ejs templates:
app.engine('ejs', ejsMate); // using ejs-mate for layout support
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true}));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public'))); // serve static files from public directory

const dbUrl = process.env.ATLASDB_URL;

const store = MongoStore.create({
    mongoUrl: dbUrl,
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error, in mongo store ", err);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now() + 7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    }
};

app.get('/',(req,res)=>{
    res.redirect('/listings');
});

app.use(session(sessionOptions));
app.use(flash()); // use this thing before route
app.use(passport.initialize());
// it is used to identify the user
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    // ensure flashes are always arrays to avoid template errors
    res.locals.success = req.flash("success") || [];
    res.locals.error = req.flash("error") || [];
    res.locals.currUser = req.user;
    next();
})



app.use("/listings",listingRouter);  // "/listings" are the starting link for listings route
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);




async function main(){
    await mongoose.connect(dbUrl);
}
main()
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err);
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});


// if any route not handle req then this middleware handle the all route 
app.use((req, res, next) => {
    console.log("404 - Bad URL hit:", req.originalUrl);
    next(new ExpressError(404, "Page Not Found!"));
});


app.use((err,req,res,next)=>{
    let {status = 500, message = "Something went wrong"} = err;
    // log the full error stack for debugging
    console.error(err && err.stack ? err.stack : err);
    res.status(status).render('error',{message});
//    res.status(status).send(message);
});