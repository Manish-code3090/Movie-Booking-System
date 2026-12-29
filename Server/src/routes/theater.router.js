import express from "express"
import {getAllTheaters,
  getTheaterById,
  createTheater,
  verifyTheater,
  suspendTheater,
  reactivateTheater,
  getOwnerTheaters,
  deleteTheater,} from "../controller/theater.controller.js"
import verifyToken from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorisation.middleware.js";

const theater_router = express.Router();

// routes
theater_router.get("/",verifyToken, authorize("ADMIN"), getAllTheaters);
theater_router.get("/owner",verifyToken, authorize("THEATRE_OWNER"), getOwnerTheaters);
theater_router.get("/:id",verifyToken, authorize("ADMIN","THEATRE_OWNER"), getTheaterById);
theater_router.post("/",verifyToken, authorize("THEATRE_OWNER"), createTheater);
theater_router.put("/verify/:id",verifyToken, authorize("ADMIN"), verifyTheater);
theater_router.put("/suspend/:id",verifyToken, authorize("ADMIN"), suspendTheater);
theater_router.put("/reactivate/:id",verifyToken, authorize("ADMIN"), reactivateTheater);
theater_router.delete("/:id", verifyToken, authorize("ADMIN"),deleteTheater);

export default theater_router