'use client';
import Header from './Header';
import Sidebar from './Sidebar';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="bg-white shadow-md rounded-2xl p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
