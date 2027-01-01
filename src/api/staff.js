
import api from "./axios";


export const createStaff = async (data) => {
  const response = await api.post("/admin/staff", data);
  return response.data;
};

export const updateStaff = async (staffId, data) =>
  (await api.put(`/admin/staff/${staffId}`, data)).data;

export const updateStaffStatus = async (staffId, isActive) =>
  (await api.patch(`/admin/staff/${staffId}/status`, {
    is_active: isActive,
  })).data;