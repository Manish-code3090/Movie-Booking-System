import {api} from "../api/axios.js"

export const createScreen = async (payload) => {
    try {
        const responce = await api.post("/screen/create", payload);
    return responce;
    } catch (error) {
        throw new Error(error.response?.data?.message || error.message || 'Screen Creation failed');
    }
}

export const getScreens = async (theatreId) => {
    const responce = await api.get(`/screen/theatre/${theatreId}`)
    return responce.data
}

export const updateScreen = async (editingId, payload) => {
    
}