import React, { useState, useEffect } from "react";
import "../styles/profil.css";
import { useUserUpdate } from "../hooks/useUpdatePassword"; // pastikan path sesuai
import { useAuthStore } from "../store/authStore";

const Profil = () => {
  const { updateName, updatePassword, deleteAccount } = useUserUpdate();
  const { user } = useAuthStore();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("********");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Set default nama dari store
  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  // Simpan perubahan nama / password
  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (name !== user.name) {
        const resName = await updateName(name);
        if (!resName.success) throw new Error(resName.message);
      }

      if (password !== "********") {
        const resPass = await updatePassword(password);
        if (!resPass.success) throw new Error(resPass.message);
        setPassword("********"); // reset input password
      }

      setMessage("Profil berhasil diperbarui!");
    } catch (err) {
      console.error(err);
      setMessage(err.message || "Terjadi kesalahan saat menyimpan perubahan.");
    } finally {
      setLoading(false);
    }
  };

  // Hapus akun
  const handleDelete = async () => {
    if (!window.confirm("Apakah kamu yakin ingin menghapus akun ini?")) return;

    setMessage("");
    setLoading(true);

    try {
      const res = await deleteAccount();
      if (!res.success) throw new Error(res.message);

      setMessage(res.message);
      setName("");
      setPassword("");
    } catch (err) {
      console.error(err);
      setMessage(err.message || "Gagal menghapus akun.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-container">
      {/* Kotak Berlangganan */}
      <div className="subscribe-section">
        <div className="status-box">
          <div className="status-text">
            <img
              src="Untuk Beranda/warning.png"
              alt="warning"
              className="warning-icon"
            />
            <div className="text-content">
              <h4 className="status-h">Saat ini anda belum berlangganan</h4>
              <h6 className="status-h-2">Berlangganan</h6>
              <span className="description">
                Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series Kesukaan
                Kamu!
              </span>
            </div>
          </div>
          <button className="btn-berlangganan">Mulai Berlangganan</button>
        </div>
      </div>

      {/* Profil */}
      <div className="profile-section">
        <h2>Profil Saya</h2>
        <div className="profile-header">
          <img
            src="Untuk Beranda/ikon masuk pengunjung.png"
            alt="Avatar"
            className="avatar"
          />
          <div>
            <button className="upload-btn">Ubah Foto</button>
            <p className="upload-info">Maksimal 2MB</p>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSave}>
          <div className="form-group icon-input">
            <label>Nama Pengguna</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <img
              src="Untuk Beranda/gambar_pensil.png"
              className="edit-icon"
              alt="Edit"
            />
          </div>

          <div className="form-group form-email">
            <label>Email</label>
            <input
              type="email"
              defaultValue={user?.email || "william1980@gmail.com"}
              readOnly
            />
          </div>

          <div className="form-group icon-input">
            <label>Kata Sandi</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <img
              src="Untuk Beranda/gambar_pensil.png"
              className="edit-icon"
              alt="Edit"
            />
          </div>

          {message && <p style={{ marginTop: "10px" }}>{message}</p>}

          <button type="submit" className="btn-simpan" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
          <button
            type="button"
            className="btn-delete"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Memproses..." : "Hapus"}
          </button>
        </form>
      </div>

      {/* Daftar Film */}
      <div className="movie-section">
        <div className="section-header">
          <h2>Daftar Saya</h2>
          <a href="#">Lihat Semua</a>
        </div>
        <div className="movie-list">
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/baymaz.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/duty after school.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/happiness.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/missing.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/rio.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
          <div className="movie-card">
            <img src="Untuk Beranda/rilis_baru/spiderman.png" alt="" />
            <span className="badge">Episode Baru</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;
