const SettingSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phoneNumber: { type: String, default: "" },
    address: { type: String, default: "" },
    openingHours: { type: String, default: "" },

    isClosed: { type: Boolean, required: true, default: false },
    closureReason: { type: String, default: "" },

    deliveryAreas: { type: String, default: "" }

}, { timestamps: true });

