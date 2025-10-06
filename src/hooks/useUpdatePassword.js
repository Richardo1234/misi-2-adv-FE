import { useAuthStore } from "../store/authStore";
import {
  updateNameApi,
  updatePasswordApi,
  deleteAccountApi,
} from "../api/authApi";

export const useUserUpdate = () => {
  const { user, setUser, setLoading, setError } = useAuthStore();

  // Update Nama
  const updateName = async (newName) => {
    if (!user) return { success: false, message: "Not logged in" };
    setLoading(true);
    try {
      const updatedUser = await updateNameApi(user.id, newName);
      setUser(updatedUser); // update store
      return { success: true, data: updatedUser };
    } catch (err) {
      setError(err.message || "Update name failed");
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update Password
  const updatePassword = async (newPassword) => {
    if (!user) return { success: false, message: "Not logged in" };
    setLoading(true);
    try {
      const updatedUser = await updatePasswordApi(user.id, newPassword);
      setUser(updatedUser); // update store
      return { success: true, data: updatedUser };
    } catch (err) {
      setError(err.message || "Update password failed");
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Hapus Akun
  const deleteAccount = async () => {
    if (!user) return { success: false, message: "Not logged in" };
    setLoading(true);
    try {
      const res = await deleteAccountApi(user.id);
      setUser(null); // reset user
      localStorage.removeItem("token"); // hapus token
      return res;
    } catch (err) {
      setError(err.message || "Delete account failed");
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { updateName, updatePassword, deleteAccount };
};
