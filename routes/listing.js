const express = require('express');
// router are used to clean the app.js file
// to keep our backend code clean, organized, and scalable
const router = express.Router(); 
const wrapAsync = require('../utils/wrapAsync.js');
const {isLoggedIn,isOwner} = require("../middleware.js");
const listingController = require('../controllers/listings.js');
const multer  = require('multer')
const {storage} = require('../cloudConfig.js');
const upload = multer({storage});



// index route to render the listings page
router.get('/',wrapAsync(listingController.index));

// create route to render the form for creating a new listing
router.get('/new',isLoggedIn,listingController.renderNewForm);

// create route to handle the form submission for creating a new listing
router.post('/', isLoggedIn,upload.single('image'),wrapAsync(listingController.createListing));


//show route to render a specific listing
router.get('/:id',wrapAsync(listingController.showListing));

// edit route to render the form for editing a specific listing
router.get('/:id/edit',isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));


// update route to handle the form submission for editing a specific listing
router.put('/:id' ,isLoggedIn,isOwner,upload.single('image'),wrapAsync(listingController.updateListing));

// delete route to handle the deletion of a specific listing
router.delete('/:id',isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));

module.exports = router;