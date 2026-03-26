'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Brain, Plus, Search, X, Check, AlertCircle, Trash2, Code, Users, TrendingUp, Settings } from 'lucide-react';

interface Agent {
  id: number;
  name: string;
  agent_type: string;
  description: string;
  capabilities: string[];
  subscribed_at?: string;
}

interface CatalogAgent {
  id: number;
  name: string;
  agent_type: string;
  description: string;
  capabilities: string[];
}

export default function AgentManagement() {
  const { data: session } = useSession();
  const [subscribedAgents, setSubscribedAgents] = useState<Agent[]>([]);
  const [catalog, setCatalog] = useState<CatalogAgent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedCapability, setSelectedCapability] = useState('');
  const [showCatalog, setShowCatalog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const agentTypes = ['dev', 'hr', 'pm', 'marketing', 'architect'];
  const capabilities = ['code_generation', 'testing', 'deployment', 'onboarding', 'management', 'analytics'];

  // Fetch subscribed agents
  const fetchSubscribedAgents = async () => {
    if (!session?.user?.jwtToken) {
      console.log('No JWT token in session for subscribed agents:', session);
      return;
    }
    
    try {
      const url = 'http://localhost:8001/dashboard/agents';
      console.log('Fetching subscribed agents from:', url);
      console.log('JWT Token for subscribed agents:', session.user.jwtToken);

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${session.user.jwtToken}`,
          'Content-Type': 'application/json',
        },
      });

      console.log('Subscribed agents response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Subscribed agents data:', data);
        setSubscribedAgents(data.agents || []);
      } else {
        const errorData = await response.json();
        console.error('Subscribed agents error:', errorData);
      }
    } catch (error) {
      console.error('Failed to fetch subscribed agents:', error);
    }
  };

  // Fetch catalog
  const fetchCatalog = async () => {
    if (!session?.user?.jwtToken) {
      console.log('No JWT token in session:', session);
      return;
    }
    
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedType) params.append('agent_type', selectedType);
      if (selectedCapability) params.append('capability', selectedCapability);

      const url = `http://localhost:8001/dashboard/agents/catalog?${params}`;
      console.log('Fetching catalog from:', url);
      console.log('JWT Token:', session.user.jwtToken);

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${session.user.jwtToken}`,
          'Content-Type': 'application/json',
        },
      });

      console.log('Catalog response status:', response.status);
      console.log('Catalog response headers:', response.headers);

      if (response.ok) {
        const data = await response.json();
        console.log('Catalog data:', data);
        setCatalog(data.catalog || []);
      } else {
        const errorData = await response.json();
        console.error('Catalog error:', errorData);
        showMessage('error', 'Failed to load agent catalog');
      }
    } catch (error) {
      console.error('Failed to fetch catalog:', error);
      showMessage('error', 'Failed to load agent catalog');
    } finally {
      setLoading(false);
    }
  };

  // Subscribe to agent
  const subscribeToAgent = async (agent: CatalogAgent) => {
    if (!session?.user?.jwtToken) return;
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8001/dashboard/agents/subscribe', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.user.jwtToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: agent.name,
          agent_type: agent.agent_type,
        }),
      });

      const result = await response.json();
      
      if (response.ok) {
        if (result.status === 'SUCCESS') {
          showMessage('success', `Successfully subscribed to ${agent.name}`);
          await fetchSubscribedAgents();
          setShowCatalog(false);
        } else {
          showMessage('error', result.message);
        }
      } else {
        showMessage('error', result.detail || 'Failed to subscribe to agent');
      }
    } catch (error) {
      console.error('Failed to subscribe:', error);
      showMessage('error', 'Failed to subscribe to agent');
    } finally {
      setLoading(false);
    }
  };

  // Unsubscribe from agent
  const unsubscribeFromAgent = async (agentId: number) => {
    if (!session?.user?.jwtToken) return;
    
    if (!confirm('Are you sure you want to remove this agent?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8001/dashboard/agents/${agentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session.user.jwtToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        showMessage('success', 'Agent removed successfully');
        await fetchSubscribedAgents();
      } else {
        const result = await response.json();
        showMessage('error', result.detail || 'Failed to remove agent');
      }
    } catch (error) {
      console.error('Failed to unsubscribe:', error);
      showMessage('error', 'Failed to remove agent');
    } finally {
      setLoading(false);
    }
  };

  // Show message
  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  // Get icon for agent type
  const getAgentIcon = (type: string) => {
    switch (type) {
      case 'dev': return <Code className="w-5 h-5" />;
      case 'hr': return <Users className="w-5 h-5" />;
      case 'marketing': return <TrendingUp className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };

  // Get color for agent type
  const getAgentColor = (type: string) => {
    switch (type) {
      case 'dev': return 'bg-blue-500/20 text-blue-400 border-blue-600/50';
      case 'hr': return 'bg-green-500/20 text-green-400 border-green-600/50';
      case 'pm': return 'bg-purple-500/20 text-purple-400 border-purple-600/50';
      case 'marketing': return 'bg-orange-500/20 text-orange-400 border-orange-600/50';
      case 'architect': return 'bg-indigo-500/20 text-indigo-400 border-indigo-600/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-600/50';
    }
  };

  useEffect(() => {
    fetchSubscribedAgents();
  }, [session]);

  useEffect(() => {
    if (showCatalog) {
      fetchCatalog();
    }
  }, [showCatalog, searchTerm, selectedType, selectedCapability]);

  if (!session) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Please log in to manage agents</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg flex items-center gap-2 ${
          message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-600/50' : 'bg-red-500/20 text-red-400 border border-red-600/50'
        }`}>
          {message.type === 'success' ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {message.text}
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Agent Management</h2>
          <p className="text-gray-400">Manage AI agents for your organization</p>
        </div>
        <button
          onClick={() => setShowCatalog(!showCatalog)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 font-semibold shadow-lg"
        >
          {showCatalog ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showCatalog ? 'Close Catalog' : 'Add Agent'}
        </button>
      </div>

      {/* Subscribed Agents */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Your Agents</h3>
        {subscribedAgents.length === 0 ? (
          <div className="text-center py-12 bg-gray-800 rounded-lg border-2 border-dashed border-gray-600">
            <Brain className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No agents subscribed</h3>
            <p className="text-gray-400 mb-4">Get started by adding your first AI agent</p>
            <button
              onClick={() => setShowCatalog(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 font-semibold shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Add Your First Agent
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subscribedAgents.map((agent) => (
              <div key={agent.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 hover:shadow-lg transition-all duration-200">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    {getAgentIcon(agent.agent_type)}
                    <h4 className="font-semibold text-white">{agent.name}</h4>
                  </div>
                  <button
                    onClick={() => unsubscribeFromAgent(agent.id)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                    disabled={loading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-400 text-sm mb-3">{agent.description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {agent.capabilities.slice(0, 3).map((capability) => (
                    <span
                      key={capability}
                      className={`px-2 py-1 text-xs rounded-full border ${getAgentColor(agent.agent_type)}`}
                    >
                      {capability}
                    </span>
                  ))}
                  {agent.capabilities.length > 3 && (
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-700 text-gray-300">
                      +{agent.capabilities.length - 3} more
                    </span>
                  )}
                </div>
                {agent.subscribed_at && (
                  <p className="text-xs text-gray-500">
                    Subscribed {new Date(agent.subscribed_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Agent Catalog */}
      {showCatalog && (
        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4">Available Agents</h3>
          
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search agents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400"
              />
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
            >
              <option value="">All Types</option>
              {agentTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            <select
              value={selectedCapability}
              onChange={(e) => setSelectedCapability(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
            >
              <option value="">All Capabilities</option>
              {capabilities.map((capability) => (
                <option key={capability} value={capability}>
                  {capability.replace('_', ' ').charAt(0).toUpperCase() + capability.replace('_', ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Catalog Grid */}
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
            </div>
          ) : catalog.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No agents found matching your criteria
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {catalog.map((agent) => {
                const isSubscribed = subscribedAgents.some(a => a.id === agent.id);
                return (
                  <div key={agent.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 hover:shadow-lg transition-all duration-200">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        {getAgentIcon(agent.agent_type)}
                        <h4 className="font-semibold text-white">{agent.name}</h4>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full border ${getAgentColor(agent.agent_type)}`}>
                        {agent.agent_type}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{agent.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {agent.capabilities.slice(0, 2).map((capability) => (
                        <span
                          key={capability}
                          className="px-2 py-1 text-xs rounded-full bg-gray-700 text-gray-300"
                        >
                          {capability}
                        </span>
                      ))}
                      {agent.capabilities.length > 2 && (
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-700 text-gray-300">
                          +{agent.capabilities.length - 2}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => subscribeToAgent(agent)}
                      disabled={isSubscribed || loading}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                        isSubscribed
                          ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-500 hover:to-orange-600 shadow-lg'
                      }`}
                    >
                      {isSubscribed ? 'Subscribed' : 'Subscribe'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
