import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaCheckCircle, FaClock } from "react-icons/fa";
import "./Admin.css";
// import { database } from "./firebase";
// import { ref, onValue } from "firebase/database";

function Admin() {
  const [responses, setResponses] = useState([]);
  const [localResponse, setLocalResponse] = useState(null);

  useEffect(() => {
    // Lấy từ localStorage
    const stored = localStorage.getItem("loveResponse");
    if (stored) {
      setLocalResponse(JSON.parse(stored));
    }

    // Nếu dùng Firebase, uncomment phần này:
    // const responsesRef = ref(database, 'responses');
    // onValue(responsesRef, (snapshot) => {
    //   const data = snapshot.val();
    //   if (data) {
    //     const responsesList = Object.entries(data).map(([key, value]) => ({
    //       id: key,
    //       ...value
    //     }));
    //     setResponses(responsesList);
    //   }
    // });
  }, []);

  const clearData = () => {
    if (window.confirm("Bạn có chắc muốn xóa dữ liệu?")) {
      localStorage.removeItem("loveResponse");
      setLocalResponse(null);
    }
  };

  return (
    <div className="admin-container">
      <motion.div
        className="admin-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="admin-title">
          <FaHeart style={{ color: "#f5576c", marginRight: "15px" }} />
          Trang Quản Trị
          <FaHeart style={{ color: "#f5576c", marginLeft: "15px" }} />
        </h1>

        {localResponse ? (
          <motion.div
            className="response-box success"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <FaCheckCircle className="success-icon" />
            <h2>🎉 CÔ ẤY ĐÃ ĐỒNG Ý! 🎉</h2>
            <div className="response-details">
              <p>
                <strong>Tên:</strong> {localResponse.name}
              </p>
              <p>
                <FaClock style={{ marginRight: "8px" }} />
                <strong>Thời gian:</strong> {localResponse.timestamp}
              </p>
              <p>
                <strong>Câu trả lời:</strong>{" "}
                <span className="answer-yes">Đồng ý làm bạn gái ❤️</span>
              </p>
            </div>
            <div className="celebration-text">
              <p>
                💕 Chúc mừng bạn! Hãy chuẩn bị cho những khoảnh khắc tuyệt vời
                bên nhau nhé! 💕
              </p>
            </div>
            <button className="clear-btn" onClick={clearData}>
              Xóa dữ liệu (Reset)
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="response-box waiting"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaClock className="waiting-icon" />
            <h2>⏳ Đang chờ câu trả lời...</h2>
            <p>Cô ấy chưa trả lời. Hãy kiên nhẫn nhé! 💭</p>
          </motion.div>
        )}

        <div className="instructions">
          <h3>📝 Hướng dẫn:</h3>
          <ul>
            <li>✅ Dữ liệu được lưu trong localStorage của trình duyệt</li>
            <li>🔄 Refresh trang này để xem cập nhật mới</li>
            <li>
              🔥 Muốn nhận thông báo realtime? Hãy cấu hình Firebase trong file{" "}
              <code>firebase.js</code>
            </li>
            <li>
              💡 URL trang chính: <a href="/">/</a>
            </li>
          </ul>
        </div>

        <div className="firebase-setup">
          <h3>🚀 Setup Firebase (Optional):</h3>
          <ol>
            <li>
              Vào{" "}
              <a
                href="https://console.firebase.google.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Firebase Console
              </a>
            </li>
            <li>Tạo project mới</li>
            <li>Vào Realtime Database và tạo database</li>
            <li>
              Copy config vào file <code>src/firebase.js</code>
            </li>
            <li>
              Uncomment các dòng code Firebase trong <code>App.jsx</code> và{" "}
              <code>Admin.jsx</code>
            </li>
          </ol>
        </div>
      </motion.div>
    </div>
  );
}

export default Admin;
