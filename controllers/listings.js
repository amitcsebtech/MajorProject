const Listing = require('../models/listing');

module.exports.index = async (req, res) =>{
   let allListings =  await Listing.find({});
   res.render('listings/index', {allListings});
}

module.exports.renderNewForm = (req,res)=>{
    res.render('listings/new');
}
module.exports.showListing = async (req, res) =>{
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews",populate:{path:"author"},}).populate("owner");
    if(!listing){
        req.flash("error","Listing You requested for does not exist!");
        res.redirect("/listings");
        return ;
    }
    res.render('listings/show', {listing});
}

module.exports.createListing = async (req, res,next) =>{
    let url = req.file.path;
    let filename = req.file.filename;
    const {title, description, image, price, location, country} = req.body;
    const newListing = new Listing({
        owner:req.user._id,
        title: title,
        description: description,
         image: {
            filename: filename, 
            url: url
        },
        price: price,
        location: location,
        country: country
    })
    await newListing.save();
    req.flash("success","New Listing Created!");
    res.redirect('/listings');
    
    
}

module.exports.renderEditForm = async (req, res) =>{
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing You requested for does not exist!");
        res.redirect("/listings");
        return ;
    }
    res.render('listings/edit', {listing});
}

module.exports.updateListing =  async (req, res) =>{
    const {id} =  req.params;
    const {title, description, price, location, country} = req.body;
    const updatedListing = await Listing.findByIdAndUpdate(id, {
        title: title,
        description: description,
        price: price,
        location: location,
        country: country
    });
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        updatedListing.image = {url,filename};
        await updatedListing.save();
    }
    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res) =>{
    const {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted!");
    res.redirect('/listings');
}