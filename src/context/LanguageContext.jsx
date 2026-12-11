import { createContext, useContext, useState } from "react";

const translations = {
    en: {
        home: "// home",
        services: "// services",
        about: "// workflow",
        work: "// case studies",
        experience: "// background",
        contact: "// contact",
        heroTitle: "Hi there! ",
        heroHighlight: "I'm Thuy Tien",
        subtitle: "AI Automation & Web Troubleshooter",
        featured: "Tech Stack & Automation Tools",
        servicesEyebrow: "WHAT I CAN DO FOR YOU",
        servicesTitle: "// SERVICES",
        servicesSubtitle: "Clear scope, fast turnaround, and tested results—built for founders, creators, and small businesses.",
        servicesItems: [
            {
                title: "AI App Rescue & Bug Fixing",
                turnaround: "24h Turnaround",
                desc: "Stuck at 80% with Cursor, Lovable, or Bolt? I jump into your codebase, fix broken logic, auth, and database rules so your app runs smoothly.",
                bullets: [
                    "Fix React / Next.js / Vue / Python bugs",
                    "Repair Supabase auth & RLS database policies",
                    "Clean up exposed .env keys & build errors"
                ]
            },
            {
                title: "Python & Make Automation",
                turnaround: "1–3 Days",
                desc: "Eliminate repetitive manual work with custom scripts and automated workflows that sync your sheets, emails, and reports automatically.",
                bullets: [
                    "Python scripts for Excel, CSV & web scraping",
                    "Make.com + Claude AI + Google Sheets pipelines",
                    "Delivered with 1-click run script & setup guide"
                ]
            },
            {
                title: "API Integration & Deploy",
                turnaround: "24–48h",
                desc: "Connect third-party APIs cleanly and take your project from localhost to a live production URL with custom domain.",
                bullets: [
                    "Stripe payments, webhooks & OpenAI/Claude API",
                    "Deploy frontend & backend to Vercel, Netlify, Render",
                    "Google Apps Script & Slack/Telegram alerts"
                ]
            },
            {
                title: "AI Video & Voiceover Pipelines",
                turnaround: "1–2 Days",
                desc: "Turn scripts or raw clips into polished faceless videos, Shorts, and Reels with natural AI voiceovers and synced dynamic subtitles.",
                bullets: [
                    "FFmpeg batch video & audio processing",
                    "Synced AI voiceover + background SFX mixing",
                    "Clean .srt or burned-in dynamic captions"
                ]
            }
        ],
        servicesCta: {
            title: "Not sure if your bug or workflow can be fixed?",
            desc: "Send your repo link, error screenshot, or task idea first — I will check it for free before you place an order.",
            button: "Contact Me Now"
        },
        aboutEyebrow: "HOW WE WORK TOGETHER",
        aboutTitle: "WORKFLOW",
        aboutSlides: [
            {
                stepLabel: "Share Your Issue or Idea",
                title: "1. SEND DETAILS",
                desc: "Send your GitHub repo, error screenshot, or workflow goal. No need to know technical terms—just explain what is broken or what you want automated.",
            },
            {
                stepLabel: "Free Quick Check",
                title: "2. FREE REVIEW",
                desc: "Before you spend anything, I inspect the issue to confirm I can solve it cleanly and give you a clear timeline and fixed scope.",
            },
            {
                stepLabel: "Fix, Test & Handover",
                title: "3. CLEAN DELIVERY",
                desc: "You get working, tested code or a live deployed app—plus a short walkthrough and setup guide so you can run everything with zero stress.",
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
        experienceTitle: "BACKGROUND",
experienceBg: "PROOF",
experienceItems: [
    {
        year: "2026 – PRESENT",
        role: "AI Automation & Web Troubleshooter",
        company: "FREELANCE / FIVERR",
        description: "Helping founders and creators debug AI-generated web apps (Cursor, Lovable, Bolt), integrate third-party APIs, deploy to Vercel/Render, and build custom Make and Python automation workflows.",
        tech: ["Python", "Make.com", "Next.js", "API Integration"]
    },
    {
        year: "2025 – 2026",
        role: "Full-stack & Backend Developer",
        company: "ASIA DIGITALIZATION",
        description: "Built and maintained production enterprise systems (CollabXP Recruitment, Rainscale CRM, MM Mega Market, Menas POS). Handled RESTful APIs, Elasticsearch search, Excel import/validation, automated email/SMS workflows, and VietQR payments.",
        tech: ["Laravel", "Vue.js", "MySQL", "Elasticsearch"]
    },
    {
        year: "2025",
        role: "Web & API Integration Developer",
        company: "ASIA DIGITALIZATION",
        description: "Delivered custom booking and corporate websites (Amory, KLIC) with real-time currency conversion and automated customer data synchronization to Google Sheets.",
        tech: ["WordPress", "PHP", "JavaScript", "Google API"]
    }
]
    },
    vi: {
        home: "// trang chủ",
        services: "// dịch vụ",
        about: "// quy trình",
        work: "// dự án",
        experience: "// nền tảng",
        contact: "// liên hệ",
        heroTitle: "Xin chào! ",
        heroHighlight: "Mình là Thủy Tiên ",
        subtitle: "Chuyên gia Tự động hóa AI & Sửa lỗi Web",
        featured: "Công nghệ & Công cụ tự động hóa",
        servicesEyebrow: "DỊCH VỤ NHẬN LÀM",
        servicesTitle: "// DỊCH VỤ",
        servicesSubtitle: "Phạm vi rõ ràng, xử lý nhanh và kiểm thử kỹ — tối ưu cho founder, creator và chủ shop.",
        servicesItems: [
            {
                title: "Sửa lỗi & Cứu Web/App từ AI",
                turnaround: "Xử lý trong 24h",
                desc: "Làm dở app bằng Cursor, Lovable hay Bolt rồi bị kẹt bug? Mình vào trực tiếp code sửa lỗi logic, đăng nhập và database để chạy mượt.",
                bullets: [
                    "Fix bug React / Next.js / Vue / Python",
                    "Sửa lỗi Supabase Auth & phân quyền RLS",
                    "Bảo mật key .env & sửa lỗi build deploy"
                ]
            },
            {
                title: "Tự động hóa bằng Python & Make",
                turnaround: "1–3 ngày",
                desc: "Loại bỏ việc lặp đi lặp lại bằng script Python và workflow tự động đồng bộ Sheet, email và báo cáo.",
                bullets: [
                    "Script Python xử lý Excel, CSV & cào dữ liệu",
                    "Quy trình Make.com + Claude AI + Google Sheets",
                    "Đóng gói chạy 1 chạm kèm hướng dẫn chi tiết"
                ]
            },
            {
                title: "Tích hợp API & Deploy lên mạng",
                turnaround: "24–48h",
                desc: "Kết nối API bên thứ ba sạch sẽ và đưa web từ máy cá nhân lên tên miền thật chạy ổn định.",
                bullets: [
                    "Thanh toán Stripe, Webhook & OpenAI/Claude API",
                    "Deploy lên Vercel, Netlify, Render",
                    "Google Apps Script & cảnh báo Slack/Telegram"
                ]
            },
            {
                title: "Quy trình Video AI & Lồng tiếng",
                turnaround: "1–2 ngày",
                desc: "Biến kịch bản hoặc video thô thành video Faceless / Shorts / Reels hoàn chỉnh với giọng đọc AI mượt và phụ đề khớp nhịp.",
                bullets: [
                    "Xử lý video & âm thanh hàng loạt bằng FFmpeg",
                    "Ghép giọng đọc AI + hiệu ứng âm thanh (SFX)",
                    "Xuất phụ đề .srt hoặc chạy chữ động"
                ]
            }
        ],
        servicesCta: {
            title: "Chưa chắc lỗi hoặc ý tưởng của bạn có làm được không?",
            desc: "Cứ gửi trước link GitHub, ảnh chụp lỗi hoặc mô tả — mình kiểm tra miễn phí rồi bạn mới cần đặt đơn.",
            button: "Liên hệ ngay"
        },
        aboutEyebrow: "QUY TRÌNH LÀM VIỆC",
        aboutTitle: "QUY TRÌNH",
        aboutSlides: [
            {
                stepLabel: "Gửi lỗi hoặc yêu cầu",
                title: "1. GỬI THÔNG TIN",
                desc: "Bạn chỉ cần gửi link repo, ảnh chụp lỗi hoặc mô tả việc muốn tự động hóa — không cần phải rành thuật ngữ kỹ thuật.",
            },
            {
                stepLabel: "Kiểm tra miễn phí",
                title: "2. CHECK MIỄN PHÍ",
                desc: "Trước khi bạn trả tiền, mình xem qua vấn đề để chắc chắn xử lý được gọn gàng rồi mới báo thời gian và chi phí rõ ràng.",
            },
            {
                stepLabel: "Bàn giao sạch sẽ",
                title: "3. GIAO HÀNG & DOCS",
                desc: "Bạn nhận code/hệ thống đã test chạy thật hoặc web đã deploy lên mạng, kèm hướng dẫn sử dụng chi tiết từng bước.",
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
        experienceTitle: "NỀN TẢNG",
experienceBg: "KINH NGHIỆM",
experienceItems: [
    {
        year: "2026 – HIỆN TẠI",
        role: "Chuyên gia Tự động hóa AI & Sửa lỗi Web",
        company: "FREELANCE / FIVERR",
        description: "Hỗ trợ khách hàng sửa lỗi web/app tạo từ AI (Cursor, Lovable, Bolt), tích hợp API bên thứ ba, deploy lên Vercel/Render và xây dựng quy trình tự động hóa bằng Python và Make.",
        tech: ["Python", "Make.com", "Next.js", "API Integration"]
    },
    {
        year: "2025 – 2026",
        role: "Lập trình viên Full-stack & Backend",
        company: "ASIA DIGITALIZATION",
        description: "Xây dựng và vận hành nhiều hệ thống doanh nghiệp thực tế (CollabXP Recruitment, Rainscale CRM, MM Mega Market, Menas POS): thiết kế RESTful API, tìm kiếm Elasticsearch, xử lý nhập/kiểm tra Excel, tự động hóa Email/SMS và thanh toán VietQR.",
        tech: ["Laravel", "Vue.js", "MySQL", "Elasticsearch"]
    },
    {
        year: "2025",
        role: "Lập trình viên Web & Tích hợp API",
        company: "ASIA DIGITALIZATION",
        description: "Phát triển website đặt chỗ và doanh nghiệp (Amory, KLIC) với bộ chuyển đổi tiền tệ thời gian thực và tự động đồng bộ dữ liệu khách hàng sang Google Sheets.",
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
