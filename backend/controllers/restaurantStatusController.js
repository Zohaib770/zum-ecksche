const RestaurantStatus = require('../models/restaurantStatusModel');

const getStatus = async (req, res) => {
    try {
        const status = await RestaurantStatus.getStatus();
        res.json({
            isClosed: status.isClosed,
            closureReason: status.closureReason
        });
    } catch (error) {
        res.status(500).json({
            error: "Fehler beim Abrufen des Status"
        });
    }
};

const updateStatus = async (req, res) => {
    try {
        const { isClosed, closureReason } = req.body;

        const updated = await RestaurantStatus.findOneAndUpdate(
            {},
            { isClosed, closureReason },
            { new: true }
        );

        res.json({
            success: true,
            isClosed: updated.isClosed,
            closureReason: updated.closureReason
        });
    } catch (error) {
        res.status(400).json({
            error: "Update fehlgeschlagen"
        });
    }
};

module.exports = {
    getStatus,
    updateStatus
};