# Quick Reference Guide

## 🚀 Installation & Running

```bash
cd smart-clubs
npm install
npm run dev
```

Open: `http://localhost:3000`

## 🔑 Login Credentials

### Admin
- **Email**: admin@college.edu
- **Password**: admin123
- **Roles**: Chairperson, Treasurer, Faculty Mentor, Coordinator

### Student
- **Email**: student@college.edu
- **Password**: student123

## 📊 Dashboard Features by Role

### Chairperson (Full-Featured)
| Feature | Description |
|---------|-------------|
| KPI Cards | 4 metrics with sparklines |
| Events Timeline | AreaChart - 12 weeks ahead |
| Event Distribution | PieChart - by event type |
| Approval Funnel | BarChart - approval stages |
| Event Schedule | Next 7 days with actions |
| Sponsorships | Full CRUD table |
| Participants | Accept/reject with badges |
| Attendance | PDF letter generation |
| Past Events | CSV export reports |

### Treasurer
- Budget vs Spent (BarChart)
- Sponsorship Distribution (PieChart)
- Financial KPIs
- Event budget table

### Faculty Mentor
- Event activity timeline (LineChart)
- Pending approvals list
- Student participation overview

### Coordinator
- Event coordination
- Participant management
- Request handling

### Student
- Event discovery grid
- Search & filter
- Registration with reason
- Event details

## 🎨 Theme Colors

```css
--bg-primary: #03110c      /* Dark background */
--text-primary: #fcf9e2    /* Cream text */
--card-bg: #fafae6         /* Light cream cards */
--accent-teal: #0ea5a4     /* Primary */
--accent-gold: #d4b85f     /* Secondary */
--accent-coral: #ff8066    /* Danger */
--accent-violet: #8e7aff   /* Info */
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Routes & layouts |
| `src/api/mockApi.js` | API endpoints |
| `src/api/mockData.js` | Sample data |
| `src/components/ui/` | Reusable components |
| `src/components/chairperson/` | Dashboard widgets |
| `src/pages/dashboards/` | Role dashboards |
| `tailwind.config.js` | Theme config |

## 🔧 Common Tasks

### Add New Event
Edit `src/api/mockData.js`:
```javascript
{
  id: 17,
  title: 'New Event',
  date: getDate(10),
  status: 'pending',
  // ... other fields
}
```

### Add New Role
1. Create `src/pages/dashboards/NewRoleDashboard.jsx`
2. Add route in `src/App.jsx`
3. Add to `src/pages/auth/RoleTokens.jsx`
4. Update `src/components/layout/Sidebar.jsx`

### Customize Chart Colors
In chart components, modify:
```javascript
const COLORS = ['#0ea5a4', '#8e7aff', '#ff8066', '#d4b85f'];
```

### Change Auto-Refresh Interval
In dashboard files:
```javascript
const interval = setInterval(fetchData, 10000); // 10 seconds
```

## 🎯 Interactive Features

### Charts
- **Hover**: See detailed tooltips
- **Click**: Some charts support click interactions
- **Legend**: Click to filter data

### Actions
- **Approve/Reject**: Opens confirmation modal
- **Create**: Opens form modal
- **Export**: Downloads CSV/PDF
- **Search**: Real-time filtering

## 📦 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| Vite | 5.0.8 | Build tool |
| Tailwind CSS | 3.3.6 | Styling |
| Recharts | 2.10.3 | Charts |
| React Router | 6.20.0 | Routing |
| React Query | 5.12.2 | Data fetching |
| dayjs | 1.11.10 | Dates |
| jsPDF | 2.5.1 | PDF export |
| Lucide React | 0.294.0 | Icons |

## 🐛 Debugging

### Check Mock API
```javascript
// In browser console
localStorage.getItem('token')
localStorage.getItem('user')
```

### View Network Calls
Open DevTools → Network tab (mock API has simulated delays)

### React Component Tree
Install React DevTools extension

### Common Issues

**Charts not showing?**
- Check you're on Chairperson dashboard
- Verify data is loading (check console)

**Login not working?**
- Use exact credentials (case-sensitive)
- Check browser console for errors

**PDF not downloading?**
- Allow pop-ups for localhost
- Check browser download settings

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
```

## 🎨 Utility Classes

```css
.bento-card          /* Card with theme styling */
.btn-primary         /* Teal button */
.btn-secondary       /* Gold button */
.btn-danger          /* Coral button */
.btn-ghost           /* Transparent button */
.input-field         /* Styled input */
.card-dark           /* Dark theme card */
```

## 🔄 Data Flow

```
User Action → Component Handler → Mock API → 
Update State → Re-render → Auto-refresh (10s)
```

## 📈 Sample Data Stats

- **Events**: 16 total (10 upcoming, 6 past)
- **Clubs**: 6 clubs
- **Members**: 573 total
- **Sponsorships**: 6 entries
- **Requests**: 10 pending
- **Notifications**: 4 items

## 🚢 Deployment

```bash
# Build
npm run build

# Output
dist/

# Deploy to
- Vercel: vercel deploy
- Netlify: netlify deploy
- GitHub Pages: gh-pages
```

## 🔐 Security Notes

**Current**: Mock authentication (localStorage)

**Production**: Implement:
- JWT tokens with expiry
- HTTP-only cookies
- CSRF protection
- API authentication
- Role-based access control (RBAC)

---

**Quick Start**: `npm install && npm run dev` 🎉
