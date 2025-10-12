import { useState, useEffect } from 'react';
import { adminApi } from '../../api/mockApi';
import KpiCards from '../../components/chairperson/KpiCards';
import EventsTimeline from '../../components/chairperson/EventsTimeline';
import EngagementDonut from '../../components/chairperson/EngagementDonut';
import ApprovalFunnel from '../../components/chairperson/ApprovalFunnel';
import EventSchedule from '../../components/chairperson/EventSchedule';
import SponsorshipManager from '../../components/chairperson/SponsorshipManager';
import ParticipantQueue from '../../components/chairperson/ParticipantQueue';
import AttendanceLetters from '../../components/chairperson/AttendanceLetters';
import PastEventsGrid from '../../components/chairperson/PastEventsGrid';

export default function ChairpersonDashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [sponsorships, setSponsorships] = useState([]);
  const [participantRequests, setParticipantRequests] = useState([]);
  const [attendanceRequests, setAttendanceRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [statsRes, eventsRes, sponsorshipsRes, participantsRes, attendanceRes] = await Promise.all([
        adminApi.getStats(),
        adminApi.getEvents(),
        adminApi.getSponsorships(),
        adminApi.getParticipantRequests({ status: 'pending' }),
        adminApi.getAttendanceLetterRequests({ status: 'pending' }),
      ]);

      setStats(statsRes.data);
      setEvents(eventsRes.data);
      setSponsorships(sponsorshipsRes.data);
      setParticipantRequests(participantsRes.data);
      setAttendanceRequests(attendanceRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleApproveEvent = async (eventId, notes) => {
    try {
      await adminApi.approveEvent(eventId, notes);
      fetchData();
    } catch (error) {
      console.error('Error approving event:', error);
    }
  };

  const handleRejectEvent = async (eventId, reason) => {
    try {
      await adminApi.rejectEvent(eventId, reason);
      fetchData();
    } catch (error) {
      console.error('Error rejecting event:', error);
    }
  };

  const handleRequestChanges = async (eventId, changes) => {
    try {
      await adminApi.requestEventChanges(eventId, changes);
      fetchData();
    } catch (error) {
      console.error('Error requesting changes:', error);
    }
  };

  const handleCreateSponsorship = async (data) => {
    try {
      await adminApi.createSponsorship(data);
      fetchData();
    } catch (error) {
      console.error('Error creating sponsorship:', error);
    }
  };

  const handleUpdateSponsorship = async (id, data) => {
    try {
      await adminApi.updateSponsorship(id, data);
      fetchData();
    } catch (error) {
      console.error('Error updating sponsorship:', error);
    }
  };

  const handleAcceptParticipant = async (requestId, badgeData) => {
    try {
      await adminApi.acceptParticipantRequest(requestId, badgeData);
      fetchData();
    } catch (error) {
      console.error('Error accepting participant:', error);
    }
  };

  const handleRejectParticipant = async (requestId, reason) => {
    try {
      await adminApi.rejectParticipantRequest(requestId, reason);
      fetchData();
    } catch (error) {
      console.error('Error rejecting participant:', error);
    }
  };

  const handleIssueLetter = async (requestId) => {
    try {
      await adminApi.issueAttendanceLetter(requestId);
      fetchData();
    } catch (error) {
      console.error('Error issuing letter:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-text-primary text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Chairperson Dashboard</h1>
        <p className="text-text-primary opacity-80">Complete overview of club operations and events</p>
      </div>

      {/* KPI Cards */}
      <KpiCards stats={stats} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <EventsTimeline data={stats.timeline} />
        <EngagementDonut data={stats.eventTypes} />
        <ApprovalFunnel data={stats.approvalFunnel} />
      </div>

      {/* Event Schedule & Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EventSchedule
          events={events}
          onApprove={handleApproveEvent}
          onReject={handleRejectEvent}
          onRequestChanges={handleRequestChanges}
        />
        <ParticipantQueue
          requests={participantRequests}
          onAccept={handleAcceptParticipant}
          onReject={handleRejectParticipant}
        />
      </div>

      {/* Sponsorship Manager */}
      <SponsorshipManager
        sponsorships={sponsorships}
        onCreateSponsorship={handleCreateSponsorship}
        onUpdateSponsorship={handleUpdateSponsorship}
      />

      {/* Attendance Letters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceLetters
          requests={attendanceRequests}
          onIssueLetter={handleIssueLetter}
        />
      </div>

      {/* Past Events */}
      <PastEventsGrid events={events} />
    </div>
  );
}
