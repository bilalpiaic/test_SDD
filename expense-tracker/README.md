# Expense Tracker

A modern, personal expense tracking application built with Next.js 15, featuring clean architecture, comprehensive testing, and a responsive UI.

## ✨ Features

- **Add Expenses**: Quick expense entry with amount, date, category, and description
- **View Expenses**: Dashboard showing recent expenses and comprehensive expense list
- **Delete Expenses**: Remove expenses with confirmation dialog
- **Smart Filtering**: Automatic current month filtering with totals
- **Category Breakdown**: Visual breakdown of spending by category
- **Data Persistence**: Local storage for offline-first experience
- **Responsive Design**: Mobile-first, works seamlessly on all devices
- **Type-Safe**: Full TypeScript with strict mode enabled
- **Well-Tested**: 58 unit tests covering all business logic

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Run development server**:
```bash
npm run dev
```

3. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
expense-tracker/
├── src/
│   ├── app/                    # Next.js 15 App Router pages
│   │   ├── page.tsx           # Dashboard page
│   │   ├── add/               # Add expense page
│   │   ├── expenses/          # All expenses page
│   │   └── layout.tsx         # Root layout
│   ├── components/
│   │   ├── features/          # Feature-specific components
│   │   │   ├── dashboard/     # Dashboard components
│   │   │   ├── expense-form/  # Expense form
│   │   │   └── expense-list/  # Expense list components
│   │   ├── layouts/           # Layout components
│   │   └── ui/                # Reusable UI components
│   └── lib/
│       ├── actions/           # Server Actions
│       ├── services/          # Business logic services
│       ├── types/             # TypeScript type definitions
│       ├── constants/         # App constants
│       └── utils/             # Utility functions
├── tests/
│   ├── e2e/                   # Playwright E2E tests
│   └── *.test.ts              # Vitest unit tests
└── specs/                     # Feature specifications
```

## 🧪 Testing

### Unit Tests (Vitest)

```bash
# Run all unit tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm test -- --watch
```

**Test Coverage**: 58 passing tests covering:
- Validation utilities (13 tests)
- Date formatting (7 tests)
- Currency utilities (9 tests)
- Calculation logic (4 tests)
- Storage service (6 tests)
- Server Actions (12 tests)
- Type validation (7 tests)

### E2E Tests (Playwright)

```bash
# Install browsers (first time only)
npx playwright install

# Run E2E tests
npm run test:e2e

# Run with UI
npx playwright test --ui
```

**E2E Test Suites**: 38 tests covering:
- Add expense flows
- Delete expense flows
- Dashboard display
- Validation scenarios
- Data persistence
- Responsive design

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript 5+](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Testing**: [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/)
- **Storage**: Browser localStorage

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run unit tests |
| `npm run test:e2e` | Run E2E tests |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript compiler check |

## 🏗️ Architecture

### Next.js 15 Features Used

- **App Router**: File-based routing with layouts
- **Server Components**: Default server-side rendering
- **Server Actions**: Type-safe server mutations
- **Route Handlers**: API endpoints (if needed)

### Design Patterns

- **Server Components**: For data fetching and display
- **Client Components**: For interactivity (forms, dialogs)
- **Server Actions**: For mutations with built-in revalidation
- **Separation of Concerns**: Clear boundaries between UI, logic, and data

### Data Flow

1. **Client → Server Action** (mutations)
2. **Server Action → Storage Service** (persistence)
3. **Storage Service → localStorage** (data layer)
4. **Client Component → useFormState** (form state)
5. **Server Component → Direct data access** (reads)

## 🔒 Data Storage

- **Technology**: Browser `localStorage`
- **Scope**: Single browser, single device
- **Structure**: JSON format with versioning
- **Key**: `expense-tracker-data`
- **Max Size**: ~5-10MB (browser dependent)

## 🎨 UI/UX Features

- **Responsive**: Mobile-first design with breakpoints
- **Accessible**: Keyboard navigation, ARIA labels
- **Fast**: Optimized bundle size (~120KB First Load JS)
- **Intuitive**: Clear CTAs and feedback messages
- **Consistent**: Reusable UI component library

## 📝 Development Workflow

This project follows **Spec-Driven Development**:

1. **Constitution** → Define principles and standards
2. **Specification** → Document requirements
3. **Planning** → Design architecture
4. **Tasks** → Break down into testable units
5. **Implementation** → TDD (Test-Driven Development)

See `/specs/expense-tracker/` for full specifications.

## 🐛 Known Issues

- E2E tests require manual server start
- Playwright browser installation needed for first run
- No data sync across devices (localStorage limitation)

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Cloud sync
- [ ] Budget tracking
- [ ] Recurring expenses
- [ ] Export to CSV/PDF
- [ ] Charts and visualizations
- [ ] Multi-currency support
- [ ] Receipt uploads

## 📄 License

This project was created as a learning exercise following Next.js 15 best practices.

## 🙏 Acknowledgments

- Built with [Next.js 15](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Developed using Spec-Driven Development methodology

---

**Version**: 1.0.0  
**Last Updated**: January 2025  
**Status**: ✅ Development Complete
