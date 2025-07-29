const mongoose = require('mongoose');

const RestaurantStatusSchema = new mongoose.Schema({
    isClosed: { type: Boolean, required: true, default: false },
    closureReason: { type: String, default: "" }
}, { timestamps: true });

// Singleton-Muster erzwingen
RestaurantStatusSchema.statics.getStatus = async function () {
    return this.findOneAndUpdate(
        {},
        { $setOnInsert: { isClosed: false, closureReason: "" } },
        { upsert: true, new: true }
    );
};

const RestaurantStatus = mongoose.model('RestaurantStatus', RestaurantStatusSchema);
module.exports = RestaurantStatus;