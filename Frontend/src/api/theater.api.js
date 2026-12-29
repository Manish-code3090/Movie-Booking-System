import { api } from './axios.js'

export const getMyTheatres = async () => {
  const { data } = await api.get('/theater/owner')
  return data
}

export const getAllTheatres = async () => {
  const { data } = await api.get('/theater')
  return data
}

export const getTheatreById = async (id) => {
  const { data } = await api.get(`/theater/${id}`)
  return data
}

export const createTheatre = async (theatreData) => {
  const { data } = await api.post('/theater', theatreData)
  return data
}

export const verifyTheatre = async (id) => {
  const { data } = await api.put(`/theater/verify/${id}`)
  return data
}

export const suspendTheatre = async (id) => {
  const { data } = await api.put(`/theater/suspend/${id}`)
  return data
}

export const reactivateTheatre = async (id) => {
  const { data } = await api.put(`/theater/reactivate/${id}`)
  return data
}

export const deleteTheatre = async (id) => {
  const { data } = await api.delete(`/theater/${id}`)
  return data
}

export const getShows = async ({ movieId, city, date }) => {
  const { data } = await api.get(`/movies/${movieId}/shows`, {
    params: { city, date }
  })
  return data
}

export const getShowSeats = async (showId) => {
  const { data } = await api.get(`/shows/${showId}/seats`)
  return data
}