/**
 * Dashboard Page Component
 * 
 * This is main dashboard page that displays AI agents and their tasks.
 * It shows agent status, task management, and provides interface for
 * monitoring and controlling the AI workforce.
 * 
 * Protected route - requires authentication to access.
 * 
 * @component
 */

'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Brain, Code, Activity, Settings, Play, Pause, CheckCircle, AlertCircle, Clock, LogOut, Users, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';

// Type definitions for dashboard data structures
interface Agent {
  id: number;
  name: string;
  type: string;
  description: string;
  status: string;
  config: any;
  created_at: string;
  updated_at: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  agent_id: number;
  external_id?: string;
  external_source?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  
  // State management for dashboard data
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [subscribedAgents, setSubscribedAgents] = useState<any[]>([]); // New state for subscribed agents

  useEffect(() => {
    fetchData();
  }, []); // Empty dependency array means this runs once on component mount

  // Refetch subscribed agents when session changes
  useEffect(() => {
    if (session?.user?.jwtToken) {
      fetchSubscribedAgents();
    }
  }, [session]);

  // Fetch subscribed agents from the new API
  const fetchSubscribedAgents = async () => {
    if (!session?.user?.jwtToken) return;
    
    try {
      const response = await fetch('http://localhost:8001/dashboard/agents', {
        headers: {
          'Authorization': `Bearer ${session.user.jwtToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSubscribedAgents(data.agents || []);
      }
    } catch (error) {
      console.error('Failed to fetch subscribed agents:', error);
    }
  };

  // Fetch agents and tasks data from API
  const fetchData = async () => {
    try {
      // Fetch subscribed agents first
      await fetchSubscribedAgents();
      
      // Fetch both agents and tasks concurrently for better performance
      const [agentsResponse, tasksResponse] = await Promise.all([
        fetch('/api/v1/agents'),
        fetch('/api/v1/tasks')
      ]);

      const agentsData = await agentsResponse.json();
      const tasksData = await tasksResponse.json();

      // Ensure agentsData is always an array
      const agentsArray = Array.isArray(agentsData) ? agentsData : [];
      const tasksArray = Array.isArray(tasksData) ? tasksData : [];

      setAgents(agentsArray);
      setTasks(tasksArray);
      
      // Auto-select first subscribed agent if available, otherwise fallback to first agent
      const agentsToSelect = subscribedAgents.length > 0 ? subscribedAgents : agentsArray;
      if (agentsToSelect.length > 0) {
        setSelectedAgent(agentsToSelect[0]);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get appropriate status icon based on agent status
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'inactive':
        return <Pause className="h-5 w-5 text-gray-400" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-400" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-400" />;
    }
  };

  // Get appropriate colour class for task status
  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400';
      case 'in_progress':
        return 'bg-blue-500/20 text-blue-400';
      case 'failed':
        return 'bg-red-500/20 text-red-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  // Filter tasks for a specific agent
  const getAgentTasks = (agentId: number) => {
    if (!Array.isArray(tasks)) return [];
    return tasks.filter(task => task.agent_id === agentId);
  };

  // Get icon for agent type
  const getAgentIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'dev': return <Code className="w-4 h-4 text-yellow-400" />;
      case 'hr': return <Users className="w-4 h-4 text-yellow-400" />;
      case 'marketing': return <TrendingUp className="w-4 h-4 text-yellow-400" />;
      default: return <Brain className="w-4 h-4 text-yellow-400" />;
    }
  };

  // Get color for agent type
  const getAgentColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'dev': return 'bg-blue-500/20 text-blue-400 border-blue-600/50';
      case 'hr': return 'bg-green-500/20 text-green-400 border-green-600/50';
      case 'pm': return 'bg-purple-500/20 text-purple-400 border-purple-600/50';
      case 'marketing': return 'bg-orange-500/20 text-orange-400 border-orange-600/50';
      case 'architect': return 'bg-indigo-500/20 text-indigo-400 border-indigo-600/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-600/50';
    }
  };

  // Loading state display
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Brain className="h-12 w-12 text-yellow-400 mx-auto mb-4 animate-pulse" />
          <p>Loading EmployAI Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              {/* Logo and title */}
              <div className="flex items-center space-x-3">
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
                  <h1 className="text-2xl font-bold text-white">ConducoAI Dashboard</h1>
                  <p className="text-gray-400">Manage your AI workforce</p>
                </div>
              </div>
              {/* Action buttons */}
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => router.push('/dashboard/agents')}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg"
                >
                  Manage Agents
                </button>
                <button 
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors flex items-center space-x-2"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5 text-gray-300" />
                  <span className="text-sm text-gray-300">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Fixed Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Brain className="h-6 w-6 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">AI Agents</h2>
              </div>
              
              <div className="space-y-3">
                {subscribedAgents.length > 0 ? (
                  subscribedAgents.map((agent) => (
                    <div
                      key={agent.id}
                      onClick={() => setSelectedAgent(agent)}
                      className={`agent-card p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedAgent?.id === agent.id
                          ? 'bg-gray-700 border-yellow-400'
                          : 'bg-gray-900 border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getAgentIcon(agent.agent_type)}
                          <span className="font-medium text-white">{agent.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full border ${getAgentColor(agent.agent_type)}`}>
                            {agent.agent_type}
                          </span>
                          {getStatusIcon('active')}
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-2">{agent.description}</p>
                      {agent.capabilities && agent.capabilities.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {agent.capabilities.slice(0, 2).map((capability: string) => (
                            <span
                              key={capability}
                              className="px-1 py-0.5 text-xs rounded bg-gray-700 text-gray-300"
                            >
                              {capability}
                            </span>
                          ))}
                          {agent.capabilities.length > 2 && (
                            <span className="px-1 py-0.5 text-xs rounded bg-gray-700 text-gray-300">
                              +{agent.capabilities.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                      {agent.subscribed_at && (
                        <div className="mt-2 text-xs text-gray-500">
                          Subscribed {new Date(agent.subscribed_at).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <Brain className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                    <p className="text-lg font-medium">No agents subscribed</p>
                    <p className="text-sm text-gray-500 mt-2">Manage your agents to see them here</p>
                  </div>
                )}
              </div>
              
              {/* Add Agent Button */}
              <button 
                onClick={() => router.push('/dashboard/agents')}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg w-full mt-4"
              >
                <span className="flex items-center justify-center">
                  <Code className="h-4 w-4 mr-2" />
                  Manage Agents
                </span>
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {selectedAgent ? (
              <div className="space-y-6">
                {/* Agent Header */}
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                        {getAgentIcon(selectedAgent.agent_type || 'dev')}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1">{selectedAgent.name}</h2>
                        <p className="text-gray-400">{selectedAgent.description}</p>
                        {selectedAgent.agent_type && (
                          <div className="mt-1">
                            <span className={`px-2 py-1 text-xs rounded-full border ${getAgentColor(selectedAgent.agent_type)}`}>
                              {selectedAgent.agent_type}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(selectedAgent.status || 'active')}
                      <div className="text-right">
                        <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-medium capitalize">
                          {selectedAgent.status || 'active'}
                        </span>
                        {selectedAgent.subscribed_at && (
                          <div className="text-xs text-gray-500 mt-1">
                            Subscribed {new Date(selectedAgent.subscribed_at).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Task Statistics Grid */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
                      <div className="text-2xl font-bold text-yellow-400 mb-1">
                        {getAgentTasks(selectedAgent.id).length}
                      </div>
                      <div className="text-sm text-gray-400">Total Tasks</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
                      <div className="text-2xl font-bold text-green-400 mb-1">
                        {getAgentTasks(selectedAgent.id).filter(t => t.status === 'completed').length}
                      </div>
                      <div className="text-sm text-gray-400">Completed</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">
                        {getAgentTasks(selectedAgent.id).filter(t => t.status === 'in_progress').length}
                      </div>
                      <div className="text-sm text-gray-400">In Progress</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
                      <div className="text-2xl font-bold text-red-400 mb-1">
                        {getAgentTasks(selectedAgent.id).filter(t => t.status === 'failed').length}
                      </div>
                      <div className="text-sm text-gray-400">Failed</div>
                    </div>
                  </div>
                </div>

                {/* Tasks List */}
                <div className="bg-gray-800 rounded-lg border border-gray-700">
                  <div className="p-6 border-b border-gray-700">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-white">Recent Tasks</h3>
                      <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 shadow-lg">
                        <span className="flex items-center">
                          <Activity className="h-4 w-4 mr-2" />
                          New Task
                        </span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 max-h-96 overflow-y-auto">
                    {getAgentTasks(selectedAgent.id).length > 0 ? (
                      <div className="space-y-3">
                        {getAgentTasks(selectedAgent.id).map((task) => (
                          <div key={task.id} className="bg-gray-900 rounded-lg p-4 border border-gray-600 hover:border-gray-500 transition-colors">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <h4 className="font-semibold text-white mb-2">{task.title}</h4>
                                <p className="text-sm text-gray-400 mb-3 line-clamp-2">{task.description}</p>
                              </div>
                              <span className={`bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-medium flex-shrink-0`}>
                                {task.status.replace('_', ' ')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-700">
                              <div className="flex items-center space-x-4">
                                <div>
                                  Priority: <span className="text-gray-300 capitalize font-medium">{task.priority}</span>
                                </div>
                                <div>
                                  Created: {new Date(task.created_at).toLocaleDateString()}
                                </div>
                              </div>
                              {task.external_id && (
                                <div className="text-gray-400">
                                  External: {task.external_source} - {task.external_id}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-gray-400">
                        <Activity className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                        <p className="text-lg">No tasks found for this agent</p>
                        <p className="text-sm text-gray-500 mt-2">Create your first task to get started</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Brain className="h-16 w-16 text-gray-600 mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">Select an Agent</h3>
                  <p className="text-gray-500">Choose an agent from the sidebar to view details and manage tasks</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </ProtectedRoute>
  );
}
