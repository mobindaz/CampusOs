import { axiosInstance } from '../axiosInstance';
import { 
    AdminDashboard, 
    SystemHealth, 
    SystemSetting, 
    SettingCategory, 
    AuditLog, 
    UserManagementItem, 
    RoleMatrix, 
    UpdateSettingItem 
} from '../../types/admin.types';

export interface PaginatedList<T> {
    items: T[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export const adminApi = {
    getDashboard: async (): Promise<AdminDashboard> => {
        const response = await axiosInstance.get('/api/admin/dashboard');
        return response.data;
    },
    getHealth: async (): Promise<SystemHealth> => {
        const response = await axiosInstance.get('/api/admin/health');
        return response.data;
    },
    getSettings: async (category?: SettingCategory): Promise<SystemSetting[]> => {
        const response = await axiosInstance.get('/api/admin/settings', { params: { category } });
        return response.data;
    },
    updateSettings: async (settings: UpdateSettingItem[]): Promise<null> => {
        const response = await axiosInstance.put('/api/admin/settings', { settings });
        return response.data;
    },
    getAuditLogs: async (params: { page: number; pageSize: number; severity?: number; search?: string }): Promise<PaginatedList<AuditLog>> => {
        const response = await axiosInstance.get('/api/admin/audit-logs', { params });
        return response.data;
    },
    getUsers: async (params: { page: number; pageSize: number; search?: string; role?: string }): Promise<PaginatedList<UserManagementItem>> => {
        const response = await axiosInstance.get('/api/admin/users', { params });
        return response.data;
    },
    lockUser: async (userId: string, reason: string): Promise<null> => {
        const response = await axiosInstance.post(`/api/admin/users/${userId}/lock`, { reason });
        return response.data;
    },
    unlockUser: async (userId: string): Promise<null> => {
        const response = await axiosInstance.post(`/api/admin/users/${userId}/unlock`);
        return response.data;
    },
    resetPassword: async (userId: string, newPassword?: string): Promise<null> => {
        const response = await axiosInstance.post(`/api/admin/users/${userId}/reset-password`, { newPassword });
        return response.data;
    },
    updateUserRole: async (userId: string, newRole: string): Promise<null> => {
        const response = await axiosInstance.put(`/api/admin/users/${userId}/role`, { newRole });
        return response.data;
    },
    getRoleMatrix: async (): Promise<RoleMatrix> => {
        const response = await axiosInstance.get('/api/admin/roles/matrix');
        return response.data;
    },
    updateRolePermissions: async (roleName: string, permissionNames: string[]): Promise<null> => {
        const response = await axiosInstance.put(`/api/admin/roles/${roleName}/permissions`, { permissionNames });
        return response.data;
    }
};
