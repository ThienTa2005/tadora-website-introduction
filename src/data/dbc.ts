export const dbcScheduleUrl = 'https://vecom.vn/le-phat-dong-cuoc-thi-sinh-vien-kinh-doanh-so-2026'

export const dbcSchedule = [
  { id: 'launch', title: 'Lễ phát động', date: '10/09', start: '2026-09-10', description: 'VECOM phát động Cuộc thi Sinh viên Kinh doanh số 2026.' },
  { id: 'registration', title: 'Đăng ký', date: '10–28/09', start: '2026-09-10', end: '2026-09-28', description: 'Các đội đăng ký và chọn nội dung dự thi.' },
  { id: 'preliminary', title: 'Sơ loại', date: '01/10–10/11', start: '2026-10-01', end: '2026-11-10', description: 'Vòng thi đầu tiên sau khi kết thúc đăng ký.' },
  { id: 'qualifier', title: 'Vòng loại', date: '15–25/11', start: '2026-11-15', end: '2026-11-25', description: 'Các đội tranh suất đi tiếp vào vòng Bán kết.' },
  { id: 'semifinal', title: 'Bán kết', date: '28/11–05/12', start: '2026-11-28', end: '2026-12-05', description: 'Quá Tam Ba Bận giành quyền tham dự vòng Bán kết với dự án TADORA.' },
  { id: 'final', title: 'Chung kết & Gala', date: 'Tháng 12', start: '2026-12', description: 'VECOM công bố mốc tổ chức trong tháng 12/2026.' },
] as const

export const dbcSemiFinal = dbcSchedule[4]

const asset = '/assets/dbc-2026/'

export const dbcPosters = {
  landscape: { label: 'Poster ngang', ratio: '16:9', src: `${asset}poster-ngang.webp`, small: `${asset}poster-ngang-720.webp`, width: 1920, height: 1080 },
  square: { label: 'Poster vuông', ratio: '1:1', src: `${asset}poster-vuong.webp`, small: `${asset}poster-vuong-720.webp`, width: 900, height: 900 },
  portrait: { label: 'Poster dọc', ratio: '9:16', src: `${asset}poster-doc.webp`, small: `${asset}poster-doc-720.webp`, width: 1080, height: 1920 },
} as const

export const dbcPosterAlt = 'Poster đội Quá Tam Ba Bận tại DBC 2026 với năm thành viên Tiến, Thu, Nhung, Vui và Thiên'

export const dbcVideos = {
  landscape: { label: 'Bản ngang', ratio: '16:9', duration: '0:45', width: 1440, height: 810, src: '/videos/dbc-2026/gioi-thieu-ngang.mp4', cover: `${asset}video-ngang.webp` },
  portrait: { label: 'Bản dọc', ratio: '9:16', duration: '0:53', width: 720, height: 1280, src: '/videos/dbc-2026/gioi-thieu-doc.mp4', cover: `${asset}video-doc.webp` },
} as const

export const dbcPortraitMedia = '(max-width: 600px)'

export const dbcHeroPosters = [
  { poster: dbcPosters.portrait, media: dbcPortraitMedia, sizes: 'min(450px, calc(92vw - 35px))' },
  { poster: dbcPosters.square, media: '(600px < width <= 1020px)', sizes: '(max-width: 760px) 450px, 48vw' },
  { poster: dbcPosters.landscape, media: '(width > 1020px)', sizes: '(max-width: 1360px) 51vw, 690px' },
].map(({ poster, ...source }) => ({
  ...source,
  src: poster.src,
  srcSet: `${poster.small} 720w, ${poster.src} ${poster.width}w`,
  width: poster.width,
  height: poster.height,
}))
