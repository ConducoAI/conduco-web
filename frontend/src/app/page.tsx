'use client';

/**
 * ConducoAI Homepage Component
 * 
 * This is the main landing page component that showcases the ConducoAI platform.
 * It displays information about AI agents, integrations, features, and provides
 * navigation to different sections of the site.
 * 
 * @component
 */

import { useState } from 'react';
import { Brain, Code, Users, BarChart, Building, Rocket, CheckCircle, ArrowRight, Github, GitBranch, MessageSquare, TrendingUp, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  // State for email input in the CTA section
  const [email, setEmail] = useState('');

  // Define the different AI agents available in the platform
  const agents = [
    {
      name: 'ConducoAI Dev',
      description: 'AI developer that works on tickets, creates code changes, and opens pull requests',
      icon: Code,
      capabilities: ['GitHub Integration', 'Jira Integration', 'Code Generation', 'PR Creation'],
      status: 'Available Now',
      colour: 'from-yellow-400 to-orange-500'
    },
    {
      name: 'ConducoAI HR',
      description: 'Answers employee policy questions and assists HR teams using company documentation',
      icon: Users,
      capabilities: ['Policy Analysis', 'Employee Support', 'Documentation Management'],
      status: 'Coming Soon',
      colour: 'from-blue-400 to-cyan-500'
    },
    {
      name: 'ConducoAI PM',
      description: 'Assists with project planning, timelines, and resource allocation',
      icon: BarChart,
      capabilities: ['Project Planning', 'Timeline Management', 'Resource Allocation'],
      status: 'Coming Soon',
      colour: 'from-purple-400 to-pink-500'
    },
    {
      name: 'ConducoAI Marketing',
      description: 'Generates campaigns and assets aligned with brand guidelines',
      icon: Rocket,
      capabilities: ['Campaign Generation', 'Asset Creation', 'Brand Compliance'],
      status: 'Coming Soon',
      colour: 'from-green-400 to-teal-500'
    },
    {
      name: 'ConducoAI Architect',
      description: 'Recommends technologies and architectural decisions based on codebases',
      icon: Building,
      capabilities: ['Architecture Planning', 'Technology Recommendations', 'Code Analysis'],
      status: 'Coming Soon',
      colour: 'from-red-400 to-pink-500'
    }
  ];

  // Define the integrations supported by the platform
  const integrations = [
    {
      name: 'GitHub',
      description: 'Read repositories and create pull requests',
      icon: Github,
      colour: 'text-gray-100'
    },
    {
      name: 'Jira',
      description: 'Read, interpret, and comment on tickets',
      icon: GitBranch,
      colour: 'text-blue-400'
    },
    {
      name: 'Slack',
      description: 'Natural language interface (Coming soon)',
      icon: MessageSquare,
      colour: 'text-purple-400'
    },
  ];

  // Key platform features highlighted on the homepage
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Process tasks in minutes, not hours. Scale your workforce instantly'
    },
    {
      icon: TrendingUp,
      title: 'ROI Tracking',
      description: 'Built-in analytics to measure productivity gains and cost savings'
    }
  ];

  return (
      <div className="min-h-screen bg-white text-gray-900">
        {/* Navigation Bar - Fixed header with logo and navigation links */}
        <nav style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          backgroundColor: 'white',
          borderBottom: '2px solid #e5e7eb',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          zIndex: 50
        }}>
          <div style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '80px'
          }}>
            {/* Logo and brand */}
            <div style={{display: 'flex', alignItems: 'center', gap: '32px'}}>
              <Link href="/" style={{display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none'}}>
                <img
                  src="/conducoai-logo.png"
                  alt="ConducoAI Logo"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(237, 230, 14, 0.3)'
                  }}
                />
                <span style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  background: 'linear-gradient(135deg, #EDE60E 0%, #f59e0b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                ConducoAI
              </span>
              </Link>

              {/* Navigation links */}
              <div style={{display: 'flex', alignItems: 'center', gap: '32px'}}>
                <Link href="#agents" style={{
                  colour: '#374151',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '18px'
                }}>Agents</Link>
                <Link href="#integrations" style={{
                  colour: '#374151',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '18px'
                }}>Integrations</Link>
                <Link href="#features" style={{
                  colour: '#374151',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '18px'
                }}>Features</Link>
                <Link href="#roi"
                      style={{colour: '#374151', textDecoration: 'none', fontWeight: '600', fontSize: '18px'}}>ROI</Link>
              </div>
            </div>

            {/* Right side actions */}
            <div style={{display: 'flex', alignItems: 'center', gap: '24px'}}>
              <Link href="/dashboard" style={{
                colour: '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '18px'
              }}>Dashboard</Link>
              <button style={{
                background: 'linear-gradient(135deg, #EDE60E 0%, #f59e0b 100%)',
                colour: 'black',
                padding: '12px 32px',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '16px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(237, 230, 14, 0.3)'
              }}>
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section - Main landing section with value proposition */}
        <section className="section-hero pt-40 pb-32 px-6 relative" style={{paddingTop: '120px'}}>
          <div className="container mx-auto relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="heading-hero mb-8 center-text">
              <span className="brand-text">
                AI Workforce
              </span>
                <br/>
                <span className="text-gray-900">for Your Enterprise</span>
              </h1>

              <p className="text-hero mx-auto mb-16 center-text">
                Augment your human workforce with AI-powered agents capable of performing knowledge work across multiple
                departments.
                Start with ConducoAI Dev and expand your AI workforce over time.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
                <Link href="/signup" className="btn-brand flex items-center group">
                  Create Your Organisation
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform"/>
                </Link>
                <Link href="/login" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                  Sign In
                </Link>
              </div>

              {/* Key features displayed in hero section */}
              <div className="feature-grid">
                {features.map((feature, index) => (
                    <div key={index} className="modern-card text-center">
                      <div
                          className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                        <feature.icon className="w-8 h-8 text-yellow-600"/>
                      </div>
                      <h3 className="heading-card text-gray-900">{feature.title}</h3>
                      <p className="text-card">{feature.description}</p>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Agents Section - Showcase available AI agents */}
        <section id="agents" className="pt-30 pb-40 px-10 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-24">
              <h2 className="heading-section mb-8">
                AI Agents for <span className="brand-text">Every Team</span>
              </h2>
              <p className="text-section max-w-3xl mx-auto pb-40">
                Specialised agents that understand your organisation and collaborate seamlessly to deliver measurable
                business value
              </p>
            </div>

            {/* Agent cards grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {agents.map((agent, index) => (
                  <div key={index} className="agent-card">
                    <div className="flex items-start justify-between mb-8">
                      <div
                          className={`w-20 h-20 bg-gradient-to-br ${agent.colour} rounded-2xl flex items-center justify-center shadow-xl`}>
                        <agent.icon className="w-10 h-10 text-black"/>
                      </div>
                      <span className={`status-badge ${
                          agent.status === 'Available Now'
                              ? 'status-available'
                              : 'status-coming-soon'
                      }`}>
                    {agent.status}
                  </span>
                    </div>

                    <h3 className="heading-card text-gray-900 mb-4">{agent.name}</h3>
                    <p className="text-card mb-8 leading-relaxed">{agent.description}</p>

                    {/* Agent capabilities list */}
                    <div className="space-y-4">
                      {agent.capabilities.map((capability, capIndex) => (
                          <div key={capIndex} className="flex items-center text-gray-700">
                            <CheckCircle className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0"/>
                            <span className="font-medium text-sm">{capability}</span>
                          </div>
                      ))}
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section - Display supported tool integrations */}
        <section id="integrations" className="py-32 px-6 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-24">
              <h2 className="heading-section mb-8">
                Seamless <span className="brand-text">Integration</span>
              </h2>
              <p className="text-section max-w-3xl mx-auto">
                Connects with the tools your team already uses for seamless workflow integration
              </p>
            </div>

            {/* Integration cards grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {integrations.map((integration, index) => (
                  <div key={index} className="modern-card text-center group">
                    <div
                        className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-lg border-2 border-gray-100">
                      <integration.icon className={`w-12 h-12 ${integration.colour}`}/>
                    </div>
                    <h3 className="heading-card text-gray-900 mb-4">{integration.name}</h3>
                    <p className="text-card leading-relaxed">{integration.description}</p>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section - Email capture for early access */}
        <section className="py-32 px-6 bg-gray-50">
          <div className="container mx-auto">
            <div className="cta-enhanced text-center max-w-4xl mx-auto">
              <h2 className="heading-section mb-8">
                Ready to Build Your <span className="brand-text">AI Workforce?</span>
              </h2>
              <p className="text-section mb-12">
                Start with ConducoAI Dev and expand as your needs grow. Transform your enterprise operations with
                intelligent automation.
              </p>

              {/* Email capture form */}
              <div className="max-w-md mx-auto relative z-10">
                <input
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-8 py-5 bg-white border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-500 mb-6 focus:outline-none focus:border-yellow-400 focus:bg-yellow-50 transition-all text-lg font-medium shadow-sm"
                />
                <button className="w-full btn-brand text-xl py-5 shadow-xl">
                  Get Early Access
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Brand and copyright information */}
        <footer className="py-16 px-6 bg-white border-t-2 border-gray-200">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {/* Footer logo and brand */}
              <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none' }}>
              <img
                src="/conducoai-logo.png"
                alt="ConducoAI Logo"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(237, 230, 14, 0.3)'
                }}
              />
              <span style={{
                fontSize: '24px',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #EDE60E 0%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ConducoAI
              </span>
              </Link>
            </div>
            {/* Copyright notice */}
            <div className="text-gray-600 text-lg font-medium">
              © 2026 ConducoAI. Building the future of work.
            </div>
          </div>
        </footer>
      </div>
  );
}
