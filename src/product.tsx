import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { Logo } from './shared/rovaanta/Logo';
import { SiteFooter } from './shared/rovaanta/SiteFooter';
import { scrollToSection, type Navigate } from './shared/rovaanta/site';

interface SDKCard {
  number: number;
  title: string;
  purpose: string;
  implementation: string[];
  benefits: string[];
}

const sdkMatrix: SDKCard[] = [
  {
    number: 1,
    title: 'NVIDIA Nemotron Parse',
    purpose:
      'Layout-aware structured extraction from invoices, contracts, claims, and forms.',
    implementation: [
      'Parse documents into text, layout, table, and field structures with field-level provenance.',
      'Extract line items, totals, dates, parties, and clause spans into schema-bound records.',
      'Route low-confidence fields to human review with confidence and source-location metadata.',
    ],
    benefits: [
      'Target 85–92% straight-line extraction accuracy on common document families.',
      'Reduced manual review volume with field-level provenance for audit.',
    ],
  },
  {
    number: 2,
    title: 'NVIDIA Triton Inference Server',
    purpose:
      'Unified serving for classification, extraction, OCR, and validation models.',
    implementation: [
      'Deploy Triton on EKS with dynamic batching and per-model instance groups.',
      'Use model ensembles for classify-plus-extract-plus-validate pipelines.',
      'Expose Triton metrics for per-tenant page-latency tracking.',
    ],
    benefits: [
      'Target 4–6x throughput over per-service Python inference at peak document arrival.',
      'Consistent model rollout across document families.',
    ],
  },
  {
    number: 3,
    title: 'NVIDIA TensorRT',
    purpose:
      'Low-latency optimized inference for layout, OCR, and classification models.',
    implementation: [
      'Build TensorRT engines for L4, A10G, and A100 targets during CI.',
      'Validate precision modes against field-accuracy thresholds.',
    ],
    benefits: [
      'Target 2–3x lower inference latency versus unoptimized frameworks.',
      'Higher pages-per-second per GPU at fixed accuracy.',
    ],
  },
  {
    number: 4,
    title: 'NVIDIA NIM Microservices',
    purpose:
      'Governed deployment of extraction, embedding, and reranking microservices.',
    implementation: [
      'Deploy NIM microservices for document Q&A, clause explanation, and field normalization.',
      'Route endpoints through platform policy and guardrails.',
    ],
    benefits: [
      'Faster onboarding of approved models with consistent APIs.',
      'Reduced operational risk across tenants.',
    ],
  },
  {
    number: 5,
    title: 'NVIDIA NIM Operator',
    purpose:
      'Kubernetes-native lifecycle and scaling for NIM microservices.',
    implementation: [
      'Deploy NIM Operator on EKS for model profile rollout and autoscaling.',
      'Apply tenant and document-family isolation policies.',
    ],
    benefits: [
      'Reduced deployment effort for model versions.',
      'Predictable service levels during document surges.',
    ],
  },
  {
    number: 6,
    title: 'NVIDIA NeMo Retriever + nv-ingest',
    purpose:
      'High-throughput ingestion, embedding, and retrieval over document corpora.',
    implementation: [
      'Use nv-ingest for multi-format document ingestion and chunking.',
      'Deploy NeMo Retriever embedding and reranking for clause and field retrieval.',
    ],
    benefits: [
      'p95 retrieval latency below 150 ms over million-scale chunks.',
      'Improved grounding for clause extraction and document Q&A.',
    ],
  },
  {
    number: 7,
    title: 'NVIDIA NeMo Guardrails',
    purpose:
      'Governed behavior for document Q&A and clause interpretation.',
    implementation: [
      'Enforce retrieval grounding for clause and contract statements.',
      'Add refusal and escalation rails for legal interpretation and commitment-sensitive queries.',
      'Log rail decisions for audit and evaluation.',
    ],
    benefits: [
      'Reduced unsupported interpretation of contract language.',
      'Auditable behavior suitable for regulated document workflows.',
    ],
  },
  {
    number: 8,
    title: 'NVIDIA NeMo Evaluator',
    purpose:
      'Continuous evaluation of field-level extraction accuracy and guardrail effectiveness.',
    implementation: [
      'Build evaluation pipelines for field precision/recall, table accuracy, clause-extraction fidelity, and hallucination detection.',
      'Run regression suites on every model or schema change.',
    ],
    benefits: [
      'Quantifiable quality gates before rollout to new document families.',
      'Reduced regression risk from model or schema changes.',
    ],
  },
  {
    number: 9,
    title: 'NVIDIA NeMo Curator',
    purpose:
      'Dataset curation for document corpora and evaluation sets.',
    implementation: [
      'Deduplicate, filter, and tag documents by family, language, and quality.',
      'Apply PII scrubbing before training or evaluation use.',
    ],
    benefits: [
      'Higher-quality training and evaluation data.',
      'Reproducible benchmark construction across document families.',
    ],
  },
  {
    number: 10,
    title: 'NVIDIA RAPIDS (cuDF, cuVS)',
    purpose:
      'Accelerated extraction-feature aggregation and document-similarity search.',
    implementation: [
      'Use cuDF for high-volume extraction-result aggregation and validation analytics.',
      'Use cuVS for document and clause similarity retrieval.',
    ],
    benefits: [
      'Target 6–10x faster analytics versus CPU pandas baselines.',
      'Near-real-time duplicate and near-duplicate detection.',
    ],
  },
  {
    number: 11,
    title: 'NVIDIA KAI Scheduler',
    purpose:
      'GPU-aware scheduling across interactive review and batch processing.',
    implementation: [
      'Define priority classes for interactive review, batch intake, and model training.',
      'Apply quota and preemption policies per tenant.',
    ],
    benefits: [
      'Higher GPU utilization across mixed workloads.',
      'Predictable latency for priority document queues.',
    ],
  },
  {
    number: 12,
    title: 'NVIDIA DCGM',
    purpose:
      'GPU health and utilization observability for the processing fleet.',
    implementation: [
      'Export DCGM metrics to Prometheus and per-tenant dashboards.',
      'Correlate GPU telemetry with Triton and TensorRT performance.',
    ],
    benefits: [
      'Faster detection of degradation and capacity pressure.',
      'Improved cost attribution per page processed.',
    ],
  },
];

const hardwareSpecs = [
  {
    tier: 'G6 / L4',
    role: 'Primary extraction tier',
    detail:
      'Primary cost-efficient tier for extraction and classification inference. TensorRT-optimized layout and OCR models target high pages-per-second at low cost per page.',
  },
  {
    tier: 'G5 / A10G',
    role: 'Multi-model ensembles',
    detail:
      'Secondary tier for heavier multi-model extraction ensembles and table-structure recognition, balancing memory capacity and cost.',
  },
  {
    tier: 'P4d / A100',
    role: 'Batch & retraining',
    detail:
      'Justified for batch reprocessing, model retraining, and RAPIDS extraction analytics. cuDF pipelines target 6–10x speedup over CPU pandas baselines.',
  },
  {
    tier: 'P5 / H100',
    role: 'Training & peak inference',
    detail:
      'Reserved for large-scale model training, Nemotron Parse adaptation, and peak document-surge inference. Target 3.5–4x training speedup versus 8x A100 baselines.',
  },
];

const roadmapItems = [
  { quarter: 'Q3', text: 'Containerize Triton serving profiles for classification, extraction, OCR, and validation models.' },
  { quarter: 'Q3', text: 'Establish TensorRT engine CI for L4, A10G, and A100 targets.' },
  { quarter: 'Q3', text: 'Deploy Nemotron Parse pipelines for invoice, contract, and claims families.' },
  { quarter: 'Q3', text: 'Deploy NeMo Retriever and nv-ingest for multi-format document ingestion.' },
  { quarter: 'Q3', text: 'Migrate extraction analytics to RAPIDS cuDF and document similarity to cuVS.' },
  { quarter: 'Q3', text: 'Stand up NIM microservices and NIM Operator for extraction and Q&A endpoints.' },
  { quarter: 'Q3', text: 'Implement NeMo Guardrails for clause interpretation and escalation boundaries.' },
  { quarter: 'Q3', text: 'Build NeMo Evaluator regression suites for field-level and table accuracy.' },
  { quarter: 'Q3', text: 'Integrate DCGM observability with page-latency dashboards.' },
  { quarter: 'Q4', text: 'Apply NeMo Curator PII scrubbing and document-family tagging.' },
  { quarter: 'Q4', text: 'Benchmark Triton and TensorRT against pages-per-second SLAs.' },
  { quarter: 'Q4', text: 'Deploy KAI Scheduler priority classes for interactive review and batch intake.' },
  { quarter: 'Q4', text: 'Complete L4/A10G/A100/H100 cost-per-page benchmarking.' },
  { quarter: 'Q4', text: 'Evaluate Jetson Orin on-premise extraction for restricted-site customers.' },
  { quarter: 'Q4', text: 'Formalize NVIDIA AI Enterprise and NGC governance for production lifecycle.' },
  { quarter: 'Q4', text: 'Publish extraction accuracy, throughput, and cost report.' },
];

const coreStack = [
  { label: 'Cloud Infrastructure', value: 'AWS EKS, EC2 G6/L4, G5/A10G, P4d/A100, P5/H100, S3, MSK/Kafka, RDS/PostgreSQL, ElastiCache, CloudWatch, KMS' },
  { label: 'Intake & Connectors', value: 'Upload, email ingestion, scanner and MFP feeds, API endpoints, ERP/claims/contract-system connectors, review console' },
  { label: 'Data & Context Layer', value: 'Document store, schema registry, vector index, provenance store, tenant isolation, PII handling, audit log' },
  { label: 'Model Serving', value: 'Triton Inference Server, TensorRT, NIM microservices, NIM Operator, dynamic batching, model ensembles' },
  { label: 'Document Understanding', value: 'Nemotron Parse, NeMo Retriever, nv-ingest, OCR fallback, table-structure recognition, clause extraction' },
  { label: 'Governance & Evaluation', value: 'NeMo Guardrails, NeMo Evaluator, NeMo Curator, schema validation, field-level accuracy regression suites' },
  { label: 'Accelerated Analytics', value: 'RAPIDS cuDF, cuVS for extraction feature aggregation and document similarity' },
  { label: 'Orchestration & Observability', value: 'KAI Scheduler, Run:ai, DCGM, NGC registry' },
  { label: 'Application Services', value: 'Python, Go, TypeScript, React, gRPC/REST, event-driven workers, RBAC, SSO' },
];

const documentTickerItems = [
  { label: 'Policy documents', dotColor: 'bg-[#2563eb]' },
  { label: 'HR forms', dotColor: 'bg-[#f59e0b]' },
  { label: 'Audit reports', dotColor: 'bg-[#10b981]' },
  { label: 'Invoices', dotColor: 'bg-[#ec4899]' },
  { label: 'Contracts', dotColor: 'bg-[#2563eb]' },
  { label: 'Claim forms', dotColor: 'bg-[#f59e0b]' },
  { label: 'Bank statements', dotColor: 'bg-[#10b981]' },
  { label: 'Purchase orders', dotColor: 'bg-[#ec4899]' },
];

const stickyNotes = [
  {
    tag: '#manual_entry',
    title: 'Manual handling',
    body: 'Staff retype the same details from paper into systems.',
    bg: 'bg-[#ffffff]',
    rotate: '-rotate-2',
    translate: 'sm:translate-y-0',
  },
  {
    tag: '#unstructured',
    title: 'Information is locked in files',
    body: 'Key facts sit inside PDFs, scans and email attachments.',
    bg: 'bg-[#fef9c3]',
    rotate: 'rotate-2',
    translate: 'sm:translate-y-2',
  },
  {
    tag: '#categories',
    title: 'Inconsistent categories',
    body: 'One team says invoice, another says bill. Files go missing.',
    bg: 'bg-[#e0e7ff]',
    rotate: '-rotate-1',
    translate: 'sm:translate-y-1',
  },
  {
    tag: '#stages',
    title: 'Stages nobody can see',
    body: 'Is it new, in review or done? Nobody is sure.',
    bg: 'bg-[#fee2e2]',
    rotate: 'rotate-2',
    translate: 'sm:-translate-y-1',
  },
  {
    tag: '#verification',
    title: 'Slow verification',
    body: 'Checks wait in inboxes for days before anyone approves.',
    bg: 'bg-[#dcfce7]',
    rotate: '-rotate-2',
    translate: 'sm:translate-y-2',
  },
  {
    tag: '#visibility',
    title: 'No clear view',
    body: 'Managers cannot see volumes, delays or bottlenecks.',
    bg: 'bg-[#f8fafc]',
    rotate: 'rotate-1',
    translate: 'sm:translate-y-0',
  },
];

const headingDisplayStyle: React.CSSProperties = {
  fontFamily: '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
  fontSize: 'clamp(42px, 6.2vw, 80px)',
  fontWeight: 700,
  lineHeight: 'clamp(46px, 6vw, 76px)',
  letterSpacing: '-2.4px',
  color: '#41ab5d',
};

const subheadingStyle: React.CSSProperties = {
  fontFamily: '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
  fontWeight: 700,
  letterSpacing: '-1.1px',
  color: '#41ab5d',
};

const bodyCopyStyle: React.CSSProperties = {
  fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif',
  fontSize: '18px',
  fontWeight: 400,
  lineHeight: '29px',
  color: '#4a4c57',
};

interface SectionProps {
  id: string;
  number: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, number, title, eyebrow, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="py-24 lg:py-32 scroll-mt-24">
    <div className="mb-8">
      {eyebrow && (
        <div className="text-xs font-semibold tracking-wide text-[#e11d48] mb-2">
          {eyebrow}
        </div>
      )}
      <div className="flex items-start sm:items-center gap-3">
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-[#111111] text-white text-xs font-semibold flex-shrink-0 mt-1 sm:mt-0">
          {number}
        </span>
        <h2
          id={`${id}-heading`}
          style={subheadingStyle}
          className="text-4xl sm:text-5xl md:text-6xl leading-[1.02]"
        >
          {title}
        </h2>
      </div>
    </div>
    {children}
  </section>
);

function navigateToSection(event: React.MouseEvent<HTMLAnchorElement>, section: string) {
  event.preventDefault();
  scrollToSection(section);
}

interface PaperCardProps {
  children: React.ReactNode;
  className?: string;
}

const PaperCard: React.FC<PaperCardProps> = ({ children, className = '' }) => (
  <div
    className={`rounded-3xl bg-white border border-[#e5e5e5] p-6 sm:p-7 shadow-[0_18px_45px_rgba(17,17,17,0.06)] transition-all duration-200 hover:border-[#d4d4d8] hover:shadow-[0_22px_50px_rgba(17,17,17,0.09)] ${className}`}
  >
    {children}
  </div>
);

const RovaantaProfile: React.FC<{ onNavigate?: Navigate }> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const sectionIds = ['overview', 'stack', 'sdk', 'hardware', 'roadmap'];
    const updateActiveSection = () => {
      const probe = window.innerHeight * 0.4;
      let current = 'overview';
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= probe) current = id;
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const navLinkClass = (section: string) =>
    `relative whitespace-nowrap rounded-full px-3.5 py-2 transition-colors ${
      activeSection === section ? 'bg-[#111111] text-white' : 'hover:text-[#111111]'
    }`;

  const heroMeta = [
    ['Project', 'Rovaanta'],
    ['Domain', 'rovaanta.net'],
    ['Duplicate Flag', 'None'],
    ['Target', 'Document Processing'],
  ] as const;

  const failureModes = [
    'Template matching cannot generalize across document families.',
    'OCR-only pipelines discard layout and semantic structure.',
    'Batch processing cannot support interactive review at document-arrival latency.',
    'Generic LLM extraction without schema enforcement hallucinates field values.',
    'Disconnected evaluation cannot demonstrate field-level accuracy or audit provenance.',
  ];

  return (
    <div style={bodyCopyStyle} className="min-h-dvh bg-[#fdfdfc] antialiased selection:bg-[#ffe4e6] selection:text-[#be123c] relative overflow-x-clip">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=Figtree:wght@400;500;600;700&display=swap"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-45 bg-[size:28px_28px] bg-[radial-gradient(#d4d4d8_1px,transparent_1px)]"
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3">
          <a
            href="/"
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault();
                onNavigate('home', 'top');
              }
            }}
            className="pointer-events-auto flex items-center overflow-hidden rounded-2xl bg-white/90 backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            aria-label="Rovaanta home"
          >
            <Logo size={60} />
          </a>

          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-[#e5e5e5] bg-white/90 p-1.5 text-sm font-medium text-[#525252] backdrop-blur-md lg:flex"
          >
            <a href="#overview" onClick={(event) => navigateToSection(event, 'overview')} aria-current={activeSection === 'overview' ? 'location' : undefined} className={navLinkClass('overview')}>
              Overview
            </a>
            <a href="#stack" onClick={(event) => navigateToSection(event, 'stack')} aria-current={activeSection === 'stack' ? 'location' : undefined} className={navLinkClass('stack')}>
              Stack
            </a>
            <a href="#sdk" onClick={(event) => navigateToSection(event, 'sdk')} aria-current={activeSection === 'sdk' ? 'location' : undefined} className={navLinkClass('sdk')}>
              SDK Matrix
            </a>
            <a href="#hardware" onClick={(event) => navigateToSection(event, 'hardware')} aria-current={activeSection === 'hardware' ? 'location' : undefined} className={navLinkClass('hardware')}>
              Hardware
            </a>
            <a href="#roadmap" onClick={(event) => navigateToSection(event, 'roadmap')} aria-current={activeSection === 'roadmap' ? 'location' : undefined} className={navLinkClass('roadmap')}>
              Roadmap
            </a>
          </nav>

          <a
            href="https://app.rovaanta.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto hidden items-center gap-1.5 whitespace-nowrap rounded-2xl bg-[#ff0038] px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-transform duration-150 ease-out active:scale-[0.97] sm:flex"
          >
            Rova.Nex <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <header className="relative border-b border-[#ececec] bg-white/80">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-20 pb-16 md:pt-24 md:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#525252] border border-[#e5e5e5] bg-[#fafafa] rounded-full px-3.5 py-1 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                NVIDIA Inception Program · Technical Application Profile
              </div>

              <h1 style={headingDisplayStyle} className="mb-6">
                Intelligent Document Processing &amp; Understanding.
              </h1>

              <p style={bodyCopyStyle} className="max-w-2xl mb-8">
                Rovaanta turns heterogeneous invoices, contracts, claims, statements,
                purchase orders, forms, and correspondence into schema-bound,
                provenance-linked structured data, with fast human review for
                low-confidence fields.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="https://app.rovaanta.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#262626] text-white text-sm font-semibold px-5 py-3 shadow-[0_10px_24px_rgba(17,17,17,0.16)] transition-colors"
                >
                  <span>Explore Architecture</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#sdk"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#e5e5e5] bg-white hover:bg-[#fafafa] text-[#111111] text-sm font-semibold px-5 py-3 transition-colors"
                >
                  <span className="w-4 h-4 rounded-full bg-[#ffe4e6] text-[#e11d48] inline-flex items-center justify-center text-[10px] font-bold">
                    →
                  </span>
                  <span>View SDK Matrix</span>
                </a>
              </div>

              <p className="mt-3.5 text-xs text-[#737373]">
                Schema-bound extraction · Field-level provenance · Human-in-the-loop review
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#e5e5e5] bg-gradient-to-br from-[#f0fdf4] via-white to-[#fff1f2] p-6 sm:p-7 shadow-[0_24px_60px_rgba(17,17,17,0.08)]">
                <div className="flex items-center justify-between border-b border-[#ececec] pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                  </div>
                  <span className="text-[11px] font-mono text-[#737373]">
                    rovaanta.net · pipeline
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-white border border-[#e5e5e5] p-4 shadow-sm flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                        01 · Layout &amp; Table Parse
                      </div>
                      <div className="text-sm font-bold text-[#111111] mt-0.5">
                        Invoices, Contracts, Claims &amp; Forms
                      </div>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#dcfce7] text-[#16a34a] font-bold text-xs flex items-center justify-center">
                      ✓
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#e5e5e5] p-4 shadow-sm flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                        02 · Schema &amp; Rule Validation
                      </div>
                      <div className="text-sm font-bold text-[#111111] mt-0.5">
                        Provenance-Linked Structured Records
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#eef2ff] text-[#4338ca] text-[11px] font-semibold">
                      Verified
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#111111] text-white p-4 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-medium text-[#a3a3a3]">
                        Low-Confidence Routing
                      </div>
                      <div className="text-sm font-bold mt-0.5">
                        Fast Human Review &amp; ERP Connectors
                      </div>
                    </div>
                    <span className="text-[#4ade80] font-mono text-xs font-bold">
                      READY
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {heroMeta.map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-[#e5e5e5] bg-white px-4 py-3.5 shadow-[0_8px_24px_rgba(17,17,17,0.04)]"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                  {label}
                </dt>
                <dd className="text-sm font-bold text-[#111111] mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border-t border-b border-[#e5e5e5] bg-white py-3.5 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex items-center gap-6 overflow-x-auto no-scrollbar">
            {documentTickerItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-xs font-medium text-[#404040] whitespace-nowrap flex-shrink-0"
              >
                <span className={`w-2 h-2 rounded-full ${item.dotColor}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="relative max-w-[1320px] mx-auto px-5 sm:px-8">
        <Section id="overview" number="01" title="Executive Product & Architectural Overview" eyebrow="Architecture & Problem Statement">
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <PaperCard className="lg:col-span-5">
              <div className="text-xs font-semibold text-[#e11d48] mb-2">
                The problem
              </div>
              <h3 style={subheadingStyle} className="text-2xl sm:text-3xl leading-tight mb-4">
                Paper piles up. Details get lost.
              </h3>
              <p style={bodyCopyStyle} className="mb-6">
                Enterprises process high volumes of invoices, contracts, claims,
                statements, purchase orders, forms, and correspondence across
                heterogeneous layouts, languages, and scan qualities. Existing
                OCR and template-based extraction stacks break on layout
                variation, handwriting, multi-page tables, and embedded
                clauses, forcing manual review queues and downstream
                reconciliation errors.
              </p>

              <div className="rounded-2xl border border-[#ececec] bg-[#fafafa] p-4">
                <h4 style={subheadingStyle} className="text-lg mb-3">
                  Why Traditional Architectures Fail
                </h4>
                <ul className="space-y-2.5 text-xs text-[#525252]">
                  {failureModes.map((item) => (
                    <li key={item} className="flex gap-2.5 leading-relaxed">
                      <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e11d48] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </PaperCard>

            <div className="lg:col-span-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {stickyNotes.map((note) => (
                  <div
                    key={note.tag}
                    className={`rounded-2xl border border-[#e5e5e5] ${note.bg} p-5 shadow-[0_14px_30px_rgba(17,17,17,0.06)] ${note.rotate} ${note.translate} transition-transform duration-200 hover:rotate-0`}
                  >
                    <div className="text-[11px] font-mono text-[#737373] mb-1.5">
                      {note.tag}
                    </div>
                    <h4 style={subheadingStyle} className="text-lg mb-1.5">
                      {note.title}
                    </h4>
                    <p className="text-xs text-[#525252] leading-relaxed">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>

              <PaperCard className="border-[#bbf7d0] bg-gradient-to-br from-white via-white to-[#f0fdf4]/60">
                <h3 style={subheadingStyle} className="text-xl mb-2">
                  The Rovaanta Solution
                </h3>
                <p style={bodyCopyStyle} className="mb-5">
                  Rovaanta ingests documents from upload, email, scanner, and API
                  sources; classifies document types; extracts structured fields,
                  tables, and clauses; validates against schema and business
                  rules; routes low-confidence results to human review; and
                  produces auditable, provenance-linked output. The platform
                  exposes REST APIs, a review console, and downstream connectors
                  to ERP, claims, and contract systems.
                </p>

                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    ['Intake Layer', 'Multi-channel document arrival: upload, email, scanner/MFP, API'],
                    ['Data Plane', 'Object storage, PostgreSQL, vector index, provenance records'],
                    ['Model & Control Plane', 'Triton, TensorRT, NIM, Nemotron Parse, NeMo suite, RAPIDS, KAI, Run:ai, DCGM, NGC'],
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-3.5"
                    >
                      <h4 style={subheadingStyle} className="text-base mb-1">
                        {title}
                      </h4>
                      <div className="text-[11px] text-[#525252] leading-snug">
                        {desc}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#525252] leading-relaxed">
                  <span className="text-[#111111] font-semibold">Why accelerated computing:</span>{' '}
                  Rovaanta runs layout-aware parsing, vision and OCR inference,
                  table-structure recognition, clause retrieval, schema
                  validation, and confidence scoring on every page under
                  throughput targets measured in pages per second per GPU.
                  CPU-only pipelines cannot meet document-arrival latency or
                  cost-per-page targets at enterprise volume.
                </p>
              </PaperCard>
            </div>
          </div>
        </Section>

        <Section id="stack" number="02" title="Production Core Technical Stack" eyebrow="System Foundations">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {coreStack.map((item, idx) => (
              <PaperCard key={item.label} className="p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 style={subheadingStyle} className="text-lg">
                    {item.label}
                  </h3>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#f4f4f5] text-[#525252]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {item.value}
                </p>
              </PaperCard>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-[#fde68a] bg-[#fffbeb] p-6 shadow-[0_12px_30px_rgba(17,17,17,0.04)]">
            <h3 style={subheadingStyle} className="text-xl mb-2">
              Current NVIDIA Integration Status
            </h3>
            <p style={bodyCopyStyle}>
              Rovaanta uses <span className="font-semibold text-[#111111]">NGC-hosted containers</span> and{' '}
              <span className="font-semibold text-[#111111]">Triton Inference Server</span> in
              validation environments, builds{' '}
              <span className="font-semibold text-[#111111]">TensorRT engines</span> for
              layout and OCR models, and applies{' '}
              <span className="font-semibold text-[#111111]">Nemotron Parse</span> in
              extraction pilots. Production integration is planned for NIM
              microservices and NIM Operator, NeMo Retriever and nv-ingest,
              NeMo Guardrails, NeMo Evaluator, NeMo Curator, KAI
              Scheduler/Run:ai, and DCGM under NVIDIA AI Enterprise governance.
            </p>
          </div>
        </Section>

        <Section id="sdk" number="03" title="NVIDIA SDK Integration Matrix (Planned Architecture)" eyebrow="Accelerated AI Stack">
          <div className="grid gap-5 md:grid-cols-2">
            {sdkMatrix.map((sdk) => (
              <PaperCard key={sdk.number} className="p-6">
                <div className="flex items-start justify-between gap-3 mb-4 pb-3.5 border-b border-[#f0f0f0]">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                      {sdk.number}
                    </span>
                    <div>
                      <h3 style={subheadingStyle} className="text-xl leading-snug">
                        {sdk.title}
                      </h3>
                      <p className="text-xs text-[#525252] mt-1 leading-relaxed">
                        {sdk.purpose}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <h4 style={subheadingStyle} className="text-sm mb-1.5">
                      Planned Implementation
                    </h4>
                    <ul className="space-y-1.5">
                      {sdk.implementation.map((item) => (
                        <li key={item} className="text-xs text-[#525252] flex gap-2 leading-relaxed">
                          <span aria-hidden="true" className="text-[#e11d48] font-bold">›</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={subheadingStyle} className="text-sm mb-1.5">
                      Expected Benefits
                    </h4>
                    <ul className="space-y-1.5">
                      {sdk.benefits.map((benefit) => (
                        <li key={benefit} className="text-xs text-[#262626] flex gap-2 leading-relaxed">
                          <span aria-hidden="true" className="text-[#16a34a] font-bold">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </PaperCard>
            ))}
          </div>
        </Section>

        <Section id="hardware" number="04" title="Compute & Hardware Justification (AWS Infrastructure)" eyebrow="Cloud & Edge Targets">
          <div className="grid gap-5 md:grid-cols-2">
            {hardwareSpecs.map((hw) => (
              <PaperCard key={hw.tier} className="p-6">
                <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                  <h3 style={subheadingStyle} className="text-xl font-mono">
                    {hw.tier}
                  </h3>
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0]">
                    {hw.role}
                  </span>
                </div>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {hw.detail}
                </p>
              </PaperCard>
            ))}

            <PaperCard className="md:col-span-2 p-6">
              <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                <h3 style={subheadingStyle} className="text-xl font-mono">
                  Edge Hardware
                </h3>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#eef2ff] text-[#4338ca] border border-[#c7d2fe]">
                  Jetson Orin
                </span>
              </div>
              <p className="text-xs text-[#525252] leading-relaxed">
                Jetson Orin is relevant for on-premise scanner-adjacent
                extraction where documents cannot leave a customer site. No IGX
                or DRIVE deployment is planned for this application target.
              </p>
            </PaperCard>
          </div>

          <div className="mt-6 rounded-3xl border border-[#e5e5e5] bg-white p-6 shadow-[0_12px_30px_rgba(17,17,17,0.04)]">
            <p style={bodyCopyStyle}>
              <span className="text-[#111111] font-bold">Closing:</span>{' '}
              AWS GPU credits available through NVIDIA Inception are requested
              to offset L4/A10G/A100/H100 validation for Nemotron Parse,
              Triton, TensorRT, NIM, NeMo Retriever, NeMo Evaluator, and RAPIDS
              benchmarking.
            </p>
          </div>
        </Section>

        <Section id="roadmap" number="05" title="Advanced Technology Roadmap (Q3–Q4)" eyebrow="Delivery Milestones">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[26px] top-3 bottom-3 w-px bg-[#e5e5e5] hidden sm:block"
            />
            <ol className="space-y-3">
              {roadmapItems.map((item, idx) => (
                <li key={`${item.quarter}-${idx}`} className="flex gap-4 items-center">
                  <div className="hidden sm:flex flex-col items-center">
                    <span
                      className={`w-[54px] h-7 rounded-full flex items-center justify-center text-[11px] font-bold border ${
                        item.quarter === 'Q3'
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#fef2f2] text-[#e11d48] border-[#fecdd3]'
                      }`}
                    >
                      {item.quarter}
                    </span>
                  </div>
                  <div className="flex-1 rounded-2xl border border-[#e5e5e5] bg-white hover:border-[#d4d4d8] px-4 py-3.5 flex items-center gap-3 shadow-[0_6px_18px_rgba(17,17,17,0.03)] transition-colors">
                    <span className="sm:hidden text-[11px] font-bold bg-[#111111] text-white rounded-full px-2.5 py-0.5 flex-shrink-0">
                      {item.quarter}
                    </span>
                    <span className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                      {item.text}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

      </main>

      <SiteFooter page="product" onNavigate={onNavigate} />
    </div>
  );
};

export default RovaantaProfile;