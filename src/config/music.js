export const backgroundMusic = {
  // URL nhạc nền - bạn có thể thay đổi
  // Một số bài hát lãng mạn trên YouTube/SoundCloud có thể dùng:
  // - "Perfect" - Ed Sheeran
  // - "All of Me" - John Legend
  // - "A Thousand Years" - Christina Perri
  // - "Thinking Out Loud" - Ed Sheeran

  // Option 1: Sử dụng file local (đặt trong folder public)
  // url: "/music/background.mp3",

  // Option 2: Sử dụng URL trực tiếp (CDN/hosting)
  // Ví dụ: https://cdn.pixabay.com/audio/...
  url: "https://cdn.pixabay.com/audio/2022/03/10/audio_4a38a6096e.mp3", // Romantic piano

  // Cài đặt
  volume: 0.3, // Âm lượng từ 0 đến 1
  loop: true, // Lặp lại nhạc
  autoplay: true, // Tự động phát (một số trình duyệt yêu cầu user interaction trước)
};
