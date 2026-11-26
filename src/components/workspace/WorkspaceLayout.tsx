import React from 'react';
import { Outlet } from 'react-router-dom';
import { WorkspaceSidebar } from './WorkspaceSidebar';
import { WorkspaceTopbar } from './WorkspaceTopbar';
import { GlobalSearchModal } from './GlobalSearchModal';

export const WorkspaceLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <WorkspaceSidebar />
      <GlobalSearchModal />

      <div className="lg:pl-72 flex flex-col flex-1">
        <WorkspaceTopbar />
        <main className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
