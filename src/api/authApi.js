import axios from "axios";

const API_URL = "https://68d9f79990a75154f0db83bc.mockapi.io";

// Login
export const loginApi = async ({ name, password }) => {
  const res = await axios.get(
    `${API_URL}/Login?name=${name}&password=${password}`
  );
  if (res.data.length > 0) {
    return { user: res.data[0], token: "dummy-jwt-token" };
  } else {
    throw new Error("Invalid name or password");
  }
};

// Register
export const registerApi = async ({ name, password }) => {
  const res = await axios.post(`${API_URL}/Login`, { name, password });
  return { user: res.data, token: "dummy-jwt-token" };
};

// Update Nama
export const updateNameApi = async (id, newName) => {
  const res = await axios.get(`${API_URL}/Login/${id}`);
  const updated = await axios.put(`${API_URL}/Login/${id}`, {
    ...res.data,
    name: newName,
  });
  return updated.data;
};

// Update Password
export const updatePasswordApi = async (id, newPassword) => {
  const res = await axios.get(`${API_URL}/Login/${id}`);
  const updated = await axios.put(`${API_URL}/Login/${id}`, {
    ...res.data,
    password: newPassword,
  });
  return updated.data;
};

// Hapus Akun
export const deleteAccountApi = async (id) => {
  await axios.delete(`${API_URL}/Login/${id}`);
  return { success: true, message: "Akun berhasil dihapus" };
};
