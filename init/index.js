const mongoose =  require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

const mongoUrl = 'mongodb://127.0.0.1:27017/roomFinder';

async function main(){
    await mongoose.connect(mongoUrl);
}

main()
.then(()=>{
    console.log("Connected to MongoDb");
})
.catch((err)=>{
    console.log(err);
});

const init = async () =>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj,owner:'698b7a1cbd1192e20c643d1b'}));
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data");
};

init();
