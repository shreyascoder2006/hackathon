import { useState } from 'react';
import dayjs from 'dayjs';
import jsPDF from 'jspdf';
import { FileText, Download, Eye } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function AttendanceLetters({ requests, onIssueLetter }) {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const generatePDF = (request) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('ATTENDANCE CERTIFICATE', 105, 30, { align: 'center' });
    
    // College info
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Smart Clubs Portal', 105, 45, { align: 'center' });
    doc.text('College of Engineering', 105, 52, { align: 'center' });
    
    // Line separator
    doc.setLineWidth(0.5);
    doc.line(20, 60, 190, 60);
    
    // Certificate content
    doc.setFontSize(11);
    doc.text('This is to certify that', 20, 80);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(request.userName, 20, 95);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Email: ${request.userEmail}`, 20, 105);
    
    doc.text('has successfully participated in the event:', 20, 120);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(request.eventName, 20, 135);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Date: ${dayjs(request.eventDate).format('MMMM D, YYYY')}`, 20, 150);
    doc.text(`Duration: ${request.duration}`, 20, 160);
    doc.text(`Role: ${request.role}`, 20, 170);
    
    // Footer
    doc.setFontSize(10);
    doc.text(`Issued on: ${dayjs().format('MMMM D, YYYY')}`, 20, 250);
    doc.text('Authorized Signature', 150, 250);
    doc.line(145, 248, 190, 248);
    
    // Save
    doc.save(`attendance-${request.userName.replace(/\s+/g, '-')}-${request.id}.pdf`);
  };

  const handleIssueLetter = (request) => {
    generatePDF(request);
    onIssueLetter(request.id);
    setShowPreview(false);
    setSelectedRequest(null);
  };

  return (
    <>
      <BentoCard className="col-span-full lg:col-span-2">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Attendance Letters</h3>
            <p className="text-sm text-gray-600 mt-1">{requests.length} pending requests</p>
          </div>
          <FileText className="w-5 h-5 text-accent-teal" />
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {requests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No pending attendance letter requests</p>
            </div>
          ) : (
            requests.map((request) => (
              <div
                key={request.id}
                className="p-4 bg-white bg-opacity-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <Avatar emoji="👤" size="md" alt={request.userName} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{request.userName}</h4>
                        <p className="text-sm text-gray-600">{request.userEmail}</p>
                      </div>
                    </div>

                    <div className="mb-3 space-y-1">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Event:</span> {request.eventName}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Date:</span> {dayjs(request.eventDate).format('MMM D, YYYY')}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Role:</span> {request.role} • {request.duration}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Purpose:</span> {request.purpose}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Requested: {dayjs(request.requestDate).format('MMM D, YYYY')}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelectedRequest(request);
                          setShowPreview(true);
                        }}
                        className="flex items-center gap-1 text-gray-700"
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleIssueLetter(request)}
                        className="flex items-center gap-1"
                      >
                        <Download className="w-4 h-4" />
                        Issue Letter
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </BentoCard>

      {/* Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => {
          setShowPreview(false);
          setSelectedRequest(null);
        }}
        title="Attendance Letter Preview"
        size="lg"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setShowPreview(false);
                setSelectedRequest(null);
              }}
            >
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => selectedRequest && handleIssueLetter(selectedRequest)}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Issue & Download
            </Button>
          </>
        }
      >
        {selectedRequest && (
          <div className="bg-white p-8 rounded-lg text-gray-900 border-2 border-gray-300">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">ATTENDANCE CERTIFICATE</h2>
              <p className="text-sm">Smart Clubs Portal</p>
              <p className="text-sm">College of Engineering</p>
            </div>

            <hr className="my-6 border-gray-300" />

            <div className="space-y-4">
              <p className="text-sm">This is to certify that</p>
              
              <div className="pl-4">
                <p className="text-lg font-bold">{selectedRequest.userName}</p>
                <p className="text-sm text-gray-600">Email: {selectedRequest.userEmail}</p>
              </div>

              <p className="text-sm">has successfully participated in the event:</p>

              <div className="pl-4">
                <p className="text-base font-bold">{selectedRequest.eventName}</p>
                <p className="text-sm mt-2">Date: {dayjs(selectedRequest.eventDate).format('MMMM D, YYYY')}</p>
                <p className="text-sm">Duration: {selectedRequest.duration}</p>
                <p className="text-sm">Role: {selectedRequest.role}</p>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-gray-300 flex justify-between text-xs text-gray-600">
              <p>Issued on: {dayjs().format('MMMM D, YYYY')}</p>
              <div className="text-center">
                <div className="border-t border-gray-400 w-32 mb-1"></div>
                <p>Authorized Signature</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
