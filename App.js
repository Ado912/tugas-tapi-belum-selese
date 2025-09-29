import { useState } from "react";
import CardSiswa from "./components/cardsiswa";

function App() {
  const [daftarSiswa, setDaftarSiswa] = useState([
    { nama: "Andi", jurusan: "RPL", angkatan: 2023 },
    { nama: "Budi", jurusan: "TKJ", angkatan: 2022 },
    { nama: "Siti", jurusan: "DKV", angkatan: 2024 },
  ]);

  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [angkatan, setAngkatan] = useState("");

  const tambahSiswa = () => {
    if (nama && jurusan && angkatan) {
      setDaftarSiswa([
        ...daftarSiswa,
        { nama, jurusan, angkatan: parseInt(angkatan) },
      ]);
      setNama("");
      setJurusan("");
      setAngkatan("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daftar Siswa</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <input
          type="text"
          placeholder="Jurusan"
          value={jurusan}
          onChange={(e) => setJurusan(e.target.value)}
        />
        <input
          type="number"
          placeholder="Angkatan"
          value={angkatan}
          onChange={(e) => setAngkatan(e.target.value)}
        />
        <button onClick={tambahSiswa}>Tambah Siswa</button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {daftarSiswa.map((siswa, index) => (
          <CardSiswa
            key={index}
            nama={siswa.nama}
            jurusan={siswa.jurusan}
            angkatan={siswa.angkatan}
          />
        ))}
      </div>
    </div>
  );
}
const style={
  body:{
    backgroundcolor:"#0000"
  }
};
export default App;
