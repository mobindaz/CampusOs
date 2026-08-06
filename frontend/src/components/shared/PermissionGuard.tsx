import React from 'react';
import { useAuthStore } from '../../store/authStore';

interface PermissionGuardProps {
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  role?: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  permission,
  permissions = [],
  requireAll = false,
  role,
  children,
  fallback = null
}) => {
  const { user } = useAuthStore();

  if (!user) return <>{fallback}</>;

  const userRole = user.role?.toLowerCase() || '';
  const isSuperAdmin = userRole === 'superadmin' || userRole === 'super admin' || userRole === 'principal';

  // Super Admin / Principal has universal access
  if (isSuperAdmin) {
    return <>{children}</>;
  }

  // Role check
  if (role && userRole !== role.toLowerCase()) {
    return <>{fallback}</>;
  }

  const userPermissions = user.permissions || [];

  // Single permission check
  if (permission) {
    const hasPermission = userPermissions.includes('*') || userPermissions.includes(permission);
    if (!hasPermission) return <>{fallback}</>;
  }

  // Multiple permissions check
  if (permissions.length > 0) {
    const hasAccess = requireAll
      ? permissions.every(p => userPermissions.includes('*') || userPermissions.includes(p))
      : permissions.some(p => userPermissions.includes('*') || userPermissions.includes(p));

    if (!hasAccess) return <>{fallback}</>;
  }

  return <>{children}</>;
};
