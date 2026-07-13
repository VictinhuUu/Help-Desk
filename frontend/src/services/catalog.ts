import api from "./api";
import type { Category, Department } from "@/types";

export const catalogService = {
  categories: async (): Promise<Category[]> => (await api.get("/categories")).data,
  createCategory: async (name: string, description?: string) =>
    (await api.post("/categories", { name, description })).data,
  updateCategory: async (id: number, name: string, description?: string) =>
    (await api.put(`/categories/${id}`, { name, description })).data,
  deleteCategory: async (id: number) => (await api.delete(`/categories/${id}`)).data,

  departments: async (): Promise<Department[]> => (await api.get("/departments")).data,
  createDepartment: async (name: string) => (await api.post("/departments", { name })).data,
  updateDepartment: async (id: number, name: string) => (await api.put(`/departments/${id}`, { name })).data,
  deleteDepartment: async (id: number) => (await api.delete(`/departments/${id}`)).data,
};
