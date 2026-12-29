import {api} from "./axios";

export const createShow = async (showData) => {
  const response = await api.post("/shows/create", showData);
  return response.data;
};
export const getTheatreShows = async (theaterId) => {
  const responce = await api.get(`/show/theater/${theaterId}`)
  return responce;
}
export const getAllShows = async () => {
  const response = await api.get("/shows");
  return response.data;
};

export const getShowById = async (showId) => {
  const response = await api.get(`/shows/${showId}`);
  return response.data;
};

export const editShow = async (showId, showData) => {
  const response = await api.patch(`/shows/${showId}/edit`, showData);
  return response.data;
};

export const cancelShow = async (showId) => {
  const response = await api.patch(`/shows/${showId}/cancel`);
  return response.data;
};