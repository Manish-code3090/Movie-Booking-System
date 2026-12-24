import {api} from "./axios.js"

export const getAllTheaters = () => {
  return api.get("api/theater");
};

export const getTheaterById = (id) => {
  return api.get(`api/theater/${id}`);
};

export const createTheater = (theaterData) => {
  return api.post("api/theater", theaterData);
};

export const verifyTheater = (id) => {
  return api.put(`api/theater/verify/${id}`);
};

export const suspendTheater = (id) => {
  return api.put(`api/theater/suspend/${id}`);
};

export const reactivateTheater = (id) => {
  return api.put(`api/theater/reactivate/${id}`);
};

export const deleteTheater = (id) => {
  return api.delete(`api/theater/${id}`);
};
