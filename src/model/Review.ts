import { Comment } from './../../node_modules/acorn/dist/acorn.d';
import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document{
    trainId: mongoose.Schema.Types.ObjectId;
    userName: string;
    rating: number;
    Comment: string;
    
}

const ReviewSchema: Schema = new Schema<IReview>({
    trainId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Train",
        required: true,
    },
    userName: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        required: true,
    },
    Comment: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

export default mongoose.model<IReview>('Review',ReviewSchema)