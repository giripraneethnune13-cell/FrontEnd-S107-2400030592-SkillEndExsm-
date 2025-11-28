import sampleImg from "./assets/sample.jpg";

function App() {
  const student = {
    name: "Nune Giri Praneeth",
    rollno: "2400030592",
    department: "Btech Computer Science"
  };

  return (
    <div style={styles.page}>
      
      {/* Card Container */}
      <div style={styles.card}>
        
        {/* Profile Image */}
        <div style={styles.imageWrapper}>
          <img src={sampleImg} alt="Student" style={styles.image} />
        </div>

        {/* Student Info */}
        <h2 style={styles.name}>{student.name}</h2>

        <div style={styles.infoBox}>
          <p><strong>Roll No:</strong> {student.rollno}</p>
          <p><strong>Department:</strong> {student.department}</p>
        </div>
      </div>

    </div>
  );
}

const styles = {
  page: {
    background: "linear-gradient(135deg, #4b79a1, #283e51)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial"
  },

  card: {
    background: "#ffffff",
    width: "350px",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    textAlign: "center",
    border: "2px solid #d6d6d6",
    transition: "0.3s",
  },

  imageWrapper: {
    width: "150px",
    height: "150px",
    margin: "0 auto",
    borderRadius: "50%",
    overflow: "hidden",
    border: "5px solid #4b79a1",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },

  name: {
    marginTop: "20px",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#283e51"
  },

  infoBox: {
    marginTop: "15px",
    fontSize: "16px",
    color: "#333",
    background: "#f5f5f5",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  }
};

export default App;
