export type ArticleCategory =
  | 'Film & Editing'
  | 'Color & Camera'
  | 'Event & Photo'
  | 'Short-Form'

export interface ArticleSection {
  heading: { vi: string; en: string }
  paragraphs: { vi: string[]; en: string[] }
  bullets?: { vi: string[]; en: string[] }
  tip?: { vi: string; en: string }
}

export interface ArticleItem {
  slug: string
  category: ArticleCategory
  date: string
  readTime: string
  source: string
  sourceUrl: string
  cover: string
  title: { vi: string; en: string }
  summary: { vi: string; en: string }
  takeaways: { vi: string[]; en: string[] }
  sections: ArticleSection[]
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Film & Editing',
  'Color & Camera',
  'Event & Photo',
  'Short-Form',
]

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'nhip-dung-micro-stories-cho-phim-thuong-mai',
    category: 'Film & Editing',
    date: '2026-12',
    readTime: '7 MIN',
    source: 'Frame.io Insider / No Film School',
    sourceUrl: 'https://blog.frame.io',
    cover: '/gallery/gallery-01.jpg',
    title: {
      vi: 'Nhịp dựng phim & kiến trúc “Micro-Stories” giữ chân khán giả suốt timeline',
      en: 'Editing Pacing & Micro-Story Architecture That Holds Attention',
    },
    summary: {
      vi: 'Phân tích chuyên sâu từ Frame.io Insider & No Film School về quy tắc Walter Murch, cách xây chuỗi cảnh toàn → trung → cận, cắt theo chuyển động và kiểm soát đường cong năng lượng cho TVC & recap.',
      en: 'A deep dive inspired by Frame.io Insider and No Film School into Walter Murch’s Rule of Six, shot sequencing, match-on-action editing, and pacing curves for commercial and recap timelines.',
    },
    takeaways: {
      vi: [
        'Cảm xúc luôn đứng trên kỹ thuật: Walter Murch chấm 51% cho cảm xúc trong Rule of Six, còn tính liên tục không gian chỉ chiếm 4%.',
        'Mỗi 10–20 giây trên timeline nên cấu thành một micro-story khép kín (Setup → Action → Reaction).',
        'Đừng giữ tốc độ cắt đều đặn từ đầu đến cuối — hãy thiết kế đường cong năng lượng có đỉnh và thung lũng nghỉ.',
        'L-Cut và J-Cut giúp xóa tan cảm giác “cắt giật”, làm mượt chuyển cảnh giữa phỏng vấn và B-roll.',
      ],
      en: [
        'Emotion outweighs mechanics: Walter Murch assigns 51% weight to emotion in the Rule of Six, versus just 4% to spatial continuity.',
        'Structure every 10–20 seconds as a closed micro-story (Setup → Action → Reaction).',
        'Avoid flat cutting speed—engineer an energy curve with intentional peaks and quiet valleys.',
        'Use L-cuts and J-cuts to dissolve jarring visual edits between interviews and B-roll.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Tư duy dựng phim từ “Rule of Six” của Walter Murch',
          en: '1. Thinking Like Walter Murch’s Rule of Six',
        },
        paragraphs: {
          vi: [
            'Trong cuốn “In the Blink of an Eye” thường xuyên được trích dẫn trên Frame.io Insider và No Film School, huyền thoại dựng phim Walter Murch đưa ra thứ tự ưu tiên gồm 6 tiêu chí cho mỗi nhát cắt. Điều khiến nhiều editor mới bất ngờ nhất là yếu tố kỹ thuật “đúng trục” hay “khớp vị trí tay” chỉ xếp ở cuối bảng.',
            'Khi xem một video TVC hay recap sự kiện, não bộ khán giả tha thứ rất nhanh cho việc một vị khách đổi tư thế nhẹ giữa hai góc máy, nhưng lại rời đi ngay lập tức nếu nhịp cắt phá vỡ cảm xúc hoặc sự tò mò đang dâng lên.',
          ],
          en: [
            'In “In the Blink of an Eye,” regularly cited by Frame.io Insider and No Film School, veteran editor Walter Murch ranks six criteria for every cut. Most junior editors are surprised to learn that technical continuity sits at the very bottom.',
            'Viewers forgive a slightly mismatched hand position in a commercial or event recap almost immediately—yet they abandon a video the second a cut breaks emotional momentum.',
          ],
        },
        bullets: {
          vi: [
            'Cảm xúc (Emotion — 51%): Nhát cắt có phản ánh đúng điều khán giả nên cảm thấy không?',
            'Câu chuyện (Story — 23%): Nó có đẩy thông tin hoặc diễn biến tiến lên không?',
            'Nhịp điệu (Rhythm — 10%): Thời điểm cắt có rơi đúng vào “nhịp tim” của cảnh và nhạc không?',
            'Đường dẫn mắt (Eye-trace — 7%) & Mặt phẳng 2D (5%) & Không gian 3D (4%).',
          ],
          en: [
            'Emotion (51%): Does the cut stay true to what the audience should feel right now?',
            'Story (23%): Does it advance narrative clarity or energy?',
            'Rhythm (10%): Does it land on a musically satisfying psychological beat?',
            'Eye-trace (7%), 2D plane of screen (5%), and 3D spatial continuity (4%).',
          ],
        },
      },
      {
        heading: {
          vi: '2. Chia nhỏ timeline thành từng “Micro-Story”',
          en: '2. Build Micro-Stories Inside Every Sequence',
        },
        paragraphs: {
          vi: [
            'Thay vì xếp toàn bộ footage đẹp vào timeline như một slide ảnh động, hãy nhóm chúng thành từng câu chuyện siêu nhỏ dài 8–18 giây. Mỗi cụm nên hoàn thành trọn vẹn một ý: không gian ở đâu, ai đang làm gì, và cảm xúc đọng lại là gì.',
            'Công thức kinh điển nhất trên trường quay thương mại là bộ ba Thiết lập (Wide) → Hành động (Medium/Tracking) → Phản ứng (Close-up). Ngay cả khi tắt hết tiếng, người xem vẫn hiểu chính xác điều gì vừa diễn ra và vì sao khoảnh khắc đó quan trọng.',
          ],
          en: [
            'Instead of chaining pretty shots like a moving slideshow, group clips into 8–18 second micro-stories. Each cluster should answer three cues: where we are, what is happening, and how it feels.',
            'The classic commercial triad—Wide (establish), Medium/Tracking (action), Close-up (reaction)—reads effortlessly even on mute.',
          ],
        },
        tip: {
          vi: 'Trước khi dựng recap sự kiện dài 2–3 phút, hãy viết 6–8 gạch đầu dòng tương ứng với từng micro-story (Đón khách → Check-in → Khai mạc → Cao trào → Tương tác → Bế mạc).',
          en: 'Before cutting a 2–3 minute event recap, outline 6–8 beat blocks (Arrival → Energy → Opening → Peak → Reaction → Finale) as mini timelines.',
        },
      },
      {
        heading: {
          vi: '3. Cắt theo chuyển động (Cut on Action) & đường dẫn mắt',
          en: '3. Cut on Action & Respect Eye-Trace',
        },
        paragraphs: {
          vi: [
            'Một trong những bí quyết giúp đường cắt “vô hình” là luôn cắt giữa lúc hành động đang đạt vận tốc cao nhất — chẳng hạn khi diễn giả vung tay, người mẫu quay đầu, nhân viên rót cà phê hay đèn sân khấu bùng nổ. Động lượng thị giác sẽ kéo mắt người xem xuyên qua điểm nối mà không hề nhận ra máy quay đã đổi góc.',
            'Kết hợp thêm Eye-trace: nếu chủ thể ở góc A đang nằm bên phải khung hình, hãy ưu tiên điểm nhấn của góc B xuất hiện ở gần vùng đó. Khoảng cách mắt phải di chuyển càng ngắn, người xem càng thấy bản dựng mượt mà và sang trọng.',
          ],
          en: [
            'To make edits disappear, slice at the peak velocity of motion—a speaker gesturing, a chef tossing flame, a singer turning toward the crowd. Kinetic momentum carries attention seamlessly across the cut.',
            'Pair this with eye-trace discipline: if the bright focal point of Shot A sits on the right third, place the next key element nearby so viewers never have to hunt across the frame.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Điều tiết “nhịp thở” & sử dụng đường cong năng lượng',
          en: '4. Engineer Pacing Curves & Breathing Room',
        },
        paragraphs: {
          vi: [
            'Rất nhiều bản dựng sự kiện mắc hội chứng “max energy từ giây đầu đến giây cuối”: cắt 0.3 giây mỗi shot kèm whoosh và flash liên tục. Sau 25 giây, não người xem bị bão hòa và không còn phân biệt được đâu là điểm cao trào thật sự.',
            'Hãy vẽ nhịp độ như một biểu đồ sóng: sau một đoạn montage dồn dập 12–16 frame mỗi shot, chủ động thả một khung hình tĩnh hoặc slow-motion 3–4 giây để khán giả “thở” và cảm nhận nụ cười, ánh đèn hoặc câu nói đắt giá nhất. Chính sự tương phản mới tạo ra cảm xúc nổi da gà.',
          ],
          en: [
            'Many recap edits trap themselves in nonstop max-intensity cutting—0.3s clips, risers, and flashes straight through. After 25 seconds, viewer brains flatten out and lose all sense of climax.',
            'Design pacing like a waveform: follow an intense 12-frame montage with a deliberate 3–4 second slow-motion hold. Emotional impact comes from contrast, never constant speed.',
          ],
        },
        bullets: {
          vi: [
            'Đoạn mở (0–10s): Nhanh vừa đủ để neo chú ý, nêu rõ quy mô và chủ đề.',
            'Đoạn thân: Xen kẽ nhịp nói phỏng vấn (J-Cut/L-Cut) với chuỗi B-roll ngắn có điểm nghỉ.',
            'Cao trào (Climax): Tăng mật độ cắt, dồn âm thanh riser trước khi thả silence 0.5s rồi bùng nổ.',
            'Đoạn kết (Outro): Giảm tốc dần bằng 2–3 khung hình toàn sâu lắng trước khi đóng logo.',
          ],
          en: [
            'Opening (0–10s): Fast hook establishing scale, vibe, and stakes immediately.',
            'Body: Alternate voiceover/interview L-cuts with crisp B-roll micro-stories.',
            'Climax: Tighten cut density into a brief audio drop before the final impact beat.',
            'Outro: Decelerate gracefully with wide emotional holds before landing on the logo.',
          ],
        },
      },
      {
        heading: {
          vi: '5. Quy trình rough-cut sạch sẽ bằng Audio trước Hình',
          en: '5. Build the Radio Edit First (Audio-Led Cut)',
        },
        paragraphs: {
          vi: [
            'Các editor kỳ cựu tại Hollywood và studio quảng cáo luôn khóa “Radio Edit” trước khi chọn những cảnh B-roll đẹp nhất. Bạn dựng hoàn chỉnh phần thoại, voiceover, đoạn nhạc chính và các điểm lặng cảm xúc trên màn hình đen rồi nghe lại như một tập podcast.',
            'Nếu chỉ nghe âm thanh mà câu chuyện vẫn mạch lạc và lôi cuốn, khâu phủ hình sau đó sẽ cực kỳ nhanh, sắc gọn và không bao giờ rơi vào cảnh dư thừa footage.',
          ],
          en: [
            'Top commercial editors lock a “Radio Edit” before touching flashy B-roll. Assemble dialogue, VO, music structure, and emotional pauses first—then listen with your eyes closed.',
            'If the story feels gripping as pure audio, laying visuals on top becomes effortless and every shot earns its frame.',
          ],
        },
      },
    ],
  },
  {
    slug: 'color-correction-truoc-color-grading',
    category: 'Color & Camera',
    date: '2026-12',
    readTime: '7 MIN',
    source: 'No Film School / Mixing Light',
    sourceUrl: 'https://nofilmschool.com',
    cover: '/gallery/gallery-25.jpg',
    title: {
      vi: 'Chỉnh màu điện ảnh chuyên sâu: Từ Color Correction đến tách lớp màu sạch da',
      en: 'Cinematic Color Pipeline: Balanced Correction to Clean Skin Separation',
    },
    summary: {
      vi: 'Quy trình node/layer chuẩn Hollywood tổng hợp từ No Film School & Mixing Light: đọc Vectorscope/Waveform, chuẩn hóa đa máy quay, đặt điểm tương phản và bảo vệ tông da tự nhiên.',
      en: 'A studio-grade color pipeline drawn from No Film School and Mixing Light: reading scopes, matching multi-cam setups, shaping contrast ratios, and protecting natural skin tones.',
    },
    takeaways: {
      vi: [
        'Không bao giờ áp creative LUT trực tiếp lên file Log chưa qua CST (Color Space Transform) hoặc cân bằng sáng.',
        'Đọc Scopes (Waveform, Parade, Vectorscope) đáng tin cậy hơn đôi mắt bị mỏi sau 2 tiếng nhìn màn hình.',
        'Màu da người luôn nằm xoay quanh trục Skin Tone Line trên Vectorscope bất kể chủng tộc hay ánh sáng.',
        'Độ sâu điện ảnh sinh ra từ tỷ lệ tương phản vùng sáng/tối và tách màu (split-toning), không phải kéo bão hòa tổng.',
      ],
      en: [
        'Never drop a creative LUT directly on un-normalized Log footage before exposure and color space transforms.',
        'Trust Waveform, RGB Parade, and Vectorscope far more than tired eyes after two hours in a grading suite.',
        'Human skin tones consistently cluster along the Vectorscope skin-tone line.',
        'Cinematic depth comes from clean contrast ratios and subtle split-toning, never brute-force saturation.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Vì sao phải tách bạch Color Correction và Color Grading?',
          en: '1. Why Correction Must Always Precede Grading',
        },
        paragraphs: {
          vi: [
            'Theo các bài viết chuyên môn trên Mixing Light và No Film School, 80% lỗi màu “giả” hoặc “đục” đến từ việc editor nóng vội kéo một LUT màu phim lên đoạn footage vẫn còn sai cân bằng trắng hoặc chênh sáng giữa hai góc máy.',
            'Color Correction là bước kỹ thuật đưa toàn bộ clip về một điểm xuất phát trung tính, đồng nhất độ phơi sáng, điểm đen và cân bằng trắng giữa Sony FX3, A7 III hay drone. Chỉ khi cả chuỗi cảnh cùng “nói chung một ngôn ngữ”, bước Color Grading sáng tạo mới phát huy trọn vẹn chất điện ảnh.',
          ],
          en: [
            'As Mixing Light and No Film School repeatedly emphasize, 80% of muddy or artificial grades happen when editors slap creative LUTs onto unbalanced, mismatched footage.',
            'Color Correction is the technical foundation—matching white balance, black levels, and exposure across cameras like Sony FX3, A7 III, and drones. Once every shot speaks the same neutral language, creative grading holds together seamlessly.',
          ],
        },
        bullets: {
          vi: [
            'Bước 1 (Transform): Chuyển từ S-Log3 / S-Gamut3.Cine sang không gian chuẩn Rec.709 hoặc DaVinci Wide Gamut.',
            'Bước 2 (Exposure): Kéo độ sáng tổng thể đúng mức và giữ vùng da nằm quanh 50–65 IRE.',
            'Bước 3 (Balance): Dùng RGB Parade căn đều ba kênh R-G-B trên vùng xám/trắng trung tính.',
            'Bước 4 (Shot Match): Đồng bộ liên tiếp các góc máy trong cùng một bối cảnh trước khi tạo Mood.',
          ],
          en: [
            'Step 1 (Transform): Convert S-Log3 / S-Gamut3.Cine accurately into Rec.709 or DaVinci Wide Gamut.',
            'Step 2 (Exposure): Set overall luminance with facial midtones sitting near 50–65 IRE.',
            'Step 3 (Balance): Align R-G-B channels on neutral whites/grays using the RGB Parade.',
            'Step 4 (Match): Match adjacent angles inside the same scene before touching creative mood.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Đọc Scopes thay vì tin vào cảm giác mắt thường',
          en: '2. Trust Scopes Over Fatigued Eyes',
        },
        paragraphs: {
          vi: [
            'Mắt người có khả năng tự thích nghi rất mạnh: nếu bạn nhìn một khung hình ám vàng quá 5 phút, não sẽ tự động hiệu chỉnh nó thành “trắng”. Đó là lý do nhiều bản dựng trông ổn lúc 2 giờ sáng nhưng sáng hôm sau mở lại thấy da ngả xanh hoặc quá rực.',
            'Ba công cụ bắt buộc phải mở song song khi chỉnh màu là Waveform (kiểm soát sáng/tối từ 0 đến 100 IRE), RGB Parade (phát hiện ám màu ngay lập tức ở vùng shadow hoặc highlight) và Vectorscope (đo độ bão hòa và đường da chuẩn).',
          ],
          en: [
            'Human eyes auto-white-balance within minutes: stare at a yellow cast long enough and it begins to look neutral. That explains why a late-night grade often looks glaringly green or oversaturated the next morning.',
            'Always keep three scopes visible: Waveform (0–100 IRE luminance control), RGB Parade (instant shadow/highlight color cast checks), and Vectorscope (saturation caps and skin-tone alignment).',
          ],
        },
      },
      {
        heading: {
          vi: '3. Hình khối tương phản: Chữ S mềm & điểm đen vững',
          en: '3. Sculpting Contrast: Soft S-Curves & Confident Blacks',
        },
        paragraphs: {
          vi: [
            'Sự khác biệt lớn nhất giữa video quay nghiệp dư và phim thương mại cao cấp nằm ở cách kiểm soát độ tương phản (Contrast Ratio). Khi editor sợ mất chi tiết vùng tối và kéo Shadows lên quá cao, hình ảnh mất hẳn chiều sâu khối và trông xám xịt.',
            'Thay vì cắt cụt chi tiết đen, hãy dùng đường cong chữ S nhẹ (soft S-curve) với điểm roll-off mềm ở vùng highlight để giữ ánh đèn và bầu trời mịn màng như film nhựa, đồng thời hạ chân black xuống quanh 3–7 IRE để khung hình có độ “đầm” và lực thị giác.',
          ],
          en: [
            'The biggest gap between amateur video and polished commercial cinema is contrast discipline. Lifting shadows excessively out of fear of losing detail leaves images flat and milky.',
            'Shape a gentle S-curve with smooth highlight roll-off so lamps and skies mimic celluloid softness, while anchoring true blacks around 3–7 IRE for decisive visual punch.',
          ],
        },
        tip: {
          vi: 'Thử tắt saturation tạm thời (nhấn Monochrome) khi kéo tương phản: nếu khung hình đen trắng vẫn tách lớp chủ thể đẹp, lúc bật màu lại hình ảnh sẽ cực kỳ có chiều sâu.',
          en: 'Temporarily view your timeline in monochrome while sculpting contrast: if the frame pops in black-and-white, color will look exponentially richer when restored.',
        },
      },
      {
        heading: {
          vi: '4. Bảo vệ tông da (Skin Tone) & nghệ thuật Split-Toning',
          en: '4. Protecting Skin Tones & Subtle Split-Toning',
        },
        paragraphs: {
          vi: [
            'Khi muốn khung hình ấm áp hoặc lạnh lẽo hơn, đừng kéo toàn bộ Saturation hoặc Tint trên toàn frame. Hãy giữ vùng da trung thực bằng cách đối chiếu đường Skin Tone Line trên Vectorscope, sau đó dùng công cụ Wheels hoặc Curves để tạo độ tách màu nhẹ nhàng.',
            'Màu sắc trong phim thương mại thường tận dụng tương phản màu bổ trợ: đẩy nhẹ vùng tối (Shadows) sang xanh lạnh (teal/cyan) trong khi giữ vùng trung và sáng (Midtones/Highlights) ấm nhẹ (amber). Chỉ cần dịch chuyển 3–5%, chủ thể đã tách hẳn khỏi hậu cảnh mà vẫn tự nhiên.',
          ],
          en: [
            'Resist pushing global saturation or extreme tints across skin. Anchor facial tones along the Vectorscope skin-tone line, then introduce mood gently through split-toning.',
            'Subtle complementary separation—cooling shadows slightly toward teal while warming highlights toward amber—adds instant three-dimensional depth without screaming “heavy filter.”',
          ],
        },
      },
    ],
  },
  {
    slug: 'phoi-sang-log-sony-fx3-giu-dynamic-range',
    category: 'Color & Camera',
    date: '2026-11',
    readTime: '6 MIN',
    source: 'CineD / PremiumBeat',
    sourceUrl: 'https://www.cined.com',
    cover: '/gallery/gallery-07.jpg',
    title: {
      vi: 'Phơi sáng Log trên Sony FX3 & A7 III: Làm chủ Dual Base ISO và dynamic range',
      en: 'Exposing Log on Sony FX3 & A7 III: Dual Base ISO & Dynamic Range Mastery',
    },
    summary: {
      vi: 'Tổng hợp số liệu lab từ CineD và kinh nghiệm trường quay PremiumBeat về S-Log3, kỹ thuật ETTR (+1.0 đến +1.7 EV), chọn Dual Base ISO 800/12800 và kiểm soát highlight thực tế.',
      en: 'Lab-backed guidance from CineD and PremiumBeat on shooting S-Log3, smart ETTR overexposure, leveraging Sony FX3’s 800/12800 Dual Base ISO, and protecting highlights on set.',
    },
    takeaways: {
      vi: [
        'Trên Sony FX3, hai mức ISO nền sạch nhất là ISO 800 và ISO 12800 — đừng dừng ở ISO 3200–6400 trong môi trường tối.',
        'S-Log3 sạch noise nhất khi phơi dư sáng nhẹ (+1.0 đến +1.7 stop) với điều kiện không làm cháy vùng sáng quan trọng.',
        'Luôn bật Zebra (94+ IRE) và Gamma Display Assist / Monitoring LUT để nhìn đúng độ phơi sáng trên màn hình nhỏ.',
        'Bố cục sạch, khoảng cách máy và tiêu cự tạo cảm xúc mạnh hơn thông số bitrate hay độ phân giải 8K.',
      ],
      en: [
        'Sony FX3 delivers its cleanest noise floors at ISO 800 and ISO 12800—jump straight past messy mid-ISOs in dark venues.',
        'Exposing S-Log3 +1.0 to +1.7 stops brighter yields dramatically cleaner shadows without sacrificing highlight detail.',
        'Enable Zebra warnings (94+ IRE) and a monitoring LUT so you never guess exposure on dim field displays.',
        'Intentional framing and focal-length choice create far stronger emotion than spec-sheet resolutions.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Hiểu đúng bản chất Dual Base ISO trên Sony FX3',
          en: '1. Mastering Dual Base ISO on the Sony FX3',
        },
        paragraphs: {
          vi: [
            'Các bài đo thực tế từ phòng lab CineD chứng minh rằng cảm biến của Sony FX3 (và A7S III) vận hành theo hai mạch khuếch đại độc lập tại ISO 800 và ISO 12800 trong chế độ Cine EI / S-Log3. Điều này có nghĩa là noise ở ISO 12800 thực chất sạch hơn đáng kể so với ISO 5000 hoặc 6400.',
            'Khi quay tiệc cưới, sự kiện ánh sáng yếu hoặc đêm nhạc, nếu mức ISO 800 không đủ sáng ngay cả khi mở khẩu f/2.8, hãy chuyển thẳng lên ISO 12800 và dùng ND filter (hoặc hạ nhẹ khẩu độ) nếu hơi dư sáng thay vì cố bám ở dải ISO trung gian dễ nhiễu hạt.',
          ],
          en: [
            'CineD lab tests confirm the Sony FX3 sensor utilizes two native analog gain circuits at ISO 800 and ISO 12800 in S-Log3. As a result, ISO 12800 actually renders dramatically cleaner shadow gradients than ISO 5000 or 6400.',
            'During dark concerts or hotel ballrooms, skip noisy intermediate ISOs entirely—jump cleanly to ISO 12800 and trim excess light with variable ND filtration when needed.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Kỹ thuật ETTR (+1.0 đến +1.7 EV) không cháy sáng',
          en: '2. Controlled ETTR Without Clipping Highlights',
        },
        paragraphs: {
          vi: [
            'Đường cong Log dồn rất ít bit dữ liệu vào vùng tối (Shadows) và dành phần lớn băng thông cho vùng trung (Midtones) và vùng sáng (Highlights). Vì vậy nếu quay đúng vạch 0 EV rồi về kéo sáng lên trong Premiere hay DaVinci Resolve, vùng tối sẽ lập tức vỡ hạt và ám màu.',
            'Nguyên tắc chuẩn là phơi sáng cao hơn trung bình khoảng +1.0 đến +1.7 stop tùy độ tương phản của cảnh, đồng thời theo dõi Zebra cảnh báo ở mức 94% IRE (mức bắt đầu mất chi tiết của S-Log3) trên vùng trời hoặc trán nhân vật.',
          ],
          en: [
            'Log gamma allocates fewer data bits to deep shadows and prioritizes midtones and highlights. Shooting right at 0 EV and pushing exposure up later inevitably unlocks chroma noise and banding.',
            'Aim to expose +1.0 to +1.7 stops brighter while watching 94% IRE Zebras on critical highlights like skin foreheads, bridal dresses, and practical fixtures.',
          ],
        },
        bullets: {
          vi: [
            'Cảnh tương phản cao (ngoại cảnh nắng gắt): Phơi +0.7 đến +1.0 EV để cứu vùng trời.',
            'Cảnh tương phản vừa (phòng studio, phỏng vấn): Phơi +1.3 đến +1.7 EV cho file siêu sạch.',
            'Quay 10-bit 4:2:2 thay vì 8-bit: Bắt buộc nếu bạn muốn chỉnh màu mạnh và tránh gãy gradient.',
          ],
          en: [
            'High-contrast daylight exteriors: Expose +0.7 to +1.0 EV to retain sky recovery.',
            'Controlled indoor interviews: Expose +1.3 to +1.7 EV for ultra-clean gradients.',
            'Always record 10-bit 4:2:2 when possible to prevent banding during color grading.',
          ],
        },
      },
      {
        heading: {
          vi: '3. Monitoring LUT & thói quen kiểm soát White Balance',
          en: '3. Monitoring LUTs & Locked White Balance',
        },
        paragraphs: {
          vi: [
            'Quay S-Log3 trên màn hình xám phẳng khiến mắt dễ đánh giá sai độ tương phản và ánh sáng. Hãy luôn nạp sẵn một Rec.709 Conversion LUT nhẹ vào máy (hoặc monitor rời) để quan sát trực quan như thành phẩm, nhưng chỉ ghi hình dưới dạng file Log gốc.',
            'Tuyệt đối tránh để Auto White Balance khi quay video sự kiện hoặc TVC. Chỉ cần một người mặc áo đỏ đi ngang khung hình, AWB có thể kéo cả cảnh chuyển sang tông xanh lá rất khó cứu ở hậu kỳ. Hãy khóa Kelvin (ví dụ 5600K ngoài trời, 3200K–4200K đèn sân khấu).',
          ],
          en: [
            'Judging exposure on flat gray Log displays invites errors. Load a lightweight Rec.709 monitoring LUT onto your camera or external monitor while recording clean S-Log3 internally.',
            'Never leave Auto White Balance active during client shoots. Locking explicit Kelvin values prevents distracting color shifts mid-take when colored stage lights or clothing move through the frame.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Bố cục & lựa chọn tiêu cự vẫn là yếu tố quyết định',
          en: '4. Framing & Focal Length Over Spec Sheets',
        },
        paragraphs: {
          vi: [
            'Dù Sony FX3 sở hữu dynamic range xuất sắc, điều giữ chân người xem lại là ý đồ góc máy. Tiêu cự rộng 24–28mm tạo cảm giác hòa mình và hoành tráng cho sự kiện, 50mm mang góc nhìn chân thực như mắt người, còn 85–105mm nén hậu cảnh giúp tách chủ thể sang trọng trong TVC và phỏng vấn.',
            'Một cảnh quay 4K sạch bố cục, khóa sáng ổn định và không dính vật thể thừa ở mép khung luôn giá trị hơn gấp nhiều lần một file 8K lộn xộn.',
          ],
          en: [
            'No dynamic range chart replaces deliberate framing. Wide lenses (24–28mm) deliver immersion and scale, 50mm mirrors human perspective, and telephoto glass (85–105mm) compresses backgrounds into effortless luxury for interviews and commercials.',
            'A clean, intentional 4K composition with zero distracting frame edges always beats a messy 8K shot.',
          ],
        },
      },
    ],
  },
  {
    slug: 'anh-sang-su-kien-kho-va-cach-xu-ly-flicker',
    category: 'Event & Photo',
    date: '2026-11',
    readTime: '7 MIN',
    source: 'PetaPixel / Fstoppers',
    sourceUrl: 'https://petapixel.com',
    cover: '/gallery/gallery-05.jpg',
    title: {
      vi: 'Tác nghiệp sự kiện ánh sáng khó: Làm chủ ISO, Bounce Flash và triệt tiêu sọc LED',
      en: 'Tough Event Lighting Field Guide: Ambient Balance, Bounce Flash & Flicker Control',
    },
    summary: {
      vi: 'Kinh nghiệm thực chiến từ PetaPixel & Fstoppers dành cho nhiếp ảnh gia và quay phim sự kiện: giữ trọn không khí sân khấu, kỹ thuật dội trần tránh mặt bóng dầu, và công thức khóa shutter trị sọc LED.',
      en: 'Field-tested event guidance synthesized from PetaPixel and Fstoppers: honoring ambient stage mood, natural bounce-flash modifiers, and locking shutter speeds against LED banding.',
    },
    takeaways: {
      vi: [
        'Tận dụng ống kính f/2.8 và ánh sáng sân khấu sẵn có trước khi bật flash trực diện làm hỏng chiều sâu.',
        'Khi bắt buộc đánh flash trong hội trường tối, dùng kỹ thuật kéo màn trập (drag shutter) để giữ hậu cảnh ấm và sáng.',
        'Luôn test sớm màn hình LED sân khấu ở tốc độ 1/50s, 1/60s, 1/100s và Anti-Flicker / Synchro Scan.',
        'Đọc trước Run-of-Show giúp đón đầu những khoảnh khắc đắt giá nhất thay vì chạy theo sau diễn biến.',
      ],
      en: [
        'Leverage fast f/2.8 optics and venue light first so you preserve stage mood instead of flattening faces with direct flash.',
        'In dark ballrooms, drag your shutter slightly when bouncing flash to keep ambient backgrounds alive and warm.',
        'Test venue LED walls early across 1/50s, 1/60s, 1/100s, and Anti-Flicker / Variable Shutter modes.',
        'Review the Run-of-Show in advance to anticipate peak moments before they unfold.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Giữ linh hồn của sân khấu bằng ánh sáng hiện trường',
          en: '1. Honor Ambient Atmosphere First',
        },
        paragraphs: {
          vi: [
            'Các nhiếp ảnh gia sự kiện kỳ cựu trên PetaPixel đều thống nhất một quy tắc vàng: đừng cố biến phòng tiệc sang trọng thành văn phòng sáng trắng bằng flash công suất cao. Ánh đèn sân khấu xanh dương, tím hay vàng ấm chính là linh hồn mà đạo diễn ánh sáng đã dày công thiết kế.',
            'Hãy ưu tiên dùng ống kính zoom khẩu lớn (như FE 28-70mm f/2.8 hoặc 28-105mm f/2.8) kết hợp tốc độ tối thiểu đủ giữ nét chuyển động. Với cảm biến full-frame hiện đại, ảnh chụp ở ISO 3200–6400 đúng sáng vẫn mượt mà và mang tính tài liệu cao hơn nhiều so với ảnh ISO 400 bị đánh flash gắt.',
          ],
          en: [
            'Veteran event photographers on PetaPixel agree on one golden rule: never erase carefully designed stage lighting with overpowering direct flash. Ambient beams, spotlights, and warm uplights carry the authentic mood of the night.',
            'Rely on fast f/2.8 zooms paired with clean high-ISO full-frame performance. A properly exposed ISO 3200–6400 frame feels infinitely more editorial than a harsh ISO 400 snapshot blasted with front flash.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Kỹ thuật Bounce Flash & Dragging the Shutter',
          en: '2. Bounce Flash & Dragging the Shutter',
        },
        paragraphs: {
          vi: [
            'Khi chụp khách mời ở khu vực photowall hoặc bàn tiệc quá tối không thể không dùng đèn, hãy xoay đầu đèn Godox V1 dội ngược lên trần hoặc chéo 45° vào tường trắng/mảng phản sáng gần nhất để nguồn sáng phủ rộng, mềm mịn và không gây bóng dầu trên da.',
            'Kết hợp thêm kỹ thuật “Drag the Shutter” (kéo chậm màn trập xuống 1/40s–1/80s): đèn flash sẽ đóng băng chủ thể sắc nét trong 1/1000s, còn màn trập hơi chậm giúp thu thêm ánh sáng đèn chùm ấm áp ở hậu cảnh, tránh hoàn toàn cảm giác “chủ thể sáng chói trên nền đen kịt”.',
          ],
          en: [
            'At dim photowalls or dinner tables where flash is unavoidable, bounce off ceilings or neutral side walls at 45° to soften skin highlights and prevent oily specular reflections.',
            'Pair this with dragging the shutter (1/40s–1/80s): the flash strobe freezes your subject crisply while the slower shutter captures warm chandeliers and venue depth behind them.',
          ],
        },
        tip: {
          vi: 'Gắn thêm filter màu gel ấm CTO (1/4 hoặc 1/2) lên flash khi chụp trong phòng tiệc đèn vàng để nhiệt độ màu da đồng nhất tự nhiên với hậu cảnh.',
          en: 'Slip a 1/4 or 1/2 CTO warming gel over your flash in tungsten ballrooms so subject skin seamlessly matches ambient venue warmth.',
        },
      },
      {
        heading: {
          vi: '3. Triệt tiêu sọc ngang (Flicker) từ màn hình LED sân khấu',
          en: '3. Defeating LED Wall Banding & Flicker',
        },
        paragraphs: {
          vi: [
            'Ác mộng số một của quay phim và chụp ảnh silent-shutter tại sự kiện hiện đại là những dải sọc đen chạy ngang khung hình do tần số quét (PWM/Refresh rate) của đèn LED và màn hình LED không đồng bộ với màn trập máy ảnh.',
            'Tại Việt Nam (nguồn điện lưới 50Hz), hãy kiểm tra theo thứ tự ưu tiên sau trước giờ diễn 15 phút: thử quay/chụp ở các mốc 1/50s, 1/100s, tắt bớt chế độ Silent Electronic Shutter sang Mechanical Shutter khi chụp ảnh, hoặc kích hoạt tính năng Variable Shutter (tinh chỉnh từng 0.1Hz) trên Sony FX3.',
          ],
          en: [
            'Rolling black bands from LED walls and dimmable stage fixtures are the number-one headache of modern event shoots, caused by mismatches between PWM refresh rates and camera shutter timing.',
            'In 50Hz regions like Vietnam, arrive 15 minutes early to test 1/50s and 1/100s shutters, switch from silent electronic shutter to mechanical shutter for stills, or fine-tune Variable Shutter increments on cinema bodies like the FX3.',
          ],
        },
        bullets: {
          vi: [
            'Cảnh có màn hình LED sân khấu: Dùng bội số của 50Hz (1/50s, 1/100s) thay vì 1/60s hay 1/125s.',
            'Quay slow-motion 50fps/100fps: Giữ đúng shutter angle 180° (1/100s cho 50fps, 1/200s cho 100fps).',
            'Kiểm tra lại ngay trên màn hình lớn hoặc phóng to 100% trước khi sự kiện bắt đầu.',
          ],
          en: [
            'LED stages in 50Hz venues: Stick to multiples of 50Hz (1/50s, 1/100s) rather than 1/60s or 1/125s.',
            'High-frame-rate capture (50/100fps): Lock a 180° shutter angle (1/100s and 1/200s).',
            'Review test clips zoomed in at 100% before doors open—flicker hides on tiny LCDs.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Quản lý ánh sáng hỗn hợp (Mixed Lighting) & cân bằng màu',
          en: '4. Taming Mixed Color Temperatures',
        },
        paragraphs: {
          vi: [
            'Một sân khấu thường pha trộn cùng lúc đèn follow trắng (5600K), đèn nền vàng (3200K) và LED tím/xanh dương. Nếu chụp RAW hoặc quay S-Log3 10-bit, bạn luôn có khoảng biên độ an toàn để cứu màu da. Tuy nhiên chọn đúng góc đứng để mặt nhân vật đón ánh sáng từ nguồn Key sáng nhất sẽ tiết kiệm hàng giờ chỉnh hậu kỳ.',
          ],
          en: [
            'Event stages routinely throw 5600K follow-spots, 3200K tungsten washes, and saturated magenta LEDs into one frame. Shooting RAW/10-bit gives post-production headroom, yet positioning yourself so the cleanest key light hits the speaker’s face saves hours of correction.',
          ],
        },
      },
    ],
  },
  {
    slug: 'anh-sang-3-diem-khi-chuyen-tu-anh-sang-video',
    category: 'Event & Photo',
    date: '2026-10',
    readTime: '6 MIN',
    source: 'Vimeo Blog / Aputure',
    sourceUrl: 'https://vimeo.com/blog',
    cover: '/gallery/gallery-09.jpg',
    title: {
      vi: 'Hybrid Shooter: Chuyển ánh sáng từ chụp ảnh sang quay video bằng hệ đèn 3 điểm',
      en: 'Hybrid Lighting Mastery: Moving From Stills Strobes to 3-Point Cinema Video',
    },
    summary: {
      vi: 'Hướng dẫn thực tế từ Vimeo Blog & Aputure về cách chọn công suất đèn liên tục (Amaran 300c / Nanlite FS-300B), nguyên tắc Inverse Square Law, tỷ lệ tương phản Key-to-Fill và setup phỏng vấn sạch đẹp trong 10 phút.',
      en: 'Practical guidance drawn from Vimeo Blog and Aputure covering continuous LED sizing, the Inverse Square Law, flattering Key-to-Fill ratios, and repeatable 10-minute interview lighting setups.',
    },
    takeaways: {
      vi: [
        'Đèn Key càng lớn và càng đặt gần nhân vật, ánh sáng chuyển từ vùng sáng sang tối trên da càng mềm mại.',
        'Định luật bình phương nghịch đảo (Inverse Square Law) giúp tạo nền tối sang trọng khi kéo đèn lại gần chủ thể.',
        'Ưu tiên thiết lập “Negative Fill” (tấm vải đen hút sáng) thay vì đặt thêm đèn thứ 2 nếu muốn khung hình điện ảnh.',
        'Thêm đèn Hair/Rim Light nhẹ phía sau vai để tách chủ thể sắc nét khỏi nền văn phòng hoặc bệnh viện.',
      ],
      en: [
        'The larger and closer your key diffusion is to the subject, the softer and more flattering the light falloff becomes.',
        'Use the Inverse Square Law strategically: moving your key closer drops background brightness dramatically.',
        'Reach for Negative Fill (black absorption flags) before adding extra fill lamps for true cinematic shape.',
        'A subtle rim/hair light cleanly carves subjects away from busy office or hospital backgrounds.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Khác biệt cốt lõi giữa Strobe chụp ảnh và LED liên tục',
          en: '1. Strobe Power vs. Continuous Cinema LEDs',
        },
        paragraphs: {
          vi: [
            'Khi chụp ảnh tĩnh, một đèn flash nhỏ có thể phát ra lượng sáng khổng lồ trong tích tắc để lấn át nắng trưa. Nhưng quay video đòi hỏi nguồn sáng ổn định, chỉ số hoàn màu cao (CRI/TLCI 95+), quạt tản nhiệt êm để không lọt vào micro phỏng vấn và không bị flicker ở mọi tốc độ màn trập.',
            'Hệ đèn LED Bi-Color và RGBWW như Amaran 300c, 200x hay Nanlite FS-300B hiện là lựa chọn cân bằng nhất cho các team Hybrid tại Sài Gòn: đủ công suất xuyên qua softbox lớn 90–120cm và linh hoạt chuyển màu từ 2700K đến 6500K chỉ trong vài giây.',
          ],
          en: [
            'Strobes pack bursts of power that freeze daylight effortlessly, yet video demands flicker-free continuous output, whisper-quiet cooling fans for clean dialogue audio, and high color accuracy (CRI/TLCI 95+).',
            'Compact Bi-Color and RGBWW units like the Amaran 300c, 200x, and Nanlite FS-300B hit the sweet spot for hybrid crews—strong enough to fill large 90–120cm softboxes while shifting effortlessly between daylight and tungsten.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Một nguồn Key mềm lớn & vị trí góc 45°',
          en: '2. One Large Soft Key at 45 Degrees',
        },
        paragraphs: {
          vi: [
            'Lỗi phổ biến khi tự dựng ánh sáng phỏng vấn là bật 2–3 đèn công suất nhỏ từ nhiều phía làm khuôn mặt phẳng lì, thiếu bóng khối. Trong thực tế, chỉ cần một đèn Key mạnh (Amaran 300c) đi qua softbox bát giác (octabox) lớn kèm lưới tổ ong (grid) đặt chếch 45° sang một bên và cao hơn tầm mắt khoảng 30°.',
            'Gắn thêm lưới tổ ong giúp kiểm soát ánh sáng không văng tràn lên tường sau, giữ cho phông nền có độ tương phản sâu hơn và giúp khuôn mặt nhân vật tự nhiên nổi bật làm tâm điểm.',
          ],
          en: [
            'Beginners often flood interviews with three small flat fixtures, erasing every contour on the face. Instead, shape 90% of the image with a single powerful diffused key placed 45° off-axis and slightly above eye level.',
            'Adding an egg-crate grid keeps soft light tightly wrapped on the subject while preventing spill from washing out the background wall.',
          ],
        },
      },
      {
        heading: {
          vi: '3. Bí mật điện ảnh ít người để ý: Negative Fill & tỷ lệ sáng',
          en: '3. The Secret Weapon: Negative Fill & Contrast Ratios',
        },
        paragraphs: {
          vi: [
            'Thay vì đặt ngay đèn Fill đối diện để xóa hết bóng tối, các DoP của Aputure luôn khuyên dùng “Negative Fill” — tức một tấm vải đen hoặc bìa foam đen đặt ở phía tối của khuôn mặt (fill side). Việc hút bớt ánh sáng phản xạ từ tường trắng tạo ra chiều sâu tương phản chuẩn phim tài liệu và thương hiệu cao cấp.',
            'Hãy điều chỉnh tỷ lệ Key-to-Fill theo đúng tính chất nội dung: video y tế/giáo dục/doanh nghiệp cần sáng thân thiện (2:1 hoặc 3:1); TVC thời trang hoặc podcast sâu lắng hợp với tỷ lệ kịch tính hơn (4:1 đến 6:1).',
          ],
          en: [
            'Rather than eliminating shadows with a bright fill lamp, Aputure cinematographers routinely place a black flag (Negative Fill) on the shadow side to absorb stray wall bounce and sculpt richer dimensionality.',
            'Match contrast ratio to the story: corporate and medical talks thrive at welcoming 2:1–3:1 ratios, whereas fashion commercials and moody podcasts shine at 4:1–6:1.',
          ],
        },
        bullets: {
          vi: [
            'Corporate / Bác sĩ / Edu: Key sáng mềm + hắt sáng trắng nhẹ (tỷ lệ 2:1).',
            'Podcast / Talkshow chiều sâu: Key có grid + Negative Fill nhẹ (tỷ lệ 4:1).',
            'Quay “short side” (đặt máy ở phía tối của khuôn mặt): Cách đơn giản nhất để khung hình nhìn điện ảnh tức thì.',
          ],
          en: [
            'Medical / Corporate: Soft key plus gentle white bounce (2:1 ratio).',
            'Moody Podcast / Brand Doc: Gridded key paired with Negative Fill (4:1 ratio).',
            'Shoot the shadow side (“short lighting”) for instant depth without adding gear.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Đèn Backlight / Practical Light hoàn thiện lớp hậu cảnh',
          en: '4. Rim Light & Practical Depth in the Background',
        },
        paragraphs: {
          vi: [
            'Cuối cùng, hãy bổ sung một đèn nhỏ phía sau chéo vai (tách tóc và bờ vai khỏi nền) và đặt một nguồn sáng thực tế trong khung hình (đèn bàn ấm, đèn hắt cây hoặc đèn LED ống nhỏ). Chỉ với 3–4 bước đơn giản này, bạn có thể biến bất kỳ căn phòng văn phòng hay sảnh bệnh viện bình thường nào thành bối cảnh phỏng vấn chuẩn thương mại trong chưa đầy 10 phút.',
          ],
          en: [
            'Finish the scene with a subtle rim/hair light behind the shoulder plus one motivated background practical (a warm desk lamp or subtle wall accent). With this repeatable workflow, any plain office or hospital room transforms into a commercial set in under ten minutes.',
          ],
        },
      },
    ],
  },
  {
    slug: 'cong-thuc-ke-chuyen-short-form-9-16',
    category: 'Short-Form',
    date: '2026-10',
    readTime: '6 MIN',
    source: 'Vimeo Blog / Frame.io',
    sourceUrl: 'https://vimeo.com/blog',
    cover: '/shortclip-thumb.jpg',
    title: {
      vi: 'Công thức Short-Form 9:16: Thiết kế Hook 3 giây, Pattern Interrupt & Retention',
      en: '9:16 Short-Form Architecture: 3-Second Hooks, Pattern Interrupts & Retention',
    },
    summary: {
      vi: 'Đúc kết từ Vimeo Blog & dữ liệu giữ chân người xem trên TikTok/Reels/Shorts: cấu trúc kể chuyện ngắn có mở-thân-kết, bố cục vùng an toàn (safe zone), nhịp caption động và cách tối ưu âm thanh cho loa điện thoại.',
      en: 'A practical framework inspired by Vimeo Blog and modern retention analytics: structuring vertical hooks, micro-narrative arcs, platform UI safe zones, dynamic captions, and mobile-first audio clarity.',
    },
    takeaways: {
      vi: [
        'Khán giả quyết định lướt qua chỉ trong 1.5–2 giây đầu — luôn mở bằng hành động thị giác, con số cụ thể hoặc câu hỏi chạm đúng nỗi đau.',
        'Dùng “Pattern Interrupt” (đổi góc máy, SFX nhẹ, zoom 5–10% hoặc overlay text) mỗi 3–4 giây để đánh thức sự chú ý.',
        'Luôn chừa vùng an toàn (Safe Zone): tránh đặt chữ sát đáy (25%) hoặc sát mép phải (15%) nơi nút Like/Share/Caption che mất.',
        'Hơn 60% người xem lướt trong im lặng lúc mới mở app — phụ đề sắc nét, đọc gọn 1–2 dòng là bắt buộc.',
      ],
      en: [
        'Viewers commit or swipe within 1.5–2 seconds—open immediately with action, striking visuals, or a specific problem.',
        'Trigger subtle Pattern Interrupts (angle swap, slight punch-in, SFX cue, or text card) every 3–4 seconds.',
        'Respect vertical Safe Zones: keep essential titles clear of the bottom 25% caption bar and right-side action buttons.',
        'Design for sound-off scrolling with punchy, scannable 1–2 line captions alongside crisp mobile dialogue mixing.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Kiến trúc Hook 3 lớp trong 3 giây đầu tiên',
          en: '1. The Three-Layer Hook in the First 3 Seconds',
        },
        paragraphs: {
          vi: [
            'Sai lầm lớn nhất của doanh nghiệp khi làm video dọc là bắt đầu bằng logo xoay hoặc câu chào “Xin chào các bạn hôm nay…”. Theo phân tích dữ liệu từ Vimeo Blog, ba giây đầu phải đồng thời khóa chặt 3 kênh giác quan để ngăn ngón tay người xem lướt tiếp.',
            'Một Hook hoàn hảo kết hợp: (1) Thị giác có chuyển động ngay ở frame 1, (2) Câu thoại/câu hỏi gây tò mò trực diện, và (3) Tiêu đề chữ to, dễ đọc ngay giữa khung hình nêu rõ lợi ích người xem nhận được.',
          ],
          en: [
            'Slow logo reveals and polite greetings kill retention immediately. Vimeo Blog retention studies show your opening three seconds must engage three channels simultaneously.',
            'Stack a (1) kinetic opening frame, (2) direct spoken premise or surprising question, and (3) crisp on-screen headline promising a clear takeaway.',
          ],
        },
        bullets: {
          vi: [
            'Hook bằng vấn đề thực tế: “Trẻ sốt trán nóng nhưng chân tay lạnh — nên chườm mát hay ủ ấm?”',
            'Hook bằng kết quả trước: Đưa khung hình hoàn thiện ấn tượng nhất lên giây thứ 1 rồi mới tua lại quá trình.',
            'Hook bằng chuyển động (Action Hook): Bước chân vào phòng lab, đóng máy clapperboard, mở nắp món ăn nóng hổi.',
          ],
          en: [
            'Question/Problem hook: Lead with the exact misconception viewers want cleared up.',
            'Payoff-first hook: Flash the final reveal in second one before rewinding into the process.',
            'Visual action hook: Open mid-movement—stepping into a lab, plating steam, or firing a stage cue.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Nhịp Pattern Interrupt & đa dạng cỡ cảnh',
          en: '2. Pattern Interrupts & Tight Focal Variety',
        },
        paragraphs: {
          vi: [
            'Khung hình dọc giữ nguyên một góc quay tĩnh quá 6 giây sẽ khiến biểu đồ retention rơi thẳng đứng. Kỹ thuật đơn giản nhưng hiệu quả bậc nhất là chèn Pattern Interrupt mỗi 3–4 giây: xen kẽ góc cận biểu cảm (punch-in 108%), B-roll minh họa, hiệu ứng âm thanh whoosh/pop siêu nhẹ hoặc đổi vị trí text trọng tâm.',
            'Dù video chỉ dài 35 giây, vẫn hãy dựng theo cấu trúc 3 hồi thu nhỏ: Nêu vấn đề (0–5s) → Giải thích & dẫn chứng sinh động (5–28s) → Kết luận ngắn gọn / CTA tự nhiên (28–35s).',
          ],
          en: [
            'A locked vertical talking head longer than six seconds causes sharp drop-offs. Reset attention every 3–4 seconds with gentle punch-ins (108%), relevant B-roll cutaways, subtle SFX transitions, or fresh text highlights.',
            'Even 35-second reels demand a complete mini-arc: Premise (0–5s) → Evidence & Rhythm (5–28s) → Clean Payoff/CTA (28–35s).',
          ],
        },
      },
      {
        heading: {
          vi: '3. Quy tắc bố cục dọc & Vùng An Toàn (Safe Zones)',
          en: '3. Vertical Composition & Platform Safe Zones',
        },
        paragraphs: {
          vi: [
            'Mỗi nền tảng TikTok, Instagram Reels và YouTube Shorts đều đè hàng loạt nút Tim, Chia sẻ, Nhạc nền và dòng mô tả lên màn hình điện thoại. Rất nhiều clip đẹp khi xuất file nhìn rất cân đối nhưng lên app lại bị che mất phụ đề hoặc cắt ngang mặt nhân vật.',
            'Hãy dựng bằng template lưới Safe Zone trong Premiere/CapCut: giữ mắt nhân vật nằm ở vạch 1/3 trên, gom toàn bộ chữ tiêu đề và phụ đề trong vùng trung tâm từ 22% đến 70% chiều cao màn hình.',
          ],
          en: [
            'TikTok, Reels, and Shorts cover huge edges of your frame with captions, handles, and action icons. Great edits frequently look cramped once platform UI overlays drop in.',
            'Edit with a unified Safe Zone guide: anchor eyes near the upper third and constrain titles and subtitles safely inside the middle band (22%–70% height).',
          ],
        },
      },
      {
        heading: {
          vi: '4. Phụ đề thông minh & tối ưu âm thanh cho loa điện thoại',
          en: '4. Scannable Captions & Mobile Speaker Clarity',
        },
        paragraphs: {
          vi: [
            'Font chữ gọn, độ tương phản cao (trắng/cam trên bóng đổ tối nhẹ), mỗi lần hiển thị chỉ 3–5 từ giúp mắt đọc lướt nhanh mà không tốn công suy nghĩ. Về âm thanh, loa điện thoại rất yếu ở dải trầm (bass) nên hãy cắt nhẹ tần số dưới 100Hz, đẩy nhẹ rõ giọng quanh 2–4kHz và master gọn quanh mức -14 LUFS để video vang rõ ràng giữa hàng trăm clip trên feed.',
          ],
          en: [
            'Limit dynamic captions to 3–5 crisp words at a time in high-contrast typography. Because tiny phone speakers struggle with low end, gently high-pass dialogue near 100Hz, clarify presence around 2–4kHz, and master consistently near -14 LUFS so your video sounds effortlessly loud and clean.',
          ],
        },
      },
    ],
  },
  {
    slug: 'sound-design-mixing-14-lufs-cam-xuc-dien-anh',
    category: 'Film & Editing',
    date: '2026-12',
    readTime: '7 MIN',
    source: 'PremiumBeat / No Film School',
    sourceUrl: 'https://www.premiumbeat.com',
    cover: '/gallery/gallery-14.jpg',
    title: {
      vi: 'Sound Design & Mixing -14 LUFS: Nửa còn lại tạo nên đẳng cấp điện ảnh',
      en: 'Sound Design & -14 LUFS Mastering: The Invisible Half of Cinema',
    },
    summary: {
      vi: 'Phân tích 4 lớp âm thanh cốt lõi (Dialogue, Ambience, Foley, Score), nghệ thuật J-Cut/L-Cut, ducking nhạc nền thông minh và chuẩn âm lượng -14 LUFS cho YouTube, Reels & TVC.',
      en: 'Breaking down the four core sound layers (Dialogue, Ambience, Foley, Score), invisible J/L cuts, dynamic EQ ducking, and -14 LUFS delivery standards for YouTube, social, and broadcast.',
    },
    takeaways: {
      vi: [
        'Khán giả chấp nhận một khung hình hơi rung hoặc hơi mờ nhẹ, nhưng sẽ tắt ngay nếu âm thanh bị rè hoặc quá nhỏ.',
        'Luôn xếp đủ 4 lớp âm thanh độc lập (Dialogue, Ambience, Foley/SFX, Music) để không gian nghe có chiều sâu 3D.',
        'Khoảng lặng (Silence) 0.5–1.5 giây trước cú drop là công cụ tạo kịch tính mạnh hơn mọi tiếng boom đắt tiền.',
        'Chuẩn loudness hiện đại: YouTube/Social quanh -14 LUFS (True Peak -1.0 dBTP), tránh bị nền tảng nén bóp méo tiếng.',
      ],
      en: [
        'Audiences forgive imperfect visuals far faster than distorted, muddy, or buried dialogue.',
        'Stack four intentional stems—Dialogue, Ambience, Foley/SFX, and Music—for true three-dimensional immersion.',
        'A deliberate 0.5–1.5 second pocket of silence hits harder than layering ten massive trailer booms.',
        'Target -14 LUFS integrated (-1.0 dBTP peak ceiling) for clean, un-crushed playback across YouTube and social feeds.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Kiến trúc 4 lớp âm thanh chuyên nghiệp',
          en: '1. The Four-Layer Film Audio Stack',
        },
        paragraphs: {
          vi: [
            'Một video recap hay TVC khi chỉ ghép hình với một bản nhạc nền duy nhất luôn tạo cảm giác “mỏng” và xa cách. Các sound designer trên PremiumBeat và No Film School luôn xây dựng mix từ 4 lớp riêng biệt để đưa khán giả bước hẳn vào bên trong bối cảnh.',
            'Khi tách riêng từng track trên timeline (Dialogue / Ambience / SFX / Music), bạn dễ dàng kiểm soát EQ, nén động lực (compression) và tạo không gian rộng mở hơn thay vì để mọi âm thanh chen chúc đè lên nhau ở dải tần trung.',
          ],
          en: [
            'Dropping a single music track under visuals always feels flat and disconnected. Professional mixers on PremiumBeat and No Film School sculpt four distinct audio stems so audiences feel physically placed inside the scene.',
            'Separating Dialogue, Ambience, SFX/Foley, and Music onto organized buses prevents frequency masking and gives you precise emotional control.',
          ],
        },
        bullets: {
          vi: [
            'Dialogue (Lời thoại): Luôn rõ ràng nhất, nằm quanh -12 dB đến -6 dB peak.',
            'Ambience / Room Tone: Tiếng gió, tiếng sảnh hội trường, tiếng khán giả rì rào lót nhẹ (-35 đến -28 dB) giúp cảnh không bị “chết lặng giả tạo”.',
            'Foley & SFX: Tiếng bước chân, tiếng bấm máy, riser chuyển cảnh, click sản phẩm tạo xúc giác chân thực.',
            'Music Score: Dẫn dắt đường cong cảm xúc và luôn nhường không gian cho giọng nói.',
          ],
          en: [
            'Dialogue: Always king—cleanly anchored around -12 to -6 dB peaks.',
            'Ambience / Room Tone: Subtle room air, distant crowd murmur, or wind (-35 to -28 dB) preventing artificial dead silence.',
            'Foley & SFX: Footsteps, shutter clicks, pours, risers, and hits lending tactile realism.',
            'Music Score: Drives pacing while ducking politely underneath human speech.',
          ],
        },
      },
      {
        heading: {
          vi: '2. J-Cut, L-Cut & sức mạnh của sự im lặng',
          en: '2. Invisible J-Cuts, L-Cuts & Intentional Silence',
        },
        paragraphs: {
          vi: [
            'Cắt âm thanh trùng khít với điểm cắt hình (hard cut) dễ tạo cảm giác cơ học như bản tin. Bằng cách kéo âm thanh của cảnh sau đi trước hình 0.5–2 giây (J-Cut) hoặc để câu nói của cảnh trước ngân dài sang cảnh B-roll (L-Cut), bản dựng lập tức trở nên mượt mà, liền mạch và đậm chất kể chuyện điện ảnh.',
            'Đặc biệt trước những khoảnh khắc cao trào (cắt băng khai trương, ca sĩ cất giọng, bùng sáng sân khấu), hãy thử tắt nhạc nền trong 1 nhịp rồi thả lại tiếng reo hò thật của hiện trường. Sự tương phản giữa im lặng và âm thanh thật luôn mang lại cảm xúc mạnh nhất.',
          ],
          en: [
            'Hard-cutting audio at the exact visual splice feels stiff and mechanical. Letting incoming audio lead by 0.5–2 seconds (J-cut) or trailing speech smoothly across B-roll (L-cut) creates seamless narrative flow.',
            'Before pivotal peaks—a ribbon cutting, a vocalist entering, or a confetti burst—briefly pull the music out to expose raw room sound. That silence makes the impact land twice as hard.',
          ],
        },
      },
      {
        heading: {
          vi: '3. EQ Ducking thông minh thay vì giảm volume đơn thuần',
          en: '3. Carving Space With Subtle EQ Ducking',
        },
        paragraphs: {
          vi: [
            'Nếu bạn chỉ hạ toàn bộ volume nhạc nền xuống thật nhỏ khi có người nói, bản nhạc sẽ mất sạch năng lượng và bass. Mẹo chuyên nghiệp hơn là dùng EQ (hoặc sidechain dynamic EQ) khoét nhẹ một hố 2–4 dB đúng vùng tần số giọng người (1kHz–3.5kHz) trên track nhạc.',
            'Nhờ đó giọng nói của diễn giả hay bác sĩ nổi bật sắc nét như đọc sát tai, trong khi nhịp trống bass của nhạc nền vẫn giữ được lực sôi động trọn vẹn.',
          ],
          en: [
            'Slamming the entire music fader down during interviews strips energy out of the edit. Instead, carve a subtle 2–4 dB dip around 1kHz–3.5kHz on the music bus (ideally via dynamic EQ sidechained to dialogue).',
            'Speech suddenly cuts through with broadcast clarity while the low-end groove keeps driving forward seamlessly.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Chuẩn Mastering -14 LUFS cho YouTube & nền tảng số',
          en: '4. Mastering Cleanly to -14 LUFS & -1.0 dBTP',
        },
        paragraphs: {
          vi: [
            'Rất nhiều editor trộn âm thanh quá to (đỏ vạch 0 dB) với hy vọng video nghe “đã” hơn, nhưng khi tải lên YouTube hay Instagram, thuật toán chuẩn hóa sẽ tự động bóp nhỏ lại và làm âm thanh nghe phẳng, méo tiếng. Dùng công cụ đo Loudness Meter chuẩn để xuất bản master ở -14 LUFS integrated cùng giới hạn True Peak ở -1.0 dBTP giúp sản phẩm giữ nguyên độ chi tiết và động lực trên mọi loa máy.',
          ],
          en: [
            'Over-compressing masters above 0 dB backfires on modern streaming platforms, which turn overly loud files down and leave them sounding flat and clipped. Measure your final export with a loudness meter targeting -14 LUFS integrated and a -1.0 dBTP ceiling so dynamics translate cleanly across phones, laptops, and studio monitors.',
          ],
        },
      },
    ],
  },
  {
    slug: 'thiet-ke-visual-led-san-khau-va-pre-production',
    category: 'Event & Photo',
    date: '2026-12',
    readTime: '6 MIN',
    source: 'IndieWire / Live Design',
    sourceUrl: 'https://www.indiewire.com',
    cover: '/visual-led-thumb.jpg',
    title: {
      vi: 'Thiết kế & sản xuất Motion Visual LED sân khấu: Kỹ thuật, tương phản & quay phim thực tế',
      en: 'Stage Visual LED Design: Aspect Ratios, Pixel Pitch & Camera-Friendly Contrast',
    },
    summary: {
      vi: 'Hướng dẫn phối hợp giữa Motion Designer và ekip quay phim sự kiện từ Live Design & IndieWire: làm đúng tỷ lệ khung LED dị biệt, chọn nền tránh cháy sáng trên camera và giữ nhịp chuyển động vừa đủ.',
      en: 'Bridging motion design and live cinematography based on Live Design and IndieWire insights: custom LED raster specs, camera-safe brightness/contrast, and disciplined stage motion loops.',
    },
    takeaways: {
      vi: [
        'Luôn xin bản vẽ pixel map chính xác từ team kỹ thuật sân khấu trước khi mở After Effects (nhiều màn siêu rộng 3:1 hoặc 4:1).',
        'Tránh dùng nền trắng tinh 100% sau lưng diễn giả: màn LED quá sáng sẽ khiến da nhân vật tối sầm hoặc cháy khung trên camera.',
        'Độ phân giải thật của màn LED thấp hơn màn hình máy tính — ưu tiên chữ to, nét dày, tương phản rõ và bỏ chi tiết mảnh.',
        'Chuẩn bị cả file loop nhẹ nhàng cho phần phát biểu lẫn bản cao trào 10–15s cho lúc vinh danh và mở màn.',
      ],
      en: [
        'Request the exact pixel map from the AV team before opening After Effects—stage walls frequently run ultra-wide 3:1 or 4:1 rasters.',
        'Avoid pure 100% white backdrops behind speakers, which force cameras to underexpose faces into silhouettes.',
        'Physical LED pixel pitch softens fine lines—prioritize bold typography, generous margins, and high contrast.',
        'Always deliver both calm, slow-moving loops for speeches and high-energy 10–15s stingers for awards and walk-ons.',
      ],
    },
    sections: [
      {
        heading: {
          vi: '1. Xin đúng Pixel Map & tư duy không gian sân khấu thực',
          en: '1. Start With the True Pixel Map',
        },
        paragraphs: {
          vi: [
            'Màn hình LED sân khấu hiếm khi có tỷ lệ 16:9 chuẩn như YouTube. Nhiều sự kiện ghép màn chính kết hợp hai cánh (wings) thành các khung siêu rộng 3840×1080, 5120×1280 hoặc chia nhiều module rời rạc. Thiết kế đại bằng 1920×1080 rồi kéo giãn khi lên sân khấu sẽ khiến logo méo mó và chữ bị cắt góc.',
            'Theo kinh nghiệm của các đạo diễn hình ảnh trên Live Design, hãy đặt toàn bộ thông tin quan trọng (tên chương trình, nhà tài trợ, chức danh) vào vùng trung tâm không bị che khuất bởi bục phát biểu, bàn tọa đàm hay đầu người đứng trên sân khấu.',
          ],
          en: [
            'Stage LED walls rarely follow standard 16:9 ratios. Productions frequently combine main screens with side wings into ultra-wide 3840×1080 or 5120×1280 canvases. Stretching a generic 1080p comp warps logos and slices typography.',
            'As Live Design directors advise, keep critical titles and sponsor marks elevated safely above lecterns, panel sofas, and presenter head height.',
          ],
        },
      },
      {
        heading: {
          vi: '2. Kiểm soát độ sáng & tương phản để lên máy quay đẹp',
          en: '2. Designing Camera-Friendly Brightness & Color',
        },
        paragraphs: {
          vi: [
            'Một thiết kế nhìn rất sang trọng trên MacBook chưa chắc đã đẹp khi quay bằng Sony FX3 tại hội trường. Nếu background chứa quá nhiều vùng trắng tinh hoặc neon rực rỡ, độ sáng vật lý của màn LED sẽ áp đảo hoàn toàn đèn sân khấu rọi vào diễn giả, dẫn đến hiện tượng máy quay bị cháy nền hoặc mặt nhân vật tối đen.',
            'Giải pháp bền vững nhất là chọn nền tông trầm (đen sâu, xanh navy, xanh ngọc sẫm hoặc cam đất bão hòa vừa phải), kết hợp chữ trắng/vàng sáng rõ và nhắc team kỹ thuật giảm độ sáng màn LED xuống khoảng 15–30% trong lúc diễn ra phần chụp ảnh/livestream.',
          ],
          en: [
            'Graphics that look crisp on a calibrated laptop can blow out cameras inside a dark ballroom. Pure white or hyper-neon backgrounds overpower theatrical key lights, turning live speakers into dark silhouettes.',
            'Anchor backdrops in rich deep tones (charcoal, midnight navy, emerald, or restrained amber) with crisp bright typography, and coordinate with the LED operator to trim wall brightness to 15–30% for broadcast and photography.',
          ],
        },
        tip: {
          vi: 'Hạn chế các họa tiết sọc chéo hoặc đường kẻ siêu mảnh sát nhau — khi lên máy quay kỹ thuật số, chúng rất dễ tạo vân moiré rung lắc khó chịu.',
          en: 'Avoid tight repeating diagonal lines or micro-grid textures—they trigger distracting moiré shimmer across digital camera sensors.',
        },
      },
      {
        heading: {
          vi: '3. Nhịp chuyển động tiết chế & gói bàn giao đa phiên bản',
          en: '3. Disciplined Motion Loops & Show-Ready Deliverables',
        },
        paragraphs: {
          vi: [
            'Mỗi khoảnh khắc sự kiện cần một mức năng lượng Visual riêng. Một nền chuyển động quá nhanh với particle bay loạn xạ sau lưng diễn giả sẽ cướp mất sự tập trung của khán giả. Hãy chuẩn bị rõ ràng bộ file theo Run-of-Show: Bumper mở màn (10–15s mạnh mẽ), KV nền chờ tĩnh/loop chậm, bản vinh danh/tri ân BGK và bản 4K Master dự phòng.',
          ],
          en: [
            'Match motion velocity to each show beat. Frenetic spinning particles behind a keynote speaker fight for attention. Always package a clean run-of-show kit: high-impact 10–15s opener bumpers, serene slow-loop talk backdrops, sponsor/jury tribute plates, and clean 4K master backups.',
          ],
        },
        bullets: {
          vi: [
            'Bản KV Loop nền (60–120s seamless loop): Chuyển động cực chậm, mắt khán giả nghỉ ngơi.',
            'Bản Bumper / Walk-on (10–15s): Nhịp dồn dập, ăn khớp âm thanh STING sân khấu.',
            'Định dạng an toàn: MP4 H.264 High Bitrate hoặc ProRes/HAP (tùy media server Resolume/vMix của đối tác).',
          ],
          en: [
            'Seamless KV loops (60–120s): Gentle breathing motion that never distracts speakers.',
            'Walk-on / Award Bumpers (10–15s): Tight kinetic hits synced to live audio stings.',
            'Safe codecs: High-bitrate H.264 MP4 or ProRes/HAP matching the venue’s Resolume/vMix server.',
          ],
        },
      },
      {
        heading: {
          vi: '4. Tổng duyệt kỹ thuật (Tech Rehearsal) trước giờ G',
          en: '4. Always Run a Camera Check During Tech Rehearsal',
        },
        paragraphs: {
          vi: [
            'Không bao giờ chờ đến lúc khai mạc mới thấy file lỗi font, sai tốc độ màu hay lệch tỷ lệ màn hình. Hãy luôn copy toàn bộ visual bằng USB SSD chuẩn, chạy thử qua máy phát của sân khấu đồng thời lia máy quay kiểm tra flicker và màu da diễn giả ngay trong buổi tổng duyệt để mọi thứ vận hành trơn tru tuyệt đối.',
          ],
          en: [
            'Never discover a font glitch, frame-rate stutter, or brightness mismatch after doors open. Deliver files on reliable SSD storage, play every cue through the venue’s media server, and verify flicker and skin exposure through your actual production camera during rehearsal.',
          ],
        },
      },
    ],
  },
]
