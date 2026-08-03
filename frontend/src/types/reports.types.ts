export enum AnalyticsMetricType { UserActivity = 1, Attendance = 2, Department = 3, Revenue = 4, Complaints = 5, Library = 6, Placement = 7, Transport = 8 }
export enum TimePeriod { Today = 1, ThisWeek = 2, ThisMonth = 3, ThisQuarter = 4, ThisYear = 5, Custom = 6 }

export interface UserLoginStat { userId: string; fullName: string; email: string; role: string; loginCount: number; lastLoginAt: string; }
export interface StudentActivityStat { studentId: string; enrollmentNumber: string; fullName: string; departmentName: string; activityScore: number; inactiveDaysCount: number; }
export interface FeatureStat { featureName: string; accessCount: number; percentageOfTotal: number; }
export interface PageStat { pagePath: string; pageTitle: string; viewCount: number; }
export interface NoteStat { documentId: string; documentName: string; category: string; downloadCount: number; }
export interface UserActivityMetrics { totalLogins: number; activeUsersCount: number; inactiveUsersCount: number; mostLoggedInUsers: UserLoginStat[]; leastLoggedInUsers: UserLoginStat[]; mostActiveStudents: StudentActivityStat[]; inactiveStudents: StudentActivityStat[]; mostUsedFeatures: FeatureStat[]; mostOpenedPages: PageStat[]; mostDownloadedNotes: NoteStat[]; }
export interface HeatmapCell { date: string; dayOfWeek: string; valuePercentage: number; totalStudentsMarked: number; }
export interface AttendanceHeatmap { averageAttendancePercentage: number; totalClassesConducted: number; dailyHeatmap: HeatmapCell[]; departmentBreakdown: { departmentName: string; averageAttendance: number }[]; }
export interface DepartmentPerformance { departmentId: string; departmentCode: string; departmentName: string; studentCount: number; facultyCount: number; averageAttendance: number; passPercentage: number; placementRate: number; totalRevenueCollected: number; }
export interface MonthlyRevenue { monthYear: string; amountCollected: number; invoicesIssued: number; }
export interface RevenueAnalytics { totalRevenueCollected: number; totalPendingDues: number; monthlyTrends: MonthlyRevenue[]; revenueByFeeType: { feeType: string; amount: number; percentage: number }[]; }
export interface ComplaintsAnalytics { totalComplaints: number; resolvedCount: number; pendingCount: number; averageResolutionDays: number; resolutionSlaPercentage: number; categoryBreakdown: { category: string; count: number; percentage: number }[]; }
export interface TopBook { bookId: string; title: string; author: string; isbn: string; timesIssued: number; }
export interface LibraryAnalytics { totalBooks: number; totalBorrowed: number; totalOverdue: number; totalFineCollected: number; topBorrowedBooks: TopBook[]; }
export interface TopRecruiter { companyName: string; offersCount: number; averagePackageLpa: number; }
export interface PlacementAnalytics { totalEligibleStudents: number; placedStudentsCount: number; placementRatePercentage: number; highestCtcLpa: number; averageCtcLpa: number; topRecruiters: TopRecruiter[]; }
export interface RouteOccupancy { routeId: string; routeNumber: string; routeName: string; capacity: number; occupiedSeats: number; occupancyPercentage: number; }
export interface TransportAnalytics { totalRoutes: number; activeBusesCount: number; totalPassesGenerated: number; activePassesCount: number; routeOccupancy: RouteOccupancy[]; }
export interface ExecutiveDashboard { totalStudents: number; totalTeachers: number; totalDepartments: number; totalRevenue: number; averageAttendanceRate: number; overallPlacementRate: number; totalActiveEvents: number; totalOpenComplaints: number; userActivity: UserActivityMetrics; attendance: AttendanceHeatmap; departmentPerformance: DepartmentPerformance[]; revenue: RevenueAnalytics; complaints: ComplaintsAnalytics; library: LibraryAnalytics; placement: PlacementAnalytics; transport: TransportAnalytics; }

export interface AnalyticsSearchParams { departmentId?: string; dateFrom?: string; dateTo?: string; timePeriod?: TimePeriod; role?: string; }
