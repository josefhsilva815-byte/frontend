import api from "./api.js";

export const materialsService = {

    getAll: async () => {
        const response = await api.get("/materials_used");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/materials_used/id/${id}`);
        return response.data;
    },

    getByItem: async (id) => {
        const response = await api.get(`/materials_used/item_id/${encodeURIComponent(id)}`);
        return response.data;
    },

    getByInstructor: async (id) => {
        const response = await api.get(`/materials_used/instructor_id/${id}`);
        return response.data;
    },

    getByShift: async (turno) => {
        const response = await api.get(`/materials_used/shift/${encodeURIComponent(turno)}`);
        return response.data;
    },

    getByDiscipline: async (discipline) => {
        const response = await api.get(`/materials_used/discipline/${encodeURIComponent(discipline)}`);
        return response.data;
    },

    getByClass: async (turma) => {
        const response = await api.get(`/materials_used/class/${encodeURIComponent(turma)}`);
        return response.data;
    },

    getBetween: async (params) => {
        const response = await api.get("/materials_used/between", { params });
        return response.data;
    },

    create: async (material) => {
        const response = await api.post("/materials_used", material);
        return response.data;
    },

    update: async (id, material) => {
        const response = await api.put(`/materials_used/update/${id}`, material);
        return response.data;
    },

    remove: async (id) => {
        const response = await api.delete(`/materials_used/delete/${id}`);
        return response.data;
    }

};