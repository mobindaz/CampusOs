export enum SettingCategory {
    Branding = 1,
    Security = 2,
    Integration = 3,
    Maintenance = 4,
    EmailSmtp = 5
}

export enum AuditSeverity {
    Info = 1,
    Warning = 2,
    Critical = 3
}

export interface SystemSetting {
    id: string;
    category: SettingCategory;
    categoryLabel: string;
    key: string;
    value: string;
    description: string;
    isEncrypted: boolean;
    updatedAt: string;
}

export interface AuditLog {
    id: string;
    userId: string;
    userName: string;
    action: string;
    entityName: string;
    entityId: string;
    ipAddress: string;
    userAgent: string;
    severity: AuditSeverity;
    severityLabel: string;
    timestamp: string;
    details: string;
}

export interface SystemHealth {
    cpuUsagePercentage: number;
    memoryUsagePercentage: number;
    databaseResponseTimeMs: number;
    storageFreeSpaceMb: number;
    totalStorageMb: number;
    uptimeDays: number;
    systemStatus: 'Healthy' | 'Degraded' | 'Critical';
}

export interface UserManagementItem {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: string;
    status: 'Active' | 'Inactive' | 'Locked';
    isLockedOut: boolean;
    lastLoginAt: string;
    createdAt: string;
}

export interface RoleInfo {
    roleId: string;
    roleName: string;
    description: string;
    userCount: number;
}

export interface PermissionInfo {
    permissionId: string;
    permissionName: string;
    groupName: string;
    description: string;
}

export interface RoleMatrix {
    roles: RoleInfo[];
    permissions: PermissionInfo[];
    matrix: Record<string, string[]>;
}

export interface AdminDashboard {
    totalUsers: number;
    activeUsers: number;
    lockedUsers: number;
    totalRoles: number;
    totalActiveSessions: number;
    systemHealthPercentage: number;
    storageUsedMb: number;
    cpuUsagePercentage: number;
    memoryUsagePercentage: number;
    recentActivities: AuditLog[];
    highPriorityAlertsCount: number;
}

export interface UpdateSettingItem {
    key: string;
    value: string;
}
