import api from "./api";
export const dashboardService = { get: async () => (await api.get("/dashboard")).data };
