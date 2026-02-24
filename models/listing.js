const mongoose  = require('mongoose');
const Review = require('./review');
const Schema =  mongoose.Schema;



const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        url: String,
        filename: String,
    },
    price: Number,
    location: String,
    country: String,

    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

// this is mongo midleware that are executed when we delete
// any listing then this middleware delete all review realted to 
// this listing
listingSchema.post("findOneAndDelete", async(listing) =>{
    if(listing)
    await Review.deleteMany({_id:{$in: listing.reviews}});
})
const Listing = mongoose.model('Listing', listingSchema);

module.exports = Listing;
