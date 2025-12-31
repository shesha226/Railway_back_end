import Review, { IReview } from "../model/Review";
import ApiError from "../utils/ApiError";

/* GET ALL REVIEWS */
export const getAllReviews = async (): Promise<IReview[]> => {
    return Review.find().populate("trainId", "name number"); // populate train info
};
export const getReviewById = async (id: string): Promise<IReview> => {
    const review = await Review.findById(id).populate("trainId", "name number");
    if (!review) throw new ApiError(404, "Review not found");
    return review;
};


/* ADD REVIEW */
export const addReview = async (data: Partial<IReview>): Promise<IReview> => {
    if (!data.trainId || !data.userName || data.rating === undefined || !data.Comment) {
        throw new ApiError(400, "All fields are required");
    }

    const review = new Review({
        trainId: data.trainId,
        userName: data.userName,
        rating: data.rating,
        Comment: data.Comment
    });

    return review.save();
};

/* UPDATE REVIEW */
export const updateReview = async (id: string, data: Partial<IReview>): Promise<IReview> => {
    const review = await Review.findById(id);
    if (!review) throw new ApiError(404, "Review not found");

    review.userName = data.userName || review.userName;
    review.rating = data.rating ?? review.rating; // allow rating = 0
    review.Comment = data.Comment || review.Comment;

    return review.save();
};

/* DELETE REVIEW */
export const deleteReview = async (id: string): Promise<IReview> => {
    const review = await Review.findByIdAndDelete(id);
    if (!review) throw new ApiError(404, "Review not found");
    return review;
};
