const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");

const listingSchema = new Schema({
    title: {
        type: String,
        require: true
    },
    description: String,
    image: {
        filename: {
            type: String,
        },
        url: {
            type: String,
            default: "https://tse1.mm.bing.net/th/id/OIP.cM7nac_VqMgQMD7NOpxoDAHaE8?pid=Api",
            set: (v) => v === "" ? "https://tse1.mm.bing.net/th/id/OIP.cM7nac_VqMgQMD7NOpxoDAHaE8?pid=Api" : v
        }
    },
    price: Number,
    location: String,
    country: String,

    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        }
    ]
});

listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}})
    }
})

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
