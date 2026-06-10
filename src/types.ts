export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  ctaContact: string;
  ctaServices: string;
  imageUrl: string;
}

export interface AboutSection {
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
  features: {
    icon: string;
    title: string;
    desc: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  tag: string;
}

export interface ReasonItem {
  icon: string;
  title: string;
  desc: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
  unit: string;
  location: string;
  zaloLink: string;
  facebookLink: string;
}

export interface WebContent {
  logoUrl: string;
  hero: HeroSection;
  about: AboutSection;
  services: ServiceItem[];
  reasons: ReasonItem[];
  gallery: GalleryItem[];
  process: ProcessStep[];
  contact: ContactInfo;
}

export const DEFAULT_CONTENT: WebContent = {
  logoUrl: "",
  hero: {
    title: "TRÂM ANH EDTECH",
    subtitle: "HỖ TRỢ CÔNG NGHỆ GIÁO DỤC",
    description: "Đồng hành cùng giáo viên mầm non, tiểu học trong chuyển đổi số, ứng dụng AI và công nghệ vào giảng dạy, hồ sơ, báo cáo và thiết kế bài giảng.",
    ctaContact: "Liên hệ ngay",
    ctaServices: "Xem dịch vụ",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
  },
  about: {
    badge: "GIỚI THIỆU",
    title: "Tiên Phong Số Hóa Giáo Dục Tại Vĩnh Long",
    description: "Trâm Anh EDTECH - Hỗ trợ công nghệ giáo dục là đơn vị tiên phong trong việc hỗ trợ giáo viên ứng dụng công nghệ và trí tuệ nhân tạo (AI) vào giáo dục tại Vĩnh Long. Chúng tôi hướng đến việc giúp giáo viên tiết kiệm thời gian, nâng cao chất lượng công việc, sáng tạo trong giảng dạy và tự tin hơn trong thời đại chuyển đổi số.",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
    features: [
      {
        icon: "Cpu",
        title: "Ứng Dụng AI Hiện Đại",
        desc: "Lồng ghép ChatGPT, Gemini giúp soạn thảo tài liệu, ý tưởng bài học nhanh gấp 5 lần thông thường."
      },
      {
        icon: "Heart",
        title: "Hỗ Trợ Tận Tâm",
        desc: "Đội ngũ giàu kinh nghiệm thực tế, am hiểu khó khăn của giáo viên tại địa phương."
      },
      {
        icon: "Sparkles",
        title: "Sáng Tạo Độc Đáo",
        desc: "Sản phẩm đồ dùng dạy học, bài thiết kế có tính thẩm mỹ và tính ứng dụng giáo dục cao."
      }
    ]
  },
  services: [
    {
      id: "srv-1",
      title: "Giải quyết hồ sơ công việc",
      description: "Chúng tôi hỗ trợ đắc lực giáo viên giải quyết lượng lớn hồ sơ chuyên môn hàng tuần, hàng tháng một cách chuyên nghiệp nhất.",
      bullets: [
        "Hỗ trợ soạn thảo, chỉnh sửa, chuẩn hóa và trình bày hồ sơ chuyên môn.",
        "Giúp giáo viên tiết kiệm 80% thời gian rườm rà và đảm bảo tính khoa học cao."
      ],
      icon: "FileText",
      tag: "Hồ Sơ"
    },
    {
      id: "srv-2",
      title: "Hỗ trợ làm báo cáo",
      description: "Xử lý, tổng hợp dữ liệu báo cáo chuyên môn chất lượng cao, đúng quy chuẩn giáo dục hiện hành.",
      bullets: [
        "Hỗ trợ viết báo cáo định kỳ, tổng kết nội dung và tối ưu hóa phần trình bày.",
        "Phù hợp cho Giáo viên đứng lớp, Tổ chuyên môn và lãnh đạo Nhà trường."
      ],
      icon: "BarChart3",
      tag: "Báo Cáo"
    },
    {
      id: "srv-3",
      title: "Ý tưởng chuyên đề sinh động",
      description: "Đột phá ý tưởng tổ chức chuyên đề cấp trường, cấp huyện đầy sáng tạo và thu hút.",
      bullets: [
        "Gợi ý các chủ đề, chuyên đề giáo dục mang tính thời đại và thực tiễn.",
        "Xây dựng khung nội dung chi tiết, phương pháp tương tác lôi cuốn học sinh."
      ],
      icon: "Lightbulb",
      tag: "Chuyên Đề"
    },
    {
      id: "srv-4",
      title: "Kiến tạo sáng kiến kinh nghiệm",
      description: "Hỗ trợ định hình và hiện thực hóa các sáng kiến giáo dục một cách thuyết phục và hiệu quả.",
      bullets: [
        "Gợi ý tên sáng kiến độc đáo, phù hợp thực trạng giảng dạy.",
        "Xây dựng đề cương chi tiết, biện pháp thực thi khoa học và thu thập minh chứng.",
        "Trình bày báo cáo sáng kiến chuyên sâu, lập luận chặt chẽ và thuyết phục hội đồng đánh giá."
      ],
      icon: "Award",
      tag: "Sáng Kiến"
    },
    {
      id: "srv-5",
      title: "Thiết kế đồ dùng dạy học sáng tạo",
      description: "Đáp ứng đầy đủ dụng cụ học tập trực quan sinh động theo chương trình giáo dục mới.",
      bullets: [
        "Thiết kế phiếu học tập, trò chơi tương tác sốhóa hấp dẫn.",
        "Chế tác flashcard, bảng biểu thi đua, poster hoạt động và sơ đồ tư duy.",
        "Học liệu trực quan sắc nét, tăng tính hứng thú trong từng tiết học."
      ],
      icon: "Palette",
      tag: "Học Liệu"
    },
    {
      id: "srv-6",
      title: "Thiết kế bài giảng chuyên nghiệp",
      description: "Chuyển hóa giáo án khô khan thành những slide bài giảng tương tác cuốn hút người xem.",
      bullets: [
        "Thiết kế bài giảng điện tử PowerPoint, Canva hiện đại, hoạt ảnh mượt mà.",
        "Thiết kế các biện pháp giáo dục, kế hoạch bài dạy tổ chức hoạt động trải nghiệm.",
        "Cung cấp giáo án trực quan, tích hợp âm thanh, video minh họa sống động."
      ],
      icon: "Presentation",
      tag: "Bài Giảng"
    },
    {
      id: "srv-7",
      title: "Hỗ trợ tài khoản AI và công cụ số",
      description: "Trang bị cho giáo viên bộ công cụ trợ lý AI cao cấp với giá cực kỳ tiết kiệm, giúp giải phóng sức lao động.",
      bullets: [
        "Cấp tài khoản & hướng dẫn dùng ChatGPT, Gemini Pro hỗ trợ soạn bài giảng.",
        "Tài khoản thiết kế Canva Edu Pro, công cụ biên tập video CapCut Pro.",
        "Các công cụ AI giáo dục thông minh khác với mức phí ưu đãi nhất cho quý thầy cô."
      ],
      icon: "Bot",
      tag: "Công Cụ AI"
    }
  ],
  reasons: [
    {
      icon: "SearchCode",
      title: "Thấu hiểu ngành giáo dục",
      desc: "Am hiểu tường tận khối lượng công việc khổng lồ và áp lực hồ sơ sổ sách của giáo viên mầm non, tiểu học."
    },
    {
      icon: "Zap",
      title: "Hỗ trợ siêu tốc & tận tình",
      desc: "Phản hồi nhanh chóng, hỗ trợ bất kể lúc nào thầy cô cần gấp để hoàn thành báo cáo chuyên môn."
    },
    {
      icon: "Locate",
      title: "Sát cánh cùng giáo dục địa phương",
      desc: "Nội dung, văn bản được điều chỉnh vừa vặn với yêu cầu thực tế của tỉnh Vĩnh Long và lân cận."
    },
    {
      icon: "Smile",
      title: "Giao diện hiện đại, dễ xem",
      desc: "Thiết kế bài giảng, học liệu số sáng sủa, trang nhã, đúng thẩm mỹ sư phạm chuẩn mực."
    },
    {
      icon: "Cpu",
      title: "Tiên phong ứng dụng trí tuệ nhân tạo",
      desc: "Tích hợp công nghệ AI mới nhất giúp đẩy nhanh tiến độ mà vẫn duy trì chất lượng vượt trội."
    },
    {
      icon: "Coins",
      title: "Chi phí tiết kiệm thiết thực",
      desc: "Các gói hỗ trợ linh hoạt, phù hợp hoàn hảo với ngân sách và thu nhập của giáo viên."
    }
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Lớp học thông minh ứng dụng máy chiếu tương tác",
      category: "Lớp Học Số",
      imageUrl: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-2",
      title: "Giáo viên mầm non thiết kế hình ảnh bài dạy",
      category: "Học Liệu Số",
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-3",
      title: "Học sinh tiểu học trải nghiệm hoạt động giáo dục STEM",
      category: "Trải Nghiệm",
      imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-4",
      title: "Dạy trẻ mầm non thông qua trò chơi thông minh",
      category: "Mầm Non",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-5",
      title: "Thiết kế giáo án điện tử tương tác đa điểm",
      category: "Bài Giảng",
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-6",
      title: "Hỗ trợ học tập và đồng hành trực tuyến cùng giáo viên",
      category: "Công Nghệ AI",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop"
    }
  ],
  process: [
    {
      step: "01",
      title: "Tiếp nhận yêu cầu",
      desc: "Thầy cô liên hệ Zalo/SĐT để chia sẻ chủ đề chuyên đề, khó khăn về hồ sơ, sáng kiến hoặc loại tài khoản công cụ số cần mua."
    },
    {
      step: "02",
      title: "Tư vấn phương án tối ưu",
      desc: "Trâm Anh EDTECH chủ động nghiên cứu, đề xuất đề cương, cấu trúc slide, chọn lọc công cụ AI hoặc hướng làm nổi bật cho thầy cô."
    },
    {
      step: "03",
      title: "Thiết kế & Biên soạn chuyên sâu",
      desc: "Tiến hành gia công bài giảng PowerPoint/Canva chỉn chu, chế tạo học liệu trực trực quan, viết đề cương sáng kiến hay kích hoạt tài khoản AI."
    },
    {
      step: "04",
      title: "Bàn giao & Hỗ trợ trọn đời",
      desc: "Gửi sản phẩm đầy đủ định dạng (có thể trình chiếu ngay). Hỗ trợ cân chỉnh, bổ sung thêm theo góp ý riêng của tổ chuyên môn."
    }
  ],
  contact: {
    name: "Nguyễn Nhựt Anh",
    phone: "033.645.1974",
    email: "nhutanh21049@gmail.com",
    unit: "Trâm Anh EDTECH - Hỗ trợ công nghệ giáo dục",
    location: "Phường Phước Hậu, tỉnh Vĩnh Long",
    zaloLink: "https://zalo.me/0336451974",
    facebookLink: "https://facebook.com"
  }
};
