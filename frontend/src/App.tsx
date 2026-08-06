import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from './router/guards/AuthGuard';
import { GuestGuard } from './router/guards/GuestGuard';
import { PageSpinner } from './components/shared/PageSpinner';
import { DashboardLayout } from './layouts/DashboardLayout';

// Helper for type-safe dynamic imports
function lazyImport<T extends React.ComponentType<any>>(
  factory: () => Promise<any>,
  name?: string
) {
  return React.lazy(async () => {
    const module = await factory();
    const Component = name ? module[name] || module.default : module.default || Object.values(module)[0];
    return { default: Component };
  });
}

// Auth pages
const LoginPage = lazyImport(() => import('./features/auth/pages/LoginPage'), 'LoginPage');
const ForgotPasswordPage = lazyImport(() => import('./features/auth/pages/ForgotPasswordPage'), 'ForgotPasswordPage');
const ResetPasswordPage = lazyImport(() => import('./features/auth/pages/ResetPasswordPage'), 'ResetPasswordPage');
const VerifyEmailPage = lazyImport(() => import('./features/auth/pages/VerifyEmailPage'), 'VerifyEmailPage');
const NotFoundPage = lazyImport(() => import('./components/shared/NotFoundPage'), 'NotFoundPage');
const ForbiddenPage = lazyImport(() => import('./components/shared/ForbiddenPage'), 'ForbiddenPage');

// 18 ERP Module pages with exact file matching
const StudentsListPage = lazyImport(() => import('./features/students/pages/StudentsListPage'), 'StudentsListPage');
const StudentDetailPage = lazyImport(() => import('./features/students/pages/StudentDetailPage'), 'StudentDetailPage');

const TeachersListPage = lazyImport(() => import('./features/teachers/pages/TeachersListPage'), 'TeachersListPage');
const TeacherDetailPage = lazyImport(() => import('./features/teachers/pages/TeacherDetailPage'), 'TeacherDetailPage');

const AttendanceListPage = lazyImport(() => import('./features/attendance/pages/AttendanceListPage'), 'AttendanceListPage');
const MarkAttendancePage = lazyImport(() => import('./features/attendance/pages/MarkAttendancePage'), 'MarkAttendancePage');

const LibraryListPage = lazyImport(() => import('./features/library/pages/LibraryListPage'), 'LibraryListPage');
const BookDetailPage = lazyImport(() => import('./features/library/pages/BookDetailPage'), 'BookDetailPage');

const ExamsListPage = lazyImport(() => import('./features/exams/pages/ExamsListPage'), 'ExamsListPage');
const ExamDetailPage = lazyImport(() => import('./features/exams/pages/ExamDetailPage'), 'ExamDetailPage');

const FeesListPage = lazyImport(() => import('./features/fees/pages/FeesListPage'), 'FeesListPage');
const FeeInvoiceDetailPage = lazyImport(() => import('./features/fees/pages/FeeInvoiceDetailPage'), 'FeeInvoiceDetailPage');

const PlacementListPage = lazyImport(() => import('./features/placement/pages/PlacementListPage'), 'PlacementListPage');
const PlacementDriveDetailPage = lazyImport(() => import('./features/placement/pages/PlacementDriveDetailPage'), 'PlacementDriveDetailPage');

const ComplaintsListPage = lazyImport(() => import('./features/complaints/pages/ComplaintsListPage'), 'ComplaintsListPage');
const ComplaintDetailPage = lazyImport(() => import('./features/complaints/pages/ComplaintDetailPage'), 'ComplaintDetailPage');

const MarketplaceListPage = lazyImport(() => import('./features/marketplace/pages/MarketplaceListPage'), 'MarketplaceListPage');
const MarketplaceItemDetailPage = lazyImport(() => import('./features/marketplace/pages/MarketplaceItemDetailPage'), 'MarketplaceItemDetailPage');

const BusListPage = lazyImport(() => import('./features/bus/pages/BusListPage'), 'BusListPage');
const BusRouteDetailPage = lazyImport(() => import('./features/bus/pages/BusRouteDetailPage'), 'BusRouteDetailPage');

const HostelListPage = lazyImport(() => import('./features/hostel/pages/HostelListPage'), 'HostelListPage');
const HostelRoomDetailPage = lazyImport(() => import('./features/hostel/pages/HostelRoomDetailPage'), 'HostelRoomDetailPage');

const DepartmentsListPage = lazyImport(() => import('./features/departments/pages/DepartmentsListPage'), 'DepartmentsListPage');
const DepartmentDetailPage = lazyImport(() => import('./features/departments/pages/DepartmentDetailPage'), 'DepartmentDetailPage');

const EventsListPage = lazyImport(() => import('./features/events/pages/EventsListPage'), 'EventsListPage');
const EventDetailPage = lazyImport(() => import('./features/events/pages/EventDetailPage'), 'EventDetailPage');

const NotificationsAdminPage = lazyImport(() => import('./features/notifications/pages/NotificationsAdminPage'), 'NotificationsAdminPage');
const NotificationInboxPage = lazyImport(() => import('./features/notifications/pages/NotificationInboxPage'), 'NotificationInboxPage');

const TCListPage = lazyImport(() => import('./features/tc/pages/TcDashboardPage'), 'TcDashboardPage');
const TCDetailPage = lazyImport(() => import('./features/tc/pages/TcApplicationDetailPage'), 'TcApplicationDetailPage');
const TCVerifyPage = lazyImport(() => import('./features/tc/pages/TcVerifyPage'), 'TcVerifyPage');

const ReportsDashboardPage = lazyImport(() => import('./features/reports/pages/ReportsDashboardPage'), 'ReportsDashboardPage');
const AdminDashboardPage = lazyImport(() => import('./features/admin/pages/AdminDashboardPage'), 'AdminDashboardPage');
const OrganizationManagementPage = lazyImport(() => import('./features/admin/pages/OrganizationManagementPage'), 'OrganizationManagementPage');
const RoleManagementPage = lazyImport(() => import('./features/admin/pages/RoleManagementPage'), 'RoleManagementPage');
const MenuManagementPage = lazyImport(() => import('./features/admin/pages/MenuManagementPage'), 'MenuManagementPage');
const DynamicExcelImportPage = lazyImport(() => import('./features/admin/pages/DynamicExcelImportPage'), 'DynamicExcelImportPage');
const SaaSCollegeManagementPage = lazyImport(() => import('./features/admin/pages/SaaSCollegeManagementPage'), 'SaaSCollegeManagementPage');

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
          <Route path="/admin/organization" element={<OrganizationManagementPage />} />
          <Route path="/admin/roles" element={<RoleManagementPage />} />
          <Route path="/admin/menus" element={<MenuManagementPage />} />
          <Route path="/admin/excel-import" element={<DynamicExcelImportPage />} />
          <Route path="/admin/saas/colleges" element={<SaaSCollegeManagementPage />} />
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
