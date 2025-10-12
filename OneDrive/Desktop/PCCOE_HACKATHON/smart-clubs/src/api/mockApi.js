import {
  users,
  clubs,
  events,
  sponsorships,
  participantRequests,
  attendanceLetterRequests,
  dashboardStats,
  getTimelineData,
  getEventTypeDistribution,
  getApprovalFunnelData,
  notifications,
} from './mockData';

// Simulate network delay
const delay = (ms = 300 + Math.random() * 300) => new Promise(resolve => setTimeout(resolve, ms));

// In-memory storage (simulates database)
let mockDB = {
  users: [...users],
  clubs: [...clubs],
  events: [...events],
  sponsorships: [...sponsorships],
  participantRequests: [...participantRequests],
  attendanceLetterRequests: [...attendanceLetterRequests],
  notifications: [...notifications],
};

// Auth API
export const authApi = {
  async adminLogin(email, password) {
    await delay();
    // Mock credentials: admin@college.edu / admin123
    if (email === 'admin@college.edu' && password === 'admin123') {
      const user = mockDB.users.find(u => u.email === email);
      return {
        success: true,
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          roles: user.roles,
        },
      };
    }
    throw new Error('Invalid credentials');
  },

  async studentLogin(email, password) {
    await delay();
    // Mock credentials: student@college.edu / student123
    if (email === 'student@college.edu' && password === 'student123') {
      return {
        success: true,
        token: 'mock-jwt-token-student-' + Date.now(),
        user: {
          id: 2,
          name: 'John Doe',
          email: email,
          role: 'student',
          clubId: 1,
        },
      };
    }
    throw new Error('Invalid credentials');
  },
};

// Admin API
export const adminApi = {
  async getStats(range = '30d') {
    await delay();
    return {
      success: true,
      data: {
        ...dashboardStats,
        timeline: getTimelineData(),
        eventTypes: getEventTypeDistribution(),
        approvalFunnel: getApprovalFunnelData(),
      },
    };
  },

  async getEvents(filters = {}) {
    await delay();
    let filtered = [...mockDB.events];
    
    if (filters.status) {
      filtered = filtered.filter(e => e.status === filters.status);
    }
    
    if (filters.upcoming) {
      const now = new Date();
      filtered = filtered.filter(e => new Date(e.date) > now);
    }
    
    if (filters.past) {
      const now = new Date();
      filtered = filtered.filter(e => new Date(e.date) < now);
    }

    return {
      success: true,
      data: filtered,
    };
  },

  async approveEvent(eventId, notes = '') {
    await delay();
    const event = mockDB.events.find(e => e.id === eventId);
    if (event) {
      event.status = 'approved';
      event.approvalNotes = notes;
      event.approvedAt = new Date().toISOString();
      return {
        success: true,
        data: event,
      };
    }
    throw new Error('Event not found');
  },

  async rejectEvent(eventId, reason = '') {
    await delay();
    const event = mockDB.events.find(e => e.id === eventId);
    if (event) {
      event.status = 'rejected';
      event.rejectionReason = reason;
      event.rejectedAt = new Date().toISOString();
      return {
        success: true,
        data: event,
      };
    }
    throw new Error('Event not found');
  },

  async requestEventChanges(eventId, changes) {
    await delay();
    const event = mockDB.events.find(e => e.id === eventId);
    if (event) {
      event.status = 'changes_requested';
      event.requestedChanges = changes;
      event.changesRequestedAt = new Date().toISOString();
      return {
        success: true,
        data: event,
      };
    }
    throw new Error('Event not found');
  },

  async getSponsorships(filters = {}) {
    await delay();
    let filtered = [...mockDB.sponsorships];
    
    if (filters.status) {
      filtered = filtered.filter(s => s.status === filters.status);
    }

    return {
      success: true,
      data: filtered,
    };
  },

  async createSponsorship(data) {
    await delay();
    const newSponsorship = {
      id: mockDB.sponsorships.length + 1,
      ...data,
      date: new Date().toISOString(),
    };
    mockDB.sponsorships.push(newSponsorship);
    return {
      success: true,
      data: newSponsorship,
    };
  },

  async updateSponsorship(id, data) {
    await delay();
    const sponsorship = mockDB.sponsorships.find(s => s.id === id);
    if (sponsorship) {
      Object.assign(sponsorship, data);
      return {
        success: true,
        data: sponsorship,
      };
    }
    throw new Error('Sponsorship not found');
  },

  async getParticipantRequests(filters = {}) {
    await delay();
    let filtered = [...mockDB.participantRequests];
    
    if (filters.status) {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    return {
      success: true,
      data: filtered,
    };
  },

  async acceptParticipantRequest(requestId, badgeData = {}) {
    await delay();
    const request = mockDB.participantRequests.find(r => r.id === requestId);
    if (request) {
      request.status = 'accepted';
      request.acceptedAt = new Date().toISOString();
      request.badge = badgeData;
      return {
        success: true,
        data: request,
      };
    }
    throw new Error('Request not found');
  },

  async rejectParticipantRequest(requestId, reason = '') {
    await delay();
    const request = mockDB.participantRequests.find(r => r.id === requestId);
    if (request) {
      request.status = 'rejected';
      request.rejectionReason = reason;
      request.rejectedAt = new Date().toISOString();
      return {
        success: true,
        data: request,
      };
    }
    throw new Error('Request not found');
  },

  async getAttendanceLetterRequests(filters = {}) {
    await delay();
    let filtered = [...mockDB.attendanceLetterRequests];
    
    if (filters.status) {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    return {
      success: true,
      data: filtered,
    };
  },

  async issueAttendanceLetter(requestId) {
    await delay();
    const request = mockDB.attendanceLetterRequests.find(r => r.id === requestId);
    if (request) {
      request.status = 'issued';
      request.issuedAt = new Date().toISOString();
      // Simulate PDF generation
      const pdfUrl = `data:application/pdf;base64,mock-pdf-${requestId}`;
      return {
        success: true,
        data: {
          ...request,
          pdfUrl,
        },
      };
    }
    throw new Error('Request not found');
  },

  async getNotifications() {
    await delay();
    return {
      success: true,
      data: mockDB.notifications,
    };
  },

  async markNotificationRead(notificationId) {
    await delay();
    const notification = mockDB.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      return {
        success: true,
        data: notification,
      };
    }
    throw new Error('Notification not found');
  },

  async getClubs() {
    await delay();
    return {
      success: true,
      data: mockDB.clubs,
    };
  },
};

// Student API
export const studentApi = {
  async getEvents(filters = {}) {
    await delay();
    let filtered = [...mockDB.events].filter(e => e.status === 'approved');
    
    const now = new Date();
    filtered = filtered.filter(e => new Date(e.date) > now);

    return {
      success: true,
      data: filtered,
    };
  },

  async registerForEvent(eventId, reason = '') {
    await delay();
    const event = mockDB.events.find(e => e.id === eventId);
    if (event) {
      const newRequest = {
        id: mockDB.participantRequests.length + 1,
        userId: 2, // Mock student ID
        userName: 'John Doe',
        userEmail: 'john@college.edu',
        eventId: event.id,
        eventName: event.title,
        reason,
        status: 'pending',
        timestamp: new Date().toISOString(),
        avatar: '👨‍💻',
        department: 'Computer Science',
        year: '3rd Year',
      };
      mockDB.participantRequests.push(newRequest);
      return {
        success: true,
        data: newRequest,
      };
    }
    throw new Error('Event not found');
  },

  async requestAttendanceLetter(eventId, purpose = '') {
    await delay();
    const event = mockDB.events.find(e => e.id === eventId);
    if (event && event.status === 'completed') {
      const newRequest = {
        id: mockDB.attendanceLetterRequests.length + 1,
        userId: 2,
        userName: 'John Doe',
        userEmail: 'john@college.edu',
        eventId: event.id,
        eventName: event.title,
        eventDate: event.date,
        requestDate: new Date().toISOString(),
        status: 'pending',
        purpose,
        attended: true,
        duration: '3 hours',
        role: 'Participant',
      };
      mockDB.attendanceLetterRequests.push(newRequest);
      return {
        success: true,
        data: newRequest,
      };
    }
    throw new Error('Event not found or not completed');
  },
};

// Export all APIs
export default {
  auth: authApi,
  admin: adminApi,
  student: studentApi,
};
