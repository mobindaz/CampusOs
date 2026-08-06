export interface MenuItemDto {
  id: string;
  parentMenuId?: string;
  title: string;
  route: string;
  icon: string;
  sortOrder: number;
  moduleName: string;
  requiredPermission?: string;
  visibleRolesJson?: string;
  isActive: boolean;
  isHidden: boolean;
  children?: MenuItemDto[];
}

export interface CreateMenuItemRequest {
  parentMenuId?: string;
  title: string;
  route: string;
  icon: string;
  sortOrder: number;
  moduleName: string;
  requiredPermission?: string;
  visibleRoles?: string[];
}

export interface UpdateMenuVisibilityRequest {
  id: string;
  isHidden: boolean;
}

export interface ReorderMenuRequest {
  menuId: string;
  newSortOrder: number;
  newParentMenuId?: string;
}
