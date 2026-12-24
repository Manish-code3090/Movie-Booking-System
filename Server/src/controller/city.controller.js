import City from "../models/city.model.js";
import asyncHandler from "../util/asyncHandler.util.js";
import apiError from "../util/error.util.js";

export const getAllCities = asyncHandler(async (req, res) => {
  const cities = await City.find(); 
  if(!cities || cities.length === 0) {
    throw new apiError("No cities found", 404);
  }
  res.json(cities);
});
export const getCityById = asyncHandler(async (req, res) => {
  const city = await City.findById(req.params.id);  
  if(!city)  throw new apiError("No cities found", 404);
  res.json(city);
});

// controller for super admin to create city
export const createCity = asyncHandler(async (req, res) => {
  const { name, state, country } = req.body;  
  const city = new City({
    name,
    state,
    country
  });
  const createdCity = await city.save();
  res.status(201).json(createdCity);
}); 

export const updateCity = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, state, country } = req.body;  
  const city = await City.findByIdAndUpdate(id, { name, state, country}, { new: true });
  if (!city) {
    throw new apiError("City not found", 404);
  }
  res.json(city);
});

export const changeCityStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { isActive } = req.body;  
  const city = await City.findByIdAndUpdate(id, { isActive }, { new: true });
  if (!city) {
    throw new apiError("City not found", 404);
  }
  res.json(city);
});
