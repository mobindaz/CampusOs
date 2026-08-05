import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from './router/guards/AuthGuard';
import { GuestGuard } from './router/guards/GuestGuard';
import { PageSpinner } from './components/shared/PageSpinner';
import { DashboardLayout } from './layouts/DashboardLayout';

// Auth pages
const LoginPage = React.lazy(() => import('./features/auth/pages/LoginPage').then(m => ({ default: m.LoginPage || m.default })));
const ForgotPasswordPage = React.lazy(() => import('./features/auth/pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage || m.default })));
const ResetPasswordPage = React.lazy(() => import('./features/auth/pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage || m.default })));
const VerifyEmailPage = React.lazy(() => import('./features/auth/pages/VerifyEmailPage').then(m => ({ default: m.VerifyEmailPage || m.default })));
const NotFoundPage = React.lazy(() => import('./components/shared/NotFoundPage').then(m => ({ default: m.NotFoundPage || m.default })));
const ForbiddenPage = React.lazy(() => import('./components/shared/ForbiddenPage').then(m => ({ default: m.ForbiddenPage || m.default })));

// 18 ERP Module pages with exact file and export matching
const StudentsListPage = React.lazy(() => import('./features/students/pages/StudentsListPage').then(m => ({ default: m.StudentsListPage || m.default })));
const StudentDetailPage = React.lazy(() => import('./features/students/pages/StudentDetailPage').then(m => ({ default: m.StudentDetailPage || m.default })));

const TeachersListPage = React.lazy(() => import('./features/teachers/pages/TeachersListPage').then(m => ({ default: m.TeachersListPage || m.default })));
const TeacherDetailPage = React.lazy(() => import('./features/teachers/pages/TeacherDetailPage').then(m => ({ default: m.TeacherDetailPage || m.default })));

const AttendanceListPage = React.lazy(() => import('./features/attendance/pages/AttendanceListPage').then(m => ({ default: m.AttendanceListPage || m.default })));
const MarkAttendancePage = React.lazy(() => import('./features/attendance/pages/MarkAttendancePage').then(m => ({ default: m.MarkAttendancePage || m.default })));

const LibraryListPage = React.lazy(() => import('./features/library/pages/LibraryListPage').then(m => ({ default: m.LibraryListPage || m.default })));
const BookDetailPage = React.lazy(() => import('./features/library/pages/BookDetailPage').then(m => ({ default: m.BookDetailPage || m.default })));

const ExamsListPage = React.lazy(() => import('./features/exams/pages/ExamsListPage').then(m => ({ default: m.ExamsListPage || m.default })));
const ExamDetailPage = React.lazy(() => import('./features/exams/pages/ExamDetailPage').then(m => ({ default: m.ExamDetailPage || m.default })));

const FeesListPage = React.lazy(() => import('./features/fees/pages/FeesListPage').then(m => ({ default: m.FeesListPage || m.default })));
const FeeInvoiceDetailPage = React.lazy(() => import('./features/fees/pages/FeeInvoiceDetailPage').then(m => ({ default: m.FeeInvoiceDetailPage || m.default })));

const PlacementListPage = React.lazy(() => import('./features/placement/pages/PlacementListPage').then(m => ({ default: m.PlacementListPage || m.default })));
const PlacementDriveDetailPage = React.lazy(() => import('./features/placement/pages/PlacementDriveDetailPage').then(m => ({ default: m.PlacementDriveDetailPage || m.default })));

const ComplaintsListPage = React.lazy(() => import('./features/complaints/pages/ComplaintsListPage').then(m => ({ default: m.ComplaintsListPage || m.default })));
const ComplaintDetailPage = React.lazy(() => import('./features/complaints/pages/ComplaintDetailPage').then(m => ({ default: m.ComplaintDetailPage || m.default })));

const MarketplaceListPage = React.lazy(() => import('./features/marketplace/pages/MarketplaceListPage').then(m => ({ default: m.MarketplaceListPage || m.default })));
const MarketplaceItemDetailPage = React.lazy(() => import('./features/marketplace/pages/MarketplaceItemDetailPage').then(m => ({ default: m.MarketplaceItemDetailPage || m.default })));

const BusListPage = React.lazy(() => import('./features/bus/pages/BusListPage').then(m => ({ default: m.BusListPage || m.default })));
const BusRouteDetailPage = React.lazy(() => import('./features/bus/pages/BusRouteDetailPage').then(m => ({ default: m.BusRouteDetailPage || m.default })));

const HostelListPage = React.lazy(() => import('./features/hostel/pages/HostelListPage').then(m => ({ default: m.HostelListPage || m.default })));
const HostelRoomDetailPage = React.lazy(() => import('./features/hostel/pages/HostelRoomDetailPage').then(m => ({ default: m.HostelRoomDetailPage || m.default })));

const DepartmentsListPage = React.lazy(() => import('./features/departments/pages/DepartmentsListPage').then(m => ({ default: m.DepartmentsListPage || m.default })));
const DepartmentDetailPage = React.lazy(() => import('./features/departments/pages/DepartmentDetailPage').then(m => ({ default: m.DepartmentDetailPage || m.default })));

const EventsListPage = React.lazy(() => import('./features/events/pages/EventsListPage').then(m => ({ default: m.EventsListPage || m.default })));
const EventDetailPage = React.lazy(() => import('./features/events/pages/EventDetailPage').then(m => ({ default: m.EventDetailPage || m.default })));

const NotificationsAdminPage = React.lazy(() => import('./features/notifications/pages/NotificationsAdminPage').then(m => ({ default: m.NotificationsAdminPage || m.default })));
const NotificationInboxPage = React.lazy(() => import('./features/notifications/pages/NotificationInboxPage').then(m => ({ default: m.NotificationInboxPage || m.default })));

const TCListPage = React.lazy(() => import('./features/tc/pages/TCListPage').then(m => ({ default: m.TCListPage || m.default })));
const TCDetailPage = React.lazy(() => import('./features/tc/pages/TCDetailPage').then(m => ({ default: m.TCDetailPage || m.default })));
const TCVerifyPage = React.lazy(() => import('./features/tc/pages/TCVerifyPage').then(m => ({ default: m.TCVerifyPage || m.default })));

const ReportsDashboardPage = React.lazy(() => import('./features/reports/pages/ReportsDashboardPage').then(m => ({ default: m.ReportsDashboardPage || m.default })));
const AdminDashboardPage = React.lazy(() => import('./features/admin/pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage || m.default })));

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageSpinner />}>
      <Routes>
        {/* Root Redirect */}
        <Route path="/" element={<Navigate to="/reports" replace />} />
        
        {/* Auth Routes (Guest Only) */}
        <Route path="/login" element={<GuestGuard><LoginPage /></GuestGuard>} />
        <Route path="/forgot-password" element={<GuestGuard><ForgotPasswordPage /></GuestGuard>} />
        <Route path="/reset-password" element={<GuestGuard><ResetPasswordPage /></GuestGuard>} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        
        {/* Public Certificate Verification Route */}
        <Route path="/tc/verify/:certificateNumber" element={<TCVerifyPage />} />

        {/* Protected ERP Routes inside DashboardLayout */}
        <Route element={<AuthGuard><DashboardLayout /></AuthGuard>}>
          <Route path="/reports" element={<ReportsDashboardPage />} />
          <Route path="/students" element={<StudentsListPage />} />
          <Route path="/students/:id" element={<StudentDetailPage />} />
          <Route path="/teachers" element={<TeachersListPage />} />
          <Route path="/teachers/:id" element={<TeacherDetailPage />} />
          <Route path="/attendance" element={<AttendanceListPage />} />
          <Route path="/attendance/mark" element={<MarkAttendancePage />} />
          <Route path="/library" element={<LibraryListPage />} />
          <Route path="/library/:id" element={<BookDetailPage />} />
          <Route path="/exams" element={<ExamsListPage />} />
          <Route path="/exams/:id" element={<ExamDetailPage />} />
          <Route path="/fees" element={<FeesListPage />} />
          <Route path="/fees/:id" element={<FeeInvoiceDetailPage />} />
          <Route path="/placement" element={<PlacementListPage />} />
          <Route path="/placement/:id" element={<PlacementDriveDetailPage />} />
          <Route path="/complaints" element={<ComplaintsListPage />} />
          <Route path="/complaints/:id" element={<ComplaintDetailPage />} />
          <Route path="/marketplace" element={<MarketplaceListPage />} />
          <Route path="/marketplace/:id" element={<MarketplaceItemDetailPage />} />
          <Route path="/bus" element={<BusListPage />} />
          <Route path="/bus/:id" element={<BusRouteDetailPage />} />
          <Route path="/hostel" element={<HostelListPage />} />
          <Route path="/hostel/room/:id" element={<HostelRoomDetailPage />} />
          <Route path="/departments" element={<DepartmentsListPage />} />
          <Route path="/departments/:id" element={<DepartmentDetailPage />} />
          <Route path="/events" element={<EventsListPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/notifications" element={<NotificationsAdminPage />} />
          <Route path="/notifications/inbox" element={<NotificationInboxPage />} />
          <Route path="/tc" element={<TCListPage />} />
          <Route path="/tc/:id" element={<TCDetailPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>

        {/* Fallback Error Pages */}
        <Route path="/forbidden" element={<ForbiddenPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
