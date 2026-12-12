import type { ArchitectureDiagramType } from '../data/projects';

interface ProjectArchitectureVisualProps {
  type: ArchitectureDiagramType;
  compact?: boolean;
}

export function ProjectArchitectureVisual({
  type,
  compact = false,
}: ProjectArchitectureVisualProps) {
  const heightClass = compact ? 'h-44' : 'h-60 sm:h-64';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0b0d13] ${heightClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.14),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(45,212,191,0.1),transparent_55%)]"
      />
      {type === 'langgraph-rag' && <LangGraphDiagram />}
      {type === 'cloudshare-s3' && <CloudShareDiagram />}
      {type === 'foodbridge-geo' && <FoodBridgeDiagram />}
      {type === 'documind-cnn' && <DocuMindDiagram />}
      {type === 'ml-comparison' && <MlComparisonDiagram />}
      {type === 'multi-agent-archive' && <MultiAgentArchiveDiagram />}
      {type === 'banking-docker' && <BankingDockerDiagram />}
    </div>
  );
}

function LangGraphDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="Autonomous Research and Analytics Agent LangGraph architecture diagram"
    >
      <defs>
        <marker id="arrow-v" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#8b5cf6" />
        </marker>
        <marker id="arrow-t" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#2dd4bf" />
        </marker>
      </defs>

      {/* Client + FastAPI */}
      <rect x="16" y="80" width="96" height="58" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="64" y="104" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">
        React + TS
      </text>
      <text x="64" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
        FastAPI Gateway
      </text>

      {/* Supervisor */}
      <rect x="148" y="76" width="112" height="66" rx="10" fill="#1d1832" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="204" y="102" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">
        LangGraph
      </text>
      <text x="204" y="119" textAnchor="middle" fill="#e4e4e7" fontSize="9.5">
        Supervisor Router
      </text>
      <text x="204" y="133" textAnchor="middle" fill="#2dd4bf" fontSize="8.5">
        Guardrails + Eval
      </text>

      {/* Branches */}
      <rect x="304" y="18" width="122" height="46" rx="8" fill="#131c24" stroke="#2dd4bf" />
      <text x="365" y="38" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Qdrant RAG
      </text>
      <text x="365" y="53" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Rewrite + Grade
      </text>

      <rect x="304" y="86" width="122" height="46" rx="8" fill="#151822" stroke="#52525b" />
      <text x="365" y="106" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Tavily Search
      </text>
      <text x="365" y="121" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Live Web Research
      </text>

      <rect x="304" y="154" width="122" height="46" rx="8" fill="#151822" stroke="#52525b" />
      <text x="365" y="174" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Python Tool
      </text>
      <text x="365" y="189" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Data Analytics
      </text>

      {/* Memory + Observability */}
      <rect x="454" y="42" width="90" height="58" rx="8" fill="#151822" stroke="#8b5cf6" strokeOpacity="0.6" />
      <text x="499" y="65" textAnchor="middle" fill="#e4e4e7" fontSize="10" fontWeight="600">
        PostgreSQL
      </text>
      <text x="499" y="81" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Checkpoints
      </text>

      <rect x="454" y="120" width="90" height="58" rx="8" fill="#151822" stroke="#2dd4bf" strokeOpacity="0.6" />
      <text x="499" y="144" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="600">
        LangSmith
      </text>
      <text x="499" y="160" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Trace + Metrics
      </text>

      {/* Arrows */}
      <line x1="112" y1="109" x2="145" y2="109" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrow-v)" />
      <path d="M260 95 L300 41" stroke="#2dd4bf" strokeWidth="1.4" fill="none" markerEnd="url(#arrow-t)" />
      <line x1="260" y1="109" x2="300" y2="109" stroke="#8b5cf6" strokeWidth="1.4" markerEnd="url(#arrow-v)" />
      <path d="M260 123 L300 177" stroke="#8b5cf6" strokeWidth="1.4" fill="none" markerEnd="url(#arrow-v)" />
      <line x1="426" y1="71" x2="450" y2="71" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="426" y1="149" x2="450" y2="149" stroke="#2dd4bf" strokeWidth="1.2" strokeDasharray="3 3" />
    </svg>
  );
}

function CloudShareDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="CloudShare AWS S3 and EC2 deployment architecture diagram"
    >
      <rect x="20" y="78" width="102" height="62" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="71" y="104" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">
        React Client
      </text>
      <text x="71" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="9">
        QR + Share Page
      </text>

      <rect x="156" y="72" width="110" height="74" rx="8" fill="#161b26" stroke="#2dd4bf" strokeWidth="1.4" />
      <text x="211" y="98" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="700">
        Nginx Proxy
      </text>
      <text x="211" y="115" textAnchor="middle" fill="#e4e4e7" fontSize="9.5">
        EC2 Instance
      </text>
      <text x="211" y="131" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        PM2 Process Mgr
      </text>

      <rect x="300" y="34" width="118" height="58" rx="8" fill="#1d1832" stroke="#8b5cf6" />
      <text x="359" y="58" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="600">
        Express + JWT
      </text>
      <text x="359" y="74" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Access / Refresh Auth
      </text>

      <rect x="300" y="124" width="118" height="58" rx="8" fill="#151822" stroke="#52525b" />
      <text x="359" y="148" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Redeem Policy
      </text>
      <text x="359" y="164" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Expiry + Download Cap
      </text>

      <rect x="448" y="76" width="94" height="66" rx="10" fill="#131c24" stroke="#2dd4bf" />
      <text x="495" y="104" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="700">
        AWS S3
      </text>
      <text x="495" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Signed URLs
      </text>

      <line x1="122" y1="109" x2="156" y2="109" stroke="#2dd4bf" strokeWidth="1.5" />
      <path d="M266 95 L300 63" stroke="#8b5cf6" strokeWidth="1.4" fill="none" />
      <path d="M266 123 L300 153" stroke="#71717a" strokeWidth="1.4" fill="none" />
      <path d="M418 63 L448 96" stroke="#2dd4bf" strokeWidth="1.4" fill="none" />
      <path d="M418 153 L448 122" stroke="#2dd4bf" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

function FoodBridgeDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="FoodBridge multi-criteria ranking and Socket.IO architecture diagram"
    >
      <rect x="20" y="36" width="110" height="52" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="75" y="59" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Food Donors
      </text>
      <text x="75" y="75" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Listings + Pickup Window
      </text>

      <rect x="20" y="130" width="110" height="52" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="75" y="153" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        NGOs / Recipients
      </text>
      <text x="75" y="169" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Ranking Preferences
      </text>

      <rect x="176" y="70" width="144" height="78" rx="10" fill="#1d1832" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="248" y="96" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">
        Ranking Engine
      </text>
      <text x="248" y="113" textAnchor="middle" fill="#e4e4e7" fontSize="9">
        Demand · Distance · Wait
      </text>
      <text x="248" y="129" textAnchor="middle" fill="#2dd4bf" fontSize="8.5">
        Quantity &amp; Pickup Match
      </text>

      <rect x="364" y="34" width="174" height="60" rx="8" fill="#131c24" stroke="#2dd4bf" />
      <text x="451" y="59" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Leaflet + GeoJSON
      </text>
      <text x="451" y="76" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Geospatial Donation Discovery
      </text>

      <rect x="364" y="124" width="174" height="60" rx="8" fill="#151822" stroke="#8b5cf6" />
      <text x="451" y="149" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="600">
        Socket.IO Real-Time
      </text>
      <text x="451" y="166" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Live Match &amp; Status Alerts
      </text>

      <path d="M130 62 L176 94" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
      <path d="M130 156 L176 124" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
      <path d="M320 96 L364 64" stroke="#2dd4bf" strokeWidth="1.5" fill="none" />
      <path d="M320 124 L364 154" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function DocuMindDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="DocuMind AI PyTorch CNN pipeline diagram"
    >
      <rect x="18" y="76" width="112" height="64" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="74" y="103" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        HF Datasets
      </text>
      <text x="74" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Resize + Tensors
      </text>

      <rect x="158" y="76" width="114" height="64" rx="8" fill="#1d1832" stroke="#8b5cf6" />
      <text x="215" y="103" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="600">
        PyTorch CNN
      </text>
      <text x="215" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Custom DataLoader
      </text>

      <rect x="300" y="76" width="116" height="64" rx="8" fill="#151822" stroke="#2dd4bf" />
      <text x="358" y="103" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Train / Val Loop
      </text>
      <text x="358" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Adam + Checkpoints
      </text>

      <rect x="444" y="54" width="98" height="108" rx="8" fill="#131c24" stroke="#52525b" />
      <text x="493" y="84" textAnchor="middle" fill="#f5f5f5" fontSize="10" fontWeight="600">
        Classes
      </text>
      <text x="493" y="106" textAnchor="middle" fill="#5eead4" fontSize="9">
        Invoice
      </text>
      <text x="493" y="124" textAnchor="middle" fill="#c4b5fd" fontSize="9">
        Sci. Paper
      </text>
      <text x="493" y="142" textAnchor="middle" fill="#e4e4e7" fontSize="9">
        Resume
      </text>

      <line x1="130" y1="108" x2="158" y2="108" stroke="#8b5cf6" strokeWidth="1.5" />
      <line x1="272" y1="108" x2="300" y2="108" stroke="#2dd4bf" strokeWidth="1.5" />
      <line x1="416" y1="108" x2="444" y2="108" stroke="#2dd4bf" strokeWidth="1.5" />
    </svg>
  );
}

function MlComparisonDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="ML Model Comparison System benchmarking pipeline diagram"
    >
      <rect x="18" y="76" width="112" height="64" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="74" y="102" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Heart Disease
      </text>
      <text x="74" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Unified Scaling
      </text>

      <rect x="160" y="34" width="184" height="150" rx="10" fill="#151822" stroke="#8b5cf6" />
      <text x="252" y="58" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="700">
        5 Classifiers (Scikit-learn)
      </text>
      <text x="252" y="82" textAnchor="middle" fill="#e4e4e7" fontSize="9.5">
        Logistic Regression · Random Forest
      </text>
      <text x="252" y="104" textAnchor="middle" fill="#e4e4e7" fontSize="9.5">
        SVM · KNN · Decision Tree
      </text>
      <text x="252" y="136" textAnchor="middle" fill="#5eead4" fontSize="9">
        Accuracy · Precision · Recall · F1
      </text>
      <text x="252" y="162" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Identical Split Evaluation
      </text>

      <rect x="378" y="72" width="162" height="74" rx="8" fill="#131c24" stroke="#2dd4bf" />
      <text x="459" y="100" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Best-Model Selector
      </text>
      <text x="459" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Matplotlib Comparison Plots
      </text>

      <line x1="130" y1="108" x2="160" y2="108" stroke="#8b5cf6" strokeWidth="1.5" />
      <line x1="344" y1="108" x2="378" y2="108" stroke="#2dd4bf" strokeWidth="1.5" />
    </svg>
  );
}

function MultiAgentArchiveDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="Multi-agent pipeline architecture diagram"
    >
      <rect x="26" y="78" width="106" height="62" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="79" y="106" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Client Query
      </text>
      <text x="79" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        React + Express
      </text>

      <rect x="172" y="72" width="180" height="74" rx="10" fill="#1d1832" stroke="#8b5cf6" />
      <text x="262" y="100" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="600">
        Agent Pipeline / Memory
      </text>
      <text x="262" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Role Specialization + Retrieval
      </text>

      <rect x="392" y="78" width="142" height="62" rx="8" fill="#131c24" stroke="#2dd4bf" />
      <text x="463" y="106" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Grounded Output
      </text>
      <text x="463" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Structured Synthesis
      </text>

      <line x1="132" y1="109" x2="172" y2="109" stroke="#8b5cf6" strokeWidth="1.5" />
      <line x1="352" y1="109" x2="392" y2="109" stroke="#2dd4bf" strokeWidth="1.5" />
    </svg>
  );
}

function BankingDockerDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-full w-full p-2"
      role="img"
      aria-label="Bank Management and Investment System architecture diagram"
    >
      <rect x="20" y="78" width="106" height="62" rx="8" fill="#151822" stroke="#3f3f46" />
      <text x="73" y="105" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        React UI
      </text>
      <text x="73" y="121" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Accounts &amp; Assets
      </text>

      <rect x="160" y="72" width="126" height="74" rx="10" fill="#1d1832" stroke="#8b5cf6" />
      <text x="223" y="99" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="600">
        Express + JWT
      </text>
      <text x="223" y="117" textAnchor="middle" fill="#e4e4e7" fontSize="9">
        Transfers &amp; Ledger
      </text>
      <text x="223" y="133" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Role Auth API
      </text>

      <rect x="320" y="42" width="110" height="58" rx="8" fill="#131c24" stroke="#2dd4bf" />
      <text x="375" y="67" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        MongoDB
      </text>
      <text x="375" y="83" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Transactions DB
      </text>

      <rect x="320" y="122" width="110" height="58" rx="8" fill="#151822" stroke="#52525b" />
      <text x="375" y="147" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">
        Portfolio Store
      </text>
      <text x="375" y="163" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Stocks &amp; Metals
      </text>

      <rect x="456" y="78" width="86" height="62" rx="8" fill="#131c24" stroke="#2dd4bf" strokeOpacity="0.7" />
      <text x="499" y="105" textAnchor="middle" fill="#5eead4" fontSize="10.5" fontWeight="600">
        Docker
      </text>
      <text x="499" y="121" textAnchor="middle" fill="#a1a1aa" fontSize="8.5">
        Containerized
      </text>

      <line x1="126" y1="109" x2="160" y2="109" stroke="#8b5cf6" strokeWidth="1.5" />
      <path d="M286 96 L320 71" stroke="#2dd4bf" strokeWidth="1.4" fill="none" />
      <path d="M286 122 L320 151" stroke="#71717a" strokeWidth="1.4" fill="none" />
      <path d="M430 71 L456 98" stroke="#2dd4bf" strokeWidth="1.2" fill="none" />
      <path d="M430 151 L456 120" stroke="#2dd4bf" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
