const Joi = require('joi');


// Joi are used to validate the form at server side
module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),  // rating is required
        comment:Joi.string().required(),  // comment is also required
    }).required(),  // review object is required 
})