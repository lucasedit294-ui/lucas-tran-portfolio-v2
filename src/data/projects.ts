export interface ProjectTrack {
  title: string
  videoUrl: string
  client?: string
  thumbnail?: string
}

export interface FilmPressLink {
  outlet: string
  title: string
  url: string
  thumbnail?: string
}

export interface ProjectImage {
  src: string
  caption: string
  title?: string
  year?: string
  channel?: string
  genre?: string
  director?: string
  production?: string
  cast?: string
  role?: string
  ost?: string
  synopsis?: string
  background?: string
  trailerUrl?: string
  playlistUrl?: string
  pressLinks?: FilmPressLink[]
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  client?: string
  year?: string
  badge?: string
  /** Tỉ lệ khung hình trong Lightbox (mặc định 16:9, chọn '9:16' cho video dọc Reels/TikTok) */
  aspect?: '16:9' | '9:16'
  /** Hiển thị chế độ tường LED phát đồng thời toàn bộ video bên trong */
  ledWall?: boolean
  /**
   * Dán link YouTube (Video / Live / Shorts / Playlist), Google Drive, Vimeo hoặc file MP4.
   * Với Album nhiều video, link đầu tiên được dùng làm video chính khi mở Lightbox.
   */
  videoUrl: string
  /**
   * Link ảnh thumbnail 16:9. Nếu để trống và có link YouTube/Google Drive, web tự lấy thumbnail.
   */
  thumbnail: string
  description?: string
  /** Danh sách video con trong cùng 1 Album */
  tracks?: ProjectTrack[]
  /** Danh sách ảnh poster (dành cho hạng mục Film Posters) */
  images?: ProjectImage[]
}

/**
 * VIDEO SHOWREEL ĐẦU TRANG (HERO)
 * - Để chạy tự động lặp lại KHÔNG TIẾNG sạch trơn như zorba.vn: bỏ file .mp4 ngắn (15–30s)
 *   vào thư mục `public/showreel.mp4` rồi đổi `autoplayMp4: '/showreel.mp4'`.
 * - Khi khách BẤM vào khung Hero, web sẽ mở Lightbox phát `lightboxVideoUrl`.
 */
export const HERO_SHOWREEL = {
  title: 'LUCAS TRAN — SHOWREEL',
  category: 'PRO EDITOR & FILM PRODUCER',
  year: '2026',
  autoplayMp4: '/showreel.mp4',
  lightboxVideoUrl: '/showreel.mp4',
  posterImage:
    'https://framerusercontent.com/images/QYkT4f0OqA7rpeWUUHOvM6i4Bw8.png?width=2048&height=1365',
  description:
    'Tổng hợp các thước phim Live Performance, TVC, Event Recap, Show & Hậu kỳ được thực hiện bởi Lucas Tran tại Sài Gòn.',
}

/**
 * DANH SÁCH 12 SELECTED WORKS (Lưới 3 cột × 4 hàng tỷ lệ 16:9)
 */
export const SELECTED_WORKS: ProjectItem[] = [
  {
    id: 'dtap-pmc-live-album',
    title: 'DTAP x Phương Mỹ Chi — Live Performance Collection · Live Set',
    category: 'Live Performance',
    client: 'VMAS Label',
    badge: 'ALBUM · 4',
    videoUrl: 'https://youtu.be/vE25Hn24km8',
    thumbnail: 'https://i.ytimg.com/vi/vE25Hn24km8/hqdefault.jpg',
    description:
      'Album dựng live performance kết hợp cùng DTAP, Phương Mỹ Chi và các nghệ sĩ — nổi bật với Bài Ca Đất Phương Nam.',
    tracks: [
      {
        title: 'Bài Ca Đất Phương Nam — Phương Mỹ Chi',
        videoUrl: 'https://youtu.be/vE25Hn24km8',
        client: 'VMAS Label',
      },
      {
        title: 'Ếch Ngoài Đáy Giếng — DTAP x Phương Mỹ Chi',
        videoUrl: 'https://youtu.be/UobrLJoDqcQ',
        client: 'VMAS Label',
      },
      {
        title: 'Bài Ca Tôm Cá — DTAP x Đông Nhi x Ông Cao Thắng x Winnie',
        videoUrl: 'https://youtu.be/45WZjugbmlk',
        client: 'VMAS Label',
      },
      {
        title: 'Nhà Tôi Có Treo Một Lá Cờ — DTAP',
        videoUrl: 'https://youtu.be/S6XXRESlc9E',
        client: 'VMAS Label',
      },
    ],
  },
  {
    id: 'tvc-gieo-que-chuk-chuk',
    title: 'Chuk Chuk — Gieo Quẻ · TVC',
    category: 'TVC & Commercial',
    client: 'Chuk Chuk',
    videoUrl: 'https://youtu.be/kltToUyVQvw',
    thumbnail: 'https://i.ytimg.com/vi/kltToUyVQvw/hqdefault.jpg',
    description: 'TVC thương mại chiến dịch Gieo Quẻ x Chuk Chuk.',
  },
  {
    id: 'tvc-bullsoneshot-cao-vn',
    title: 'Bullsoneshot VN x Cao Việt Nam — Brand Campaign · TVC',
    category: 'TVC & Commercial',
    client: 'Bullsoneshot Việt Nam',
    videoUrl: 'https://youtu.be/rzoCiwEJaUg',
    thumbnail: 'https://i.ytimg.com/vi/rzoCiwEJaUg/hqdefault.jpg',
    description: 'Video quảng cáo hợp tác Bullsoneshot Việt Nam x Cao Việt Nam.',
  },
  {
    id: 'tvc-bullsoneshot-phu-gia-xanh',
    title: 'Bullsoneshot VN — Giải Pháp Phụ Gia Xanh · TVC',
    category: 'TVC & Commercial',
    client: 'Bullsoneshot Việt Nam',
    videoUrl: 'https://youtu.be/Cynm-HKNUkA',
    thumbnail: 'https://i.ytimg.com/vi/Cynm-HKNUkA/hqdefault.jpg',
    description: 'TVC giới thiệu giải pháp phụ gia xanh cho động cơ ô tô từ Hàn Quốc.',
  },
  {
    id: 'tvc-the-coffee-factory',
    title: 'The Coffee Factory — Chuẩn Gu Đậm Vị · TVC',
    category: 'TVC & Commercial',
    client: 'The Coffee Factory',
    badge: 'ALBUM · 2',
    videoUrl: 'https://youtu.be/umdGSvYYUWY',
    thumbnail: 'https://i.ytimg.com/vi/umdGSvYYUWY/hqdefault.jpg',
    description:
      'Chiến dịch TVC cà phê hòa tan The Coffee Factory gồm bản chính và phiên bản mở rộng 10 phút.',
    tracks: [
      {
        title: 'TVC Chuẩn Gu Đậm Vị (Main Cut)',
        videoUrl: 'https://youtu.be/umdGSvYYUWY',
        client: 'The Coffee Factory',
      },
      {
        title: 'TVC Chuẩn Gu Đậm Vị (10Min Version)',
        videoUrl: 'https://youtu.be/Cc1XD3AwXyA',
        client: 'The Coffee Factory',
      },
    ],
  },
  {
    id: 'clinlab-can-tho',
    title: 'ClinLab Cần Thơ — Phòng Xét Nghiệm Y Khoa · Brand Film',
    category: 'TVC & Commercial',
    client: 'ClinLab Cần Thơ',
    videoUrl:
      'https://drive.google.com/file/d/1wT_L_UA1vqHxwDVBT_jgzSta1FtejJYy/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1wT_L_UA1vqHxwDVBT_jgzSta1FtejJYy&sz=w1280',
    description: 'Video giới thiệu Phòng xét nghiệm y khoa ClinLab tại TP. Cần Thơ.',
  },
  {
    id: 'recap-tre-concert-album',
    title: 'Trẻ Concert — Mùa 6 & 7 · Event Recap',
    category: 'Event & Recap',
    client: 'Trẻ Concert',
    badge: 'ALBUM · 2',
    videoUrl: 'https://youtu.be/l3xozPnjIAo',
    thumbnail: 'https://i.ytimg.com/vi/l3xozPnjIAo/hqdefault.jpg',
    description: 'Recap 2 đêm nhạc lớn Trẻ Concert 7 và Trẻ Concert 6 tại Phố Đi Bộ Nguyễn Huệ.',
    tracks: [
      {
        title: 'Recap Trẻ Concert 7 — Sân Khấu Cuối Năm 2024',
        videoUrl: 'https://youtu.be/l3xozPnjIAo',
        client: 'Trẻ Concert',
      },
      {
        title: 'Recap Trẻ Concert 6 — Phố Đi Bộ Nguyễn Huệ',
        videoUrl: 'https://youtu.be/55OkJbDimTM',
        client: 'Trẻ Concert',
      },
    ],
  },
  {
    id: 'space-date-3-school-fest',
    title: 'SpaceSpeakers x School Fest — Space Date 3 · Event Recap',
    category: 'Event & Recap',
    client: 'SpaceSpeakers TV',
    videoUrl: 'https://youtu.be/OYsjJqFJNXE',
    thumbnail: 'https://i.ytimg.com/vi/OYsjJqFJNXE/hqdefault.jpg',
    description: 'Highlight recap sự kiện âm nhạc Space Date 3 x School Fest.',
  },
  {
    id: 'chi-pu-finding-you-school-fest',
    title: 'Chi Pu — Finding You (School Fest 2024) · Live Performance',
    category: 'Live Performance',
    client: 'Chi Pu Official',
    videoUrl: 'https://youtu.be/ni87SumLyvc',
    thumbnail: 'https://i.ytimg.com/vi/ni87SumLyvc/hqdefault.jpg',
    description: 'Full performance sân khấu School Fest 2024 của Chi Pu.',
  },
  {
    id: 'recap-kokomi',
    title: 'KOKOMI — Brand Activation · Event Recap',
    category: 'Event & Recap',
    client: 'KOKOMI',
    videoUrl:
      'https://drive.google.com/file/d/1Gv1AvmsKND3ki8h4V49fMA9vdYWDwoSk/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1Gv1AvmsKND3ki8h4V49fMA9vdYWDwoSk&sz=w1280',
    description: 'Video recap chiến dịch và sự kiện cho nhãn hàng KOKOMI.',
  },
  {
    id: 'giai-chay-petrovietnam-2021',
    title: 'PetroVietnam — Giải Chạy Cà Mau 2021 · Event Recap',
    category: 'Event & Recap',
    client: 'Phân Bón Cà Mau',
    videoUrl: 'https://youtu.be/aFuaUKameYE',
    thumbnail: 'https://i.ytimg.com/vi/aFuaUKameYE/hqdefault.jpg',
    description: 'Highlight giải chạy PetroVietnam Cà Mau “Bước Chạy Tương Lai — Vươn Xa Tầm Vóc”.',
  },
  {
    id: 'giai-chay-pvd-2024',
    title: 'PVD — Giải Chạy 2024 · Event Recap',
    category: 'Event & Recap',
    client: 'PVD',
    videoUrl: 'https://youtu.be/je8HssDABt4',
    thumbnail: 'https://i.ytimg.com/vi/je8HssDABt4/hqdefault.jpg',
    description: 'Clip tốc ký giải chạy PVD 2024.',
  },
  {
    id: 'show-tro-chuyen-voi-tuong-lai',
    title: 'Trò Chuyện Với Tương Lai — Full Series · Talkshow',
    category: 'Show & Series',
    client: 'Trò Chuyện Với Tương Lai',
    badge: 'SERIES · 12',
    videoUrl: 'https://youtu.be/QfistJGd4w4',
    thumbnail: 'https://i.ytimg.com/vi/QfistJGd4w4/hqdefault.jpg',
    description: 'Series talkshow Trò Chuyện Với Tương Lai — 12 tập mới nhất (Tập 145–156) phát trực tiếp theo dạng playlist.',
    tracks: [
      { title: 'Tập 156 — Làm Thế Nào Để Kiềm Chế Cơn Nóng Giận? | Kim Phương', videoUrl: 'https://youtu.be/QfistJGd4w4', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 155 — Có Nên Từ Bỏ Bằng ĐH Bắt Đầu Đam Mê Từ Số 0? | Bùi Duy Ngọc', videoUrl: 'https://youtu.be/NgqqPfF4k2o', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 154 — “Khiếm Khuyết” Không Định Nghĩa Bạn Là Ai | Tuyền Tăng', videoUrl: 'https://youtu.be/sKcv16t028s', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 153 — Khi Sự Nhút Nhát Trở Thành Điểm Yếu Của Nghệ Sĩ | Đông Thiên Đức', videoUrl: 'https://youtu.be/Ewd1Vn6oyp0', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 152 — Khi Cha Mẹ Trở Thành “Nỗi Ám Ảnh” | Cát Tường', videoUrl: 'https://youtu.be/jnbInpFcw9s', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 151 — Làm Sao Để Thoát Khỏi “Cái Bóng Của Chính Mình”? | Minh Nhí', videoUrl: 'https://youtu.be/V8H9-ysbGSM', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 150 — Có Nên Nghỉ Việc Để All-In Cho Đam Mê? | Ali Hoàng Dương', videoUrl: 'https://youtu.be/HxD6x0yevOQ', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 149 — Có Thu Nhập Ổn Định Nên Bứt Phá Khỏi Vùng An Toàn? | Mai Thắm', videoUrl: 'https://youtu.be/i5Uhsj15cFk', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 148 — Làm Thế Nào Để Được Ba Mẹ Tin Tưởng Vô Điều Kiện? | Kiều Ngân', videoUrl: 'https://youtu.be/B2ZnpZNydfA', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 147 — Làm Thế Nào Để Thôi Trì Hoãn Và Bỏ Cuộc? | Quốc Thuận', videoUrl: 'https://youtu.be/XORP9b8pHr4', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 146 — Làm Thế Nào Để Sống Thật Là Chính Mình? | Ngọc Nga', videoUrl: 'https://youtu.be/UoLm33UH4Lg', client: 'Trò Chuyện Với Tương Lai' },
      { title: 'Tập 145 — Quản Lý Thời Gian Và Quản Lý Đội Ngũ | Tường Vi', videoUrl: 'https://youtu.be/-IXWTrPaTwE', client: 'Trò Chuyện Với Tương Lai' },
    ],
  },
  {
    id: 'show-miss-universe-vn-2024',
    title: 'Miss Universe VN 2024 — Khi Hoa Hậu “Say Hi” · Digital Series',
    category: 'Show & Series',
    client: 'Miss Universe VN 2024',
    badge: 'SERIES · 6',
    videoUrl: 'https://youtu.be/gi_es8uoy7E',
    thumbnail: 'https://i.ytimg.com/vi/gi_es8uoy7E/hqdefault.jpg',
    description: 'Trọn bộ 6 tập Full Series đồng hành cùng Miss Universe Vietnam 2024 — Khi Hoa Hậu “Say Hi”.',
    tracks: [
      { title: 'Tập 6 Full — Top 4 Anh Trai Quốc Dân: Rhyder, Captain, Hùng Huỳnh, Anh Tú', videoUrl: 'https://youtu.be/gi_es8uoy7E', client: 'Miss Universe VN 2024' },
      { title: 'Tập 5 Full — OTP Rhyder x Captain Và Màn Đối Đầu', videoUrl: 'https://youtu.be/CRhk51PE2DQ', client: 'Miss Universe VN 2024' },
      { title: 'Tập 4 Full — Đỗ Phú Quí Và Võ Tấn Phát', videoUrl: 'https://youtu.be/w2nroKVdzVY', client: 'Miss Universe VN 2024' },
      { title: 'Tập 3 Full — Võ Tấn Phát & Nicky Náo Loạn Bể Bơi', videoUrl: 'https://youtu.be/SY9I9xyAr4Q', client: 'Miss Universe VN 2024' },
      { title: 'Tập 2 Full — Quang Trung & Pháp Kiều Tranh Giành Vương Miện', videoUrl: 'https://youtu.be/alvLjgpz22A', client: 'Miss Universe VN 2024' },
      { title: 'Tập 1 Full — Trận Đại Chiến Quang Trung & Pháp Kiều', videoUrl: 'https://youtu.be/5IApoFiH3bw', client: 'Miss Universe VN 2024' },
    ],
  },
  {
    id: 'livestream-an-sinh',
    title: 'BVĐK An Sinh — Trò Chuyện Cùng Bác Sĩ · Livestream Series',
    category: 'Livestream',
    client: 'Bệnh Viện Đa Khoa An Sinh',
    badge: 'LIVE · 17',
    videoUrl: 'https://www.youtube.com/live/ZDAMHeLXOrI',
    thumbnail: '/livestream-ansinh-thumb.jpg',
    description:
      'Toàn bộ 17 buổi sản xuất & vận hành livestream y tế cho Bệnh viện Đa khoa An Sinh.',
    tracks: [
      {
        title: 'Trò Chuyện Cùng Bác Sĩ: Tháo Gỡ Âu Lo, Vững Vàng Hành Trình Làm Mẹ',
        videoUrl: 'https://www.youtube.com/live/ZDAMHeLXOrI',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Giải Mã Công Nghệ Lọc Huyết Tương Kép (DFPP)',
        videoUrl: 'https://www.youtube.com/live/_wtQZzas5CY',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Chăm Sóc Giảm Nhẹ: Giảm Đau, Nâng Cao Chất Lượng Sống',
        videoUrl: 'https://www.youtube.com/live/RBvPkASDwh8',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Nhiễm Trùng Hô Hấp Do RSV Ở Trẻ Nhỏ',
        videoUrl: 'https://www.youtube.com/live/jmH4D-EK9CU',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Bệnh Trĩ: Khi Nào Cần Điều Trị?',
        videoUrl: 'https://www.youtube.com/live/GC14Vo7YfiY',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Sức Khỏe Nghề Giáo — Nhận Diện Nguy Cơ & Phòng Ngừa',
        videoUrl: 'https://www.youtube.com/live/ZbCOJvG2t-o',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Đau Răng, Răng Khôn, Mất Răng',
        videoUrl: 'https://www.youtube.com/live/QlIV5u5g5Ms',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Đái Tháo Đường: Bảo Vệ Tim & Thận',
        videoUrl: 'https://www.youtube.com/live/xMpAw9XOc9g',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Phẫu Thuật Đục Thủy Tinh Thể',
        videoUrl: 'https://www.youtube.com/live/ge7QgO1r0TI',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Nâng Niu Nét Đẹp Phái Nữ',
        videoUrl: 'https://www.youtube.com/live/sG0Ur1dfACM',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Khi Nào Cần Nội Soi?',
        videoUrl: 'https://www.youtube.com/live/_kPV90V-_0g',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Bệnh Thận & Lọc Máu: Sống Chung Sao Cho Khỏe?',
        videoUrl: 'https://www.youtube.com/live/DS_WRhu5Kck',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Trò Chuyện Cùng Bác Sĩ: Chăm Sóc Sức Khỏe',
        videoUrl: 'https://www.youtube.com/live/S6kQdhjuQPI',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Chìa Khóa Thành Công Của Chu Kỳ IVF / Thai Kỳ',
        videoUrl: 'https://www.youtube.com/live/wDt__rKxEU8',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Trò Chuyện Cùng Bác Sĩ: Mẹ Bầu & Thai Kỳ',
        videoUrl: 'https://www.youtube.com/live/Kbsm2I_4MgA',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Trò Chuyện Cùng Bác Sĩ BVĐK An Sinh',
        videoUrl: 'https://www.youtube.com/live/dtH1SsYsccw',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Sự Kiện Trực Tiếp Bệnh Viện Đa Khoa An Sinh',
        videoUrl: 'https://www.youtube.com/live/mdvhNpIAflU',
        client: 'BVĐK An Sinh',
      },
    ],
  },
  {
    id: 'film-posters',
    title: 'TodayTV / YouTV / MyTV — Phim & Sitcom · Film Production',
    category: 'Film',
    client: 'TodayTV / YouTV / MyTV',
    badge: 'POSTERS · 5',
    videoUrl: '',
    thumbnail: '/film-posters-thumb.jpg',
    description:
      '5 dự án sản xuất phim truyền hình & sitcom Tết (TodayTV / YouTV / MyTV) — tham gia ở các vai trò Trợ lý đạo diễn, Quay phim, Biên tập, Thiết kế Poster và Nhạc phim. Bấm vào từng poster để xem hồ sơ phim, bối cảnh, nhân sự, trailer & báo chí.',
    images: [
      {
        src: '/posters/poster-1.jpg',
        caption: 'Nhà Là Nơi Để Về (2023) — TodayTV',
        title: 'Nhà Là Nơi Để Về',
        year: '2023',
        channel: 'TodayTV & YouTV',
        genre: 'Hài Tết · Gia Đình',
        director: 'Ekip TodayTV / IMC',
        production: 'Tập đoàn IMC (TodayTV)',
        cast: 'Katleen Phan Võ, Song Dương, Dương Thành Đạt, Ngọc Lan, Duy Hakoota, Thúy Vy',
        role: 'Trợ lý đạo diễn · Biên tập & Dựng phim',
        synopsis:
          'Phim ngắn/hài Tết xoay quanh hai cô gái trẻ Thùy Linh (Katleen Phan Võ) và Thùy Mi (Song Dương) bị lừa tiền thuê nhà, vô tình dọn nhầm vào chính căn nhà của trưởng phòng khó tính Văn Phương (Dương Thành Đạt) tại công ty mới — mở ra hàng loạt tình huống dở khóc dở cười.',
        background:
          'Phát sóng từ 30 Tết Quý Mão (21/01/2023) lúc 19h00 trên khung giờ vàng Tết của TodayTV và YouTV, mang không khí trẻ trung, gần gũi chốn công sở và tình cảm gia đình ngày xuân.',
        trailerUrl: 'https://www.youtube.com/watch?v=-kcyvfzwOGU',
        pressLinks: [
          {
            outlet: 'Báo Thanh Niên',
            title: 'Phim hài Tết, chương trình và nhạc xuân đặc sắc đón Tết 2023',
            url: 'https://thanhnien.vn/phim-hai-tet-chuong-trinh-va-nhac-xuan-dac-sac-don-tet-2023-tren-song-truyen-hinh-1851543593.htm',
            thumbnail: '/press/press-01.jpg',
          },
          {
            outlet: 'Thế Giới Điện Ảnh',
            title: 'Loạt phim hài Tết đặc sắc chào đón Tết 2023 trên TodayTV và YouTV',
            url: 'https://thegioidienanh.vn/phim-hai-tet-chuong-trinh-va-nhac-xuan-dac-sac-chao-don-tet-2023-tren-song-todaytv-va-youtv-67844.html',
            thumbnail: '/press/press-02.jpg',
          },
        ],
      },
      {
        src: '/posters/poster-2.jpg',
        caption: 'Năm Tháng Đôi Mươi (2023) — TodayTV',
        title: 'Năm Tháng Đôi Mươi',
        year: '2023',
        channel: 'TodayTV (IMC)',
        genre: 'Sitcom · Thanh Xuân Gen Z',
        director: 'Ekip Sản Xuất IMC',
        production: 'Tập đoàn IMC (TodayTV)',
        cast: 'Duy Hakoota, Minh Trâm, Minh Khải, Minh Hưng cùng các gương mặt trẻ',
        role: 'Quay phim (Camera Operator) · Hậu kỳ',
        synopsis:
          'Câu chuyện đời thường đầy năng lượng về những người trẻ Gen Z sống chung dưới một mái nhà — dám yêu, dám thử sai và hết mình theo đuổi ước mơ giữa Sài Gòn.',
        background:
          'Lên sóng khung giờ 18h30 từ thứ 2 đến thứ 6 (khởi chiếu 02/05/2023) trên TodayTV với thông điệp “Ước mơ, khát vọng đời người đặt trọn vào Năm tháng Đôi Mươi”.',
        trailerUrl: 'https://www.youtube.com/watch?v=vXlBSb2PR3A',
        playlistUrl: 'https://www.youtube.com/playlist?list=PLMqLwKzsX7E53mY7hbckDOCmsuI0XfBxc',
        pressLinks: [
          {
            outlet: 'Báo Tuổi Trẻ',
            title: 'Diễn viên Duy Hakoota ghi dấu ấn với loạt vai diễn trẻ trên truyền hình',
            url: 'https://tuoitre.vn/dulichtphcm/dien-vien-duy-hakoota-tung-bi-gia-dinh-cam-can-theo-nghe-thuat-ghi-dau-voi-loat-vai-dien-an-tuong-10773054.htm',
            thumbnail: '/press/press-03.jpg',
          },
        ],
      },
      {
        src: '/posters/poster-3.jpg',
        caption: 'Xuân À, Cưới Nha! (2024) — TodayTV',
        title: 'Xuân À, Cưới Nha!',
        year: '2024',
        channel: 'TodayTV & YouTV',
        genre: 'Tâm Lý · Hài Tết Gia Đình',
        director: 'Nguyễn Đức Nhật Thanh',
        production: 'Công ty TNHH Văn hoá Truyền thông Starter',
        cast: 'Bích Hằng, Nguyễn Sơn, Xuân Văn, Bảo Trung, Kim Đào, Phước Bùi, Trương Minh Thảo, Trương Phương, Vĩnh San, Đông Nghi, Nghiêm Nhi, Minh Tùng',
        role: 'Sản xuất phim · Biên tập & Dựng phim',
        synopsis:
          'Khai thác tình yêu đôi lứa và khoảng cách thế hệ trong gia đình ngày cận Tết qua lăng kính hài hước nhưng lắng đọng, gửi gắm thông điệp về sự thấu hiểu và gắn kết.',
        background:
          'Phát sóng dịp Tết Giáp Thìn 2024 từ 30 Tết đến Mùng 4 Tết (09/02 – 13/02/2024) trên TodayTV (21h00), YouTV (18h00) và ứng dụng Today Plus.',
        trailerUrl: 'https://www.youtube.com/watch?v=QnjXP8EczcY',
        playlistUrl: 'https://www.youtube.com/watch?v=ysH-X412nHk',
        pressLinks: [
          {
            outlet: 'YouTV Official',
            title: 'Rộn ràng mùa phim Tết 2024 trên TodayTV và YouTV',
            url: 'http://www.youtv.vn/chuong-trinh/phim-anh/ron-rang-mua-phim-tet-2024-tren-todaytv-va-youtv-don-tet-cung-nha-giai-tri-tai-gia-392.imc',
            thumbnail: '/press/press-04.jpg',
          },
        ],
      },
      {
        src: '/posters/poster-4.jpg',
        caption: 'Gái Không Chồng (2024) — TodayTV',
        title: 'Gái Không Chồng',
        year: '2024',
        channel: 'TodayTV & YouTV',
        genre: 'Sitcom · Hài Tết',
        director: 'Trác Huỳnh Nhựt Tân',
        production: 'Shedia Production · V32 Media · IMC',
        cast: 'NS Phi Phụng, Thùy Dương, Ngô Phương Anh, Trịnh Minh Dũng, Huy Cường, Hòa Thảo, Trịnh Xuân Nhản, Công Dũng, Phan Hồng Yến, Lữ Thiện Quân, Bảo Tâm, Duy Hakoota',
        role: 'Sáng tác nhạc phim (OST) · Thiết kế Poster (Lucas Design) · Trợ lý đạo diễn',
        ost: 'Nhạc phim gốc (Original Score) — Lucas Tran',
        synopsis:
          'Hội “tứ quý” không chồng sống chung tại tiệm tóc Xuân Thì gồm Hằng Đại Ca (NS Phi Phụng), Nguyệt Nga (Thùy Dương), Thúy Vân (Trịnh Minh Dũng) và Neko (Ngô Phương Anh) — mỗi người một cá tính tạo nên cái Tết rộn ràng tiếng cười và ấm áp tình người.',
        background:
          'Dưới bàn tay đạo diễn Trác Huỳnh Nhựt Tân, phim phát sóng trên TodayTV (VTC7) và YouTV dịp Tết Giáp Thìn 2024. Trực tiếp thực hiện Key Art Poster (credit Lucas Design trên poster).',
        trailerUrl: 'https://www.youtube.com/watch?v=NhWLzpgE4V4',
        pressLinks: [
          {
            outlet: 'Yeah1',
            title: 'Tết Giáp Thìn bùng nổ tiếng cười với Gái Không Chồng của Trác Huỳnh Nhựt Tân',
            url: 'https://yeah1.com/phim-truyen-hinh/tet-giap-thin-bung-no-tieng-cuoi-voi-gai-khong-chong-cua-trac-huynh-nhut-tan-a59-d113253',
            thumbnail: '/press/press-05.jpg',
          },
        ],
      },
      {
        src: '/posters/poster-5.jpg',
        caption: 'Giấc Mộng Đêm Hè (2022) — TodayTV / MyTV',
        title: 'Giấc Mộng Đêm Hè',
        year: '2022',
        channel: 'TodayTV / YouTV / MyTV',
        genre: 'Tâm Lý Xã Hội · Giờ Vàng',
        director: 'Nguyên Trần',
        production: 'Tập đoàn IMC (TodayTV)',
        cast: 'Sĩ Thanh, Trung Huy, Song Dương, Quang Sơn, NSND Kim Xuân, Mạnh Hùng, Phúc An',
        ost: 'Sĩ Thanh — “Em Còn Muốn Bên Ai Suốt Đời”',
        role: 'Quay phim · Biên tập & Hậu kỳ',
        synopsis:
          'Xoay quanh Châu (Sĩ Thanh) — cô gái xinh đẹp nhưng tham vọng, tìm cách chiếm đoạt Tín (Trung Huy) rồi sẵn sàng phản bội khi gặp đại gia Kha (Quang Sơn). Phim khắc họa sâu sắc góc khuất của lòng tham, “quyền lực nhan sắc” và cái giá phải trả.',
        background:
          'Đánh dấu màn lột xác vai phản diện đầu tiên của Sĩ Thanh cùng sự trở lại ấn tượng của Quang Sơn trên khung giờ vàng phim Việt TodayTV, YouTV và nền tảng MyTV.',
        trailerUrl: 'https://www.youtube.com/watch?v=Bp0XSWvSSAY',
        playlistUrl: 'https://www.youtube.com/playlist?list=PL4RUo0hGYIIp7Qnks-Vbn-8LDYauxcRtX',
        pressLinks: [
          {
            outlet: 'Báo Tuổi Trẻ',
            title: 'Giấc mộng đêm hè: Giấc mộng quyền lực nhan sắc',
            url: 'https://tuoitre.vn/giac-mong-dem-he-giac-mong-quyen-luc-nhan-sac-20221004130002131.htm',
            thumbnail: '/press/press-06.jpg',
          },
          {
            outlet: 'Thế Giới Điện Ảnh',
            title: 'Giấc mộng đêm hè: Lộ diện vị đại gia khiến Sĩ Thanh phụ bạc chồng sắp cưới',
            url: 'https://thegioidienanh.vn/giac-mong-dem-he-lo-dien-vi-dai-gia-khien-si-thanh-me-met-phu-bac-ca-chong-sap-cuoi-65785.html',
            thumbnail: '/press/press-07.jpg',
          },
          {
            outlet: 'Báo Thanh Niên',
            title: 'Chuyên mục tin tức & bài viết về Giấc Mộng Đêm Hè',
            url: 'https://thanhnien.vn/giac-mong-dem-he-tags500073.html',
            thumbnail: '/press/press-08.jpg',
          },
        ],
      },
    ],
  },
  {
    id: 'recap-song-khoe-moi-ngay',
    title: 'Manulife — Sống Khỏe Mỗi Ngày · Event Recap',
    category: 'Event & Recap',
    client: 'Manulife',
    videoUrl:
      'https://drive.google.com/file/d/1Tr9jMpgUs87wYlHu3z5WH02n-6DQn9KF/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1Tr9jMpgUs87wYlHu3z5WH02n-6DQn9KF&sz=w1280',
    description: 'Video recap sự kiện cộng đồng Sống Khỏe Mỗi Ngày — Manulife.',
  },
  {
    id: 'recap-yep-atad-2026',
    title: 'ATAD — Year End Party 2026 · Event Recap',
    category: 'Event & Recap',
    client: 'ATAD',
    videoUrl:
      'https://drive.google.com/file/d/1jg1gdtCAFSbWEMBp9KJ-PSb5QFUcS-pq/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1jg1gdtCAFSbWEMBp9KJ-PSb5QFUcS-pq&sz=w1280',
    description: 'Highlight recap tiệc tất niên Year End Party 2026 của ATAD.',
  },
  {
    id: 'recap-royal-canin',
    title: 'Royal Canin — Brand Showcase · Event Recap',
    category: 'Event & Recap',
    client: 'Royal Canin',
    videoUrl:
      'https://drive.google.com/file/d/1jbQpWgebaHLC9_w8tcSLrqNN_PrzTSSG/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1jbQpWgebaHLC9_w8tcSLrqNN_PrzTSSG&sz=w1280',
    description: 'Recap sự kiện Royal Canin.',
  },
  {
    id: 'recap-hoi-nghi-toshiba',
    title: 'Toshiba — Hội Nghị Khách Hàng · Event Recap',
    category: 'Event & Recap',
    client: 'Toshiba',
    videoUrl:
      'https://drive.google.com/file/d/154EO7LB_0ipUYWiHzB387yDYlUIvhCah/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=154EO7LB_0ipUYWiHzB387yDYlUIvhCah&sz=w1280',
    description: 'Highlight hội nghị khách hàng Toshiba.',
  },
  {
    id: 'recap-cay-chi-yhct',
    title: 'BV Y Học Cổ Truyền — Hội Thảo Cấy Chỉ · Event Recap',
    category: 'Event & Recap',
    client: 'BV Y Học Cổ Truyền',
    videoUrl:
      'https://drive.google.com/file/d/17x-rP67PH_1GkHzPfpF4YYVxGfPNLr6g/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=17x-rP67PH_1GkHzPfpF4YYVxGfPNLr6g&sz=w1280',
    description: 'Recap hội thảo thực hành cấy chỉ tại Bệnh viện Y Học Cổ Truyền.',
  },
  {
    id: 'recap-finale-top-12',
    title: 'Finale Top 12 — Đêm Chung Kết · Event Recap',
    category: 'Event & Recap',
    client: 'Event Production',
    videoUrl:
      'https://drive.google.com/file/d/1BR8sxerjf-EJLhSOGBeTkYwwjjW399gA/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1BR8sxerjf-EJLhSOGBeTkYwwjjW399gA&sz=w1280',
    description: 'Highlight đêm chung kết Finale Top 12.',
  },
  {
    id: 'recap-phcn-robotics',
    title: 'BV PHCN — Hội Thảo Robotics · Event Recap',
    category: 'Event & Recap',
    client: 'BV PHCN',
    videoUrl:
      'https://drive.google.com/file/d/1kE1NbLgDeXiSpUCX2ZVAYG6205IBISjl/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1kE1NbLgDeXiSpUCX2ZVAYG6205IBISjl&sz=w1280',
    description: 'Recap hội thảo Phục hồi chức năng ứng dụng công nghệ Robotics.',
  },
  {
    id: 'tv-face-university-2026',
    title: 'The TV Face University 2026 — Intro & Top 18 · Event Recap',
    category: 'Event & Recap',
    client: 'The TV Face University',
    badge: 'ALBUM · 2',
    videoUrl:
      'https://drive.google.com/file/d/1jUdWpgbdWvV-OHhxl4pJKK0DM8bqQtD0/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1JvSX-RtU6v690xxpr1JibDWZTdnJkYc-&sz=w1280',
    description: 'Bộ video Intro & Giới thiệu Top 18 The TV Face University 2026.',
    tracks: [
      {
        title: 'Intro — The TV Face University 2026',
        videoUrl:
          'https://drive.google.com/file/d/1jUdWpgbdWvV-OHhxl4pJKK0DM8bqQtD0/view?usp=drive_link',
        client: 'The TV Face',
      },
      {
        title: 'Giới Thiệu Top 18 — The TV Face University',
        videoUrl:
          'https://drive.google.com/file/d/1JvSX-RtU6v690xxpr1JibDWZTdnJkYc-/view?usp=drive_link',
        client: 'The TV Face',
      },
    ],
  },
  {
    id: 'csvc-the-gioi-dep',
    title: 'Thế Giới Đẹp — Không Gian & Cơ Sở Vật Chất · Brand Film',
    category: 'TVC & Commercial',
    client: 'Thế Giới Đẹp',
    videoUrl:
      'https://drive.google.com/file/d/1ZE5T8NNHXIwKOW9J59k5OMlCaJNlEhQ8/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1ZE5T8NNHXIwKOW9J59k5OMlCaJNlEhQ8&sz=w1280',
    description: 'Video giới thiệu không gian & cơ sở vật chất Thế Giới Đẹp.',
  },
  {
    id: 'recap-khai-truong-nikkori',
    title: 'Nikkori Dental — Lễ Khai Trương · Event Recap',
    category: 'Event & Recap',
    client: 'Nikkori Dentist Clinic',
    videoUrl:
      'https://drive.google.com/file/d/12iLgBglPnoM4aT1mmaDVxhOI8YLHBcEy/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=12iLgBglPnoM4aT1mmaDVxhOI8YLHBcEy&sz=w1280',
    description: 'Highlight sự kiện khai trương nha khoa Nikkori Dentist Clinic.',
  },
  {
    id: 'mv-lyrics-marco-cypher',
    title: 'Marco Cypher — All-Star Cypher · MV Lyrics',
    category: 'Live Performance',
    client: 'Marco Cypher',
    videoUrl:
      'https://drive.google.com/file/d/1-ujuQATRXPaNS18rjx4XaazflBX3Tgwa/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1-ujuQATRXPaNS18rjx4XaazflBX3Tgwa&sz=w1280',
    description: 'MV Lyrics — 2CAN x LEE7 x YUNGGUN x MR NHÂN x SKYLER.',
  },
  {
    id: 'highlight-show-20p',
    title: 'ATAD — Hành Trình Mạnh Mẽ Để Vươn Tầm 2026 · Event Recap',
    category: 'Event & Recap',
    client: 'ATAD',
    videoUrl:
      'https://drive.google.com/file/d/1ZkXMvY0bzOxarh1BNKaseKY_Dkl0O03z/view?usp=drive_link',
    thumbnail:
      'https://drive.google.com/thumbnail?id=1ZkXMvY0bzOxarh1BNKaseKY_Dkl0O03z&sz=w1280',
    description:
      'Bản dựng đầy đủ 20 phút chương trình “Hành Trình Mạnh Mẽ Để Vươn Tầm 2026” thực hiện cho ATAD.',
  },
  {
    id: 'short-clip-vertical',
    title: 'Vertical Reels — Commercial & Medical Series · Short Clip',
    category: 'Short Clip',
    client: 'Vertical Reels',
    badge: '9:16 · 20',
    aspect: '9:16',
    videoUrl:
      'https://drive.google.com/file/d/17fuIfaSq2a31V7wlOGvDVMTKdgckvyh0/view?usp=drive_link',
    thumbnail: '/shortclip-thumb.jpg',
    description:
      'Album 20 video dọc (9:16) gồm Reels/TikTok thương mại (ClinLab, Royal Canin, Min Min Beauté, Hommeset) và chuỗi chia sẻ chuyên môn từ các bác sĩ BVĐK An Sinh.',
    tracks: [
      {
        title: 'Labtour ClinLab — Mr. James',
        videoUrl:
          'https://drive.google.com/file/d/17fuIfaSq2a31V7wlOGvDVMTKdgckvyh0/view?usp=drive_link',
        client: 'ClinLab',
      },
      {
        title: 'Labtour ClinLab — Mr. Phong',
        videoUrl:
          'https://drive.google.com/file/d/1DA3UD1lPEhQpqy5Kydeh_e_Eg1Ti3u6u/view?usp=drive_link',
        client: 'ClinLab',
      },
      {
        title: 'Recap Event Royal Canin 2026 (9:16)',
        videoUrl:
          'https://drive.google.com/file/d/1xUaoZNFSvKsxQOLMyq550V-aTRwF2jyE/view?usp=drive_link',
        client: 'Royal Canin',
      },
      {
        title: 'Cơ Sở Vật Chất — Min Min Beauté',
        videoUrl:
          'https://drive.google.com/file/d/1otzzAI2qTnphnRF4qxO_9MUf0f4DQUcL/view?usp=drive_link',
        client: 'Min Min Beauté',
      },
      {
        title: 'Liệu Trình Chăm Sóc Da — Min Min Beauté',
        videoUrl:
          'https://drive.google.com/file/d/1zug9wAMCu2irUEaHCtWYLfs5GAjzZuel/view?usp=drive_link',
        client: 'Min Min Beauté',
      },
      {
        title: 'Liệu Trình Đắp Mặt Nạ — Min Min Beauté',
        videoUrl:
          'https://drive.google.com/file/d/1K8RZdFRxwRybZRwFi8JAZtPRhxRzBPM3/view?usp=drive_link',
        client: 'Min Min Beauté',
      },
      {
        title: 'Liệu Trình Gội Đầu — Min Min Beauté',
        videoUrl:
          'https://drive.google.com/file/d/1PD5_CVO29VxE3mbg2KBiNJEp6iiza3z_/view?usp=drive_link',
        client: 'Min Min Beauté',
      },
      {
        title: 'Trẻ sốt trán nóng, chân tay lạnh: Nên chườm mát hay ủ ấm? | BS.CKII Nguyễn Hoàng Thạch',
        videoUrl: 'https://www.youtube.com/shorts/u9JOxAUIdcA',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Đau tức ngực, mệt mỏi: Dấu hiệu cảnh báo sớm bệnh lý tim mạch | BVĐK An Sinh',
        videoUrl: 'https://www.youtube.com/shorts/Rs3nX0hjyns',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Đi sinh mang gì cho đủ? Bí quyết đi sinh tại An Sinh | BVĐK An Sinh',
        videoUrl: 'https://www.youtube.com/shorts/e-UYgfLwfhk',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Ngày dự sinh là ngày chắc chắn phải sinh? | BS.CKI Phan Thị Thu Hà',
        videoUrl: 'https://www.youtube.com/shorts/ZLKSRASvXM4',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Khám tiền hôn nhân trước khi mang thai | BS.CKI Phan Thị Thu Hà',
        videoUrl: 'https://www.youtube.com/shorts/zGbNuMmEn0k',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Đẹn trăng có làm bé biếng ăn không? | BS.CKII Nguyễn Hoàng Thạch',
        videoUrl: 'https://www.youtube.com/shorts/R4mbcNhZv7M',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Trẻ bị tay chân miệng nổi nhiều nốt có nguy hiểm không? | BS.CKII Nguyễn Hoàng Thạch',
        videoUrl: 'https://www.youtube.com/shorts/xWRDUZ6B1wE',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Thử que 2 vạch: Vì sao phải đi siêu âm ngay lập tức? | BVĐK An Sinh',
        videoUrl: 'https://www.youtube.com/shorts/4G61P6nz9Nk',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Dấu hiệu mang thai sớm: Khi nào nên đi khám? | BVĐK An Sinh',
        videoUrl: 'https://www.youtube.com/shorts/Zr7UjvI0rU4',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Có thai là phải ăn gấp đôi? Sự thật dinh dưỡng cho mẹ bầu | BS.CKI Phan Thị Thu Hà',
        videoUrl: 'https://www.youtube.com/shorts/YWMv2E1tWPk',
        client: 'BVĐK An Sinh',
      },
      {
        title: 'Hommeset — Tuxedo Của Riêng Bạn (9:16)',
        videoUrl: 'https://youtu.be/dkcyDgqJ8uo',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-06.jpg',
      },
      {
        title: 'Hommeset — Navy Suit Showcase (9:16)',
        videoUrl: 'https://youtu.be/lQu1JMczxgY',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-05.jpg',
      },
      {
        title: 'Hommeset — Black Tuxedo Showcase (9:16)',
        videoUrl: 'https://youtu.be/M9sTyPlSA84',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-04.jpg',
      },
    ],
  },
  {
    id: 'hommeset-bespoke-collection',
    title: 'Hommeset — Bespoke Suit Lookbook · Brand Film',
    category: 'TVC & Commercial',
    client: 'Hommeset',
    badge: 'ALBUM · 5',
    videoUrl: 'https://youtu.be/fHPVxjz3xH0',
    thumbnail: '/archive-thumbs/vimeo-10.jpg',
    description:
      'Bộ 5 video thương hiệu, lookbook và phỏng vấn khách hàng Hàn Quốc cho dòng suit may đo cao cấp Hommeset. (3 clip dọc 9:16 đã chuyển sang mục Short Clip.)',
    tracks: [
      {
        title: 'Hommeset — Lookbook Đậm Chất Thời Thượng',
        videoUrl: 'https://youtu.be/fHPVxjz3xH0',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-10.jpg',
      },
      {
        title: 'Hommeset — Perfect Suit For Perfect Man',
        videoUrl: 'https://youtu.be/jEmj9eSmLpc',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-13.jpg',
      },
      {
        title: 'Hommeset — Bận Rộn Nhưng Vẫn Chỉnh Chu',
        videoUrl: 'https://youtu.be/pcpTRkoRSgM',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-07.jpg',
      },
      {
        title: 'Hommeset — Câu Chuyện Khách Hàng Hàn Quốc',
        videoUrl: 'https://youtu.be/CjV-I_ars3M',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-09.jpg',
      },
      {
        title: 'Hommeset — Trải Nghiệm Không Gian May Đo',
        videoUrl: 'https://youtu.be/FxtR7q5GVMA',
        client: 'Hommeset',
        thumbnail: '/archive-thumbs/vimeo-08.jpg',
      },
    ],
  },
  {
    id: 'bullsone-brand-collection',
    title: 'Bullsone VN — Love My Car Collection · TVC',
    category: 'TVC & Commercial',
    client: 'Bullsone Việt Nam',
    badge: 'ALBUM · 3',
    videoUrl: 'https://youtu.be/qdFtBnwpPTI',
    thumbnail: '/archive-thumbs/vimeo-16.jpg',
    description:
      'Tuyển tập 3 video thương hiệu & TVC sản phẩm chăm sóc động cơ ô tô cho Bullsone Việt Nam.',
    tracks: [
      {
        title: 'Bullsone — Love My Car (Brand Film)',
        videoUrl: 'https://youtu.be/qdFtBnwpPTI',
        client: 'Bullsone Việt Nam',
        thumbnail: '/archive-thumbs/vimeo-16.jpg',
      },
      {
        title: 'Bullsoneshot — Giới Thiệu Sản Phẩm (Studio)',
        videoUrl: 'https://youtu.be/UD-CE-Oo9Gk',
        client: 'Bullsone Việt Nam',
        thumbnail: '/archive-thumbs/vimeo-20.jpg',
      },
      {
        title: 'Bullsoneshot — Hướng Dẫn Sử Dụng Phụ Gia Xanh',
        videoUrl: 'https://youtu.be/cgM_ylzigxo',
        client: 'Bullsone Việt Nam',
        thumbnail: '/archive-thumbs/vimeo-14.jpg',
      },
    ],
  },
  {
    id: 'claps-corporate-intro',
    title: 'C·LAPS — Welcome to Creative Studio · Corporate Film',
    category: 'TVC & Commercial',
    client: 'C·LAPS',
    videoUrl: 'https://youtu.be/a0cbTslHkhU',
    thumbnail: '/archive-thumbs/vimeo-02.jpg',
    description: 'Video giới thiệu doanh nghiệp & đội ngũ sáng tạo C·LAPS.',
  },
  {
    id: 'chuk-chuk-tvc-office',
    title: 'Chuk Chuk — Trà & Cà Phê Văn Phòng · TVC',
    category: 'TVC & Commercial',
    client: 'Chuk Chuk',
    videoUrl: 'https://youtu.be/Kw6hnjYNnRk',
    thumbnail: '/archive-thumbs/vimeo-11.jpg',
    description: 'TVC quảng cáo năng động cho thương hiệu đồ uống Chuk Chuk.',
  },
  {
    id: 'healingtamin-tvc',
    title: 'Healingtamin — Chăm Sóc Nội Tiết Tố · TVC',
    category: 'TVC & Commercial',
    client: 'Healingtamin',
    videoUrl: 'https://youtu.be/BcCs5VsqYJw',
    thumbnail: '/archive-thumbs/vimeo-03.jpg',
    description: 'TVC sản phẩm chăm sóc sức khỏe nữ giới Healingtamin.',
  },
  {
    id: 'corporate-factory-profile',
    title: 'Vina Úc — Dây Chuyền Nhà Máy Sản Xuất Nhựa Bao Bì · Corporate Film',
    category: 'TVC & Commercial',
    client: 'Vina Úc',
    videoUrl: 'https://youtu.be/z7SIHqsSIkQ',
    thumbnail: '/archive-thumbs/vimeo-15.jpg',
    description:
      'Phim doanh nghiệp giới thiệu hệ thống dây chuyền nhà máy sản xuất nhựa bao bì công nghiệp của Vina Úc.',
  },
  {
    id: 'mega-us-expo-2024',
    title: 'MEGA US EXPO 2024 — Xúc Tiến Giao Thương Hàn Việt · Event Recap',
    category: 'Event & Recap',
    client: 'MEGA US EXPO 2024',
    videoUrl: 'https://youtu.be/1vHVqD7dYng',
    thumbnail: '/archive-thumbs/vimeo-18.jpg',
    description: 'Recap ngày hội xúc tiến giao thương Hàn Quốc — Việt Nam tại White Palace Hoàng Văn Thụ.',
  },
  {
    id: 'kcd-business-summit-recap',
    title: 'KCD Korea-Vietnam — Business Summit · Event Recap',
    category: 'Event & Recap',
    client: 'KCD Korea-Vietnam',
    videoUrl: 'https://youtu.be/6qegPjH3X8c',
    thumbnail: '/archive-thumbs/vimeo-01.jpg',
    description: 'Highlight hội nghị kết nối giao thương & tọa đàm doanh nghiệp KCD.',
  },
  {
    id: 'dance-battle-showcase-recap',
    title: 'Dance Battle — Street Showcase · Event Recap',
    category: 'Event & Recap',
    client: 'Dance Battle Event',
    videoUrl: 'https://youtu.be/2Xn2iVGceVc',
    thumbnail: '/archive-thumbs/vimeo-12.jpg',
    description: 'Highlight sự kiện thi đấu & giao lưu vũ đạo ngoài trời.',
  },
  {
    id: 'gameshow-speaking-tutor',
    title: 'The Speaking Tutor — Stage Highlight · Gameshow',
    category: 'Show & Series',
    client: 'The Speaking Tutor',
    videoUrl: 'https://youtu.be/Ajf9fJE7wx0',
    thumbnail: '/archive-thumbs/vimeo-19.jpg',
    description: 'Clip hậu trường & highlight sân khấu gameshow The Speaking Tutor.',
  },
  {
    id: 'talkshow-hoa-hau-special',
    title: 'Beauty Queen — Behind The Stage · Talkshow',
    category: 'Show & Series',
    client: 'Show Production',
    videoUrl: 'https://youtu.be/VGWQ-XkXO6Y',
    thumbnail: '/archive-thumbs/vimeo-17.jpg',
    description: 'Tập talkshow đặc biệt giao lưu cùng các người đẹp & khách mời.',
  },
  {
    id: 'podcast-thang-chat-2023',
    title: 'SV Technologies — Thăng Chất 2023 · Podcast Series',
    category: 'Podcast',
    client: 'SV Technologies',
    badge: 'SERIES · 12',
    videoUrl: 'https://youtu.be/6A63xe_EtrU',
    thumbnail: 'https://i.ytimg.com/vi/6A63xe_EtrU/hqdefault.jpg',
    description: 'Series Podcast Thăng Chất 2023 thực hiện cho SV Technologies — 12 tập nổi bật từ playlist 38 video.',
    tracks: [
      { title: 'Cho Đi Là Còn Mãi — Một Lẽ Sống Đáng Suy Nghĩ | Anh Đinh Hồng Khanh', videoUrl: 'https://youtu.be/6A63xe_EtrU', client: 'SV Technologies' },
      { title: 'Năng Lượng, Quyết Đoán | Anh Quách Đại Quang', videoUrl: 'https://youtu.be/B4iEYTpnh-o', client: 'SV Technologies' },
      { title: 'Có Trách Nhiệm Với Việc Mình Đang Làm Và Sẽ Làm | Lê Hồng Hạnh', videoUrl: 'https://youtu.be/l3Re6py-uqU', client: 'SV Technologies' },
      { title: 'Yêu Cũng Chính Là Sống & Trải Nghiệm | Chị Đào Thị Diệu Linh', videoUrl: 'https://youtu.be/nOWPCIJrBvo', client: 'SV Technologies' },
      { title: 'Làm Đúng Việc Với Tâm Kiên Trì Đến Cùng | Anh Nguyễn Trung Hiếu', videoUrl: 'https://youtu.be/JjLgyaNvBAE', client: 'SV Technologies' },
      { title: 'Cứ Làm Đi — Sẽ Có Cách (Trailer)', videoUrl: 'https://youtu.be/vyBitJKs_pc', client: 'SV Technologies' },
      { title: 'Không Hối Tiếc, Giá Như… Chính Là Đích Đến | Cao Hữu Phước', videoUrl: 'https://youtu.be/1cmvOFQ5ZIM', client: 'SV Technologies' },
      { title: 'AI Là Ai? Cái Gì Là Cái Gì | Anh Nguyễn Đăng Ngọc', videoUrl: 'https://youtu.be/mRwJCNSTLFw', client: 'SV Technologies' },
      { title: 'Tâm Phải Sáng, Thân Mới An | Anh Đặng Ngọc Thanh', videoUrl: 'https://youtu.be/ju9EDtoQ_WU', client: 'SV Technologies' },
      { title: 'Một Tố Chất Tiên Quyết Của Lãnh Đạo', videoUrl: 'https://youtu.be/1WPeBbpAgqY', client: 'SV Technologies' },
      { title: 'Câu Chuyện Về Lẽ Sống — Anh Đinh Hồng Khanh (Trailer 01)', videoUrl: 'https://youtu.be/LbhdEDlUFhs', client: 'SV Technologies' },
      { title: 'Cần Dũng Cảm Để Được Tự Do | Vũ Tuấn Dũng', videoUrl: 'https://youtu.be/BtQ5yu6XLe4', client: 'SV Technologies' },
    ],
  },
  {
    id: 'motion-visual-led',
    title: 'Stage & Event — Motion Visual Wall · Visual LED',
    category: 'Visual LED',
    client: 'Stage & Event LED',
    badge: 'WALL · 12',
    ledWall: true,
    videoUrl: 'https://youtu.be/5KNd1VPXHgE',
    thumbnail: '/visual-led-thumb.jpg',
    description:
      'Tường trình chiếu đồng thời 12 video Motion Visual LED phát trực tuyến qua YouTube — bấm vào từng màn hình để phóng to xem có âm thanh.',
    tracks: [
      {
        title: 'KV Chính Chương Trình',
        videoUrl: 'https://youtu.be/5KNd1VPXHgE',
        thumbnail: '/led-thumbs/led-01.jpg',
      },
      {
        title: 'Con Cháu Vua Hùng — Visual LED',
        videoUrl: 'https://youtu.be/ih4UYhEngXQ',
        thumbnail: '/led-thumbs/led-02.jpg',
      },
      {
        title: 'Key Visual LED — Việt Nam Tinh Hoa',
        videoUrl: 'https://youtu.be/GHMorvAzlaU',
        thumbnail: '/led-thumbs/led-03.jpg',
      },
      {
        title: 'KV Motion Chính 01',
        videoUrl: 'https://youtu.be/tb0sNNSgSjw',
        thumbnail: '/led-thumbs/led-04.jpg',
      },
      {
        title: 'Tri Ân Ban Giám Khảo — LED',
        videoUrl: 'https://youtu.be/-un4katxZHY',
        thumbnail: '/led-thumbs/led-05.jpg',
      },
      {
        title: 'KV Motion Chính Bổ Sung',
        videoUrl: 'https://youtu.be/dIfoWuSRGoQ',
        thumbnail: '/led-thumbs/led-06.jpg',
      },
      {
        title: 'Tri Ân Nhà Tài Trợ — LED',
        videoUrl: 'https://youtu.be/pdqWItU8J9k',
        thumbnail: '/led-thumbs/led-07.jpg',
      },
      {
        title: 'Hello Việt Nam (10s Bumper)',
        videoUrl: 'https://youtu.be/PK1qtUN-CyI',
        thumbnail: '/led-thumbs/led-08.jpg',
      },
      {
        title: 'Phần Thi 90s — Visual LED',
        videoUrl: 'https://youtu.be/Ma3Z_DLWIag',
        thumbnail: '/led-thumbs/led-09.jpg',
      },
      {
        title: 'LED HYPA — Bản Chuẩn',
        videoUrl: 'https://youtu.be/sQM3auSOqF0',
        thumbnail: '/led-thumbs/led-10.jpg',
      },
      {
        title: 'LED HYPA — 4K Master',
        videoUrl: 'https://youtu.be/pCIkyAT9xqg',
        thumbnail: '/led-thumbs/led-11.jpg',
      },
      {
        title: 'MBC — Visual LED Stage',
        videoUrl: 'https://youtu.be/0IIy1f9FxTk',
        thumbnail: '/led-thumbs/led-12.jpg',
      },
    ],
  },
]
