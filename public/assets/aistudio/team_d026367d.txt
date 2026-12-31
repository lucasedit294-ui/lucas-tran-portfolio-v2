export interface TeamMember {
  id: string
  firstName: string
  lastName: string
  nickname?: string
  role: { vi: string; en: string }
  origin: { vi: string; en: string }
  photo: string
  photoPos?: string
  bio: { vi: string[]; en: string[] }
}

/**
 * DANH SÁCH ĐỘI NGŨ anhemShoot (12 THÀNH VIÊN THỰC TẾ)
 * Tone giọng: AntiAntiArt × Zorba — gãy gọn, lạnh lùng có gu, nhấn vào nghề, tính cách & “cái quái” riêng.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lucas-tran',
    firstName: 'LUCAS',
    lastName: 'TRAN',
    role: {
      vi: 'FOUNDER · PRODUCER & LEAD VIDEO EDITOR',
      en: 'FOUNDER · PRODUCER & LEAD VIDEO EDITOR',
    },
    origin: { vi: 'Bình Định', en: 'Binh Dinh' },
    photo: '/team/lucas-tran.jpg',
    photoPos: '50% 45%',
    bio: {
      vi: [
        'Điều hành anhemShoot, dựng phim, sản xuất TVC, sự kiện và hậu kỳ phim truyền hình. Ít khi to tiếng trên set nhưng cực kỳ khó tính ở timeline — lệch một nhịp nhạc hay thừa 3 frame là cắt lại từ đầu.',
        'Say mê chủ nghĩa Khắc kỷ, triết học Hiện sinh, Carl Jung và Socrates — mang nguyên thứ tĩnh tại và tự vấn đó vào từng khuôn hình. Với anh, tôn chỉ lớn nhất không phải chạy theo hào nhoáng, mà là tôn thờ chính công việc mình làm.',
      ],
      en: [
        'Runs anhemShoot, cuts commercials, live events, and broadcast drama. Quiet on set, ruthless on the timeline — three extra frames or a soft beat and it gets trimmed.',
        'Drawn to Stoicism, Existentialism, Carl Jung, and Socrates — bringing that same stillness and relentless self-questioning into every frame. His only creed: forget the hype, worship the craft.',
      ],
    },
  },
  {
    id: 'chris-tran',
    firstName: 'CHRIS',
    lastName: 'TRAN',
    role: {
      vi: 'DIRECTOR · CINEMATOGRAPHER',
      en: 'DIRECTOR · CINEMATOGRAPHER',
    },
    origin: { vi: 'USA · Sài Gòn', en: 'USA · Saigon' },
    photo: '/team/chris-tran.jpg',
    bio: {
      vi: [
        'Trở về sau nhiều năm học và làm nghề tại Mỹ. Đạo diễn & quay phim, chuyên xử lý những kịch bản cần nhịp kể gãy gọn và góc nhìn có gai.',
        'Hơi tưng tửng, thích trêu người và hay diện áo “Need money for BMW” — nhưng cứ bước vào bối cảnh là lỳ và cực kỳ sòng phẳng với từng khung hình. Không ưng là quay lại, không nể ai.',
      ],
      en: [
        'Back from years studying and shooting in the U.S. Directs and shoots work that favors sharp pacing, dry humor, and unpolished honesty over safe corporate gloss.',
        'Smart-ass energy, wears a “Need money for BMW” tee — yet dead serious the second cameras roll. If a take feels flat, he shoots it again.',
      ],
    },
  },
  {
    id: 'phillip-ng',
    firstName: 'PHILLIP',
    lastName: 'NG',
    role: {
      vi: 'DIRECTOR OF PHOTOGRAPHY (DOP) · CINEMATOGRAPHER',
      en: 'DIRECTOR OF PHOTOGRAPHY (DOP) · CINEMATOGRAPHER',
    },
    origin: { vi: 'USA · Sài Gòn', en: 'USA · Saigon' },
    photo: '/team/phillip-ng.jpg',
    bio: {
      vi: [
        'Cũng là một “anh trai” từ Mỹ về. Đảm nhiệm DOP và hình ảnh — ám ảnh nhẹ với độ rơi ánh sáng, tỉ lệ khung hình và chuyển động máy sạch.',
        'Ít nói, làm nhanh, không diễn sâu. Trong khi cả phòng còn đang bàn nên đặt máy ở đâu thì Phillip đã setup xong và quay luôn góc khó nhất.',
      ],
      en: [
        'U.S.-trained DOP focused on falloff, focal compression, and clean camera movement. Allergic to noisy lighting and pointless gimbal gymnastics.',
        'Minimal small talk, zero ego. While everyone else debates the blocking, Phillip has already rigged the lens and nailed the shot.',
      ],
    },
  },
  {
    id: 'thuong-mai',
    firstName: 'THUONG',
    lastName: 'MAI',
    nickname: 'AKA ALADIN',
    role: {
      vi: 'HEAD GAFFER · LIGHTING DIRECTOR',
      en: 'HEAD GAFFER · LIGHTING DIRECTOR',
    },
    origin: { vi: 'Bình Định', en: 'Binh Dinh' },
    photo: '/team/thuong-mai.jpg',
    bio: {
      vi: [
        'Phụ trách ánh sáng toàn bộ hiện trường của team. Chuyên trị những bối cảnh chật hẹp, đèn trần xấu tệ và lịch setup tính bằng phút.',
        'Biệt danh Aladin, nhìn như dân phượt vừa phóng xe qua ba cái đèo. Độc chiêu: không cần nhiều đèn, chỉ cần đúng một nguồn Key, một miếng vải đen và sự im lặng khi đang cân sáng.',
      ],
      en: [
        'Head Gaffer running every light rig on set. Specializes in ugly fluorescent rooms, tight schedules, and making cheap locations look expensive.',
        'Goes by Aladin and pulls up looking like he just crossed three mountain passes. Prefers one honest key, negative fill, and silence while dialing exposure.',
      ],
    },
  },
  {
    id: 'mark-pham',
    firstName: 'MARK',
    lastName: 'PHAM',
    role: {
      vi: 'PHOTOGRAPHER · VIDEOGRAPHER',
      en: 'PHOTOGRAPHER · VIDEOGRAPHER',
    },
    origin: { vi: 'Sài Gòn', en: 'Saigon' },
    photo: '/team/mark-pham.jpg',
    bio: {
      vi: [
        'Hơn 15 năm cầm máy thương mại cả ảnh tĩnh lẫn video. Đi qua đủ đời máy, đủ loại khách khó tính nên rất ít thứ trên đời còn làm Mark bất ngờ.',
        'Gu ăn mặc chỉn chu, thần thái hơi “ngầu lòi” nhưng làm việc cực kỳ thực tế. Không nói lý thuyết dài dòng — cầm máy lên, bấm ba tấm, chọn ra tấm đắt nhất.',
      ],
      en: [
        'Fifteen-plus years shooting commercial stills and motion. Seen every camera trend and every difficult client, which leaves very little room for panic.',
        'Sharp personal style, zero fluff on set. Doesn’t pitch theories — lifts the lens, fires three frames, keeps the one that matters.',
      ],
    },
  },
  {
    id: 'trinh-ky',
    firstName: 'TRINH',
    lastName: 'KY',
    role: {
      vi: 'LIVESTREAM PRODUCER · VIDEOGRAPHER',
      en: 'LIVESTREAM PRODUCER · VIDEOGRAPHER',
    },
    origin: { vi: 'Bình Định', en: 'Binh Dinh' },
    photo: '/team/trinh-ky.jpg',
    bio: {
      vi: [
        'Chuyên vận hành livestream đa máy quay và quay hình sự kiện trực tiếp — nơi không có nút Ctrl+Z và sai một giây là cả nghìn người xem thấy.',
        'Vẻ ngoài thư sinh, đeo kính gọn gàng như sinh viên kiến trúc, nhưng độ lì khi rớt mạng hay đổi kịch bản đột xuất thì thuộc hàng hiếm. On-air với Kỳ là không có chữ “hoảng”.',
      ],
      en: [
        'Runs multi-camera livestreams and live event broadcasts — the one format with no second take and no Ctrl+Z.',
        'Looks like a quiet architecture student, operates like air traffic control. When Wi-Fi drops or scripts flip mid-show, he stays eerily calm.',
      ],
    },
  },
  {
    id: 'pham-son',
    firstName: 'PHAM',
    lastName: 'SON',
    role: {
      vi: 'COMMERCIAL PHOTOGRAPHER',
      en: 'COMMERCIAL PHOTOGRAPHER',
    },
    origin: { vi: 'Sài Gòn', en: 'Saigon' },
    photo: '/team/pham-son.jpg',
    bio: {
      vi: [
        'Gương mặt trẻ nhất mảng chụp ảnh của team — chuyên sự kiện, chân dung và bộ ảnh cần chất đời tự nhiên không diễn.',
        'Kiểu người hay ngồi góc quán sách quan sát người qua lại nhiều hơn là nói. Chính cái tính quan sát kỹ đó giúp ảnh của Sơn thường bắt trúng những khoảnh khắc người khác vừa bỏ lỡ.',
      ],
      en: [
        'The youngest shooter on the roster, covering events, portraits, and commercial sets with an unforced, documentary eye.',
        'Spends more time watching from quiet corners than talking. That habit is exactly why he catches the split-second frames everyone else misses.',
      ],
    },
  },
  {
    id: 'trung-nghia',
    firstName: 'TRUNG',
    lastName: 'NGHIA',
    role: {
      vi: 'VISUAL ARTIST · GRAPHIC DESIGNER',
      en: 'VISUAL ARTIST · GRAPHIC DESIGNER',
    },
    origin: { vi: 'Vĩnh Long', en: 'Vinh Long' },
    photo: '/team/trung-nghia.jpg',
    bio: {
      vi: [
        'Thiết kế Key Visual, poster và toàn bộ phần hình ảnh mang tính cá tính mạnh của team. Dị ứng nặng với kiểu thiết kế “an toàn”, “hợp thị hiếu”.',
        'Có chất quái, hơi điên và mang tâm hồn cowboy giữa Sài Gòn — thích phá luật bố cục hơn là làm đúng khuôn mẫu. Brief càng mở, Nghĩa vẽ càng dữ.',
      ],
      en: [
        'Handles key visuals, posters, and anything that needs real visual teeth. Allergic to safe templates and committee-approved blandness.',
        'Part rebel, part mad artist, full cowboy spirit in the middle of Saigon. Give him a loose brief and he’ll break the grid in the best way possible.',
      ],
    },
  },
  {
    id: 'nhan-do',
    firstName: 'NHAN',
    lastName: 'DO',
    role: {
      vi: 'UI/UX DESIGNER · WEB DEVELOPER',
      en: 'UI/UX DESIGNER · WEB DEVELOPER',
    },
    origin: { vi: 'Đơn Dương, Lâm Đồng', en: 'Don Duong, Lam Dong' },
    photo: '/team/nhan-do.jpg',
    bio: {
      vi: [
        'Thiết kế giao diện và dựng toàn bộ phần web — giữ cho mọi thứ chạy mượt, tải nhanh và gọn gàng đúng chuẩn tối giản.',
        'Trái ngược hoàn toàn với hội làm phim ồn ào, Nhân hay đứng ngoài rìa, đeo kính đen, khoanh tay và nói đúng số câu cần nói. Nhưng đụng vào code và pixel là khó tính không thua gì đạo diễn.',
      ],
      en: [
        'Designs the UI and ships the web stack — keeping every interaction fast, minimal, and rock solid.',
        'The quiet counterbalance to a loud film crew: dark shades, arms folded, speaks only when needed. Just as obsessive about spacing and bugs as any director is about a cut.',
      ],
    },
  },
  {
    id: 'jimmy-hai',
    firstName: 'JIMMY',
    lastName: 'HAI',
    role: {
      vi: 'PRO VIDEO EDITOR · POST-PRODUCTION',
      en: 'PRO VIDEO EDITOR · POST-PRODUCTION',
    },
    origin: { vi: 'Ea Phê, Đắk Lắk', en: 'Ea Phe, Dak Lak' },
    photo: '/team/jimmy-hai.jpg',
    photoPos: '50% 42%',
    bio: {
      vi: [
        'Hơn 5 năm sống chung với timeline và hậu kỳ. Nhìn ngoài tuy nhỏ bé và mỏng manh vậy thôi, chứ độ lì thì thuộc hàng top — ngồi dựng xuyên đêm tới 6h sáng vẫn chưa chịu bước ra khỏi phòng.',
        'Không tranh luận dài dòng hay giải thích nhiều: ngoài đời có chuyện gì khó, cứ ném hết vào Premiere Pro để anh giải quyết.',
      ],
      en: [
        'Five-plus years deep in post-production. Looks small and delicate on the outside, but stubborn as hell — still glued to the edit bay at 6 a.m. refusing to clock out.',
        'Zero drama, no long meetings: whatever the problem is, throw it into Premiere Pro and let him cut his way through it.',
      ],
    },
  },
  {
    id: 'louis-ng',
    firstName: 'LOUIS',
    lastName: 'NG',
    role: {
      vi: 'GRAPHIC DESIGNER · TYPOGRAPHY & COLOR',
      en: 'GRAPHIC DESIGNER · TYPOGRAPHY & COLOR',
    },
    origin: { vi: 'Sài Gòn', en: 'Saigon' },
    photo: '/team/louis-ng.jpg',
    photoPos: '50% 25%',
    bio: {
      vi: [
        'Một nghệ sĩ thực thụ của con chữ, typography và màu sắc. Không chỉ xếp layout cho đẹp — Louis cảm nhận từng nét chữ, khoảng thở kerning và sắc độ như một thứ ngôn ngữ riêng không ai bắt chước được.',
        'Sống thẳng thắn, tự do và trân trọng trọn vẹn bản sắc của chính mình. Cái tinh tế, sắc sảo và nhạy cảm thẩm mỹ đó đi thẳng vào từng ấn phẩm — nhìn qua một lần là nhận ra dấu tay Louis.',
      ],
      en: [
        'A true artist of letterforms, typography, and color. Louis doesn’t just arrange layouts — he treats every stroke, kerning gap, and palette shift like a living language nobody else can imitate.',
        'Unapologetically himself, queer and proud, with a sharp creative eye and deep respect for craft. That honesty and aesthetic precision show up in every piece — unmistakable at a single glance.',
      ],
    },
  },
  {
    id: 'le-giabao',
    firstName: 'LE',
    lastName: 'GIABAO',
    role: {
      vi: 'PHOTOGRAPHER · VIDEOGRAPHER',
      en: 'PHOTOGRAPHER · VIDEOGRAPHER',
    },
    origin: { vi: 'Vĩnh Long', en: 'Vinh Long' },
    photo: '/team/le-giabao.jpg',
    photoPos: '50% 30%',
    bio: {
      vi: [
        'Gương mặt trẻ đầy năng lượng, mạnh mẽ nhưng mang một góc nhìn hơi mơ mộng trước ánh sáng và khung hình đêm. Tín đồ trung thành của máy crop — vì với Bảo, cảm xúc và khoảnh khắc quan trọng hơn chuyện kích thước cảm biến.',
        'Rất lì trong công việc: lịch quay có kéo dài hay phải đuổi theo từng góc khó giữa đám đông, Bảo vẫn ôm máy bấm đến khi bắt được đúng frame khiến cả team gật đầu.',
      ],
      en: [
        'Strong, energetic young shooter with a daydreamer’s eye for neon reflections and night frames. A proud crop-sensor loyalist — believes emotion and timing beat sensor size every time.',
        'Stubborn as they come on set: long call sheets, tight crowds, moving subjects — he keeps firing until he nails the exact frame that stops the room.',
      ],
    },
  },
]
