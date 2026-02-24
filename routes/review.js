const express = require('express');
// router are used to clean the app.js file
// to keep our backend code clean, organized, and scalable
const router = express.Router({mergeParams: true}); 
const wrapAsync = require('../utils/wrapAsync.js');
const {isLoggedIn,validateReview,isReviewAuthor} = require('../middleware.js');
const reviewController = require('../controllers/reviews.js');




// this route is handle the review data 
// it is used to add a review in post

router.post("/" ,isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

// this route is used to delete the review
router.delete('/:reviewId',isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destoryReview));

module.exports = router;