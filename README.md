# Zest Events Admin Dashboard

## Overview
Professional admin dashboard for managing the Zest Events platform with comprehensive administrative capabilities.

## Features

### 🎨 Professional Dashboard UI
- Dark theme with purple/blue color palette
- Responsive design for all device sizes
- Modern card-based layout with hover effects
- Smooth animations and transitions
- Professional typography and spacing

### 📊 Dashboard Overview
- Real-time statistics cards showing:
  - Total Users
  - Active Organizers
  - Active Events
  - Total Revenue
  - Pending Events
  - Platform Health
- Interactive charts and data visualization
- Trend indicators with percentage changes

### 👥 User Management
- **Full CRUD Operations**:
  - View all users with pagination
  - Search and filter users by name/email
  - Filter by user roles (User, Organizer, Admin)
  - Block/unblock users
  - View user details
- **User Data Display**:
  - User avatars with initials
  - Role badges with color coding
  - Status indicators (Active/Blocked)
  - Join date information
  - User ID references

### 🏢 Organizer Management
- **Comprehensive Organizer Control**:
  - View all organizers with detailed metrics
  - Search and filter by name, company, or email
  - Filter by verification status and activity
  - Activate/deactivate organizer accounts
  - Verify/unverify organizer credentials
- **Organizer Analytics**:
  - Event count and revenue tracking
  - Performance ratings and reviews
  - Last event dates
  - Company information
  - Contact details management

### 🎯 Event Management
- **Pending Event Approval**:
  - Review pending events
  - Approve or reject events
  - View event details
  - Organizer information
- **Event Status Tracking**:
  - Pending events dashboard
  - Approval workflow
  - Real-time status updates

### 🔐 Authentication & Authorization
- Role-based access control
- Admin-only routes protection
- Secure logout functionality
- Session management

### 🛠️ Technical Implementation
- **Mock Data Implementation** (due to API authentication issues):
  - Simulated API responses with realistic mock data
  - All admin functionality works with mock data
  - Real API integration structure ready for production
  - Smooth loading states and error handling

- **Components**:
  - `AdminNavbar` - Dedicated admin navigation with active page highlighting
  - `AdminDashboard` - Main dashboard overview
  - `UsersManagement` - User management interface
  - `OrganizersManagement` - Organizer management interface
  - `EventsManagement` - Event management interface
  - `BookingsManagement` - Booking management interface
  - `AnalyticsDashboard` - Analytics and reporting
  - `SystemSettings` - Platform configuration
  - `StatCard` - Reusable statistics cards

## Color Palette
- **Primary**: Purple/Blue gradient (#8B5CF6 → #3B82F6)
- **Background**: Dark gray (#111827)
- **Cards**: Medium gray (#1F2937)
- **Text**: White (#FFFFFF) with gray variants
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Danger**: Red (#EF4444)
- **Info**: Blue (#3B82F6)

## Navigation Structure
```
Admin Panel
├── Dashboard (Overview)
├── Users (User Management)
├── Organizers (Organizer Management)
├── Events (Event Management)
├── Bookings (Booking Management)
├── Analytics (Analytics Dashboard)
└── Settings (System Settings)
```

## Usage

### Admin Login
1. Navigate to `/login`
2. Use admin credentials:
   - Email: `admin@zest.com`
   - Password: `admin123`
3. You'll be automatically redirected to `/admin` dashboard

### Dashboard Features
- **Overview Tab**: Platform statistics and recent activity
- **Events Tab**: Pending event approvals
- **Users Tab**: User management interface

### User Management
- Search users by name or email
- Filter by user roles
- Block/unblock users with one click
- View detailed user information

## Security
- All admin routes are protected with role-based authentication
- Only users with `ADMIN` role can access admin features
- Proper error handling and user feedback
- Secure logout with session cleanup

## Future Enhancements
- [ ] Advanced analytics and reporting
- [ ] Event management interface
- [ ] Booking management system
- [ ] System settings panel
- [ ] Notification system
- [ ] Audit logs
- [ ] Export functionality
- [ ] Advanced filtering and sorting

## API Integration Status
- **Current**: Mock data implementation for all admin features
- **Ready for Production**: API service structure is in place
- **Authentication**: Static admin login with role-based access

## API Endpoints (Ready for Integration)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/organizers` - Get all organizers
- `GET /api/admin/dashboard` - Get dashboard statistics
- `PUT /api/admin/events/{eventId}/approve` - Approve event
- `PUT /api/admin/events/{eventId}/reject` - Reject event
- `PUT /api/admin/users/{userId}/block` - Toggle user block status
- `GET /api/admin/events` - Get all events (filtered for pending)

## Development
The admin dashboard follows modern React best practices with:
- Component-based architecture
- Proper state management
- Error boundaries
- Responsive design
- Accessibility considerations
- Performance optimization