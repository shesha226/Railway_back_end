import mongoose, { Schema, Document } from "mongoose";

export interface ITrain extends mongoose. Document {
     trainNumber: string;
  name: string;
  from: string;
  to: string;
  availableSeats: number;
  departureTime: string;
  arrivalTime: string;
}

const trainSchema = new Schema<ITrain>({
      trainNumber: { type: String, required: true },
  name: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
availableSeats: { type: Number, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },  
},{
    timestamps: true,
})

export default mongoose.model<ITrain>("Train", trainSchema);