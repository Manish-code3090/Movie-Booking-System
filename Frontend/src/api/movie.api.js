import {api} from './axios.js'

export const getMovies = async ({ city, search = '', genre = '', language = '', page = 1, limit = 20 } = {}) => {
  const { data } = await api.get('api/movie', { params: { city, search, genre, language, page, limit } })
  return data
}

export const getMovie = async (movieId) => {
  const { data } = await api.get(`api/movies/${movieId}`)
  return data
}

export const createMovie = async (movieData) => {
  const { data } = await api.post('api/movie/create', movieData)
  return data
}

export const uploadPoster = async (movieId, file) => {
  const formData = new FormData()
  formData.append('poster', file)

  const { data } = await api.post(`api/movies/${movieId}/poster`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return data
}
