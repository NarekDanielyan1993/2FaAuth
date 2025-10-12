## 📦 Tech Stack

- **Next.js 15+ (App Router)**
- **TypeScript**
- **Prisma ORM**
- **PostgreSQL \***
- **React Query / Zustand (state management)**
- **Shadcn/UI + Tailwind CSS**
- **Speakeasy** for 2FA authentication

## Prerequisites

Make sure you have installed:

- PostgreSql

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```bash
# Database
DATABASE_URL="postgresql://postgres:123456@localhost:5432/db-dev?schema=public"

Run following command

npx prisma generate && npx prisma db push

Then run this command
npm run dev
```
