;
import Booking, { IBooking } from "../model/Booking";
import Train from "../model/Train";
import ApiError from "../utils/ApiError";




interface BookingData {
    train: string;
    seatNumber: number;
    sheduleIndex: number;
    
    user: string;
}



export const getAllBookings = async():Promise<IBooking[]> => {
  return Booking.find().populate("user", "name email").populate("train", "name number source destination");
}

export const getUserById = async(id:string):Promise<IBooking[]> => {
    const booking = await Booking.findById(id).populate("user", "name email").populate("train", "name number source destination");
    if (!booking) {
        throw new ApiError(404, "Booking not found");
    }
    return [booking];
}
 
// booking.service.ts


export const addBooking = async(data: Partial<IBooking>): Promise<IBooking> => {
    if (!data.user) throw new ApiError(400, "User is required");
    if (!data.train) throw new ApiError(400, "Train is required");
    if (!data.date) throw new ApiError(400, "Date is required");
    if (!data.seatNumber) throw new ApiError(400, "Seat number is required");

    const train = await Train.findById(data.train);
    if (!train) throw new ApiError(404, "Train not found");

    const bookingDate = new Date(data.date); // Convert safely

    const existingBooking = await Booking.findOne({
        train: data.train,
        date: bookingDate,
        seatNumber: data.seatNumber,
        status: { $in: ["PENDING","CONFIRMED"] }
    });
    if (existingBooking) throw new ApiError(400, "Seat already booked");

    const booking = new Booking({
        user: data.user,
        train: data.train,
        date: bookingDate,
        seatNumber: data.seatNumber,
        status: "PENDING"
    });

    return booking.save();
};


export const updateBooking = async (id: string, data: Partial<IBooking>): Promise<IBooking> => {
    const booking = await Booking.findById(id);
    if (!booking) {
        throw new ApiError(404, "Booking not found");
    }

    // Check for seat/date/train changes
    if ((data.seatNumber && data.seatNumber !== booking.seatNumber)
        || (data.status && data.status !== booking.status)
        || (data.date && data.date.getTime() !== booking.date.getTime())
        || (data.train && data.train.toString() !== booking.train.toString())
    ) {
        const trainId = data.train || booking.train;
        const date = data.date || booking.date;
        const seatNumber = data.seatNumber || booking.seatNumber;

        const existingBooking = await Booking.findOne({
            train: trainId,
            date: date,
            seatNumber: seatNumber,
            status: { $in: ["PENDING","CONFIRMED"] },
            _id: { $ne: booking._id }
        });

        if (existingBooking) throw new ApiError(400, "Seat already booked for this train and date");
    }

    booking.user = data.user || booking.user;
    booking.train = data.train || booking.train;
    booking.date = data.date || booking.date;
    booking.seatNumber = data.seatNumber || booking.seatNumber;
    booking.status = data.status || booking.status;

    return booking.save();
};

export const deleteBooking = async (id: string): Promise<IBooking> => {
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) throw new ApiError(404, "Booking not found");
    return booking;
};

