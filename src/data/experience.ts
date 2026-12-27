export interface Role {
    role: string;
    company: string;
    period: string;
    location: string;
    bullets: string[];
}

export const roles: Role[] = [
    {
        role: "Founder",
        company: "Filón",
        period: "11/2026 — present",
        location: "Santiago, CL",
        bullets: [
            "Building an AI agent that reads mining tender documents and drafts the proposal for an engineering firm to review and approve. Working demo, looking for the first firms to build it with.",
            "The model proposes hours and roles; code computes rates, overhead and margin. Quotes are located in the source document and marked verified or unverified.",
            "Streamed agent progress over SSE with reconnection, step retry and replay of recorded runs; Word and Excel export.",
        ],
    },
    {
        role: "Founder / Backend AI Engineer",
        company: "Pantra",
        period: "2025 — present",
        location: "Remote · Santiago, CL",
        bullets: [
            "Building a WhatsApp booking agent for dental clinics (pre-launch, demoed to clinics): chose the niche, scoped the MVP (WhatsApp only, Telegram/email handoff, no admin dashboard), and built it end to end as sole engineer.",
            "Built the FastAPI, PostgreSQL, Redis, and Celery backend: Haiku classifier, Sonnet tool-use loop capped at 5 turns, 10 backend-validated tools.",
            "Prevented double booking with Postgres advisory locks; built idempotent, timezone-correct reminders.",
        ],
    },
    {
        role: "Team Lead / Software Engineer (Backend / Full Stack)",
        company: "Itaú Bank",
        period: "08/2024 — 04/2025",
        location: "Santiago, CL",
        bullets: [
            "Led a team of 4 engineers modernizing the bank's RPA and legacy processes into a single ecosystem on AWS; coordinated stakeholders across finance, cybersecurity, compliance, and retail banking.",
            "Built 4 real-time dashboards (React, Next.js, TypeScript, Tailwind CSS) for 120+ operations users, cutting incident response time by 35% and initial load time about 40%.",
            "Built Python, TypeScript, Django REST, and FastAPI services and typed REST clients used by 3 internal products; migrated 3 services to containerized AWS with GitHub Actions CI/CD, cutting deploys from 2 hours to 15 minutes.",
            "Coordinated deployments and pilot runs before production; mentored juniors and reviewed the team's code.",
        ],
    },
    {
        role: "Backend / Full Stack Developer",
        company: "KPAZ",
        period: "03/2023 — 07/2024",
        location: "Santiago, CL",
        bullets: [
            "Built FastAPI and Node.js/Express services processing 500K+ events per month at 99.8% uptime; REST APIs cut manual reporting by 60%.",
            "Built 3 internal dashboards (React, Next.js, TypeScript); raised Jest and pytest coverage to 75%, cutting production bugs by 40%.",
        ],
    },
    {
        role: "Software Developer",
        company: "EY Chile",
        period: "02/2022 — 03/2023",
        location: "Santiago, CL",
        bullets: [
            "Delivered Blue Prism, C#, and SQL Server automations that cut manual data processing by 70%.",
        ],
    },
];
