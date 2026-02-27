import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import emailjs from "@emailjs/browser";
import {
  FaHeart,
  FaHeartBroken,
  FaMusic,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";
import { BiSolidHeart } from "react-icons/bi";
import { GiHeartKey, GiLoveLetter } from "react-icons/gi";
import "./App.css";
import contentData from "./data/content.json";

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 0, left: 0 });
  const [noButtonText, setNoButtonText] = useState("Không");
  const [noClickCount, setNoClickCount] = useState(0);
  const [celebration, setCelebration] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [typingMessageIndex, setTypingMessageIndex] = useState(0);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const countdownStarted = useRef(false); // Tránh khởi động countdown 2 lần

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Khởi tạo nhạc nền
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
      // Preload audio
      audioRef.current.load();
    }
  }, []);

  // Hàm toggle nhạc
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play().catch((err) => {
          console.log("Không thể phát nhạc:", err);
        });
        setIsMusicPlaying(true);
      }
    }
  };

  // Hàm toggle mute
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Hàm bắt đầu khi user click
  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
          setHasStarted(true);
          console.log("✅ Nhạc đang phát!");
        })
        .catch((err) => {
          console.log("Lỗi phát nhạc:", err);
          // Vẫn cho bắt đầu dù nhạc không phát được
          setHasStarted(true);
        });
    } else {
      setHasStarted(true);
    }
  };

  const messages = contentData.messages;
  const question = contentData.question;

  // Typing effect for messages
  useEffect(() => {
    if (typingMessageIndex < messages.length) {
      const currentMessage = messages[typingMessageIndex];
      let charIndex = 0;

      const typingTimer = setInterval(() => {
        if (charIndex <= currentMessage.length) {
          setDisplayedText(currentMessage.substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typingTimer);
          setTimeout(() => {
            setCurrentMessageIndex(typingMessageIndex + 1);
            setTypingMessageIndex(typingMessageIndex + 1);
            setDisplayedText("");
          }, 2000); // Tăng từ 1500ms lên 2000ms - dừng lâu hơn giữa các câu
        }
      }, 80); // Tăng từ 50ms lên 80ms - gõ chậm hơn

      return () => clearInterval(typingTimer);
    } else if (
      typingMessageIndex === messages.length &&
      !showQuestion &&
      !countdownStarted.current
    ) {
      // Bắt đầu đếm ngược từ 15 - chỉ 1 lần duy nhất
      countdownStarted.current = true;
      setTimeout(() => {
        setCountdown(15);
      }, 1000);
    }
  }, [typingMessageIndex, messages, showQuestion]);

  // Đếm ngược trước khi hiển thị câu hỏi
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setTimeout(() => {
        setCountdown(null); // Đặt về null để không trigger lại
        setShowQuestion(true);
      }, 500);
    }
  }, [countdown]);

  const handleYesClick = async () => {
    const timestamp = new Date().toLocaleString("vi-VN");

    // Lưu vào localStorage
    const response = {
      answer: "yes",
      timestamp: timestamp,
      name: "Võ Thái Hiền Hòa",
    };
    localStorage.setItem("loveResponse", JSON.stringify(response));

    // Gửi email thông báo qua EmailJS
    try {
      await emailjs.send(
        "service_zxgr3lf", // ← Thay bằng Service ID của bạn
        "template_osh4oc8", // ← Thay bằng Template ID của bạn
        {
          to_email: "nguyendoquangminh2112@gmail.com",
          from_name: "Web Tỏ Tình 💕",
          subject: "🎉 Cô ấy đã đồng ý!",
          message: `🎉 TIN VUI! 🎉\n\nHiền Hòa đã đồng ý làm bạn gái của bạn!\n\n⏰ Thời gian: ${timestamp}\n\nChúc mừng bạn! 💕❤️`,
          reply_to: "nguyendoquangminh2112@gmail.com",
        },
        "sSCtOt9CnDU6vqKWn", // ← Thay bằng Public Key của bạn
      );
      console.log("✅ Đã gửi email thông báo thành công!");
    } catch (error) {
      console.log("❌ Lỗi gửi email:", error);
    }

    console.log("🎉 CÔ ẤY ĐÃ ĐỒNG Ý! 🎉");
    console.log("Thời gian:", timestamp);

    setShowAnswer(true);
    setCelebration(true);
  };

  const handleNoHover = () => {
    const newTop = Math.random() * 60 + 10;
    const newLeft = Math.random() * 60 + 10;
    setNoButtonPosition({ top: newTop, left: newLeft });
    setNoClickCount(noClickCount + 1);

    const noTexts = [
      "Không đâu 😢",
      "Thử lại đi 😅",
      "Anh biết mà 😏",
      "Em nghĩ lại đi 🥺",
      "Đừng vậy mà 😭",
      "Chọn có đi em 💕",
      "Em trốn hoài vậy 🥲",
      "Anh buồn lắm 😔",
    ];
    setNoButtonText(noTexts[Math.min(noClickCount, noTexts.length - 1)]);
  };

  // Splash Screen - màn hình bắt đầu
  if (!hasStarted) {
    return (
      <motion.div
        className="container splash-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Audio Element - phải có ở đây để handleStart có thể dùng */}
        <audio ref={audioRef} loop style={{ display: "none" }}>
          <source src="/phutbandau.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>

        <div className="background-hearts">
          {[...Array(20)].map((_, i) => (
            <motion.span
              key={i}
              className="bg-heart"
              animate={{
                y: [0, -40, 0],
                rotate: [0, 15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 40 + 30}px`,
                opacity: 0.15,
                position: "absolute",
              }}
            >
              {["💕", "💖", "❤️", "💗", "💝"][Math.floor(Math.random() * 5)]}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="splash-content"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <BiSolidHeart style={{ fontSize: "120px", color: "#f5576c" }} />
          </motion.div>

          <motion.h1
            className="splash-title"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Có một điều muốn nói với bé...
          </motion.h1>

          <motion.p
            className="splash-subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Hãy click vào nút bên dưới để nghe nhạc và xem nội dung nhé 🎵
          </motion.p>

          <motion.button
            className="start-button"
            onClick={handleStart}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 0.8 }}
          >
            <FaMusic style={{ marginRight: "10px" }} />
            Bắt đầu
            <FaHeart style={{ marginLeft: "10px" }} />
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (showAnswer) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`container answer-screen ${celebration ? "celebrate" : ""}`}
      >
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={200}
          gravity={0.3}
          colors={[
            "#f093fb",
            "#f5576c",
            "#667eea",
            "#764ba2",
            "#ff0080",
            "#ffd700",
          ]}
        />
        <div className="fireworks">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="firework"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 60 + 20}%`,
              }}
            ></motion.div>
          ))}
        </div>
        <motion.div
          className="answer-content"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          <motion.div
            className="love-icon"
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <BiSolidHeart style={{ color: "#f5576c" }} />
          </motion.div>
          <motion.h1
            className="answer-title"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Yayyyy! 🎉💖
          </motion.h1>

          <motion.p
            className="answer-message"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <FaHeart
              style={{
                marginRight: "10px",
                verticalAlign: "middle",
                color: "#f5576c",
              }}
            />
            Anh cũng iu bé
          </motion.p>
          <div className="hearts">
            {[...Array(30)].map((_, i) => (
              <motion.span
                key={i}
                className="heart"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: windowSize.height + 100, opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "linear",
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${Math.random() * 25 + 15}px`,
                  position: "absolute",
                }}
              >
                {i % 3 === 0 ? "❤️" : i % 3 === 1 ? "💕" : "💖"}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="/phutbandau.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Music Control Buttons */}
      <div className="music-controls">
        <motion.button
          onClick={toggleMusic}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={isMusicPlaying ? "Tạm dừng nhạc" : "Phát nhạc"}
        >
          {isMusicPlaying ? (
            <FaMusic
              className="music-icon playing"
              style={{ color: "#f5576c" }}
            />
          ) : (
            <FaMusic className="music-icon" style={{ color: "#667eea" }} />
          )}
        </motion.button>
        <motion.button
          onClick={toggleMute}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={isMuted ? "Bật tiếng" : "Tắt tiếng"}
        >
          {isMuted ? (
            <FaVolumeMute className="music-icon" style={{ color: "#999" }} />
          ) : (
            <FaVolumeUp className="music-icon" style={{ color: "#667eea" }} />
          )}
        </motion.button>
      </div>

      <div className="background-hearts">
        {[...Array(15)].map((_, i) => (
          <motion.span
            key={i}
            className="bg-heart"
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 30 + 20}px`,
              opacity: 0.1,
            }}
          >
            💖
          </motion.span>
        ))}
      </div>

      <div
        className="messages-container"
        style={{
          filter: countdown !== null && countdown > 0 ? "blur(10px)" : "none",
          transition: "filter 0.3s ease",
        }}
      >
        <AnimatePresence>
          {messages.slice(0, currentMessageIndex).map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: index * 0.1,
              }}
              whileHover={{ scale: 1.02 }}
              className="message"
            >
              <motion.span
                className="message-icon"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                <GiLoveLetter style={{ color: "#f5576c" }} />
              </motion.span>
              {message}
            </motion.div>
          ))}
        </AnimatePresence>
        {typingMessageIndex < messages.length && displayedText && (
          <motion.div
            className="message typing"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <motion.span
              className="message-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <GiLoveLetter style={{ color: "#f5576c" }} />
            </motion.span>
            {displayedText}
            <motion.span
              className="cursor"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              |
            </motion.span>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {countdown !== null && countdown > 0 && (
          <motion.div
            className="countdown-container"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <motion.div
              className="countdown-number"
              key={countdown}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {countdown}
            </motion.div>
            <motion.p
              className="countdown-text"
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              Chuẩn bị tinh thần nhé bé... 💕
            </motion.p>
          </motion.div>
        )}

        {showQuestion && (
          <motion.div
            className="question-container"
            initial={{ opacity: 0, scale: 0.5, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
          >
            <motion.div className="question-wrapper">
              <motion.div
                className="sparkle"
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                ✨
              </motion.div>
              <motion.h2
                className="question"
                animate={{
                  textShadow: [
                    "2px 2px 4px rgba(0, 0, 0, 0.3)",
                    "0 0 30px rgba(255, 255, 255, 0.6)",
                    "2px 2px 4px rgba(0, 0, 0, 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {question}
              </motion.h2>
              <motion.div
                className="sparkle"
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                ✨
              </motion.div>
            </motion.div>
            <div className="buttons-container">
              <motion.button
                className="yes-button"
                onClick={handleYesClick}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 6px 20px rgba(245, 87, 108, 0.4)",
                    "0 10px 40px rgba(245, 87, 108, 0.8)",
                    "0 6px 20px rgba(245, 87, 108, 0.4)",
                  ],
                }}
                transition={{
                  boxShadow: { duration: 2, repeat: Infinity },
                }}
              >
                <motion.span
                  className="button-icon"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <FaHeart />
                </motion.span>
                Đồng ý
                <motion.span
                  className="button-icon"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                >
                  <FaHeart />
                </motion.span>
              </motion.button>
              <motion.button
                className="no-button"
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                whileHover={{ scale: 0.95 }}
                animate={
                  noButtonPosition.top !== 0 ? { rotate: [0, 5, -5, 0] } : {}
                }
                transition={{ duration: 0.3 }}
                style={{
                  position:
                    noButtonPosition.top === 0 ? "relative" : "absolute",
                  top:
                    noButtonPosition.top === 0
                      ? "auto"
                      : `${noButtonPosition.top}%`,
                  left:
                    noButtonPosition.left === 0
                      ? "auto"
                      : `${noButtonPosition.left}%`,
                }}
              >
                <FaHeartBroken style={{ marginRight: "8px" }} />
                {noButtonText}
              </motion.button>
            </div>
            <motion.p
              className="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              💡 Tip: Nút "Không" không bấm được đâu bé hihi 😊
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default App;
