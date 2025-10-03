# Next.js 15 Project Constitution

## Core Principles

### I. Clean & Modular Code
Write code that is easy to understand, maintain, and test. Every component, function, and module should have a single, well-defined purpose.

**Standards**:
- **Single Responsibility**: Each component/function does one thing well
- **DRY (Don't Repeat Yourself)**: Extract reusable logic into shared utilities
- **Clear Naming**: Use descriptive names that communicate intent (e.g., `fetchUserProfile`, `useAuthState`)
- **Small Functions**: Functions should be focused and typically < 50 lines
- **Logical Organization**: Group related functionality together

**File Structure**:
```
src/
├── app/                    # Next.js 15 App Router
│   ├── (auth)/            # Route groups for layout sharing
│   ├── api/               # API routes
│   └── [dynamic]/         # Dynamic routes
├── components/
│   ├── ui/                # Reusable UI components
│   ├── features/          # Feature-specific components
│   └── layouts/           # Layout components
├── lib/
│   ├── actions/           # Server Actions
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   └── types/             # TypeScript types
└── config/                # Configuration files
```

### II. Next.js 15 Best Practices

Leverage Next.js 15 features for optimal performance, developer experience, and user experience.

**App Router (Required)**:
- Use App Router (not Pages Router) for all new features
- Leverage Server Components by default for better performance
- Use Client Components (`'use client'`) only when needed:
  - Interactive elements (onClick, onChange, etc.)
  - Browser APIs (localStorage, window, etc.)
  - React hooks (useState, useEffect, useContext)
  - Third-party libraries requiring client-side execution

**Server Actions**:
- Use Server Actions for mutations and form submissions
- Place in `lib/actions/` with clear naming (e.g., `createUser.ts`)
- Always validate inputs using Zod or similar
- Return typed results with success/error states

**Data Fetching**:
- Server Components: Use async/await directly in components
- Client Components: Use React hooks (SWR/React Query) or native fetch with `'use client'`
- Implement proper loading and error states
- Use `revalidatePath()` and `revalidateTag()` for cache invalidation

**Routing & Navigation**:
- Use `<Link>` component for client-side navigation
- Leverage route groups `(group)` for shared layouts
- Implement parallel routes `@slot` for advanced layouts
- Use intercepting routes `(..)` for modals when appropriate

**Performance Optimizations**:
- Use `next/image` for all images with proper sizing
- Implement streaming with `loading.tsx` and Suspense boundaries
- Use dynamic imports for code splitting: `dynamic(() => import())`
- Enable Partial Prerendering (PPR) when stable
- Minimize client-side JavaScript bundle

### III. TypeScript-First (NON-NEGOTIABLE)

TypeScript is mandatory for all code. Leverage type safety to catch errors early and improve developer experience.

**Requirements**:
- Strict mode enabled (`"strict": true`)
- No implicit `any` types
- Define interfaces/types for all props, API responses, and data structures
- Use type inference where possible, explicit types when clarity improves
- Export shared types from `lib/types/`

**Examples**:
```typescript
// Props typing
interface UserCardProps {
  user: User;
  onEdit?: (id: string) => void;
}

// API response typing
type ApiResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

// Server Action typing
async function createUser(formData: FormData): Promise<ActionResult<User>>
```

### IV. Test-First Development (NON-NEGOTIABLE)

Tests are written before implementation and must pass before code is merged.

**Testing Strategy**:
- **Unit Tests**: Test individual functions, utilities, and hooks
- **Component Tests**: Test components in isolation with React Testing Library
- **Integration Tests**: Test Server Actions, API routes, and data flows
- **E2E Tests**: Test critical user journeys with Playwright

**Test Requirements**:
- Minimum 80% code coverage for utilities and business logic
- All Server Actions must have tests
- All API routes must have tests
- Critical user flows must have E2E tests
- Tests must be co-located: `component.test.tsx` next to `component.tsx`

**TDD Workflow**:
1. Write failing test describing desired behavior
2. Get user approval on test cases
3. Implement minimal code to pass test (Red → Green)
4. Refactor while keeping tests green
5. Commit only when all tests pass

### V. Security & Data Validation

Protect user data and prevent vulnerabilities through rigorous validation and secure practices.

**Input Validation**:
- Validate all user inputs on the server (never trust client)
- Use Zod schemas for validation and type inference
- Sanitize data before database operations
- Validate environment variables at startup

**Authentication & Authorization**:
- Implement authentication at the middleware level
- Check permissions before data access/mutations
- Use secure session management (httpOnly cookies)
- Never expose sensitive data in API responses

**Security Headers**:
- Configure CSP, HSTS, X-Frame-Options in `next.config.js`
- Enable security headers via middleware
- Protect API routes with rate limiting
- Validate CSRF tokens for mutations

### VI. Performance Standards

Deliver fast, responsive experiences across all devices and network conditions.

**Core Web Vitals Targets**:
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **TTFB (Time to First Byte)**: < 800ms

**Optimization Strategies**:
- Server-side render initial content
- Stream content with Suspense boundaries
- Optimize images (WebP/AVIF, proper sizing, lazy loading)
- Minimize client-side JavaScript
- Use font optimization (`next/font`)
- Implement efficient caching strategies
- Monitor bundle size (run `npm run build` regularly)

### VII. Accessibility (A11y)

Build inclusive applications that work for everyone.

**Requirements**:
- Semantic HTML (`<button>`, `<nav>`, `<main>`, etc.)
- ARIA labels for interactive elements
- Keyboard navigation support (tab order, focus states)
- Sufficient color contrast (WCAG AA minimum)
- Screen reader testing for critical flows
- Support for reduced motion preferences

**Testing**:
- Use axe-core or similar for automated a11y testing
- Manual keyboard navigation testing
- Test with screen readers (NVDA/JAWS/VoiceOver)

## Code Quality Standards

### Linting & Formatting
- **ESLint**: Enforce code quality rules
- **Prettier**: Consistent code formatting
- **Husky**: Pre-commit hooks to run linters
- All code must pass linting before commit

### Code Review Requirements
- Self-review checklist completed
- No console.logs or debugging code
- Performance implications considered
- Accessibility verified
- Tests passing and covering new code
- TypeScript strict mode violations = 0

### Documentation
- Complex logic requires inline comments
- Public APIs require JSDoc comments
- README updated for new features/setup steps
- ADRs for architectural decisions (suggested by agent)
- PHRs for all development work (automatic)

## Development Workflow

### Feature Development
1. **Define**: Write specification using `/specify`
2. **Plan**: Design architecture using `/plan`
3. **Break Down**: Create tasks using `/tasks`
4. **Implement**: Execute with TDD using `/implement`
5. **Review**: Self-review against constitution
6. **Document**: PHR created automatically, ADR if suggested

### Git Workflow
- Feature branches from `main`
- Conventional commit messages: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`
- Squash commits before merging
- PR template includes constitution checklist

### Deployment
- Preview deployments for all PRs (Vercel/Netlify)
- Automated testing in CI/CD pipeline
- Staging environment for final verification
- Production deployment requires all checks passing

## Technology Stack

### Core Dependencies
- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS (utility-first approach)
- **UI Components**: shadcn/ui (or custom component library)
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Context (local), or Zustand/Redux (global if needed)

### Development Tools
- **Testing**: Vitest + React Testing Library + Playwright
- **Code Quality**: ESLint + Prettier + TypeScript
- **Git Hooks**: Husky + lint-staged
- **Package Manager**: npm/pnpm/yarn (choose one, document in README)

### Optional Add-ons (as needed)
- **Data Fetching**: SWR or TanStack Query
- **Database**: Prisma ORM with PostgreSQL
- **Authentication**: NextAuth.js or similar
- **Analytics**: Vercel Analytics or custom solution
- **Monitoring**: Sentry for error tracking

## Governance

This constitution is the foundation of our project. All code, decisions, and practices must align with these principles.

**Enforcement**:
- All PRs reviewed against constitution checklist
- Deviations must be justified and documented
- Tests failing = PR blocked
- Performance regressions = PR blocked
- Accessibility violations = PR blocked

**Amendments**:
- Require team discussion and approval
- Document in ADR with reasoning
- Update AGENTS.md if workflow changes
- Version and date all amendments

**Compliance**:
- Constitution supersedes individual preferences
- Agents use constitution as decision framework
- When in doubt, choose simplicity and clarity
- Quality > speed, but deliver iteratively

---

**Version**: 1.0.0  
**Ratified**: 2025-01-XX  
**Last Amended**: 2025-01-XX  
**Next Review**: Quarterly or after major Next.js updates
