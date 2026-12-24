import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import authorized from "../middlewares/authorisation.middleware.js";
import {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  changeCityStatus,
} from "../controller/city.controller.js";

const city_router = express.Router();

city_router.get("/",authMiddleware,authorized("THEATRE_OWNER","ADMIN", "SUPER_ADMIN"), getAllCities);
city_router.get("/:id",authMiddleware,authorized("THEATRE_OWNER","ADMIN", "SUPER_ADMIN"), getCityById);
city_router.post("/create",authMiddleware,authorized("ADMIN","SUPER_ADMIN"), createCity);
city_router.patch("/:id/update",authMiddleware,authorized("ADMIN", "SUPER_ADMIN"), updateCity);
city_router.patch("/:id/status",authMiddleware,authorized("ADMIN", "SUPER_ADMIN"), changeCityStatus);

export default city_router;