export interface BrandLogo {
  name: string
  logoUrl: string
  /** Optional scale boost for visually smaller wordmarks */
  scaleClass?: string
}

export interface GalleryItem {
  id: string
  image: string
  caption: string
  isVideo?: boolean
}

export interface ExpertiseItem {
  id: string
  title: string
  tag: string
  description: string
}

export interface GearItem {
  label: string
  item: string
  note: string
}

export const SITE_INFO = {
  brandFirst: 'LUCAS',
  brandLast: 'TRAN',
  role: 'PRO EDITOR & FILM PRODUCER',
  location: 'SAIGON, VIETNAM',
  address: 'SAIGON, VIETNAM',
  email: 'Lucasdesign904@gmail.com',
  phone: '039 669 7926',
  phoneHref: '+84396697926',
  socials: [
    { label: 'FACEBOOK', href: 'https://www.facebook.com/lucasdeesign/' },
    { label: 'VIMEO', href: 'https://vimeo.com/lucasdelimma' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/lucas-designers' },
    { label: 'ZALO', href: 'https://zalo.me/0396697926' },
  ],
  portraitHero:
    'https://framerusercontent.com/images/T8VZmv8jycoAOqWfHAzQ2tQ5K8.jpg?width=806&height=815',
  portraitAbout:
    'https://framerusercontent.com/images/QYkT4f0OqA7rpeWUUHOvM6i4Bw8.png?width=2048&height=1365',
  educationVi: 'Tốt nghiệp loại Xuất sắc ngành Truyền thông — Trường Đại học Văn hóa TP.HCM',
  educationEn: 'Graduated with Distinction in Communications — Ho Chi Minh City University of Culture',
  introHeadlineVi: 'Tư duy truyền thông bài bản, tay nghề thực chiến từ phim trường đến bàn dựng.',
  introHeadlineEn: 'Grounded in communications theory, forged on set from first frame to final master.',
  introBioVi:
    'Tốt nghiệp loại Xuất sắc ngành Truyền thông tại Trường Đại học Văn hóa TP.HCM, tôi mang theo nền tảng tư duy câu chuyện bài bản bước vào hơn 4 năm thực chiến tại Sài Gòn trong lĩnh vực sản xuất TVC, Brand Film, Live Performance, Event Recap và Short-form Video. Từ việc cầm máy Sony Cinema FX3, xử lý ánh sáng phim trường đến dựng nhịp, thiết kế chuyển động và chỉnh màu hậu kỳ, tôi luôn đặt sự chỉn chu trong từng khung hình và niềm đam mê kể chuyện chân thực làm kim chỉ nam cho mọi sản phẩm.',
  introBioEn:
    'Graduated with Distinction in Communications from Ho Chi Minh City University of Culture, I pair structured storytelling fundamentals with over 4 years of hands-on production in Saigon across TVCs, Brand Films, Live Performances, Event Recaps, and Short-form Video. From operating Sony Cinema FX3 rigs and shaping on-set lighting to precision editing, motion pacing, and commercial color grading, every frame is built with craft, discipline, and genuine creative passion.',
  philosophyQuoteEn:
    'Good product feels effortless. That effortlessness is engineered — no position, just working.',
}

/**
 * 18 thương hiệu & khách hàng thực tế (logo gốc B&W đã duyệt), chia thành 2 tầng theo quy mô:
 * - TIER 1 (9 tập đoàn / ngân hàng / thương hiệu toàn cầu & quốc gia)
 * - TIER 2 (9 thương hiệu giải trí, tiêu dùng, resort, F&B & nha khoa)
 */
export const BRAND_LOGOS_TIER1: BrandLogo[] = [
  { name: 'Shinhan Bank', logoUrl: '/brands/shinhan-bank.png', scaleClass: 'max-h-[28px] md:max-h-[34px]' },
  { name: 'Manulife', logoUrl: '/brands/manulife.png', scaleClass: 'max-h-[32px] md:max-h-[40px]' },
  { name: 'Toshiba', logoUrl: '/brands/toshiba.png', scaleClass: 'max-h-[26px] md:max-h-[32px]' },
  {
    name: 'Masan Consumer',
    logoUrl:
      'https://framerusercontent.com/images/gE067v2OyBIEYIqrmUyAdue0.png?width=4527&height=1774',
    scaleClass: 'max-h-[42px] md:max-h-[50px]',
  },
  { name: 'PetroVietnam', logoUrl: '/brands/petrovietnam.png', scaleClass: 'max-h-[46px] md:max-h-[56px]' },
  { name: 'Royal Canin', logoUrl: '/brands/royal-canin.png', scaleClass: 'max-h-[42px] md:max-h-[50px]' },
  { name: 'PV Drilling (PVD)', logoUrl: '/brands/pvd.png', scaleClass: 'max-h-[44px] md:max-h-[52px]' },
  { name: 'ATAD', logoUrl: '/brands/atad.png', scaleClass: 'max-h-[40px] md:max-h-[48px]' },
  {
    name: 'Bệnh viện An Sinh',
    logoUrl:
      'https://framerusercontent.com/images/USlZ7HYT1roElh6qN8qTAGFM.png?width=3812&height=972',
    scaleClass: 'max-h-[32px] md:max-h-[40px]',
  },
]

export const BRAND_LOGOS_TIER2: BrandLogo[] = [
  {
    name: 'TodayTV / IMC',
    logoUrl:
      'https://framerusercontent.com/images/vDXPNYphXP2uzX1nwYJ3rQPTo.png?width=4916&height=1450',
    scaleClass: 'max-h-[30px] md:max-h-[38px]',
  },
  { name: 'SpaceSpeakers', logoUrl: '/brands/spacespeakers.png', scaleClass: 'max-h-[42px] md:max-h-[50px]' },
  {
    name: 'VMAS / NMAS',
    logoUrl:
      'https://framerusercontent.com/images/Ic8cgwCCsDekHrH1wjGE3OfhbxE.png?width=4894&height=1510',
    scaleClass: 'max-h-[30px] md:max-h-[38px]',
  },
  {
    name: 'DST — Dược Sĩ Tiến',
    logoUrl:
      'https://framerusercontent.com/images/iYjumIhhgOlRmnclRzk3mbvdM.png?width=6554&height=2569',
    scaleClass: 'max-h-[40px] md:max-h-[48px]',
  },
  { name: 'Miss Universe Vietnam', logoUrl: '/brands/miss-universe-vn.png', scaleClass: 'max-h-[26px] md:max-h-[32px]' },
  {
    name: 'C·LAPS',
    logoUrl:
      'https://framerusercontent.com/images/W81MvKe2JqojQU8JSir4NE0gjoQ.png?width=2604&height=570',
    scaleClass: 'max-h-[26px] md:max-h-[32px]',
  },
  { name: 'Emerald Hồ Tràm', logoUrl: '/brands/emerald-hotram.png', scaleClass: 'max-h-[34px] md:max-h-[42px]' },
  { name: 'The Coffee Factory', logoUrl: '/brands/coffee-factory.png', scaleClass: 'max-h-[34px] md:max-h-[42px]' },
  { name: 'Nikkori Dental Clinic', logoUrl: '/brands/nikkori.png', scaleClass: 'max-h-[38px] md:max-h-[46px]' },
]

export const BRAND_LOGOS: BrandLogo[] = [...BRAND_LOGOS_TIER1, ...BRAND_LOGOS_TIER2]

/**
 * Bộ sưu tập Visual Gallery: kết hợp ảnh chân dung/làm việc từ web cũ
 * và toàn bộ 49 ảnh hậu trường & thiết bị trong thư mục visual_gallery/ (đã chuyển HEIC/PNG → JPG).
 */
const UPLOADED_GALLERY_ITEMS: GalleryItem[] = Array.from({ length: 49 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0')
  return {
    id: `bts-${num}`,
    image: `/gallery/gallery-${num}.jpg`,
    caption: `BTS & Gear Study — Frame ${num}`,
  }
})

export const VISUAL_GALLERY: GalleryItem[] = [
  {
    id: 'old-01',
    image:
      'https://framerusercontent.com/images/QYkT4f0OqA7rpeWUUHOvM6i4Bw8.png?width=2048&height=1365',
    caption: 'On set — camera & tripod setup',
    isVideo: true,
  },
  {
    id: 'old-03',
    image:
      'https://framerusercontent.com/images/WJdjgBjevznZPsPtQy4rbafGKs.jpg?width=978&height=1304',
    caption: 'Event & conference production',
    isVideo: true,
  },
  ...UPLOADED_GALLERY_ITEMS,
]

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    id: 'video',
    title: 'Sản xuất Video',
    tag: 'QUẢNG CÁO, SOCIAL, MV, TVC',
    description:
      'Kể chuyện sống động bằng nhịp cắt sắc bén, motion graphics và color grading chuyên nghiệp cho TVC, TikTok, Reels và YouTube.',
  },
  {
    id: 'graphic',
    title: 'Thiết kế Đồ hoạ',
    tag: '2D DESIGN & KEY VISUAL',
    description:
      'Xây dựng key visual, bộ nhận diện hình ảnh và ấn phẩm truyền thông đồng bộ với định hướng video của chiến dịch.',
  },
  {
    id: 'strategy',
    title: 'Chiến lược Nội dung',
    tag: 'CÁC CHIẾN DỊCH MỤC TIÊU',
    description:
      'Xây dựng cấu trúc nội dung bám sát dữ liệu hành vi người xem để tối ưu hook, thời lượng giữ chân và hiệu quả lan tỏa.',
  },
  {
    id: 'photo',
    title: 'Nhiếp ảnh & Hậu kỳ',
    tag: 'CHỤP ẢNH, QUAY PHIM, DỰNG HÌNH',
    description:
      'Ghi lại trọn vẹn cảm xúc và chi tiết với hệ thống máy Sony Alpha / Cinema FX3, hậu kỳ retouching và grading chuẩn thương mại.',
  },
]

export const GEAR_LIST: GearItem[] = [
  {
    label: 'Camera Body',
    item: 'Sony Alpha A7 III & Cinema FX3',
    note: '4K Professional Imaging',
  },
  {
    label: 'Workstation',
    item: 'MacBook M1 Pro & Mac Studio M1 MAX',
    note: 'Apple Ecosystem',
  },
  {
    label: 'Optics / Lens',
    item: 'FE 28-70mm f/2.8, Viltrox 50mm f/1.8, FE 28-105mm f/2.8',
    note: 'High-Resolution Glass',
  },
  {
    label: 'Primary Software',
    item: 'Premiere Pro, After Effects, Final Cut Pro & CapCut Pro',
    note: 'Industry Standard Editing',
  },
  {
    label: 'Graphic Software',
    item: 'Adobe Photoshop & Illustrator',
    note: 'Visual & Branding Design',
  },
  {
    label: 'Storage Solution',
    item: 'Synology DiskStation DS1823xs 12TB',
    note: 'Fast & Safe RAID Storage',
  },
  {
    label: 'Studio Lighting',
    item: 'Amaran 300c (x3), 200x (x2), Nanlite FS-300B (x2), Godox V1',
    note: 'RGBWW & Bi-Color System',
  },
  {
    label: 'Creative Assets',
    item: 'Envato Elements & Freepik Premium',
    note: 'Licensed Resources',
  },
]
