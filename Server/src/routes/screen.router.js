import express from "express"
import { getScreenOfTheater, CreateScreen } from "../controller/screen.controller.js";
import authorize from "../middlewares/authorisation.middleware.js";
import verifyToken from "../middlewares/auth.middleware.js";

const screen_router = express.Router();

screen_router.use('/create', verifyToken, authorize("THEATRE_OWNER", "ADMIN"), CreateScreen);
screen_router.use("/theatre/:theatreId",verifyToken, authorize("THEATRE_OWNER", "ADMIN"), getScreenOfTheater )

export default screen_router;