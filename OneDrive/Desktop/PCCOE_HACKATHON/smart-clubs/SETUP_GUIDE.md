# Smart Clubs Portal - Setup Guide

## Quick Start (5 minutes)

### Step 1: Install Dependencies
```bash
cd smart-clubs
npm install
```

This will install all required packages including:
- React 18
- Vite
- Tailwind CSS
- Recharts
- React Router
- React Query
- dayjs
- jsPDF
- Lucide React icons

### Step 2: Start Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:3000`

### Step 3: Login and Explore

#### Admin Portal
1. Click "Admin Login" on the landing page
2. Use credentials:
   - Email: `admin@college.edu`
   - Password: `admin123`
3. Select a role (Chairperson, Treasurer, Faculty, or Coordinator)
4. Explore the role-specific dashboard

**Recommended**: Start with **Chairperson** role to see the full-featured dashboard with all interactive charts and widgets.

#### Student Portal
1. Click "Student Login" on the landing page
2. Use credentials:
   - Email: `student@college.edu`
   - Password: `student123`
3. Browse and register for events

## Features to Test

### Chairperson Dashboard (Most Complete)
✅ **KPI Cards** - View key metrics with sparkline charts  
✅ **Events Timeline** - Interactive area chart showing upcoming events  
✅ **Event Type Distribution** - Clickable pie chart  
✅ **Approval Funnel** - Horizontal bar chart with stages  
✅ **Event Schedule** - Approve/reject events inline  
✅ **Sponsorship Manager** - Create and manage sponsorships  
✅ **Participant Queue** - Accept/reject with badge assignment  
✅ **Attendance Letters** - Preview and download PDF certificates  
✅ **Past Events Grid** - Export CSV reports  

### Interactive Features
- **Charts**: Hover over charts to see tooltips with detailed data
- **Filters**: Click legend items to filter chart data
- **Modals**: All actions use confirmation modals
- **Auto-refresh**: Dashboard data refreshes every 10 seconds
- **Search**: Student dashboard has search and filter functionality

## Project Structure Overview

```
smart-clubs/
├── src/
│   ├── api/                    # Mock API and data
│   ├── components/
│   │   ├── ui/                # Reusable components
│   │   ├── layout/            # Topbar, Sidebar
│   │   └── chairperson/       # Dashboard widgets
│   ├── pages/
│   │   ├── auth/              # Login pages
│   │   └── dashboards/        # Role dashboards
│   ├── App.jsx                # Routes and layouts
│   └── main.jsx               # Entry point
├── public/                     # Static assets
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Customization Tips

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'bg-primary': '#03110c',      // Dark background
  'text-primary': '#fcf9e2',    // Light text
  'accent-teal': '#0ea5a4',     // Primary accent
  'accent-gold': '#d4b85f',     // Secondary accent
  // Add your colors here
}
```

### Add Sample Data
Edit `src/api/mockData.js` to add more:
- Events
- Clubs
- Sponsorships
- Participant requests
- Attendance letter requests

### Modify Dashboard Widgets
Each widget is a separate component in `src/components/chairperson/`:
- Edit individual files to customize behavior
- All use Recharts for visualizations
- Styled with Tailwind CSS

## Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

Build output will be in the `dist/` folder.

## Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port (3001, 3002, etc.)

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Charts Not Rendering
Ensure you're viewing the Chairperson dashboard - it has the most comprehensive chart implementations.

### PDF Download Not Working
The PDF generation uses jsPDF. If downloads don't work:
1. Check browser's download settings
2. Allow pop-ups for localhost
3. Check browser console for errors

## Development Tips

### Hot Module Replacement (HMR)
Vite provides instant updates when you edit files. No need to refresh the browser!

### React DevTools
Install React DevTools browser extension for debugging:
- Chrome: [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- Firefox: [React DevTools](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### Code Organization
- Keep components small and focused
- Use the existing UI primitives (Button, Modal, BentoCard)
- Follow the established file structure

## Next Steps

### Connecting to Real Backend
See the "Connecting to Real Backend" section in README.md for detailed instructions on:
1. Setting up API service with Axios
2. Replacing mock API calls
3. Adding authentication tokens
4. Environment variables

### Adding Features
The codebase is modular and extensible:
- Add new roles by creating dashboard components
- Create new widgets following the chairperson examples
- Extend mock API with new endpoints
- Add more chart types using Recharts

## Performance

The app is optimized with:
- React Query for data caching
- Lazy loading for routes (can be added)
- Optimized Recharts rendering
- Tailwind CSS purging in production

## Browser Support

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Review the README.md for API documentation
3. Inspect the mock API responses in `src/api/mockApi.js`
4. Check component props and state in React DevTools

---

**Happy Coding! 🚀**
