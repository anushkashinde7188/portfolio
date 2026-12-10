"use client";

import { useState } from "react";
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
  { id: "orchestrator", label: "Orchestrator", role: "Routes goals & state", cx: 180, cy: 52, fill: "#E9DFF8" },
  { id: "planner", label: "Planner", role: "Decomposes tasks", cx: 70, cy: 150, fill: "#F3DDE6" },
  { id: "retriever", label: "Retriever", role: "Fetches context", cx: 180, cy: 158, fill: "#DEF0F7" },
  { id: "synthesizer", label: "Synthesizer", role: "Refines response", cx: 290, cy: 150, fill: "#E3F4DC" },
] as const;

const STACK_LAYERS = [
  { id: "frontend", title: "Frontend UI", detail: "Next.js · React · Tailwind", bg: "bg-[#E9DFF8]/80" },
  { id: "api", title: "API & Routes", detail: "TypeScript · REST / Route Handlers", bg: "bg-[#F3DDE6]/80" },
  { id: "services", title: "AI & Logic", detail: "Agents · RAG Pipelines", bg: "bg-[#DEF0F7]/85" },
  { id: "db", title: "Data Layer", detail: "Relational & Vector Storage", bg: "bg-[#E3F4DC]/80" },
] as const;

export function AIExpertise() {
  const prefersReduced = useReducedMotion();
  const [activeAgent, setActiveAgent] = useState<string>("orchestrator");
  const [activeRag, setActiveRag] = useState<number>(2);
  const [activeLayer, setActiveLayer] = useState<string>("frontend");

  const currentAgent =
    AGENT_NODES.find((node) => node.id === activeAgent) ?? AGENT_NODES[0];

  return (
    <section id="ai-expertise" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="ARCHITECTURE & SYSTEMS"
            titleLead="Where creativity meets"
            titleAccent="intelligence."
            subtitle="Interactive conceptual illustrations of the AI and full-stack patterns I work with."
          />
          <span className="inline-flex w-fit items-center rounded-full border border-white/75 bg-white/50 px-3.5 py-1.5 text-xs font-medium text-[#625D67] backdrop-blur-sm">
            Conceptual Illustrations
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 1. Multi-Agent Systems */}
          <Reveal delay={0.05}>
            <div className="glass-card flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#292929]">
                    Multi-Agent Systems
                  </h3>
                  <span className="rounded-full bg-[#E9DFF8] px-2.5 py-0.5 text-[11px] font-medium text-[#302839]">
                    Conceptual
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#625D67]">
                  Coordinated agents dividing planning, retrieval, and synthesis
                  under a shared orchestration layer.
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/75 bg-white/45 p-3">
                <svg
                  viewBox="0 0 360 205"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Conceptual Multi-Agent Systems diagram"
                >
                  {/* Connecting paths */}
                  <path
                    d="M180 72 C180 105, 80 105, 70 132"
                    fill="none"
                    stroke="#806899"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M180 72 L180 138"
                    fill="none"
                    stroke="#806899"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M180 72 C180 105, 280 105, 290 132"
                    fill="none"
                    stroke="#806899"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Subtle animated data pulse */}
                  {!prefersReduced ? (
                    <>
                      <motion.circle
                        r="3.2"
                        fill="#806899"
                        animate={{ cx: [180, 70], cy: [72, 132], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.circle
                        r="3.2"
                        fill="#AA91CE"
                        animate={{ cx: [180, 180], cy: [72, 138], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.circle
                        r="3.2"
                        fill="#806899"
                        animate={{ cx: [180, 290], cy: [72, 132], opacity: [0, 1, 0] }}
                        transition={{ duration: 2.6, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </>
                  ) : null}

                  {AGENT_NODES.map((node) => {
                    const selected = activeAgent === node.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setActiveAgent(node.id)}
                        onMouseEnter={() => setActiveAgent(node.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={node.cx - 52}
                          y={node.cy - 20}
                          width="104"
                          height="40"
                          rx="20"
                          fill={node.fill}
                          stroke={selected ? "#302839" : "#FFFFFF"}
                          strokeWidth={selected ? "1.5" : "1.2"}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 4}
                          textAnchor="middle"
                          fill="#292929"
                          fontSize="11.5"
                          fontWeight="600"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="mt-1 text-center text-xs text-[#625D67]">
                  <span className="font-medium text-[#302839]">{currentAgent.label}:</span>{" "}
                  {currentAgent.role}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 2. Retrieval-Augmented Generation */}
          <Reveal delay={0.12}>
            <div className="glass-card flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#292929]">
                    Retrieval-Augmented Generation
                  </h3>
                  <span className="rounded-full bg-[#F3DDE6] px-2.5 py-0.5 text-[11px] font-medium text-[#302839]">
                    Conceptual
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#625D67]">
                  Grounding language model generation through semantic embeddings
                  and vector similarity search.
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/75 bg-white/45 p-4">
                <div className="flex flex-col gap-2">
                  {RAG_STEPS.map((step, idx) => {
                    const isActive = activeRag === idx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveRag(idx)}
                        onMouseEnter={() => setActiveRag(idx)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-left transition-all ${
                          isActive
                            ? "border-[#806899]/40 bg-[#F3DDE6]/75 shadow-xs"
                            : "border-white/80 bg-white/55 hover:bg-white/80"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-[#302839]">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#292929]">
                            {step.label}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#625D67]">{step.note}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-center text-[11px] text-[#827986]">
                  Documents → Embeddings → Vector Search → LLM → Response
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3. Full-Stack Architecture */}
          <Reveal delay={0.18}>
            <div className="glass-card flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-playfair text-xl font-medium text-[#292929]">
                    Full-Stack Architecture
                  </h3>
                  <span className="rounded-full bg-[#DEF0F7] px-2.5 py-0.5 text-[11px] font-medium text-[#302839]">
                    Conceptual
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#625D67]">
                  Cohesive connection between responsive interfaces, type-safe
                  APIs, AI services, and data storage.
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/75 bg-white/45 p-4">
                <div className="relative space-y-2.5">
                  {STACK_LAYERS.map((layer, idx) => {
                    const isActive = activeLayer === layer.id;
                    return (
                      <div key={layer.id} className="relative">
                        <button
                          type="button"
                          onClick={() => setActiveLayer(layer.id)}
                          onMouseEnter={() => setActiveLayer(layer.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            isActive
                              ? `${layer.bg} border-[#302839]/25`
                              : "border-white/80 bg-white/60 hover:bg-white/85"
                          }`}
                        >
                          <span className="text-xs font-semibold text-[#292929]">
                            {layer.title}
                          </span>
                          <span className="text-[11px] text-[#625D67]">
                            {layer.detail}
                          </span>
                        </button>
                        {idx < STACK_LAYERS.length - 1 ? (
                          <div className="mx-auto flex h-2.5 w-px items-center justify-center bg-[#806899]/35" />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-center text-[11px] text-[#827986]">
                  Hover or select any layer to inspect the flow
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
