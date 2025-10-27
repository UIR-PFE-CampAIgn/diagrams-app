import { useState } from "react";

const UMLDiagrams = () => {
  const [activeTab, setActiveTab] = useState("architecture");

  const tabs = [
    { id: "architecture", label: "System Architecture" },
    { id: "sequence1", label: "Message Flow" },
    { id: "sequence2", label: "Campaign Flow" },
    { id: "class", label: "Class Diagram" },
    { id: "component", label: "Component Diagram" },
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            WhatsApp Lead Management System - UML Diagrams
          </h1>
          <p className="text-slate-600">
            Comprehensive system design documentation for study report
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-slate-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {activeTab === "architecture" && <ArchitectureDiagram />}
            {activeTab === "sequence1" && <MessageFlowDiagram />}
            {activeTab === "sequence2" && <CampaignFlowDiagram />}
            {activeTab === "class" && <ClassDiagram />}
            {activeTab === "component" && <ComponentDiagram />}
          </div>
        </div>
      </div>
    </div>
  );
};

const ArchitectureDiagram = () => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">
      System Architecture Diagram
    </h2>
    <p className="text-slate-600 mb-6">
      High-level overview of system components and their interactions
    </p>

    <div className="bg-slate-50 rounded-lg p-4 mb-6">
      <svg viewBox="0 0 800 600" className="w-full h-auto">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
          </marker>
        </defs>

        <rect
          x="50"
          y="50"
          width="140"
          height="80"
          fill="#25D366"
          stroke="#128C7E"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="120"
          y="85"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          Twilio
        </text>
        <text x="120" y="105" textAnchor="middle" fill="white" fontSize="12">
          WhatsApp API
        </text>

        <rect
          x="330"
          y="240"
          width="140"
          height="100"
          fill="#4A90E2"
          stroke="#2E5C8A"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="400"
          y="270"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          Gateway Service
        </text>
        <text x="400" y="290" textAnchor="middle" fill="white" fontSize="11">
          Message handling
        </text>
        <text x="400" y="308" textAnchor="middle" fill="white" fontSize="11">
          Lead management
        </text>
        <text x="400" y="326" textAnchor="middle" fill="white" fontSize="11">
          Campaign scheduler
        </text>

        <rect
          x="330"
          y="420"
          width="140"
          height="100"
          fill="#9B59B6"
          stroke="#6C3483"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="400"
          y="450"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          ML Service
        </text>
        <text x="400" y="470" textAnchor="middle" fill="white" fontSize="11">
          Intent prediction
        </text>
        <text x="400" y="488" textAnchor="middle" fill="white" fontSize="11">
          Lead scoring
        </text>
        <text x="400" y="506" textAnchor="middle" fill="white" fontSize="11">
          Chat answering
        </text>

        <rect
          x="610"
          y="240"
          width="140"
          height="100"
          fill="#47A248"
          stroke="#3B8339"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="680"
          y="270"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          MongoDB
        </text>
        <text x="680" y="290" textAnchor="middle" fill="white" fontSize="11">
          messages
        </text>
        <text x="680" y="308" textAnchor="middle" fill="white" fontSize="11">
          leads
        </text>
        <text x="680" y="326" textAnchor="middle" fill="white" fontSize="11">
          campaigns
        </text>

        <rect
          x="610"
          y="50"
          width="140"
          height="80"
          fill="#E74C3C"
          stroke="#C0392B"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="680"
          y="85"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          Web Dashboard
        </text>
        <text x="680" y="105" textAnchor="middle" fill="white" fontSize="12">
          React Frontend
        </text>

        <line
          x1="120"
          y1="130"
          x2="330"
          y2="240"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="200" y="175" fontSize="10" fill="#333">
          Webhook
        </text>

        <line
          x1="470"
          y1="290"
          x2="610"
          y2="290"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="520" y="280" fontSize="10" fill="#333">
          CRUD ops
        </text>

        <line
          x1="400"
          y1="340"
          x2="400"
          y2="420"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="410" y="380" fontSize="10" fill="#333">
          Predict
        </text>

        <line
          x1="610"
          y1="90"
          x2="470"
          y2="240"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="520" y="150" fontSize="10" fill="#333">
          REST API
        </text>

        <line
          x1="330"
          y1="270"
          x2="190"
          y2="90"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="240" y="170" fontSize="10" fill="#333">
          Send reply
        </text>

        <line
          x1="680"
          y1="130"
          x2="680"
          y2="240"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        <text x="690" y="180" fontSize="10" fill="#333">
          Query
        </text>
      </svg>
    </div>

    <div className="bg-blue-50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-800 mb-2">Key Points:</h3>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>• Twilio handles WhatsApp message ingestion and delivery</li>
        <li>
          • Gateway Service acts as the central orchestrator for all operations
        </li>
        <li>
          • ML Service provides AI-powered intent classification and lead
          scoring
        </li>
        <li>
          • MongoDB stores all persistent data (messages, leads, campaigns)
        </li>
        <li>
          • Web Dashboard allows users to manage campaigns and view analytics
        </li>
      </ul>
    </div>
  </div>
);

const MessageFlowDiagram = () => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">
      Incoming WhatsApp Message Flow
    </h2>
    <p className="text-slate-600 mb-6">
      Message receipt, intent classification, and automated response
    </p>

    <div className="bg-slate-50 rounded-lg p-4 mb-6 overflow-x-auto">
      <svg viewBox="0 0 900 650" className="w-full h-auto min-w-[800px]">
        <defs>
          <marker
            id="arrow"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
          </marker>
          <marker
            id="dasharrow"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
          </marker>
        </defs>

        <line
          x1="80"
          y1="80"
          x2="80"
          y2="600"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="250"
          y1="80"
          x2="250"
          y2="600"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="420"
          y1="80"
          x2="420"
          y2="600"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="590"
          y1="80"
          x2="590"
          y2="600"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />

        <rect
          x="30"
          y="30"
          width="100"
          height="40"
          fill="#25D366"
          stroke="#128C7E"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="80"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          Twilio
        </text>

        <rect
          x="200"
          y="30"
          width="100"
          height="40"
          fill="#4A90E2"
          stroke="#2E5C8A"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="250"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          Gateway
        </text>

        <rect
          x="370"
          y="30"
          width="100"
          height="40"
          fill="#47A248"
          stroke="#3B8339"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="420"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          MongoDB
        </text>

        <rect
          x="540"
          y="30"
          width="100"
          height="40"
          fill="#9B59B6"
          stroke="#6C3483"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="590"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          ML Service
        </text>

        <line
          x1="80"
          y1="110"
          x2="250"
          y2="110"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="165" y="100" textAnchor="middle" fontSize="10">
          1. POST /webhooks/whatsapp
        </text>

        <rect x="230" y="130" width="40" height="40" fill="#E8F4F8" />
        <text x="250" y="155" textAnchor="middle" fontSize="9">
          Validate
        </text>

        <line
          x1="250"
          y1="190"
          x2="420"
          y2="190"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="335" y="180" textAnchor="middle" fontSize="10">
          2. Store message
        </text>

        <line
          x1="420"
          y1="220"
          x2="250"
          y2="220"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow)"
        />
        <text x="335" y="210" textAnchor="middle" fontSize="9" fill="#666">
          message_id
        </text>

        <line
          x1="250"
          y1="250"
          x2="420"
          y2="250"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="335" y="240" textAnchor="middle" fontSize="10">
          3. Check/create lead
        </text>

        <line
          x1="420"
          y1="280"
          x2="250"
          y2="280"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow)"
        />
        <text x="335" y="270" textAnchor="middle" fontSize="9" fill="#666">
          lead_id
        </text>

        <line
          x1="250"
          y1="310"
          x2="590"
          y2="310"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="420" y="300" textAnchor="middle" fontSize="10">
          4. POST /api/v1/chat/answer
        </text>

        <rect x="570" y="330" width="40" height="80" fill="#F4E8F8" />
        <text x="590" y="360" textAnchor="middle" fontSize="8">
          Intent
        </text>
        <text x="590" y="375" textAnchor="middle" fontSize="8">
          Classify
        </text>
        <text x="590" y="390" textAnchor="middle" fontSize="8">
          Generate
        </text>

        <line
          x1="590"
          y1="430"
          x2="250"
          y2="430"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow)"
        />
        <text x="420" y="420" textAnchor="middle" fontSize="9" fill="#666">
          intent, response, score
        </text>

        <line
          x1="250"
          y1="470"
          x2="420"
          y2="470"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="335" y="460" textAnchor="middle" fontSize="10">
          5. Update lead
        </text>

        <line
          x1="250"
          y1="510"
          x2="80"
          y2="510"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="165" y="500" textAnchor="middle" fontSize="10">
          6. Send reply
        </text>

        <line
          x1="250"
          y1="550"
          x2="420"
          y2="550"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <text x="335" y="540" textAnchor="middle" fontSize="10">
          7. Store outbound msg
        </text>
      </svg>
    </div>

    <div className="bg-green-50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-800 mb-2">
        Implementation Notes:
      </h3>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>• Timeout: 500-800ms for ML service call with graceful fallback</li>
        <li>
          • If ML service fails, generic response is sent and message flagged
          for review
        </li>
        <li>• Lead creation is idempotent based on phone number</li>
        <li>• All operations are synchronous for simplicity</li>
        <li>• Intent and score updates happen atomically</li>
      </ul>
    </div>
  </div>
);

const CampaignFlowDiagram = () => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">
      Campaign Creation and Execution Flow
    </h2>
    <p className="text-slate-600 mb-6">
      Template creation, campaign scheduling, and message broadcasting
    </p>

    <div className="bg-slate-50 rounded-lg p-4 mb-6 overflow-x-auto">
      <svg viewBox="0 0 900 700" className="w-full h-auto min-w-[800px]">
        <defs>
          <marker
            id="arrow2"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
          </marker>
          <marker
            id="dasharrow2"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
          </marker>
        </defs>

        <line
          x1="100"
          y1="80"
          x2="100"
          y2="650"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="300"
          y1="80"
          x2="300"
          y2="650"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="500"
          y1="80"
          x2="500"
          y2="650"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <line
          x1="700"
          y1="80"
          x2="700"
          y2="650"
          stroke="#999"
          strokeWidth="1"
          strokeDasharray="5,5"
        />

        <rect
          x="50"
          y="30"
          width="100"
          height="40"
          fill="#E74C3C"
          stroke="#C0392B"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="100"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          Web UI
        </text>

        <rect
          x="250"
          y="30"
          width="100"
          height="40"
          fill="#4A90E2"
          stroke="#2E5C8A"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="300"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          Gateway
        </text>

        <rect
          x="450"
          y="30"
          width="100"
          height="40"
          fill="#47A248"
          stroke="#3B8339"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="500"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          MongoDB
        </text>

        <rect
          x="650"
          y="30"
          width="100"
          height="40"
          fill="#25D366"
          stroke="#128C7E"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="700"
          y="55"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
        >
          Twilio
        </text>

        <rect
          x="20"
          y="100"
          width="180"
          height="25"
          fill="#FFE6E6"
          stroke="#E74C3C"
          strokeWidth="1"
          rx="3"
        />
        <text
          x="110"
          y="117"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
        >
          Phase 1: Template Creation
        </text>

        <line
          x1="100"
          y1="150"
          x2="300"
          y2="150"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="200" y="140" textAnchor="middle" fontSize="10">
          1. POST /templates
        </text>

        <line
          x1="300"
          y1="180"
          x2="500"
          y2="180"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="400" y="170" textAnchor="middle" fontSize="10">
          2. Save template
        </text>

        <line
          x1="500"
          y1="210"
          x2="300"
          y2="210"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow2)"
        />
        <text x="400" y="200" textAnchor="middle" fontSize="9" fill="#666">
          template_id
        </text>

        <line
          x1="300"
          y1="240"
          x2="100"
          y2="240"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow2)"
        />
        <text x="200" y="230" textAnchor="middle" fontSize="9" fill="#666">
          201 Created
        </text>

        <rect
          x="20"
          y="270"
          width="180"
          height="25"
          fill="#E6F0FF"
          stroke="#4A90E2"
          strokeWidth="1"
          rx="3"
        />
        <text
          x="110"
          y="287"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
        >
          Phase 2: Campaign Setup
        </text>

        <line
          x1="100"
          y1="320"
          x2="300"
          y2="320"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="200" y="310" textAnchor="middle" fontSize="10">
          3. POST /campaigns
        </text>

        <line
          x1="300"
          y1="350"
          x2="500"
          y2="350"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="400" y="340" textAnchor="middle" fontSize="10">
          4. Save campaign
        </text>

        <line
          x1="500"
          y1="380"
          x2="300"
          y2="380"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow2)"
        />
        <text x="400" y="370" textAnchor="middle" fontSize="9" fill="#666">
          campaign_id
        </text>

        <rect
          x="20"
          y="410"
          width="180"
          height="25"
          fill="#E6FFE6"
          stroke="#47A248"
          strokeWidth="1"
          rx="3"
        />
        <text
          x="110"
          y="427"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
        >
          Phase 3: Cron Execution
        </text>

        <rect x="280" y="450" width="40" height="30" fill="#E8F4F8" />
        <text x="300" y="470" textAnchor="middle" fontSize="9">
          Cron
        </text>

        <line
          x1="300"
          y1="500"
          x2="500"
          y2="500"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="400" y="490" textAnchor="middle" fontSize="10">
          5. Fetch due campaigns
        </text>

        <line
          x1="500"
          y1="530"
          x2="300"
          y2="530"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow2)"
        />
        <text x="400" y="520" textAnchor="middle" fontSize="9" fill="#666">
          campaigns[]
        </text>

        <line
          x1="300"
          y1="560"
          x2="500"
          y2="560"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="400" y="550" textAnchor="middle" fontSize="10">
          6. Get filtered leads
        </text>

        <line
          x1="500"
          y1="590"
          x2="300"
          y2="590"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#dasharrow2)"
        />
        <text x="400" y="580" textAnchor="middle" fontSize="9" fill="#666">
          leads[]
        </text>

        <rect
          x="280"
          y="610"
          width="240"
          height="25"
          fill="#FFF9E6"
          stroke="#F39C12"
          strokeWidth="1"
          rx="3"
        />
        <text x="400" y="627" textAnchor="middle" fontSize="9">
          7. Loop: For each lead
        </text>

        <line
          x1="520"
          y1="622"
          x2="700"
          y2="622"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow2)"
        />
        <text x="610" y="612" textAnchor="middle" fontSize="10">
          Send message
        </text>
      </svg>
    </div>

    <div className="bg-purple-50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-800 mb-2">
        Implementation Notes:
      </h3>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>• Templates support variable substitution (name, company, etc.)</li>
        <li>
          • Campaigns can be scheduled for future execution or sent immediately
        </li>
        <li>• Cron job runs every minute to check for due campaigns</li>
        <li>
          • Lead filtering supports segment criteria (score, intent, tags)
        </li>
        <li>
          • All sent messages are logged in MongoDB for tracking and analytics
        </li>
      </ul>
    </div>
  </div>
);

const ClassDiagram = () => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">
      Class Diagram: Core Domain Models
    </h2>
    <p className="text-slate-600 mb-6">Data models and their relationships</p>

    <div className="bg-slate-50 rounded-lg p-4 mb-6 overflow-x-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-[700px]">
        <div className="bg-white border-2 border-blue-400 rounded-lg p-4">
          <div className="bg-blue-500 text-white font-bold py-2 px-3 rounded mb-2">
            Lead
          </div>
          <div className="text-sm space-y-1 mb-3 font-mono">
            <div>+ _id: ObjectId</div>
            <div>+ phoneNumber: String</div>
            <div>+ name: String</div>
            <div>+ company: String</div>
            <div>+ score: Float</div>
            <div>+ intent: String</div>
            <div>+ tags: String[]</div>
            <div>+ createdAt: Date</div>
            <div>+ updatedAt: Date</div>
          </div>
          <div className="border-t-2 border-blue-300 pt-2 text-sm font-mono">
            <div>+ updateScore()</div>
            <div>+ addTag(tag)</div>
          </div>
        </div>

        <div className="bg-white border-2 border-green-400 rounded-lg p-4">
          <div className="bg-green-500 text-white font-bold py-2 px-3 rounded mb-2">
            Message
          </div>
          <div className="text-sm space-y-1 mb-3 font-mono">
            <div>+ _id: ObjectId</div>
            <div>+ leadId: ObjectId</div>
            <div>+ campaignId: ObjectId</div>
            <div>+ content: String</div>
            <div>+ direction: Enum</div>
            <div>+ intent: String</div>
            <div>+ confidence: Float</div>
            <div>+ status: String</div>
            <div>+ twilioId: String</div>
            <div>+ timestamp: Date</div>
          </div>
          <div className="border-t-2 border-green-300 pt-2 text-sm font-mono">
            <div>+ classify()</div>
            <div>+ sendReply()</div>
          </div>
        </div>

        <div className="bg-white border-2 border-purple-400 rounded-lg p-4">
          <div className="bg-purple-500 text-white font-bold py-2 px-3 rounded mb-2">
            Template
          </div>
          <div className="text-sm space-y-1 mb-3 font-mono">
            <div>+ _id: ObjectId</div>
            <div>+ name: String</div>
            <div>+ content: String</div>
            <div>+ variables: String[]</div>
            <div>+ status: String</div>
            <div>+ createdAt: Date</div>
          </div>
          <div className="border-t-2 border-purple-300 pt-2 text-sm font-mono">
            <div>+ render(data)</div>
            <div>+ validate()</div>
          </div>
        </div>

        <div className="bg-white border-2 border-orange-400 rounded-lg p-4">
          <div className="bg-orange-500 text-white font-bold py-2 px-3 rounded mb-2">
            Campaign
          </div>
          <div className="text-sm space-y-1 mb-3 font-mono">
            <div>+ _id: ObjectId</div>
            <div>+ name: String</div>
            <div>+ templateId: ObjectId</div>
            <div>+ filters: Object</div>
            <div>+ scheduledAt: Date</div>
            <div>+ status: String</div>
            <div>+ sentCount: Number</div>
            <div>+ failedCount: Number</div>
            <div>+ createdAt: Date</div>
          </div>
          <div className="border-t-2 border-orange-300 pt-2 text-sm font-mono">
            <div>+ execute()</div>
            <div>+ getLeads()</div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-yellow-50 rounded-lg p-4 mb-4">
      <h3 className="font-semibold text-slate-800 mb-2">Relationships:</h3>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>• Lead (1) ↔ Message (*) - One lead can have many messages</li>
        <li>
          • Campaign (1) ↔ Message (*) - One campaign can send many messages
        </li>
        <li>
          • Template (1) ↔ Campaign (*) - One template can be used by many
          campaigns
        </li>
        <li>• Lead (*) ↔ Campaign (*) - Many-to-many through message logs</li>
      </ul>
    </div>

    <div className="bg-indigo-50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-800 mb-2">Key Enumerations:</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
        <div>
          <div className="font-semibold mb-1">MessageDirection:</div>
          <div>• INBOUND</div>
          <div>• OUTBOUND</div>
        </div>
        <div>
          <div className="font-semibold mb-1">CampaignStatus:</div>
          <div>• DRAFT</div>
          <div>• SCHEDULED</div>
          <div>• RUNNING</div>
          <div>• COMPLETED</div>
        </div>
        <div>
          <div className="font-semibold mb-1">MessageStatus:</div>
          <div>• PENDING</div>
          <div>• SENT</div>
          <div>• DELIVERED</div>
          <div>• FAILED</div>
        </div>
      </div>
    </div>
  </div>
);

const ComponentDiagram = () => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">
      Component Diagram
    </h2>
    <p className="text-slate-600 mb-6">
      Internal structure and dependencies of major system components
    </p>

    <div className="bg-slate-50 rounded-lg p-4 mb-6">
      <svg viewBox="0 0 1000 700" className="w-full h-auto">
        <defs>
          <marker
            id="arrow3"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
          </marker>
        </defs>

        <rect
          x="50"
          y="50"
          width="280"
          height="280"
          fill="#E8F4F8"
          stroke="#4A90E2"
          strokeWidth="3"
          rx="8"
        />
        <text
          x="190"
          y="80"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="#2E5C8A"
        >
          Gateway Service
        </text>

        <rect
          x="70"
          y="100"
          width="240"
          height="50"
          fill="#fff"
          stroke="#4A90E2"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="190"
          y="130"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Webhook Handler
        </text>

        <rect
          x="70"
          y="165"
          width="240"
          height="50"
          fill="#fff"
          stroke="#4A90E2"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="190"
          y="195"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Lead Manager
        </text>

        <rect
          x="70"
          y="230"
          width="240"
          height="50"
          fill="#fff"
          stroke="#4A90E2"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="190"
          y="260"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Campaign Scheduler
        </text>

        <rect
          x="70"
          y="295"
          width="240"
          height="50"
          fill="#fff"
          stroke="#4A90E2"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="190"
          y="325"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Message Router
        </text>

        <rect
          x="400"
          y="50"
          width="280"
          height="200"
          fill="#F4E8F8"
          stroke="#9B59B6"
          strokeWidth="3"
          rx="8"
        />
        <text
          x="540"
          y="80"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="#6C3483"
        >
          ML Service
        </text>

        <rect
          x="420"
          y="100"
          width="240"
          height="50"
          fill="#fff"
          stroke="#9B59B6"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="540"
          y="130"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Intent Classifier
        </text>

        <rect
          x="420"
          y="165"
          width="240"
          height="50"
          fill="#fff"
          stroke="#9B59B6"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="540"
          y="195"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Lead Scorer
        </text>

        <rect
          x="750"
          y="50"
          width="220"
          height="150"
          fill="#E8F8E8"
          stroke="#47A248"
          strokeWidth="3"
          rx="8"
        />
        <text
          x="860"
          y="80"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="#3B8339"
        >
          Data Layer
        </text>

        <rect
          x="770"
          y="100"
          width="180"
          height="40"
          fill="#fff"
          stroke="#47A248"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="860"
          y="125"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          MongoDB
        </text>

        <rect
          x="770"
          y="155"
          width="180"
          height="30"
          fill="#fff"
          stroke="#47A248"
          strokeWidth="2"
          rx="5"
        />
        <text x="860" y="175" textAnchor="middle" fontSize="11">
          Mongoose ODM
        </text>

        <rect
          x="400"
          y="300"
          width="280"
          height="150"
          fill="#FFE6E6"
          stroke="#E74C3C"
          strokeWidth="3"
          rx="8"
        />
        <text
          x="540"
          y="330"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="#C0392B"
        >
          External Services
        </text>

        <rect
          x="420"
          y="350"
          width="240"
          height="40"
          fill="#fff"
          stroke="#E74C3C"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="540"
          y="375"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          Twilio API Client
        </text>

        <rect
          x="420"
          y="405"
          width="240"
          height="30"
          fill="#fff"
          stroke="#E74C3C"
          strokeWidth="2"
          rx="5"
        />
        <text x="540" y="425" textAnchor="middle" fontSize="11">
          WhatsApp Messaging
        </text>

        <rect
          x="50"
          y="380"
          width="280"
          height="120"
          fill="#FFF4E8"
          stroke="#F39C12"
          strokeWidth="3"
          rx="8"
        />
        <text
          x="190"
          y="410"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill="#D68910"
        >
          Web Dashboard
        </text>

        <rect
          x="70"
          y="430"
          width="240"
          height="50"
          fill="#fff"
          stroke="#F39C12"
          strokeWidth="2"
          rx="5"
        />
        <text
          x="190"
          y="460"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
        >
          React Frontend
        </text>

        <line
          x1="330"
          y1="190"
          x2="400"
          y2="125"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow3)"
        />
        <text x="360" y="150" fontSize="10" fill="#333">
          API call
        </text>

        <line
          x1="330"
          y1="255"
          x2="750"
          y2="125"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow3)"
        />
        <text x="500" y="180" fontSize="10" fill="#333">
          Store/Query
        </text>

        <line
          x1="330"
          y1="320"
          x2="400"
          y2="370"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow3)"
        />
        <text x="360" y="340" fontSize="10" fill="#333">
          Send SMS
        </text>

        <line
          x1="330"
          y1="455"
          x2="190"
          y2="380"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow3)"
        />
        <text x="250" y="410" fontSize="10" fill="#333">
          REST API
        </text>

        <line
          x1="680"
          y1="190"
          x2="750"
          y2="140"
          stroke="#333"
          strokeWidth="2"
          markerEnd="url(#arrow3)"
        />
        <text x="710" y="160" fontSize="10" fill="#333">
          Store models
        </text>
      </svg>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="font-semibold text-slate-800 mb-2">
          Gateway Service Components:
        </h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>
            <strong>Webhook Handler:</strong> Receives incoming WhatsApp
            messages from Twilio
          </li>
          <li>
            <strong>Lead Manager:</strong> CRUD operations for lead data and
            scoring updates
          </li>
          <li>
            <strong>Campaign Scheduler:</strong> Cron-based campaign execution
            and message dispatch
          </li>
          <li>
            <strong>Message Router:</strong> Routes messages between components
            and external services
          </li>
        </ul>
      </div>

      <div className="bg-purple-50 rounded-lg p-4">
        <h3 className="font-semibold text-slate-800 mb-2">
          ML Service Components:
        </h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>
            <strong>Intent Classifier:</strong> NLP model for detecting user
            intents (pricing, support, etc.)
          </li>
          <li>
            <strong>Lead Scorer:</strong> Logistic Regression or XGBoost model
            for conversion probability
          </li>
          <li>
            <strong>API Endpoints:</strong> RESTful endpoints for predictions
            (/predict_intent, /predict_score)
          </li>
        </ul>
      </div>
    </div>

    <div className="bg-orange-50 rounded-lg p-4 mt-4">
      <h3 className="font-semibold text-slate-800 mb-2">Technology Stack:</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
        <div>
          <div className="font-semibold mb-1">Gateway Service:</div>
          <div>• Node.js / Express</div>
          <div>• Mongoose ODM</div>
          <div>• Node-cron</div>
        </div>
        <div>
          <div className="font-semibold mb-1">ML Service:</div>
          <div>• Python / Flask</div>
          <div>• Scikit-learn</div>
          <div>• XGBoost</div>
        </div>
        <div>
          <div className="font-semibold mb-1">Frontend:</div>
          <div>• React.js</div>
          <div>• Axios</div>
          <div>• TailwindCSS</div>
        </div>
      </div>
    </div>
  </div>
);

export default UMLDiagrams;
