import Theatre from "../models/theatermodel.js";
import User from "../models/usermodel.js";
import asyncHandler from "../util/asyncHandler.util.js";
import apiError from "../util/error.util.js";
import ApiResponse from "../util/apiResponce.util.js";

// general controllers for theater
const getAllTheaters = asyncHandler(async (req, res) => {
  const theaters = await Theatre.find().populate("city").populate("owner");
  res.json(theaters);
});

const getOwnerTheaters = asyncHandler(async (req, res) => {
  const ownerId = req.user.id;
  const theaters = await Theatre.find({ owner: ownerId });
  res.json(theaters);
});

const getTheaterById = asyncHandler(async (req, res) => {
  const theaterID = req.params.id;
  const ownerID = req.user.id;
  const theater = await Theatre.findById(theaterID)
    .populate("owner", "username email");
    //  console.log(ownerID)
    //  console.log(theater)
     if(theater.owner._id != ownerID && req.user.role !="ADMIN")throw new apiError("Owner not matched", 400);
  if (!theater) {
    throw new apiError("Theater not found", 404);
  }
  return res.status(200).json(
    new ApiResponse(200, theater, "Theater fetched successfully")
  );
});

//user request to create theater
const createTheater = asyncHandler(async (req, res) => {
  const { name, address, city, location } = req.body;
  if (!name || !address || !city || !location)
    throw new apiError("Missing required fields", 400);
if(req.user.role !== "THEATRE_OWNER") {
    throw new apiError("Only theater owners can create theaters", 403);
  }
  const owner = req.user.id; // Assuming you have user authentication and the user ID is available in req.user
  const theatreobj =  {
    name,
    address,
    city,
    location,
    owner,
  }
  console.log("Theater object to be created:", theatreobj); // Log the theater object for debugging
  
  const newTheater = new Theatre(theatreobj);

  await newTheater.save();
  res.status(201).json(newTheater);
});

// controllers for admin to verify and suspend the theater
const verifyTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  const theater = await Theatre.findById(theaterId);
  if (!theater) {
    throw new apiError("Theater not found", 404);
  }
  // check for dublicacy and if the theater is already verified

  if (theater.status != "REQUESTED") {
    throw new apiError(
      theater.status == "ACTIVE"
        ? "Theater is already verified"
        : "Theater is already suspended",
      400,
    );
  }

  const owner = await User.findById(theater.owner);
  if (!owner) {
    throw new apiError("Owner not found", 404);
  }
  owner.role = "THEATER_OWNER";
  theater.status = "ACTIVE";
  await owner.save();
  await theater.save();
  res.json(theater);
});

const suspendTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  const theater = await Theatre.findById(theaterId);
  theater.status = "INACTIVE";
  await theater.save();
  res.json(theater);
});

const reactivateTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  const theater = await Theatre.findById(theaterId);
  theater.status = "ACTIVE";
  await theater.save();
  res.json(theater);
});

const deleteTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  const theater = await Theatre.findByIdAndDelete(theaterId);
  if (!theater) {
    throw new apiError("Theater not found", 404);
  }
  res.json({ message: "Theater deleted successfully" });
});

export {
  getAllTheaters,
  getTheaterById,
  getOwnerTheaters,
  createTheater,
  verifyTheater,
  suspendTheater,
  reactivateTheater,
  deleteTheater,
};
