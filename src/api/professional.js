
import api from "./axios";

// Get all professionals
export const getProfessionals = async () => {
  const response = await api.get("/admin/professionals");
  return response.data;
};

// Create a professional
export const createProfessional = async (data) => {
  const response = await api.post("/admin/professionals", data);
  return response.data;
};

// Get professional by ID
export const getProfessionalById = async (id) => {
  const response = await api.get(`/admin/professionals/${id}`);
  return response.data;
};

// Update professional
export const updateProfessional = async (id, data) => {
  const response = await api.put(`/admin/professionals/${id}`, data);
  return response.data;
};


export const updateProfessionalStatus = async (userId, isActive) => {
  const response = await api.patch(
    `/admin/professionals/${userId}/status`,
    { is_active: isActive }
  );

  return response.data;
};
