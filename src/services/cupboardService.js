import api from "./api.js";

export const createCupboardService = (endpoint) => ({

    // READ
    getAll: async () => {
        const response = await api.get(`/${endpoint}`);
        return response.data;
    },

    getAmountAsc: async () => {
        const response = await api.get(`/${endpoint}/amount/asc`);
        return response.data;
    },

    getAmountDesc: async () => {
        const response = await api.get(`/${endpoint}/amount/desc`);
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/${endpoint}/id/${encodeURIComponent(id)}`);
        return response.data;
    },

    getByName: async (nome) => {
        const response = await api.get(`/${endpoint}/name/${encodeURIComponent(nome)}`);
        return response.data;
    },

    getByCategory: async (category) => {
        const response = await api.get(`/${endpoint}/category/${encodeURIComponent(category)}`);
        return response.data;
    },

    getExpired: async () => {
        const response = await api.get(`/${endpoint}/expired`);
        return response.data;
    },

    getByInstructor: async (id) => {
        const response = await api.get(`/${endpoint}/instructor/id/${id}`);
        return response.data;
    },

    // CREATE
    create: async (item) => {
        const response = await api.post(`/${endpoint}`, item);
        return response.data;
    },

    // UPDATE
    update: async (id, item) => {
        const response = await api.put(`/${endpoint}/update/${encodeURIComponent(id)}`, item);
        return response.data;
    },

    // DELETE
    remove: async (id) => {
        const response = await api.delete(`/${endpoint}/delete/${encodeURIComponent(id)}`);
        return response.data;
    }

});

export const cupboardOneService = createCupboardService("cupboardOne");

export const cupboardTwoService = createCupboardService("cupboardTwo");