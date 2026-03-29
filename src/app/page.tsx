'use client';

import { useState } from 'react';

const DOCUMENT_TYPES = [
  'System Requirements Specification (SRS)',
  'Software Design Document (SDD)',
  'Interface Control Document (ICD)',
  'Test Plan / QA Strategy',
  'Safety Analysis Report',
  'Compliance & Certification Document',
  'Technical Architecture Document',
];

const PROJECT_TYPES = [
  'Software System (Web/App)',
  'Embedded System / Firmware',
  'Mechanical System',
  'Electrical / Electronics System',
  'Civil / Structural Engineering',
  'Aerospace / Aviation System',
  'Industrial / Manufacturing System',
  'Network / Infrastructure System',
  'Hybrid System (Multi-discipline)',
];

export default function EngineeringSpecPage() {
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0]);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [systemOverview, setSystemOverview] = useState('');
  const [functionalRequirements, setFunctionalRequirements] = useState('');
  const [nonFunctionalRequirements, setNonFunctionalRequirements] = useState('');
  const [interfaces, setInterfaces] = useState('');
  const [complianceStandards, setComplianceStandards] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!systemOverview.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentType, projectType, systemOverview, functionalRequirements, nonFunctionalRequirements, interfaces, complianceStandards }),
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput('Error generating engineering specification. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent mb-2">
            ⚙️ Engineering Specification Document Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate comprehensive engineering specs: SRS, SDD, ICD, test plans, and compliance docs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Document Type</label>
            <select
              value={documentType}
              onChange={e => setDocumentType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Project Type</label>
            <select
              value={projectType}
              onChange={e => setProjectType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              System Overview <span className="text-red-400">*</span>
              <span className="text-gray-500 font-normal"> — Purpose, scope, high-level description</span>
            </label>
            <textarea
              value={systemOverview}
              onChange={e => setSystemOverview(e.target.value)}
              placeholder="e.g., Real-time video analytics platform for smart city traffic monitoring. System ingests 200+ camera feeds, processes via ML models, and provides traffic management dashboard. Deployed on distributed Kubernetes cluster..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Functional Requirements
            </label>
            <textarea
              value={functionalRequirements}
              onChange={e => setFunctionalRequirements(e.target.value)}
              placeholder="e.g., 1. FR-001: The system shall ingest RTSP video streams from IP cameras at up to 1080p/30fps. 2. FR-002: The system shall detect vehicles using YOLOv8 model with >95% accuracy. 3. FR-003: The system shall alert operators within 2 seconds of incident detection..."
              rows={5}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Non-Functional Requirements
            </label>
            <textarea
              value={nonFunctionalRequirements}
              onChange={e => setNonFunctionalRequirements(e.target.value)}
              placeholder="e.g., Performance: Process all feeds with <500ms latency. Availability: 99.9% uptime (4-eyes SLA). Security: TLS 1.3 encryption, SOC 2 Type II compliant. Scalability: Horizontally scalable to 1000+ cameras. Reliability: Mean time between failures > 30 days..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Interface Specifications
            </label>
            <textarea
              value={interfaces}
              onChange={e => setInterfaces(e.target.value)}
              placeholder="e.g., Camera Interface: RTSP/RTP over TCP, port 554. REST API: HTTPS on port 443, JWT auth. WebSocket: wss:// for real-time dashboard. Database: PostgreSQL 15, TimescaleDB extension. Message Queue: Kafka for event streaming..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Compliance & Standards
            </label>
            <textarea
              value={complianceStandards}
              onChange={e => setComplianceStandards(e.target.value)}
              placeholder="e.g., SOC 2 Type II, GDPR, ISO 27001, NIST Cybersecurity Framework, ONVIF camera standard, MPEG-4 video compression, FAA DO-178C for flight software (if applicable)..."
              rows={2}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !systemOverview.trim()}
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
          >
            {loading ? '🔄 Generating Specification...' : '⚙️ Generate Engineering Specification'}
          </button>
        </div>

        {output && (
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-purple-300">📐 Generated Engineering Specification</h2>
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed text-sm font-mono">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
