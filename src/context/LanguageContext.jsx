import { createContext, useContext, useState } from "react";

const translations = {
    en: {
        home: "// home",
        about: "// about me",
        work: "// projects",
        experience: "// experience",
        contact: "// contact",
        heroTitle: "Hi there! ",
        heroHighlight: "I'm Thuy Tien",
        subtitle: "AI Automation & Web Troubleshooter",
        featured: "Tech Stack & Automation Tools",
        aboutTitle: "ABOUT",
        aboutSlides: [
            {
                title: "FOCUS",
                desc: "I help founders, creators, and small businesses turn half-finished AI projects and repetitive manual tasks into smooth, production-ready systems.",
            },
            {
                title: "SKILLS",
                desc: "From debugging Cursor, Lovable, and Bolt web apps to building Python, Make, and Google Apps Script workflows — I deliver clean, reliable code backed by real full-stack experience.",
            },
            {
                title: "DELIVERY",
                desc: "Fast turnaround, clear communication, and zero guesswork. Every script, API integration, and deployment is tested end-to-end with setup docs so you can run it immediately.",
            }
        ],
        projectsTitle: "// CASE STUDIES",
        projects: [
            {
                id: "p1",
                title: "AI App Rescue & Deploy",
                subtitle: "Bug Fixing · API · Vercel",
                image: "/projects/ai-bug-fix.svg",
                gallery: [
                    "/projects/ai-bug-fix.svg"
                ],
                description: "Rescued a stalled Next.js & Supabase SaaS prototype built with Cursor/Lovable. Fixed infinite auth redirect loops, secured exposed .env API keys, repaired Stripe webhook signature verification, and deployed cleanly to Vercel with a custom domain.",
                tags: ["Next.js", "Supabase", "Stripe API", "Vercel", "Bug Fix"],
                link: ""
            },
            {
                id: "p2",
                title: "AI Lead & Invoice Pipeline",
                subtitle: "Make.com · Claude AI · Google Sheets",
                image: "/projects/n8n-workflow.svg",
                gallery: [
                    "/projects/n8n-workflow.svg"
                ],
                description: "Built an automated workflow triggered by incoming client emails and PDF invoices. Uses Claude AI to extract structured JSON fields, validates totals, appends clean rows into Google Sheets CRM, and dispatches instant Slack/Telegram alerts.",
                tags: ["Make.com", "Python", "Claude API", "Google Sheets", "Webhooks"],
                link: ""
            },
            {
                id: "p3",
                title: "Python Batch Media & Data Bot",
                subtitle: "Python · FFmpeg · Automation",
                image: "/projects/python-media-bot.svg",
                gallery: [
                    "/projects/python-media-bot.svg"
                ],
                description: "Developed a one-click Python automation pipeline that fetches records via REST API, cleans and exports Excel reports, and batch-renders vertical 9:16 short videos with synced AI voiceover and burned-in .srt subtitles—saving 12+ hours weekly.",
                tags: ["Python", "FFmpeg", "Pandas", "AI Voiceover", "Automation"],
                link: ""
            }
        ],
        experienceTitle: "EXPERIENCE",
experienceBg: "HISTORY",
experienceItems: [
    {
        year: "2026 – PRESENT",
        role: "AI Automation & Web Troubleshooter",
        company: "FREELANCE / FIVERR",
        description: "Helping founders and creators debug AI-generated web apps (Cursor, Lovable, Bolt), integrate third-party APIs, deploy to Vercel/Render, and build custom Make and Python automation workflows.",
        tech: ["Python", "Make.com", "Next.js", "API Integration"]
    },
    {
        year: "MAR 2026 – PRESENT",
        role: "Full-stack Developer",
        company: "ASIA DIGITALIZATION",
        description: "Recruitment System (CollabXP): Implemented full multi-language support (EN/VI). Developed recruitment dashboards with real-time statistics. Designed task dependency logic and integrated automated interview scheduling with email calendars.",
        tech: ["Laravel", "MySQL", "Ant Design", "Full-stack"]
    },
    {
        year: "JAN 2026 – MAR 2026",
        role: "Backend Developer",
        company: "ASIA DIGITALIZATION",
        description: "Rainscale CRM (Customer Service): Implemented Elasticsearch to optimize ticket indexing and retrieval speed. Developed event-driven SMS alerts (SLA, status) and designed Survey nodes for automated support workflows.",
        tech: ["CodeIgniter 3", "Elasticsearch", "MySQL", "eSMS"]
    },
    {
        year: "NOV 2025 – JAN 2026",
        role: "Backend Developer",
        company: "ASIA DIGITALIZATION",
        description: "MM Mega Market Promotion: Designed RESTful APIs and managed product labels via Excel import/validation. Executed data mapping with Elasticsearch and optimized display priority logic for complex promotional campaigns.",
        tech: ["Laravel", "Vue.js", "AWS", "Elasticsearch"]
    },
    {
        year: "SEP 2025 – DEC 2025",
        role: "PHP Developer",
        company: "ASIA DIGITALIZATION",
        description: "Menas POS System: Developed employee management with PIN-based auth (RBAC). Integrated barcode scanning for real-time order recovery. Implemented automated VietQR generation and direct invoice printing.",
        tech: ["Laravel", "jQuery", "MySQL", "VietQR"]
    },
    {
        year: "JUL 2025 – SEP 2025",
        role: "WordPress Developer",
        company: "ASIA DIGITALIZATION",
        description: "Booking & Corporate Web (Amory, KLIC): Designed custom themes and implemented advanced booking logic. Developed a real-time currency converter and automated data synchronization to Google Sheets.",
        tech: ["WordPress", "PHP", "JavaScript", "Google API"]
    }
]
    },
    vi: {
        home: "// trang chủ",
        about: "// về tôi",
        work: "// dự án",
        experience: "// kinh nghiệm",
        contact: "// liên hệ",
        heroTitle: "Xin chào! ",
        heroHighlight: "Mình là Thủy Tiên ",
        subtitle: "Chuyên gia Tự động hóa AI & Sửa lỗi Web",
        featured: "Công nghệ & Công cụ tự động hóa",
        aboutTitle: "VỀ TÔI",
        aboutSlides: [
            {
                title: "TẬP TRUNG",
                desc: "Mình giúp các founder, nhà sáng tạo nội dung và doanh nghiệp nhỏ biến những dự án AI đang làm dở hoặc tác vụ thủ công lặp lại thành hệ thống chạy ổn định thực tế.",
            },
            {
                title: "KỸ NĂNG",
                desc: "Từ sửa lỗi web app tạo bằng Cursor, Lovable, Bolt đến xây dựng luồng tự động hóa bằng Python, Make và Google Apps Script — mọi giải pháp đều dựa trên nền tảng lập trình Full-stack thực chiến.",
            },
            {
                title: "CAM KẾT",
                desc: "Xử lý nhanh, trao đổi rõ ràng và kiểm thử kỹ từ đầu đến cuối. Mỗi script, API hay bản deploy bàn giao đều kèm hướng dẫn sử dụng chi tiết để khách dùng được ngay.",
            }
        ],
        projectsTitle: "// DỰ ÁN TIÊU BIỂU",
        projects: [
            {
                id: "p1",
                title: "AI App Rescue & Deploy",
                subtitle: "Fix Bug · API · Vercel",
                image: "/projects/ai-bug-fix.svg",
                gallery: [
                    "/projects/ai-bug-fix.svg"
                ],
                description: "Khắc phục hoàn toàn lỗi cho web SaaS Next.js & Supabase được tạo từ Cursor/Lovable: sửa vòng lặp đăng nhập, bảo mật biến môi trường .env, sửa webhook thanh toán Stripe và deploy thành công lên Vercel với tên miền riêng.",
                tags: ["Next.js", "Supabase", "Stripe API", "Vercel", "Bug Fix"],
                link: ""
            },
            {
                id: "p2",
                title: "AI Lead & Invoice Pipeline",
                subtitle: "Make.com · Claude AI · Google Sheets",
                image: "/projects/n8n-workflow.svg",
                gallery: [
                    "/projects/n8n-workflow.svg"
                ],
                description: "Xây dựng quy trình tự động nhận email khách hàng và hóa đơn PDF, dùng Claude AI trích xuất dữ liệu chuẩn JSON, tự động đồng bộ vào Google Sheets CRM và gửi cảnh báo tức thì qua Slack/Telegram.",
                tags: ["Make.com", "Python", "Claude API", "Google Sheets", "Webhooks"],
                link: ""
            },
            {
                id: "p3",
                title: "Python Batch Media & Data Bot",
                subtitle: "Python · FFmpeg · Automation",
                image: "/projects/python-media-bot.svg",
                gallery: [
                    "/projects/python-media-bot.svg"
                ],
                description: "Phát triển script Python chạy 1 chạm tự động kéo dữ liệu từ REST API xuất báo cáo Excel sạch, đồng thời render hàng loạt video dọc 9:16 kèm giọng đọc AI và phụ đề .srt khớp timing — tiết kiệm hơn 12 giờ làm tay mỗi tuần.",
                tags: ["Python", "FFmpeg", "Pandas", "AI Voiceover", "Automation"],
                link: ""
            }
        ],
        experienceTitle: "KINH NGHIỆM",
experienceBg: "LỊCH SỬ",
experienceItems: [
    {
        year: "2026 – HIỆN TẠI",
        role: "Chuyên gia Tự động hóa AI & Sửa lỗi Web",
        company: "FREELANCE / FIVERR",
        description: "Hỗ trợ khách hàng sửa lỗi web/app tạo từ AI (Cursor, Lovable, Bolt), tích hợp API bên thứ ba, deploy lên Vercel/Render và xây dựng quy trình tự động hóa bằng Python và Make.",
        tech: ["Python", "Make.com", "Next.js", "API Integration"]
    },
    {
        year: "THG 03/2026 – HIỆN TẠI",
        role: "Lập trình viên Full-stack",
        company: "ASIA DIGITALIZATION",
        description: "Hệ thống Quản lý Tuyển dụng (CollabXP): Triển khai hỗ trợ đa ngôn ngữ (Anh/Việt). Thiết kế Dashboard thống kê thời gian thực và logic phụ thuộc tác vụ (Task dependency). Tích hợp lịch hẹn phỏng vấn tự động qua Email.",
        tech: ["Laravel", "MySQL", "Ant Design", "Full-stack"]
    },
    {
        year: "THG 01/2026 – THG 03/2026",
        role: "Lập trình viên Backend",
        company: "ASIA DIGITALIZATION",
        description: "Rainscale CRM (Phân hệ CS): Triển khai Elasticsearch tối ưu hóa tốc độ tra cứu Ticket. Phát triển thông báo SMS tự động theo sự kiện (SLA, trạng thái) và tích hợp các Survey node vào quy trình tự động hóa (Workflow).",
        tech: ["CodeIgniter 3", "Elasticsearch", "MySQL", "eSMS"]
    },
    {
        year: "THG 11/2025 – THG 01/2026",
        role: "Lập trình viên Backend",
        company: "ASIA DIGITALIZATION",
        description: "Hệ thống Khuyến mãi MM Mega Market: Thiết kế RESTful API và quản lý nhãn sản phẩm qua Excel. Thực thi ánh xạ dữ liệu Elasticsearch và tối ưu hóa logic ưu tiên hiển thị cho các chiến dịch phức tạp.",
        tech: ["Laravel", "Vue.js", "AWS", "Elasticsearch"]
    },
    {
        year: "THG 09/2025 – THG 12/2025",
        role: "Lập trình viên PHP",
        company: "ASIA DIGITALIZATION",
        description: "Hệ thống POS (Menas): Xây dựng quản lý nhân viên bằng mã PIN (RBAC). Tích hợp quét mã vạch tra cứu khách hàng thời gian thực. Triển khai thanh toán VietQR tự động và in hóa đơn trực tiếp.",
        tech: ["Laravel", "jQuery", "MySQL", "VietQR"]
    },
    {
        year: "THG 07/2025 – THG 09/2025",
        role: "Lập trình viên WordPress",
        company: "ASIA DIGITALIZATION",
        description: "Web Đặt chỗ & Doanh nghiệp (Amory, KLIC): Thiết kế giao diện tùy chỉnh và logic booking nâng cao. Phát triển bộ chuyển đổi tiền tệ và tự động đồng bộ dữ liệu khách hàng sang Google Sheets/Excel.",
        tech: ["WordPress", "PHP", "JavaScript", "Google API"]
    }
]
    }
};
const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState("en");
    const t = (key) => translations[lang][key] || key;
    const toggleLang = () => setLang(lang === "en" ? "vi" : "en");

    return (
        <LanguageContext.Provider value={{ lang, t, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLang = () => useContext(LanguageContext);
