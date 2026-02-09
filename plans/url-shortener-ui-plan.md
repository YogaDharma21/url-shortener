# URL Shortener UI Design Plan

## Project Overview

A full-featured URL shortener web application built with Next.js 16, shadcn/ui components, Zustand state management, and a dark-mode-first design aesthetic.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: shadcn/ui with radix-lyra style
- **Icons**: hugeicons
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Design**: Dark mode first, responsive, accessible
- **Redirect Flow**: Interstitial page with branded experience

---

## Routing Structure

```
app/
├── layout.tsx                    # Root layout with theme provider
├── page.tsx                      # Landing page
├── [shortCode]/                  # Interstitial redirect pages
│   └── page.tsx                  # Branded redirect page
├── login/
│   ├── layout.tsx               # Auth-specific layout
│   └── page.tsx                 # Login page
├── register/
│   ├── layout.tsx               # Auth-specific layout
│   └── page.tsx                 # Register page
├── reset-password/
│   ├── layout.tsx               # Auth-specific layout
│   └── page.tsx                 # Password reset page
└── dashboard/
    ├── layout.tsx               # Dashboard layout with sidebar
    ├── page.tsx                 # Dashboard home/overview
    ├── links/
    │   ├── page.tsx             # All shortened URLs list
    │   ├── new/page.tsx         # Create new URL
    │   └── [id]/
    │       ├── page.tsx         # URL details/edit
    │       └── qr/page.tsx      # QR code view
    ├── analytics/
    │   ├── page.tsx             # Analytics overview
    │   └── [id]/
    │       └── page.tsx         # Individual link analytics
    ├── tags/
    │   └── page.tsx             # Tags/categories management
    └── settings/
        └── page.tsx             # User settings
```

## Page Descriptions

### Public Pages

1. **Landing Page** (`app/page.tsx`)
    - Hero section with URL shortening input
    - Feature highlights
    - Call-to-action sections
    - Pricing/benefits showcase

2. **Interstitial Redirect Page** (`app/[shortCode]/page.tsx`)
    - **Branded splash page** shown before redirect
    - Destination URL preview with safety indicators
    - "Continue to link" button with countdown timer option
    - Creator branding (logo, custom colors if available)
    - Click tracking on page load
    - Suspicious URL warnings
    - Ad/promotional space for link creators

3. **Authentication Pages**
    - Login with email/password
    - Register with email/password
    - Password reset flow

### Protected Dashboard Pages

1. **Dashboard Home** (`/dashboard`)
    - Quick actions widget
    - Recent links
    - Overview statistics
    - Activity feed

2. **Links Management** (`/dashboard/links`)
    - Full list of shortened URLs
    - Search and filter functionality
    - Bulk actions
    - Pagination

3. **Create URL** (`/dashboard/links/new`)
    - Long URL input
    - Custom alias option
    - Tags selection
    - Expiration date
    - Password protection option
    - Interstitial page customization (branding)

4. **URL Details** (`/dashboard/links/[id]`)
    - Link statistics
    - Edit options
    - QR code generation
    - Share options
    - Interstitial page settings

5. **Analytics** (`/dashboard/analytics`)
    - Overall statistics
    - Top performing links
    - Traffic sources
    - Geographic distribution

6. **Tag Management** (`/dashboard/tags`)
    - Create/edit/delete tags
    - Color assignment
    - Tag organization

7. **Settings** (`/dashboard/settings`)
    - Profile settings
    - Password change
    - Notification preferences
    - API keys management

---

## Interstitial Redirect Page Design

```typescript
// app/[shortCode]/page.tsx
interface InterstitialPageProps {
  params: Promise<{ shortCode: string }>;
}

export default async function InterstitialPage({ params }: InterstitialPageProps) {
  const { shortCode } = await params;
  const linkData = await getLinkData(shortCode);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          {linkData.branding?.logo && (
            <img
              src={linkData.branding.logo}
              alt="Logo"
              className="w-16 h-16 mx-auto mb-4 rounded-lg"
            />
          )}
          <CardTitle>
            You're being redirected to
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Destination URL Preview */}
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              Destination URL
            </p>
            <p className="font-medium break-all">
              {linkData.originalUrl}
            </p>
          </div>

          {/* Safety Check */}
          <SafetyIndicator
            status={linkData.safetyStatus}
            scanDate={linkData.lastScanned}
          />

          {/* Countdown */}
          <CountdownTimer
            seconds={5}
            onComplete={() => redirect(linkData.originalUrl)}
          />

          {/* Continue Button */}
          <Button
            className="w-full"
            size="lg"
            onClick={() => redirect(linkData.originalUrl)}
          >
            Continue to link
          </Button>

          {/* Creator Branding */}
          {linkData.branding?.message && (
            <p className="text-center text-sm text-muted-foreground">
              {linkData.branding.message}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```

---

## Component Architecture

### Layout Components

```
components/
├── layout/
│   ├── Header.tsx              # Main site header
│   ├── Footer.tsx              # Site footer
│   ├── Sidebar.tsx             # Dashboard sidebar
│   ├── MobileNav.tsx           # Mobile navigation sheet
│   └── InterstitialLayout.tsx  # Redirect page layout
```

### UI Components (shadcn)

```
components/ui/                  # All shadcn components
├── button.tsx
├── card.tsx
├── input.tsx
├── label.tsx
├── textarea.tsx
├── select.tsx
├── dropdown-menu.tsx
├── dialog.tsx
├── table.tsx
├── tabs.tsx
├── form.tsx
├── avatar.tsx
├── badge.tsx
├── switch.tsx
├── slider.tsx
├── progress.tsx
├── separator.tsx
├── toast.tsx
├── tooltip.tsx
├── accordion.tsx
├── collapsible.tsx
├── checkbox.tsx
├── radio-group.tsx
├── skeleton.tsx
└── ...
```

### Feature Components

```
components/features/
├── url-shortener/
│   ├── UrlInputForm.tsx         # Main URL shortening form
│   ├── UrlCard.tsx              # URL display card
│   ├── UrlTable.tsx             # Data table for URLs
│   ├── UrlDetails.tsx           # URL detail view
│   └── CopyButton.tsx           # Copy to clipboard
├── interstitial/
│   ├── SafetyIndicator.tsx      # URL safety status
│   ├── CountdownTimer.tsx       # Auto-redirect countdown
│   ├── DestinationPreview.tsx  # URL preview card
│   └── BrandingDisplay.tsx      # Creator branding
├── analytics/
│   ├── AnalyticsChart.tsx       # Chart wrapper component
│   ├── StatisticsCard.tsx       # Stats display
│   ├── TrafficSources.tsx       # Traffic breakdown
│   ├── GeographicMap.tsx        # Geo distribution
│   └── ClickTimeline.tsx        # Click over time
├── qrcode/
│   ├── QRCodeGenerator.tsx      # QR code generation
│   └── QRCodeDisplay.tsx        # QR code view/download
└── auth/
    ├── LoginForm.tsx
    ├── RegisterForm.tsx
    └── PasswordResetForm.tsx
```

### Shared Components

```
components/shared/
├── EmptyState.tsx              # Empty state placeholder
├── LoadingSkeleton.tsx         # Loading states
├── PageHeader.tsx              # Page titles
├── SearchBar.tsx               # Search functionality
├── FilterDropdown.tsx           # Filter options
├── Pagination.tsx              # Pagination controls
└── ThemeToggle.tsx             # Dark/light mode toggle
```

---

## Zustand State Management

### Store Structure

```
stores/
├── useAuthStore.ts             # Authentication state
├── useUrlStore.ts              # URL management state
├── useAnalyticsStore.ts        # Analytics data state
└── useUiStore.ts               # UI state (sidebar, modals, toasts)
```

### Example Store

```typescript
// stores/useUrlStore.ts
import { create } from "zustand";
import { Url } from "@/lib/types";

interface UrlState {
    urls: Url[];
    isLoading: boolean;
    error: string | null;
    selectedUrl: Url | null;

    // Actions
    fetchUrls: () => Promise<void>;
    createUrl: (data: CreateUrlData) => Promise<Url>;
    updateUrl: (id: string, data: UpdateUrlData) => Promise<void>;
    deleteUrl: (id: string) => Promise<void>;
    selectUrl: (url: Url | null) => void;
}

export const useUrlStore = create<UrlState>((set, get) => ({
    urls: [],
    isLoading: false,
    error: null,
    selectedUrl: null,

    fetchUrls: async () => {
        set({ isLoading: true, error: null });
        try {
            const urls = await api.getUrls();
            set({ urls, isLoading: false });
        } catch (error) {
            set({ error: "Failed to fetch URLs", isLoading: false });
        }
    },

    createUrl: async (data) => {
        set({ isLoading: true, error: null });
        try {
            const newUrl = await api.createUrl(data);
            set((state) => ({
                urls: [...state.urls, newUrl],
                isLoading: false,
            }));
            return newUrl;
        } catch (error) {
            set({ error: "Failed to create URL", isLoading: false });
            throw error;
        }
    },

    updateUrl: async (id, data) => {
        set({ isLoading: true, error: null });
        try {
            const updatedUrl = await api.updateUrl(id, data);
            set((state) => ({
                urls: state.urls.map((url) =>
                    url.id === id ? updatedUrl : url,
                ),
                isLoading: false,
            }));
        } catch (error) {
            set({ error: "Failed to update URL", isLoading: false });
            throw error;
        }
    },

    deleteUrl: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await api.deleteUrl(id);
            set((state) => ({
                urls: state.urls.filter((url) => url.id !== id),
                isLoading: false,
            }));
        } catch (error) {
            set({ error: "Failed to delete URL", isLoading: false });
            throw error;
        }
    },

    selectUrl: (url) => set({ selectedUrl: url }),
}));
```

---

## Design System

### Color Palette (Dark Mode First)

- **Background**: `hsl(var(--background))` - Deep dark (#0a0a0a)
- **Foreground**: `hsl(var(--foreground))` - Light text (#ededed)
- **Primary**: `hsl(var(--primary))` - Accent color (customizable per user)
- **Primary Foreground**: `hsl(var(--primary-foreground))`
- **Secondary**: `hsl(var(--secondary))` - Secondary elements
- **Muted**: `hsl(var(--muted))` - Muted backgrounds
- **Accent**: `hsl(var(--accent))` - Highlights
- **Destructive**: `hsl(var(--destructive))` - Error states
- **Border**: `hsl(var(--border))` - Borders
- **Ring**: `hsl(var(--ring))` - Focus rings

### Typography

- **Headings**: Geist Sans with tight tracking
- **Body**: Geist Sans
- **Code/Data**: JetBrains Mono

### Spacing Scale

- Base: 4px increments
- Common: 4, 8, 12, 16, 20, 24, 32, 48, 64px
- Container: max-width 1280px with padding

### Border Radius

- **Small**: 4px
- **Medium**: 8px
- **Large**: 12px
- **Full**: 9999px (circular elements)

---

## Shadcn Components Required

### Already Installed

- [x] button
- [x] card
- [x] input
- [x] label
- [x] textarea
- [x] badge
- [x] select
- [x] dropdown-menu
- [x] separator
- [x] combobox
- [x] field
- [x] input-group
- [x] alert-dialog
- [x] alert-dialog

### To Install

```bash
npx shadcn@latest add table dialog form avatar tabs switch slider progress toast tooltip accordion collapsible checkbox radio-group sheet navigation-menu skeleton
```

---

## Additional Dependencies

```bash
npm install zustand
npm install react-hook-form @hookform/resolvers zod
npm install qrcode.react react-qr-code
npm install recharts chart.js
```

---

## Data Flow Architecture

### Client Components

- All interactive UI components
- Form handling with react-hook-form + zod
- State management with Zustand stores

### Server Components

- Dashboard layouts
- Interstitial redirect pages
- Data fetching pages
- Analytics aggregations

### State Management (Zustand)

- **useAuthStore**: User authentication state, tokens, session
- **useUrlStore**: URL list, CRUD operations, selected URL
- **useAnalyticsStore**: Dashboard analytics, chart data
- **useUiStore**: Sidebar state, modals, toasts, theme

---

## File Organization Summary

```
app/
├── layout.tsx
├── page.tsx
├── [shortCode]/
│   └── page.tsx               # Interstitial redirect
├── login/
├── register/
├── reset-password/
└── dashboard/
    ├── layout.tsx
    ├── page.tsx
    ├── links/
    ├── analytics/
    ├── tags/
    └── settings/

stores/
├── useAuthStore.ts
├── useUrlStore.ts
├── useAnalyticsStore.ts
└── useUiStore.ts

components/
├── ui/                        # shadcn components
├── layout/                     # Layout components
├── features/                   # Feature-specific components
├── shared/                     # Reusable shared components
└── hooks/                      # Custom hooks

lib/
├── utils.ts                    # Utility functions
├── constants.ts                # App constants
├── types.ts                    # TypeScript types
└── api.ts                      # API client functions
```

---

## Implementation Priority

### High Priority

1. Theme setup (dark mode)
2. Zustand stores setup
3. Authentication pages
4. Dashboard layout
5. Interstitial redirect page
6. URL management (CRUD)

### Medium Priority

7. URL shortening form
8. Analytics overview
9. QR code generation
10. Tag management
11. Settings page

### Low Priority

12. Search and filters
13. Charts and visualizations
14. Geographic analytics
15. Team management
16. API integrations UI
17. Advanced features

---

## Next Steps

1. **Start with Phase 1**: Set up Zustand, dark mode, and base layout
2. **Proceed to Phase 2**: Build authentication pages
3. **Phase 4**: Create the interstitial redirect page (unique feature)
4. **Continue sequentially**: Follow the todo list order
5. **Iterate and refine**: Adjust based on implementation feedback

This plan provides a solid foundation for building a comprehensive URL shortener UI with all the features you requested, including the branded interstitial redirect experience.
