import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Thay thế bằng config Firebase của bạn
// Hướng dẫn lấy config:
// 1. Vào https://console.firebase.google.com/
// 2. Tạo project mới (hoặc dùng project có sẵn)
// 3. Vào Project Settings > General > Your apps
// 4. Chọn Web app và copy config

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
