export const site = {
  name: "TADORA",
  teamName: "Quá tam ba bận",
  domain: "tadora.id.vn",
  competition: "Sinh viên Kinh doanh số 2026",
  track: "Nội dung 1 — Bán hàng Online",
  school: "Học viện Công nghệ Bưu chính Viễn thông",
  message: "From Ideas to Digital Impact.",
  subMessage:
    "Từ ý tưởng của đội Quá tam ba bận đến trải nghiệm kinh doanh số thực tế.",
  proposalUrl:
    "https://drive.google.com/drive/u/0/folders/1abZ4e4ZYDzEwMePisJGPl_BlFP3uDDFA",
  semifinalProposalUrl:
    "https://drive.google.com/drive/folders/1N_XLGo3iIpSllLc6OI_uV1_hqlxiCun_?usp=drive_link",
  logoVideoReady: true,
  logoVideo: {
    landscape: {
      mp4: "/videos/logo-intro.mp4",
      webm: undefined as string | undefined,
    },
  },
  channels: [
    { label: "Facebook", handle: "TADORA", kind: "facebook", url: "https://www.facebook.com/share/14uvw1JXRwp/" },
    { label: "Instagram", handle: "@tadora.vn", kind: "instagram", url: "https://www.instagram.com/tadora.vn?exln=djdqcXF3MG04dzB6" },
    { label: "Threads", handle: "@tadoraaaaaaaa", kind: "threads", url: "https://www.threads.com/@tadoraaaaaaaa" },
  ] as const,
};

export const navItems = [
  { id: "about", label: "Giới thiệu" },
  { id: "proposal", label: "Đề án" },
  { id: "products", label: "Sản phẩm" },
  { id: "team", label: "Đội ngũ" },
  { id: "journey", label: "Hành trình" },
  { id: "conversion", label: "Chuyển đổi Affiliate" },
  { id: "activities", label: "Video & poster" },
  { id: "about-us", label: "Liên hệ" },
];
