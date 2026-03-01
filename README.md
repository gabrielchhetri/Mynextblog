# MyNextBlog V1 🚀

A premium AI-powered content automation platform designed for high-performance publishing. MyNextBlog leverages cutting-edge AI (Gemini/Lumina) to research, write, and syndicate blog content with a focus on "Fluid AI" aesthetics and seamless user experience.

## ✨ Core Features
- **Smart Research**: Deep-dive topic analysis with Synapse AI.
- **Fluid Editor**: A Notion-style, block-based writing experience.
- **Autonomous Publishing**: One-click syndication to WordPress, Webflow, and Ghost.
- **Premium Analytics**: Track ROI, word counts, and costs with glassmorphic dashboards.
- **Goal Tracking**: Automated monthly output monitoring and streak systems.

## 🛠 Tech Stack
- **Framework**: [Next.js 15+](https://nextjs.org) (App Router, Turbopack)
- **Styling**: Tailwind CSS + Custom Fluid AI Design System
- **Database**: [Supabase](https://supabase.com) (PostgreSQL + RLS)
- **AI Engine**: Google Gemini (via Synapse & Lumina modules)
- **UI Components**: Radix UI + Lucide Icons + Framer Motion

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Duplicate `.env.local.example` to `.env.local` and add your keys.

3. **Database Setup**:
   Apply SQL migrations from `/supabase/migrations/` to your Supabase instance.

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to access the dashboard.
