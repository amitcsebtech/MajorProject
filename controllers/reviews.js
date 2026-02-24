const Listing = require('../models/listing');
const Review = require('../models/review');

module.exports.createReview = async (req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    req.flash("success","New Review Added!");
    
    res.redirect(`/listings/${listing._id}`);
};

module.exports.destoryReview = async(req,res)=>{
    let {id,reviewId} = req.params;
    // this will pull the review id from reviews array
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});  
    // this will remove the review from review database
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted!");
    res.redirect(`/listings/${id}`);

};