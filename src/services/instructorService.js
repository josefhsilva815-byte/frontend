import api from "./api.js";

export const instructorService = {

    getAll: async () => {
        const response = await api.get("/instructors");
        return response.data;
    },

    getAsc: async () => {
        const response = await api.get("/instructors/order/asc");
        return response.data;
    },

    getDesc: async () => {
        const response = await api.get("/instructors/order/desc");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/instructors/id/${id}`);
        return response.data;
    },

    getByName: async (nome) => {
        const response = await api.get(`/instructors/name/${encodeURIComponent(nome)}`);
        return response.data;
    },

    getByEmail: async (email) => {
        const response = await api.get(`/instructors/email/${encodeURIComponent(email)}`);
        return response.data;
    },

    create: async (instructor) => {
        const response = await api.post("/instructors", instructor);
        return response.data;
    },

    update: async (id, instructor) => {
        const response = await api.put(`/instructors/update/${id}`, instructor);
        return response.data;
    },

    remove: async (id) => {
        const response = await api.delete(`/instructors/delete/${id}`);
        return response.data;
    }

};