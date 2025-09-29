import { useState } from "react";

function CardSiswa({ nama, jurusan, angkatan }) {
  const [like, setLike] = useState(0);

  const handleLike = () => {
    setLike(like + 1);
  };

  const resetLike = () => {
    setLike(0);
  };

  return (
    <div style={styles.card}>
      <h3>{nama}</h3>
      <p>Jurusan: {jurusan}</p>
      <p>Angkatan: {angkatan}</p>
      <p>Like: {like}</p>
      <button onClick={handleLike} style={styles.btn}>👍 Like</button>
      <button onClick={resetLike} style={styles.btnReset}>🔄 Reset</button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ffffffff",
    padding: "10px",
    margin: "10px",
    borderRadius: "8px",
    width: "200px",
    textAlign: "center",
    backgroundColor: "#000000ff",
    color: "#e9f1e9ff"
  },
  btn: {
    margin: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
  btnReset: {
    margin: "5px",
    padding: "5px 10px",
    cursor: "pointer",
    backgroundColor: "#cf1204ff",
    color: "white",
    border: "none",
    borderRadius: "4px",
  }
};

export default CardSiswa;
