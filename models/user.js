const mongoose  = require('mongoose');
const Schema =  mongoose.Schema;
// to intereact with mongo db
const passportLocalMongoose = require("passport-local-mongoose").default;


// passport-local-mongoose will added the username and password feild
const userSchema = new Schema({
    email:{
        type: String,
        required: true
    }
});

userSchema.plugin(passportLocalMongoose);



module.exports = mongoose.model('User',userSchema);