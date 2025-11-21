# Global Soft - Hotel Booking Configuration System

Multi-step form for hotel booking. Users complete 3 steps: choose trip details → configure daily hotels/meals → review & confirm. Built with Next.js, React, TypeScript, and Context API.

## 📋 Table of Contents

- [Setup](#setup)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Limitations & Future](#limitations--future)

## ✨ Features

- **Step 1**: Choose citizenship, destination, board type, travel dates
- **Step 2**: Select hotel & meals for each day
- **Step 3**: Review total price and confirm booking
- Global state with Context API (no prop drilling)
- Form validation with Zod + React Hook Form
- TypeScript for type safety
- Material-UI components + Tailwind CSS

## 🚀 Setup

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## 🛠 Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 16 + React 19 |
| State | Context API | No prop drilling, lightweight |
| Forms | React Hook Form + Zod | Type-safe, performant validation |
| UI | Material-UI + Tailwind CSS |
| Dates | DayJS | Modern, SSR, API routes |
| TypeScript 5 | Compile-time type safety |

## 🏗 Architecture

### Data Flow
```
User Input → React Hook Form → Zod Validation → Context Update → Re-render
```

### State Management (ConfigurationContext)
```typescript
{
  initialConfig: { citizenship, destination, boardType, travelDate, numberOfDays }
  dailyConfig: { days: [{ date, hotel, lunch, dinner }] }
  setInitialConfig, setDailyConfig, resetConfiguration
}
```

### Project Structure
```
src/
├── app/                          # Next.js app directory
├── components/features/          # Multi-step components
│   ├── InitialConfiguration/
│   ├── DailyConfiguration/
│   └── Summary/
├── context/                      # ConfigurationContext
├── schemas/                      # Zod validation schemas
├── data/                         # Static data (countries, hotels, meals)
└── types/                        # TypeScript types
```

## 🎯 Limitations & Future

### Known Limitations
- Data stored only in memory (lost on refresh) → Use localStorage/database
- Static data (hardcoded) → Move to backend API
- No user authentication → Add NextAuth.js
- No booking persistence → Implement database save

### Future Improvements
- **Phase 1**: localStorage persistence
- **Phase 2**: Database + API integration
- **Phase 3**: User authentication
- **Phase 4**: Payment gateway integration
- **Phase 5**: Admin dashboard
- **Phase 6**: Unit/E2E tests, accessibility improvements

---

Made by Global Soft team.
