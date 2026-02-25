import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        brand: {
            type: String,
            trim: true,
        },
        model: {
            type: String,
            trim: true,
        },
        year: {
            type: String,
            trim: true,
        },
        licensePlate: {
            type: String,
            trim: true,
        },
        vehicleType: {
            type: String,
            enum: ["Car", "Bike", "Truck", "Other"],
            default: "Car",
        },
        color: {
            type: String,
            trim: true,
        }
    },
    {
        timestamps: true,
    }
);

const Vehicle = mongoose.models.Vehicle || mongoose.model("Vehicle", vehicleSchema);
export default Vehicle;
