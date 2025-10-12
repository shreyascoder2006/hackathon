# Smart Clubs Portal

A comprehensive club and event management system with role-based dashboards, built with React, Tailwind CSS, and Recharts.

## 🎯 Features

### Two-Login System
- **Student Portal**: Discover and register for events
- **Admin Portal**: Manage clubs, events, and operations with role-based access

### Admin Roles
1. **Chairperson** - Full dashboard with:
   - KPI cards with sparkline charts
   - Interactive event timeline (Recharts AreaChart)
   - Event type distribution (Recharts PieChart)
   - Approval funnel tracking (Recharts BarChart)
   - Event schedule with inline approve/reject
   - Sponsorship manager with CRUD operations
   - Participant request queue with badge assignment
   - Attendance letter generation (PDF export)
   - Past events grid with CSV export

2. **Treasurer** - Financial overview:
   - Budget vs spent analysis
   - Sponsorship distribution charts
   - Event budget tracking

3. **Faculty Mentor** - Student oversight:
   - Event activity timeline
   - Pending approvals
   - Student participation tracking

4. **Coordinator** - Event coordination:
   - Participant management
   - Event scheduling
   - Request handling

### Student Features
- Browse upcoming events
- Search and filter by event type
- Register for events with reason
- View event details and capacity

## 🎨 Design Theme

**Dark Teal Bento** - A modern, accessible design with:
- Background: `#03110c` (dark)
- Text: `#fcf9e2` (cream)
- Cards: `#fafae6` (light cream)
- Accents: Teal (`#0ea5a4`), Gold (`#d4b85f`), Coral (`#ff8066`), Violet (`#8e7aff`)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to project directory
cd smart-clubs

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 🔐 Demo Credentials

### Admin Login
- Email: `admin@college.edu`
- Password: `admin123`

### Student Login
- Email: `student@college.edu`
- Password: `student123`

## 📁 Project Structure

```
smart-clubs/
├── src/
│   ├── api/
│   │   ├── mockApi.js          # Mock API endpoints
│   │   └── mockData.js         # Sample data (events, clubs, etc.)
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   │   ├── BentoCard.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Avatar.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ChartWrapper.jsx
│   │   ├── layout/             # Layout components
│   │   │   ├── Topbar.jsx
│   │   │   └── Sidebar.jsx
│   │   └── chairperson/        # Chairperson dashboard widgets
│   │       ├── KpiCards.jsx
│   │       ├── EventsTimeline.jsx
│   │       ├── EngagementDonut.jsx
│   │       ├── ApprovalFunnel.jsx
│   │       ├── EventSchedule.jsx
│   │       ├── SponsorshipManager.jsx
│   │       ├── ParticipantQueue.jsx
│   │       ├── AttendanceLetters.jsx
│   │       └── PastEventsGrid.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── auth/
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── StudentLogin.jsx
│   │   │   └── RoleTokens.jsx
│   │   └── dashboards/
│   │       ├── ChairpersonDashboard.jsx
│   │       ├── TreasurerDashboard.jsx
│   │       ├── FacultyDashboard.jsx
│   │       ├── CoordinatorDashboard.jsx
│   │       └── StudentDashboard.jsx
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🔌 Mock API

The application uses an in-memory mock API (`src/api/mockApi.js`) that simulates backend operations with realistic delays (300-600ms).

### Available Endpoints

#### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/student/login` - Student login

#### Admin Operations
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/events` - Get all events (with filters)
- `POST /api/events/:id/approve` - Approve event
- `POST /api/events/:id/reject` - Reject event
- `GET /api/sponsorships` - Get sponsorships
- `POST /api/sponsorships` - Create sponsorship
- `GET /api/requests/participants` - Get participant requests
- `POST /api/requests/:id/accept` - Accept participant
- `POST /api/requests/:id/reject` - Reject participant
- `GET /api/attendance/letters` - Get attendance letter requests
- `POST /api/attendance/letters/:id/issue` - Issue letter (generates PDF)

#### Student Operations
- `GET /api/events` - Get approved upcoming events
- `POST /api/events/:id/register` - Register for event
- `POST /api/attendance/request` - Request attendance letter

## 🔄 Connecting to Real Backend

To replace the mock API with a real backend:

1. **Create an API service** (`src/api/apiService.js`):
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://your-backend-api.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

2. **Update API calls** in `mockApi.js` or create new service files:
```javascript
// Replace mock implementations with real API calls
export const authApi = {
  async adminLogin(email, password) {
    const response = await api.post('/auth/admin/login', { email, password });
    return response.data;
  },
  // ... other methods
};
```

3. **Update environment variables**:
```javascript
// .env
VITE_API_URL=https://your-backend-api.com
```

## 📊 Sample Data

The mock database includes:
- **16 events** (10 upcoming, 6 past)
- **6 clubs** with member counts
- **6 sponsorships** with various statuses
- **6 participant requests**
- **4 attendance letter requests**
- **4 notifications**

All data uses realistic timestamps and relationships.

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` and `src/index.css` to customize colors:

```javascript
// tailwind.config.js
colors: {
  'bg-primary': '#03110c',
  'text-primary': '#fcf9e2',
  'accent-teal': '#0ea5a4',
  // ... add your colors
}
```

### Adding New Roles
1. Add role to `RoleTokens.jsx`
2. Create dashboard component in `src/pages/dashboards/`
3. Add route in `App.jsx`
4. Update sidebar menu in `Sidebar.jsx`

## 🧪 Testing

The application includes:
- Mock API with simulated latency
- Auto-refresh (10s polling) for real-time feel
- Error handling and loading states
- Responsive design (mobile, tablet, desktop)

## ♿ Accessibility

- WCAG AA color contrast compliance
- Keyboard navigation support
- ARIA labels on interactive elements
- Focus visible styles
- Screen reader friendly

## 📦 Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **React Query** - Data fetching and caching
- **dayjs** - Date manipulation
- **jsPDF** - PDF generation
- **Lucide React** - Icons
- **Axios** - HTTP client

## 🚧 Extension Points

### Future Enhancements
- Real-time notifications (WebSocket)
- Email integration for notifications
- Advanced analytics dashboard
- Mobile app (React Native)
- Multi-language support
- Dark/light theme toggle
- Calendar integration
- File upload for event images
- Advanced reporting with charts
- Bulk operations on events

### Database Schema (for backend)
When implementing a real backend, consider these tables:
- `users` (id, name, email, password_hash, role)
- `clubs` (id, name, description, member_count, logo_url)
- `events` (id, title, description, date, location, status, club_id)
- `sponsorships` (id, event_id, sponsor_name, amount, status)
- `participant_requests` (id, user_id, event_id, status, reason)
- `attendance_letters` (id, user_id, event_id, status, issued_at)
- `notifications` (id, user_id, type, message, read)

## 📝 License

This project is created for educational purposes.

## 👥 Support

For questions or issues, please contact the development team.

---

**Built with ❤️ for PCCOE Hackathon**
