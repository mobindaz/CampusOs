import React from 'react';
import { NotificationInbox } from '../components/NotificationInbox';
// import { useAuthStore } from '../../../store/authStore'; // Assuming this exists per instructions

export const NotificationInboxPage: React.FC = () => {
  // Mocking auth store usage
  // const user = useAuthStore(state => state.user);
  const user = { id: 'user-123' }; 

  return (
    <div className="min-h-screen bg-[#0F172A] pt-8 px-4 pb-12">
      <NotificationInbox userId={user.id} />
    </div>
  );
};
