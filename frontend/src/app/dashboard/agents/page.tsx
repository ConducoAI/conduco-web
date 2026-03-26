'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Brain, ArrowLeft, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import AgentManagement from '@/components/AgentManagement';

export default function AgentsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = async () => {
    await router.push('/login');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Header - Matching Dashboard Style */}
        <div className="bg-gray-800 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <button
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mr-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Dashboard
                </button>
                
                <div className="flex items-center gap-3">
                  <img
                    src="/conducoai-logo.png"
                    alt="ConducoAI Logo"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px'
                    }}
                  />
                  <div>
                    <h1 className="text-xl font-bold text-white">Agent Management</h1>
                    <p className="text-sm text-gray-400">Manage your AI agents</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{session?.user?.name}</p>
                  <p className="text-xs text-gray-400">{session?.user?.email}</p>
                </div>
                
                <div className="relative">
                  <button
                    onClick={() => setShowLogout(!showLogout)}
                    className="flex items-center justify-center w-10 h-10 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-300">
                      {session?.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </button>
                  
                  {showLogout && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-1 z-50">
                      <button
                        onClick={() => {
                          setShowLogout(false);
                          handleLogout();
                        }}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AgentManagement />
        </div>
      </div>
    </ProtectedRoute>
  );
}
