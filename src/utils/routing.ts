import type { PageId } from '../components/Header'

export interface ParsedRoute {
  page: PageId
  slug: string | null
}

export interface PageSeoMeta {
  title: string
  description: string
}

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'expertise',
  'projects',
  'works',
  'albums',
  'photo',
  'gallery',
  'articles',
  'team',
  'contact',
])

export function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').split('?')[0].trim()
  if (!cleaned) return { page: 'home', slug: null }

  const segments = cleaned.split('/').filter(Boolean)
  const first = (segments[0] || '').toLowerCase()
  const rawSlug = segments.slice(1).join('/')
  const slug = rawSlug ? decodeURIComponent(rawSlug) : null

  if (first === 'lucasteam' || first === 'team') {
    return { page: 'team', slug }
  }

  if (VALID_PAGES.has(first as PageId)) {
    return { page: first as PageId, slug }
  }

  return { page: 'home', slug: null }
}

export function buildHashUrl(page: PageId, slug?: string | null): string {
  if (page === 'home' && !slug) return '#/'
  const base = page === 'home' ? 'works' : page
  if (slug && slug.trim()) {
    return `#/${base}/${encodeURIComponent(slug.trim())}`
  }
  return `#/${base}`
}

export function getPageSeoMeta(
  page: PageId,
  lang: 'vi' | 'en',
  detailTitle?: string | null
): PageSeoMeta {
  if (detailTitle && detailTitle.trim()) {
    const clean = detailTitle.trim()
    return {
      title: `${clean} — Lucas Tran`,
      description:
        lang === 'vi'
          ? `${clean} — Dự án và tư liệu sản xuất bởi Lucas Tran Productions tại Sài Gòn, Việt Nam.`
          : `${clean} — Production showcase and creative archive by Lucas Tran Productions in Saigon, Vietnam.`,
    }
  }

  const map: Record<PageId, Record<'vi' | 'en', PageSeoMeta>> = {
    home: {
      vi: {
        title: 'Lucas Tran — Videographer & Film Producer | Saigon',
        description:
          'Portfolio Lucas Tran tại TP. Hồ Chí Minh: sản xuất TVC, Live Performance, Event Recap, Short Clip 9:16 và Chụp ảnh thương mại.',
      },
      en: {
        title: 'Lucas Tran — Videographer & Film Producer | Saigon',
        description:
          'Portfolio of Lucas Tran in Ho Chi Minh City: commercial TVCs, live performances, event recaps, 9:16 reels, and studio photography.',
      },
    },
    about: {
      vi: {
        title: 'Giới thiệu & Thiết bị — Lucas Tran Productions',
        description:
          'Tìm hiểu hành trình hơn 4 năm thực chiến, hệ thống thiết bị Sony FX3 4K và quy trình sản xuất của Lucas Tran tại Sài Gòn.',
      },
      en: {
        title: 'About & Gear — Lucas Tran Productions',
        description:
          'Discover Lucas Tran’s 4+ years of production experience in Saigon, Sony FX3 4K pipeline, studio lighting, and post workflow.',
      },
    },
    expertise: {
      vi: {
        title: 'Chuyên môn & Dịch vụ — Lucas Tran Productions',
        description:
          'Dịch vụ sản xuất TVC, Short-form Video 9:16, Phim & Hậu kỳ, Chụp ảnh Studio, Motion Visual LED và Livestream đa máy quay.',
      },
      en: {
        title: 'Expertise & Services — Lucas Tran Productions',
        description:
          'End-to-end TVC production, 9:16 vertical reels, film post-production, studio photography, stage LED visuals, and multi-cam live.',
      },
    },
    projects: {
      vi: {
        title: 'Kho Dự Án — Lucas Tran Productions',
        description:
          'Khám phá toàn bộ kho dự án Video Production và Photography Studio do Lucas Tran và ekip thực hiện cho các thương hiệu lớn.',
      },
      en: {
        title: 'Projects Archive — Lucas Tran Productions',
        description:
          'Explore the complete Video Production and Photography Studio archives crafted by Lucas Tran for leading brands in Vietnam.',
      },
    },
    works: {
      vi: {
        title: 'Dự Án Video & TVC — Lucas Tran Productions',
        description:
          'Tổng hợp các dự án Live Performance, TVC quảng cáo, Event Recap, Talkshow, Short Clip và Visual LED của Lucas Tran.',
      },
      en: {
        title: 'Selected Video Works — Lucas Tran Productions',
        description:
          'Browse commercial TVCs, live performances, event recaps, talkshows, vertical reels, and stage LED visuals by Lucas Tran.',
      },
    },
    albums: {
      vi: {
        title: 'Albums Dự Án — Lucas Tran Productions',
        description:
          'Xem danh mục 8 nhóm dự án video từ Live Performance, TVC thương mại, Event Recap đến Phim truyền hình của Lucas Tran.',
      },
      en: {
        title: 'Project Albums — Lucas Tran Productions',
        description:
          'Browse 8 curated video categories from live performances and commercial TVCs to event recaps and film production.',
      },
    },
    photo: {
      vi: {
        title: 'Chụp Ảnh Studio — Lucas Tran Productions',
        description:
          'Kho album chụp ảnh Branding, Editorial, Sự kiện và Food & Beverage được thực hiện bởi Lucas Studio tại TP. Hồ Chí Minh.',
      },
      en: {
        title: 'Photo Studio — Lucas Tran Productions',
        description:
          'Curated Branding, Editorial, Event, and Food & Beverage photography albums captured by Lucas Studio in Saigon.',
      },
    },
    gallery: {
      vi: {
        title: 'Thư Viện Hậu Trường — Lucas Tran',
        description:
          'Bộ sưu tập ảnh hậu trường (BTS), khung hình hiện trường và thiết bị tác nghiệp của Lucas Tran Productions tại Sài Gòn.',
      },
      en: {
        title: 'Visual Gallery & Behind The Scenes — Lucas Tran',
        description:
          'Behind-the-scenes frames, on-set production stills, and camera gear studies by Lucas Tran Productions in Saigon.',
      },
    },
    articles: {
      vi: {
        title: 'Bài Viết & Ghi Chú Nghề — Lucas Tran',
        description:
          'Tổng hợp kiến thức thực chiến về quay dựng, ánh sáng sân khấu, chỉnh màu và sản xuất video ngắn từ Lucas Tran.',
      },
      en: {
        title: 'Field Notes & Articles — Lucas Tran',
        description:
          'Practical filmmaking notes on cinematography, color grading, stage LED lighting, and short-form storytelling by Lucas Tran.',
      },
    },
    team: {
      vi: {
        title: 'LUCASTEAM — Đội Ngũ Sản Xuất tại Sài Gòn',
        description:
          'Gặp gỡ các đạo diễn, DOP, quay phim, biên tập và thiết kế trong ekip LUCASTEAM đồng hành cùng mọi quy mô sản xuất.',
      },
      en: {
        title: 'LUCASTEAM — Saigon Production Crew',
        description:
          'Meet the directors, cinematographers, editors, and visual designers behind LUCASTEAM in Ho Chi Minh City.',
      },
    },
    contact: {
      vi: {
        title: 'Liên Hệ & Gửi Brief Dự Án — Lucas Tran',
        description:
          'Gửi brief dự án trực tiếp, chọn mức ngân sách dự kiến hoặc kết nối nhanh qua Zalo và Email cùng Lucas Tran Productions.',
      },
      en: {
        title: 'Contact & Project Brief — Lucas Tran Productions',
        description:
          'Submit your production brief, estimate budget scope, or connect directly via Zalo and Email with Lucas Tran Productions.',
      },
    },
  }

  return map[page][lang]
}
