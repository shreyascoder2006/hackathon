# Smart Clubs Portal - Architecture

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐              ┌──────────────┐            │
│  │   Landing    │              │   Landing    │            │
│  │   Student    │──────────────│    Admin     │            │
│  │   Login      │              │    Login     │            │
│  └──────┬───────┘              └──────┬───────┘            │
│         │                             │                     │
│         │                             ▼                     │
│         │                    ┌────────────────┐            │
│         │                    │  Role Tokens   │            │
│         │                    │  Selection     │            │
│         │                    └────────┬───────┘            │
│         │                             │                     │
│         ▼                             ▼                     │
│  ┌─────────────┐           ┌──────────────────┐           │
│  │   Student   │           │  Admin Dashboard │           │
│  │  Dashboard  │           │   (Role-Based)   │           │
│  └─────────────┘           └──────────────────┘           │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Component Hierarchy

```
App.jsx (Root)
│
├── Router
│   │
│   ├── Public Routes
│   │   ├── Landing
│   │   ├── AdminLogin
│   │   └── StudentLogin
│   │
│   ├── Protected Routes (Admin)
│   │   ├── RoleTokens
│   │   └── AdminLayout
│   │       ├── Topbar
│   │       ├── Sidebar
│   │       └── Dashboard (Role-specific)
│   │           ├── ChairpersonDashboard
│   │           │   ├── KpiCards
│   │           │   ├── EventsTimeline (AreaChart)
│   │           │   ├── EngagementDonut (PieChart)
│   │           │   ├── ApprovalFunnel (BarChart)
│   │           │   ├── EventSchedule
│   │           │   ├── SponsorshipManager
│   │           │   ├── ParticipantQueue
│   │           │   ├── AttendanceLetters
│   │           │   └── PastEventsGrid
│   │           ├── TreasurerDashboard
│   │           ├── FacultyDashboard
│   │           └── CoordinatorDashboard
│   │
│   └── Protected Routes (Student)
│       └── StudentLayout
│           ├── Topbar
│           └── StudentDashboard
│
└── QueryClientProvider (React Query)
```

## 🔄 Data Flow

```
┌──────────────┐
│     User     │
│   Interaction│
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│   Component      │
│   Event Handler  │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│    Mock API      │
│  (mockApi.js)    │
│                  │
│  - Simulated     │
│    Latency       │
│  - In-memory     │
│    Storage       │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   Update State   │
│  (useState/      │
│   React Query)   │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   Re-render UI   │
│   with New Data  │
└──────────────────┘
       │
       ▼
┌──────────────────┐
│  Auto-refresh    │
│  (10s interval)  │
└──────────────────┘
```

## 🗂️ Folder Structure

```
smart-clubs/
│
├── public/                    # Static assets
│   └── vite.svg
│
├── src/
│   │
│   ├── api/                   # API Layer
│   │   ├── mockApi.js        # API endpoints
│   │   └── mockData.js       # Sample data
│   │
│   ├── components/
│   │   │
│   │   ├── ui/               # Reusable UI Components
│   │   │   ├── BentoCard.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Avatar.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ChartWrapper.jsx
│   │   │
│   │   ├── layout/           # Layout Components
│   │   │   ├── Topbar.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   └── chairperson/      # Dashboard Widgets
│   │       ├── KpiCards.jsx
│   │       ├── EventsTimeline.jsx
│   │       ├── EngagementDonut.jsx
│   │       ├── ApprovalFunnel.jsx
│   │       ├── EventSchedule.jsx
│   │       ├── SponsorshipManager.jsx
│   │       ├── ParticipantQueue.jsx
│   │       ├── AttendanceLetters.jsx
│   │       └── PastEventsGrid.jsx
│   │
│   ├── pages/
│   │   │
│   │   ├── auth/             # Authentication Pages
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── StudentLogin.jsx
│   │   │   └── RoleTokens.jsx
│   │   │
│   │   ├── dashboards/       # Dashboard Pages
│   │   │   ├── ChairpersonDashboard.jsx
│   │   │   ├── TreasurerDashboard.jsx
│   │   │   ├── FacultyDashboard.jsx
│   │   │   ├── CoordinatorDashboard.jsx
│   │   │   └── StudentDashboard.jsx
│   │   │
│   │   └── Landing.jsx       # Landing Page
│   │
│   ├── App.jsx               # Main App Component
│   ├── main.jsx              # Entry Point
│   └── index.css             # Global Styles
│
├── index.html                # HTML Template
├── package.json              # Dependencies
├── vite.config.js            # Vite Configuration
├── tailwind.config.js        # Tailwind Configuration
├── postcss.config.js         # PostCSS Configuration
└── .eslintrc.cjs             # ESLint Configuration
```

## 🎨 Design System

```
┌─────────────────────────────────────────┐
│         DARK TEAL BENTO THEME           │
├─────────────────────────────────────────┤
│                                         │
│  Colors:                                │
│  ├── Background:  #03110c (Dark)       │
│  ├── Text:        #fcf9e2 (Cream)      │
│  ├── Cards:       #fafae6 (Light)      │
│  ├── Teal:        #0ea5a4 (Primary)    │
│  ├── Gold:        #d4b85f (Secondary)  │
│  ├── Coral:       #ff8066 (Danger)     │
│  └── Violet:      #8e7aff (Info)       │
│                                         │
│  Typography:                            │
│  ├── Font:        Inter                │
│  ├── Headings:    600-700 weight       │
│  └── Body:        400-600 weight       │
│                                         │
│  Components:                            │
│  ├── .bento-card                       │
│  ├── .btn-primary                      │
│  ├── .btn-secondary                    │
│  ├── .btn-danger                       │
│  ├── .btn-ghost                        │
│  ├── .input-field                      │
│  └── .card-dark                        │
│                                         │
└─────────────────────────────────────────┘
```

## 🔐 Authentication Flow

```
┌──────────────┐
│   Landing    │
│     Page     │
└──────┬───────┘
       │
       ├─────────────────┬─────────────────┐
       │                 │                 │
       ▼                 ▼                 ▼
┌─────────────┐   ┌─────────────┐   ┌─────────────┐
│   Student   │   │    Admin    │   │   Public    │
│    Login    │   │    Login    │   │   Routes    │
└──────┬──────┘   └──────┬──────┘   └─────────────┘
       │                 │
       │                 ▼
       │          ┌─────────────┐
       │          │    Role     │
       │          │  Selection  │
       │          └──────┬──────┘
       │                 │
       │                 ├──────┬──────┬──────┐
       │                 │      │      │      │
       ▼                 ▼      ▼      ▼      ▼
┌─────────────┐   ┌──────┬──────┬──────┬──────┐
│   Student   │   │Chair │Treas │Facul │Coord │
│  Dashboard  │   │person│urer  │ty    │inator│
└─────────────┘   └──────┴──────┴──────┴──────┘
       │                 │
       │                 │
       └────────┬────────┘
                │
                ▼
       ┌─────────────────┐
       │  localStorage   │
       │  - token        │
       │  - user         │
       │  - currentRole  │
       └─────────────────┘
```

## 📊 Chart Architecture

```
┌─────────────────────────────────────────┐
│          RECHARTS INTEGRATION           │
├─────────────────────────────────────────┤
│                                         │
│  Chart Types:                           │
│  ├── AreaChart (EventsTimeline)        │
│  │   └── Gradient fill, tooltips       │
│  │                                      │
│  ├── PieChart (EngagementDonut)        │
│  │   └── Custom colors, legend         │
│  │                                      │
│  ├── BarChart (ApprovalFunnel)         │
│  │   └── Horizontal, clickable         │
│  │                                      │
│  ├── LineChart (Sparklines, Trends)    │
│  │   └── Minimal, compact              │
│  │                                      │
│  └── ResponsiveContainer               │
│      └── Auto-sizing                   │
│                                         │
│  Features:                              │
│  ├── Custom Tooltips                   │
│  ├── Interactive Legends               │
│  ├── Hover Effects                     │
│  ├── Click Handlers                    │
│  └── Accessible Labels                 │
│                                         │
└─────────────────────────────────────────┘
```

## 🔌 API Architecture

```
┌─────────────────────────────────────────┐
│            MOCK API LAYER               │
├─────────────────────────────────────────┤
│                                         │
│  mockData.js                            │
│  ├── users[]                            │
│  ├── clubs[]                            │
│  ├── events[]                           │
│  ├── sponsorships[]                     │
│  ├── participantRequests[]              │
│  ├── attendanceLetterRequests[]         │
│  └── notifications[]                    │
│                                         │
│  mockApi.js                             │
│  ├── authApi                            │
│  │   ├── adminLogin()                   │
│  │   └── studentLogin()                 │
│  │                                      │
│  ├── adminApi                           │
│  │   ├── getStats()                     │
│  │   ├── getEvents()                    │
│  │   ├── approveEvent()                 │
│  │   ├── rejectEvent()                  │
│  │   ├── getSponsorships()              │
│  │   ├── createSponsorship()            │
│  │   ├── getParticipantRequests()       │
│  │   ├── acceptParticipantRequest()     │
│  │   ├── rejectParticipantRequest()     │
│  │   ├── getAttendanceLetterRequests()  │
│  │   └── issueAttendanceLetter()        │
│  │                                      │
│  └── studentApi                         │
│      ├── getEvents()                    │
│      ├── registerForEvent()             │
│      └── requestAttendanceLetter()      │
│                                         │
│  Features:                              │
│  ├── Simulated Latency (300-600ms)     │
│  ├── In-memory Storage                 │
│  ├── Error Handling                    │
│  └── Realistic Responses                │
│                                         │
└─────────────────────────────────────────┘
```

## 🎯 State Management

```
┌─────────────────────────────────────────┐
│         STATE MANAGEMENT FLOW           │
├─────────────────────────────────────────┤
│                                         │
│  Local State (useState)                 │
│  ├── Component-specific data           │
│  ├── Form inputs                       │
│  ├── Modal visibility                  │
│  └── UI interactions                   │
│                                         │
│  React Query (Server State)            │
│  ├── Data fetching                     │
│  ├── Caching                           │
│  ├── Auto-refetch                      │
│  └── Loading/error states              │
│                                         │
│  localStorage (Persistence)            │
│  ├── Auth token                        │
│  ├── User data                         │
│  └── Current role                      │
│                                         │
│  Props (Data Flow)                     │
│  ├── Parent → Child                    │
│  ├── Callbacks                         │
│  └── Event handlers                    │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Build & Deploy Pipeline

```
┌──────────────┐
│  Source Code │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│     Vite     │
│  Build Tool  │
└──────┬───────┘
       │
       ├─── Development ───┐
       │                   │
       ▼                   ▼
┌──────────────┐    ┌──────────────┐
│  HMR Server  │    │   Preview    │
│  Port 3000   │    │    Build     │
└──────────────┘    └──────┬───────┘
                           │
       ├─── Production ────┘
       │
       ▼
┌──────────────┐
│   Tailwind   │
│  CSS Purge   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Optimized   │
│  dist/ Build │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│    Deploy    │
│  (Vercel/    │
│   Netlify)   │
└──────────────┘
```

## 📱 Responsive Design

```
┌─────────────────────────────────────────┐
│        RESPONSIVE BREAKPOINTS           │
├─────────────────────────────────────────┤
│                                         │
│  Mobile (< 768px)                       │
│  ├── Single column layout              │
│  ├── Hamburger menu                    │
│  ├── Stacked cards                     │
│  └── Touch-friendly buttons            │
│                                         │
│  Tablet (768px - 1024px)               │
│  ├── Two column grid                   │
│  ├── Collapsible sidebar               │
│  ├── Responsive charts                 │
│  └── Optimized spacing                 │
│                                         │
│  Desktop (> 1024px)                    │
│  ├── Multi-column layout               │
│  ├── Persistent sidebar                │
│  ├── Full-width charts                 │
│  └── Hover interactions                │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🎯 Key Architectural Decisions

### 1. **Component-Based Architecture**
- Modular, reusable components
- Single Responsibility Principle
- Easy to test and maintain

### 2. **Mock API Layer**
- Simulates real backend
- Easy to swap with real API
- Realistic development experience

### 3. **Role-Based Access Control**
- Different dashboards per role
- Protected routes
- Flexible permission system

### 4. **Tailwind CSS**
- Utility-first styling
- Consistent design system
- Fast development

### 5. **Recharts for Visualization**
- React-friendly
- Highly customizable
- Responsive by default

### 6. **React Query**
- Efficient data fetching
- Built-in caching
- Auto-refresh support

---

**Architecture designed for scalability, maintainability, and extensibility** 🏗️
