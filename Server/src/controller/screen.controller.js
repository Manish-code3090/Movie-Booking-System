import Screen from "../models/screen.model.js";
import Theatre from "../models/theatermodel.js";
import asyncHandler from "../util/asyncHandler.util.js";
import apiError from "../util/error.util.js";
import ApiResponse from "../util/apiResponce.util.js";


export const CreateScreen = asyncHandler(async (req, res) => {
    const payload = req.body;
    const user = req.user;

    if (!payload.theatreId || !payload.name || !payload.seatLayout)
        throw new apiError("Required fields are not provided", 400);
    const theater = await Theatre.findById(payload.theatreId);
    if (!theater)
        throw new apiError("Theater not found", 404);
    if (theater.owner.toString() !== user.id.toString() &&
        user.role !== "ADMIN")
        throw new apiError("You are not authorized to create screen", 403);
    const totalSeats = payload.seatLayout.reduce(
        (total, row) => total + row.seats.length,
        0
    );

    const newScreen = new Screen({
        theatreId: payload.theatreId,
        name: payload.name,
        totalSeats,
        seatLayout: payload.seatLayout,
    });

    const screen = await newScreen.save();

    return res.status(201).json(
        new ApiResponse(201, screen, "Screen created successfully")
    );
});

export const getScreenOfTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.theaterId;
  const screens = await Screen.find(theaterId);
  if (!screens) return new apiError("unable to find any screen", 500);
  console.log(screens)
 return res.json(new ApiResponse(200, screens, "screens found suscessfully"));
});
