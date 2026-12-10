"use client";

import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const RAG_STEPS = [
  { id: "docs", label: "Documents", note: "Curated sources & chunking" },
  { id: "embed", label: "Embeddings", note: "Semantic vector encoding" },
  { id: "vector", label: "Vector Search", note: "Similarity context lookup" },
  { id: "llm", label: "LLM", note: "Grounded reasoning" },
  { id: "response", label: "Response", note: "Clear cited output" },
] as const;

const AGENT_NODES = [
  { id: "orchestrator", label: "Orchestrator", role: "Routes goals & state", cx: 180, cy: 48, fill: "#E9DFF8" },
  { id: "planner", label: "Planner", role: "Decomposes tasks", cx: 64, cy: 152, fill: "#F3DDE6" },
  { id: "retriever", label: "Retriever", role: "Fetches context", cx: 180, cy: 160, fill: "#DEF0F7" },
  { id: "synthesizer", label: "Synthesizer", role: "Refines response", cx: 296, cy: 152, fill: "#E3F4DC" },
] as const;

const STACK_LAYERS = [
  { id: "frontend", title: "Frontend UI", detail: "Next.js · React · Tailwind", bg: "bg-[#E9DFF8]/90" },
  { id: "api", title: "API & Routes", detail: "TypeScript · REST Handlers", bg: "bg-[#F3DDE6]/90" },
  { id: "services", title: "AI & Logic", detail: "Agents · RAG Pipelines", bg: "bg-[#DEF0F7]/95" },
  { id: "db", title: "Data Layer", detail: "Relational & Vector Store", bg: "bg-[#E3F4DC]/90" },
] as const;

export function AIExpertise() {
  const prefersReduced = useReducedMotion();
  const [activeAgent, setActiveAgent] = useState<string>("orchestrator");
  const [activeRag, setActiveRag] = useState<number>(2);
  const [activeLayer, setActiveLayer] = useState<string>("frontend");

  const currentAgent =
    AGENT_NODES.find((node) => node.id === activeAgent) ?? AGENT_NODES[0];

  const handleNodeKeyDown = (
    e: KeyboardEvent<SVGGElement>,
    nodeId: string
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveAgent(nodeId);
    }
  };

  return (
    <section
      id="ai-expertise"
      className="relative scroll-mt-20 py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="ARCHITECTURE & SYSTEMS"
            titleLead="Where creativity meets"
            titleAccent="intelligence."
            subtitle="Interactive conceptual illustrations of the AI and full-stack patterns I work with."
          />
          <span className="inline-flex w-fit items-center rounded-full border border-white/85 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-[#534D59]">
            Conceptual Illustrations
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {/* 1. Multi-Agent Systems */}
          <Reveal delay={0.04}>
            <div className="glass-card flex h-full flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#242129]">
                    Multi-Agent Systems
                  </h3>
                  <span className="rounded-full bg-[#E9DFF8] px-2.5 py-0.5 text-xs font-medium text-[#302839]">
                    Illustration
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#534D59]">
                  Coordinated agents dividing planning, retrieval, and synthesis
                  under a shared orchestration layer.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-white/85 bg-white/60 p-3 sm:mt-5">
                <svg
                  viewBox="0 0 360 205"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Conceptual Multi-Agent Systems diagram"
                >
                  {/* Connecting paths */}
                  <path
                    d="M180 70 C180 105, 74 105, 64 130"
                    fill="none"
                    stroke="#6B5285"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M180 70 L180 138"
                    fill="none"
                    stroke="#6B5285"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M180 70 C180 105, 286 105, 296 130"
                    fill="none"
                    stroke="#6B5285"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Subtle animated data pulse */}
                  {!prefersReduced ? (
                    <>
                      <motion.circle
                        r="3.2"
                        fill="#6B5285"
                        animate={{ cx: [180, 64], cy: [70, 130], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.circle
                        r="3.2"
                        fill="#9678BE"
                        animate={{ cx: [180, 180], cy: [70, 138], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.circle
                        r="3.2"
                        fill="#6B5285"
                        animate={{ cx: [180, 296], cy: [70, 130], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </>
                  ) : null}

                  {AGENT_NODES.map((node) => {
                    const selected = activeAgent === node.id;
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={selected}
                        aria-label={`${node.label}: ${node.role}`}
                        onClick={() => setActiveAgent(node.id)}
                        onKeyDown={(e) => handleNodeKeyDown(e, node.id)}
                        onMouseEnter={() => setActiveAgent(node.id)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={node.cx - 56}
                          y={node.cy - 21}
                          width="112"
                          height="42"
                          rx="21"
                          fill={node.fill}
                          stroke={selected ? "#302839" : "#FFFFFF"}
                          strokeWidth={selected ? "1.75" : "1.25"}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 4.5}
                          textAnchor="middle"
                          fill="#242129"
                          fontSize="13"
                          fontWeight="600"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="mt-1.5 text-center text-xs text-[#534D59]">
                  <span className="font-semibold text-[#302839]">{currentAgent.label}:</span>{" "}
                  {currentAgent.role}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 2. Retrieval-Augmented Generation */}
          <Reveal delay={0.08}>
            <div className="glass-card flex h-full flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#242129]">
                    Retrieval-Augmented Generation
                  </h3>
                  <span className="rounded-full bg-[#F3DDE6] px-2.5 py-0.5 text-xs font-medium text-[#302839]">
                    Illustration
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#534D59]">
                  Grounding language model generation through semantic embeddings
                  and vector similarity search.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-white/85 bg-white/60 p-3 sm:mt-5 sm:p-4">
                <div className="flex flex-col gap-2">
                  {RAG_STEPS.map((step, idx) => {
                    const isActive = activeRag === idx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveRag(idx)}
                        onMouseEnter={() => setActiveRag(idx)}
                        className={`flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                          isActive
                            ? "border-[#6B5285]/45 bg-[#F3DDE6]/85 shadow-xs"
                            : "border-white/85 bg-white/70 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#302839]">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#242129]">
                            {step.label}
                          </span>
                        </div>
                        <span className="text-right text-xs text-[#534D59]">{step.note}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-center text-xs font-medium text-[#5F5768]">
                  Documents → Embeddings → Vector Search → LLM → Response
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3. Full-Stack Architecture */}
          <Reveal delay={0.12}>
            <div className="glass-card flex h-full flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#242129]">
                    Full-Stack Architecture
                  </h3>
                  <span className="rounded-full bg-[#DEF0F7] px-2.5 py-0.5 text-xs font-medium text-[#302839]">
                    Illustration
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#534D59]">
                  Cohesive connection between responsive interfaces, type-safe
                  APIs, AI services, and data storage.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-white/85 bg-white/60 p-3 sm:mt-5 sm:p-4">
                <div className="relative space-y-2">
                  {STACK_LAYERS.map((layer, idx) => {
                    const isActive = activeLayer === layer.id;
                    return (
                      <div key={layer.id} className="relative">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveLayer(layer.id)}
                          onMouseEnter={() => setActiveLayer(layer.id)}
                          className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            isActive
                              ? `${layer.bg} border-[#302839]/30`
                              : "border-white/85 bg-white/75 hover:bg-white"
                          }`}
                        >
                          <span className="text-xs font-semibold text-[#242129]">
                            {layer.title}
                          </span>
                          <span className="text-right text-xs text-[#534D59]">
                            {layer.detail}
                          </span>
                        </button>
                        {idx < STACK_LAYERS.length - 1 ? (
                          <div className="mx-auto flex h-2 w-px items-center justify-center bg-[#6B5285]/40" />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-center text-xs font-medium text-[#5F5768]">
                  Select any layer to inspect the stack flow
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
