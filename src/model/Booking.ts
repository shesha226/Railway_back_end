import mongoose from "mongoose";


export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export interface IBooking extends mongoose.Document{
    user: mongoose.Schema.Types.ObjectId;
    train: mongoose.Schema.Types.ObjectId;
    date: Date;
    seatNumber: string;
    status: BookingStatus;
    createdAt: Date;
    updatedAt: Date
}

const bookingSchema = new mongoose.Schema<IBooking>({
    
    user: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    train: {type: mongoose.Schema.Types.ObjectId, ref: "Train", required: true},
    date: {type: Date, required: true},
    seatNumber: {type: String, required: true},
    status: {type: String, enum: ["PENDING", "CONFIRMED", "CANCELLED"], default: "PENDING"},
}, { timestamps: true });

export default mongoose.model<IBooking>("Booking", bookingSchema);