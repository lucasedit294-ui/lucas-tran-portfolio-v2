import type { ProjectItem } from '../data/projects'

export interface ProjectCreditSheet {
  role: { vi: string; en: string }
  deliverables: { vi: string; en: string }
  pipeline: { vi: string; en: string }
  scope: { vi: string; en: string }
}

export interface BriefPrefill {
  deliverableVi: string
  deliverableEn: string
  budgetM?: number
  noteVi: string
  noteEn: string
}

const FLAGSHIP_CREDITS: Record<string, ProjectCreditSheet> = {
  'dtap-pmc-live-album': {
    role: {
      vi: 'Lead Editor · Multi-cam Post & Color',
      en: 'Lead Editor · Multi-cam Post & Color',
    },
    deliverables: {
      vi: '4 Full Live Performance Cuts (4K Master)',
      en: '4 Full Live Performance Cuts (4K Master)',
    },
    pipeline: {
      vi: 'Multi-cam Sync · Premiere Pro · DaVinci Grade',
      en: 'Multi-cam Sync · Premiere Pro · DaVinci Grade',
    },
    scope: {
      vi: 'Hậu kỳ live stage đồng bộ âm thanh sân khấu & nhịp cắt âm nhạc cho VMAS Label.',
      en: 'Multi-camera live stage edit with beat-accurate pacing and audio sync for VMAS Label.',
    },
  },
  'tvc-gieo-que-chuk-chuk': {
    role: {
      vi: 'Offline / Online Editor · Motion & Grading',
      en: 'Offline / Online Editor · Motion & Grading',
    },
    deliverables: {
      vi: 'TVC Master 16:9 + Social Cutdowns',
      en: '16:9 Master TVC + Social Cutdowns',
    },
    pipeline: {
      vi: 'Commercial Edit · After Effects · Brand Color',
      en: 'Commercial Edit · After Effects · Brand Color',
    },
    scope: {
      vi: 'Chiến dịch quảng cáo thương mại cho Chuk Chuk với nhịp dựng nhanh, rõ key product.',
      en: 'Commercial brand campaign for Chuk Chuk crafted for fast product recall and social punch.',
    },
  },
  'space-date-3-school-fest': {
    role: {
      vi: 'Videographer · Lead Recap Editor',
      en: 'Videographer · Lead Recap Editor',
    },
    deliverables: {
      vi: 'Official Event Aftermovie (4K) + Highlight Reels',
      en: 'Official 4K Event Aftermovie + Highlight Reels',
    },
    pipeline: {
      vi: 'Sony FX3 · High-Energy Sound Design',
      en: 'Sony FX3 · High-Energy Sound Design',
    },
    scope: {
      vi: 'Ghi hình và dựng recap tốc độ cao giữ trọn năng lượng sân khấu SpaceSpeakers x School Fest.',
      en: 'Fast-turnaround festival capture and high-energy edit for SpaceSpeakers x School Fest.',
    },
  },
  'show-miss-universe-vn-2024': {
    role: {
      vi: 'Show Editor · Episode Assembly & Sound',
      en: 'Show Editor · Episode Assembly & Sound',
    },
    deliverables: {
      vi: '6 Digital Series Episodes + Teasers',
      en: '6 Digital Series Episodes + Teasers',
    },
    pipeline: {
      vi: 'Broadcast Workflow · Multi-cam · Graphics',
      en: 'Broadcast Workflow · Multi-cam · Graphics',
    },
    scope: {
      vi: 'Dựng series đồng hành Miss Universe Vietnam 2024 theo tiến độ phát sóng sát lịch sự kiện.',
      en: 'Fast-turnaround digital reality episodes edited to strict broadcast deadlines for Miss Universe VN.',
    },
  },
  'tvc-the-coffee-factory': {
    role: {
      vi: 'Producer · Commercial Editor & Colorist',
      en: 'Producer · Commercial Editor & Colorist',
    },
    deliverables: {
      vi: 'Main TVC Cut + 10-Min Extended Brand Film',
      en: 'Main TVC Cut + 10-Min Extended Brand Film',
    },
    pipeline: {
      vi: 'Sony FX3 · Amaran RGBWW · Commercial Grade',
      en: 'Sony FX3 · Amaran RGBWW · Commercial Grade',
    },
    scope: {
      vi: 'Sản xuất trọn gói TVC và phim thương hiệu cà phê nhấn mạnh texture sản phẩm và trải nghiệm vị giác.',
      en: 'End-to-end F&B commercial production highlighting product texture, warmth, and sensory appeal.',
    },
  },
  'chi-pu-finding-you-school-fest': {
    role: {
      vi: 'Live Stage Editor · Finishing',
      en: 'Live Stage Editor · Finishing',
    },
    deliverables: {
      vi: 'Full Stage Performance Master (4K)',
      en: 'Full 4K Stage Performance Master',
    },
    pipeline: {
      vi: 'Multi-angle Concert Edit · Live Color Match',
      en: 'Multi-angle Concert Edit · Live Color Match',
    },
    scope: {
      vi: 'Dựng sân khấu biểu diễn trực tiếp đồng bộ vũ đạo, ánh sáng LED và cảm xúc khán giả.',
      en: 'Concert performance cut matching choreography, stage lighting dynamics, and crowd energy.',
    },
  },
  'clinlab-can-tho': {
    role: {
      vi: 'Producer · Director of Post & Grading',
      en: 'Producer · Director of Post & Grading',
    },
    deliverables: {
      vi: 'Brand Film Master (4K) + Social Cutdowns',
      en: '4K Brand Film Master + Social Cutdowns',
    },
    pipeline: {
      vi: 'Sony FX3 · Medical Studio Lighting · Clean Color',
      en: 'Sony FX3 · Medical Studio Lighting · Clean Color',
    },
    scope: {
      vi: 'Phim giới thiệu hệ thống phòng xét nghiệm y khoa ClinLab Cần Thơ chuẩn sạch, sắc nét và đáng tin cậy.',
      en: 'Clean, clinical brand film showcasing ClinLab Can Tho medical testing technology and facility.',
    },
  },
  'recap-yep-atad-2026': {
    role: {
      vi: 'Lead Videographer · Fast-Turnaround Editor',
      en: 'Lead Videographer · Fast-Turnaround Editor',
    },
    deliverables: {
      vi: 'Official YEP 2026 Aftermovie (4K) + Teaser',
      en: 'Official 4K YEP 2026 Aftermovie + Teaser',
    },
    pipeline: {
      vi: 'Multi-cam Sony FX3 · Live Audio · Sound Design',
      en: 'Multi-cam Sony FX3 · Live Audio · Sound Design',
    },
    scope: {
      vi: 'Ghi hình và dựng recap tiệc tất niên quy mô lớn của ATAD 2026 với nhịp dựng bùng nổ.',
      en: 'High-energy corporate Year End Party 2026 highlight film crafted for ATAD.',
    },
  },
  'recap-kokomi': {
    role: {
      vi: 'Event Videographer · Commercial Recap Editor',
      en: 'Event Videographer · Commercial Recap Editor',
    },
    deliverables: {
      vi: 'Brand Activation Aftermovie + Reels Cut',
      en: 'Brand Activation Aftermovie + Reels Cut',
    },
    pipeline: {
      vi: 'Sony FX3 · Dynamic Motion · Brand Grading',
      en: 'Sony FX3 · Dynamic Motion · Brand Grading',
    },
    scope: {
      vi: 'Recap chiến dịch kích hoạt thương hiệu KOKOMI bắt trọn năng lượng tương tác và sắc nhận diện nhãn hàng.',
      en: 'Vibrant brand activation recap capturing crowd energy and strong KOKOMI brand recall.',
    },
  },
  'tvc-bullsoneshot-phu-gia-xanh': {
    role: {
      vi: 'Commercial Editor · Motion & Color Grading',
      en: 'Commercial Editor · Motion & Color Grading',
    },
    deliverables: {
      vi: 'Product TVC Master (16:9) + Digital Cutdowns',
      en: '16:9 Product TVC Master + Digital Cutdowns',
    },
    pipeline: {
      vi: 'Commercial Post · After Effects Motion · Color',
      en: 'Commercial Post · After Effects Motion · Color',
    },
    scope: {
      vi: 'TVC sản phẩm phụ gia động cơ ô tô Bullsoneshot Hàn Quốc trực quan hóa tính năng kỹ thuật mạnh mẽ.',
      en: 'Automotive commercial visualizing Bullsoneshot green additive performance with crisp motion graphics.',
    },
  },
}

export function getProjectCreditSheet(project: ProjectItem): ProjectCreditSheet {
  const custom = FLAGSHIP_CREDITS[project.id]
  if (custom) return custom

  const cat = project.category.toLowerCase()
  const unitCount = project.tracks?.length || project.images?.length || 1

  if (/tvc|commercial/.test(cat)) {
    return {
      role: {
        vi: 'Producer / Editor · Commercial Post',
        en: 'Producer / Editor · Commercial Post',
      },
      deliverables: {
        vi: unitCount > 1 ? `${unitCount} Commercial Cuts (16:9 / Social)` : 'Master Commercial Film (4K)',
        en: unitCount > 1 ? `${unitCount} Commercial Cuts (16:9 / Social)` : '4K Master Commercial Film',
      },
      pipeline: {
        vi: 'Sony FX3 · Premiere Pro · Color Grading',
        en: 'Sony FX3 · Premiere Pro · Color Grading',
      },
      scope: {
        vi: 'Sản xuất & hậu kỳ thương mại chuẩn agency, tối ưu thông điệp nhãn hàng.',
        en: 'Agency-ready commercial production and post-production tailored for brand messaging.',
      },
    }
  }

  if (/live performance/.test(cat)) {
    return {
      role: {
        vi: 'Multi-cam Editor · Stage Post',
        en: 'Multi-cam Editor · Stage Post',
      },
      deliverables: {
        vi: unitCount > 1 ? `${unitCount} Live Stage Masters` : 'Full Live Performance Cut',
        en: unitCount > 1 ? `${unitCount} Live Stage Masters` : 'Full Live Performance Cut',
      },
      pipeline: {
        vi: 'Multi-cam Sync · Concert Audio Mix · Grade',
        en: 'Multi-cam Sync · Concert Audio Mix · Grade',
      },
      scope: {
        vi: 'Dựng đa máy quay sân khấu chuyên nghiệp, chuẩn nhịp âm thanh & ánh sáng.',
        en: 'Multi-camera concert editing built around musical phrasing and stage lighting.',
      },
    }
  }

  if (/event|recap/.test(cat)) {
    return {
      role: {
        vi: 'Videographer · Event Recap Editor',
        en: 'Videographer · Event Recap Editor',
      },
      deliverables: {
        vi: unitCount > 1 ? `${unitCount} Event Recap Films` : 'Same-Day / 48h Event Highlight',
        en: unitCount > 1 ? `${unitCount} Event Recap Films` : 'Same-Day / 48h Event Highlight',
      },
      pipeline: {
        vi: 'Sony FX3 · Fast-Turnaround Post',
        en: 'Sony FX3 · Fast-Turnaround Post',
      },
      scope: {
        vi: 'Quay dựng recap sự kiện doanh nghiệp & lễ hội với tốc độ trả file nhanh cho truyền thông.',
        en: 'Corporate and festival recap production with rapid delivery for immediate PR launch.',
      },
    }
  }

  if (/short clip/.test(cat)) {
    return {
      role: {
        vi: 'Short-Form Director · Editor & Motion',
        en: 'Short-Form Director · Editor & Motion',
      },
      deliverables: {
        vi: `${unitCount} Vertical Reels / TikTok (9:16)`,
        en: `${unitCount} Vertical Reels / TikTok (9:16)`,
      },
      pipeline: {
        vi: '9:16 Native Framing · Hook-First Pacing',
        en: '9:16 Native Framing · Hook-First Pacing',
      },
      scope: {
        vi: 'Chuỗi video dọc tối ưu 3 giây đầu giữ chân người xem cho TikTok, Reels & Shorts.',
        en: 'Retention-focused vertical video series engineered for TikTok, Instagram Reels & Shorts.',
      },
    }
  }

  if (/visual led/.test(cat)) {
    return {
      role: {
        vi: 'Motion Designer · Stage Visual Producer',
        en: 'Motion Designer · Stage Visual Producer',
      },
      deliverables: {
        vi: `${unitCount} Stage LED Visual Loops`,
        en: `${unitCount} Stage LED Visual Loops`,
      },
      pipeline: {
        vi: 'After Effects · Custom LED Aspect Resolution',
        en: 'After Effects · Custom LED Aspect Resolution',
      },
      scope: {
        vi: 'Thiết kế visual chuyển động màn hình LED sự kiện đồng bộ kịch bản ánh sáng sân khấu.',
        en: 'Custom-resolution motion graphics built for live event LED walls and stage cues.',
      },
    }
  }

  if (/film/.test(cat)) {
    return {
      role: {
        vi: 'Broadcast Editor · Post-Production',
        en: 'Broadcast Editor · Post-Production',
      },
      deliverables: {
        vi: `${unitCount} Broadcast Drama Credits`,
        en: `${unitCount} Broadcast Drama Credits`,
      },
      pipeline: {
        vi: 'Long-Form Narrative · Broadcast Delivery',
        en: 'Long-Form Narrative · Broadcast Delivery',
      },
      scope: {
        vi: 'Hậu kỳ phim truyền hình dài tập phát sóng giờ vàng trên HTV7, THVL1 và TodayTV.',
        en: 'Long-form broadcast television drama post-production aired on HTV7, THVL1 & TodayTV.',
      },
    }
  }

  return {
    role: {
      vi: 'Producer · Editor & Finishing',
      en: 'Producer · Editor & Finishing',
    },
    deliverables: {
      vi: unitCount > 1 ? `${unitCount} Video Deliverables` : 'Master Video Delivery (4K)',
      en: unitCount > 1 ? `${unitCount} Video Deliverables` : '4K Master Video Delivery',
    },
    pipeline: {
      vi: 'Sony FX3 · Premiere Pro · After Effects',
      en: 'Sony FX3 · Premiere Pro · After Effects',
    },
    scope: {
      vi: 'Sản xuất và hoàn thiện hậu kỳ trọn gói theo tiêu chuẩn thương hiệu & agency.',
      en: 'Full production and post-production finishing built to brand and agency standards.',
    },
  }
}

export function mapProjectToBriefPrefill(project: ProjectItem): BriefPrefill {
  const cat = project.category.toLowerCase()
  let deliverableVi = 'TVC / Viral Video'
  let deliverableEn = 'TVC / Viral Video'
  let budgetM = 50

  if (/short clip/.test(cat)) {
    deliverableVi = 'Short-form (TikTok/Reels)'
    deliverableEn = 'Short-form (TikTok/Reels)'
    budgetM = 20
  } else if (/event|recap|live performance/.test(cat)) {
    deliverableVi = 'Event Highlight'
    deliverableEn = 'Event Highlight'
    budgetM = 35
  } else if (/visual led/.test(cat)) {
    deliverableVi = 'Motion Key Visual'
    deliverableEn = 'Motion Key Visual'
    budgetM = 30
  } else if (/film|show|livestream|podcast/.test(cat)) {
    deliverableVi = 'Phim truyền hình'
    deliverableEn = 'TV / Film Production'
    budgetM = 80
  } else if (/tvc|commercial/.test(cat)) {
    deliverableVi = 'TVC / Viral Video'
    deliverableEn = 'TVC / Viral Video'
    budgetM = 80
  }

  return {
    deliverableVi,
    deliverableEn,
    budgetM,
    noteVi: `Tham khảo dự án: "${project.title}" (${project.category}). Mình muốn trao đổi thêm về lịch quay, hạng mục bàn giao và báo giá cho dự án sắp tới.`,
    noteEn: `Reference project: "${project.title}" (${project.category}). Looking to discuss timeline, deliverables, and a production estimate for our upcoming campaign.`,
  }
}
