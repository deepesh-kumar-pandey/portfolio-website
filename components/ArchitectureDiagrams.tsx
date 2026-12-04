
"use client";

import { useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

interface DiagramNodeData {
  title: string;
  subtitle: string;
  detail?: string;
  explanation: string;
  status?: "implemented" | "planned";
}

function DiagramNode({
  x,
  y,
  width,
  node,
  selected,
  onSelect,
  detailId,
}: {
  x: number;
  y: number;
  width: number;
  node: DiagramNodeData;
  selected: boolean;
  onSelect: () => void;
  detailId: string;
}) {
  const isPlanned = node.status === "planned";

  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${node.title}: ${node.subtitle}. Select for details.`}
      aria-pressed={selected}
      aria-controls={detailId}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer outline-none"
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={104}
        rx={10}
        className={`transition-colors ${
          selected
            ? "fill-surface-hover stroke-accent"
            : "fill-surface stroke-border hover:stroke-accent/60"
        } group-focus-visible:stroke-accent`}
        strokeWidth={selected ? 2.5 : 1.5}
        strokeDasharray={isPlanned ? "5 4" : undefined}
      />

      <rect
        x={x}
        y={y}
        width={4}
        height={104}
        rx={2}
        className={isPlanned ? "fill-subtle" : "fill-accent"}
        aria-hidden="true"
      />

      <text
        x={x + 15}
        y={y + 28}
        className="pointer-events-none fill-foreground"
        fontSize="13"
        fontWeight="600"
      >
        {node.title}
      </text>

      <text
        x={x + 15}
        y={y + 51}
        className="pointer-events-none fill-muted"
        fontSize="11"
      >
        {node.subtitle}
      </text>

      {node.detail && (
        <text
          x={x + 15}
          y={y + 72}
          className="pointer-events-none fill-subtle"
          fontSize="10"
        >
          {node.detail}
        </text>
      )}

      {node.status && (
        <text
          x={x + 15}
          y={y + 91}
          className={`pointer-events-none ${
            isPlanned ? "fill-subtle" : "fill-accent"
          }`}
          fontSize="9"
          fontWeight="600"
          letterSpacing="1"
        >
          {isPlanned ? "PLANNED" : "IMPLEMENTED"}
        </text>
      )}
    </g>
  );
}

function DiagramArrow({
  x1,
  x2,
  y = 137,
  markerId,
}: {
  x1: number;
  x2: number;
  y?: number;
  markerId: string;
}) {
  return (
    <path
      d={`M ${x1} ${y} L ${x2} ${y}`}
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1.8"
      strokeLinecap="round"
      markerEnd={`url(#${markerId})`}
      aria-hidden="true"
    />
  );
}

function DiagramFrame({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <figcaption className="font-mono text-xs text-muted">
          {title}
        </figcaption>

        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-subtle">
          Interactive architecture
        </span>
      </div>

      {children}

      <p className="border-t border-border px-5 py-3 text-xs leading-relaxed text-subtle">
        {description}
      </p>
    </figure>
  );
}

function ArchitectureFlow({
  nodes,
  noteTitle,
  noteDescription,
}: {
  nodes: DiagramNodeData[];
  noteTitle: string;
  noteDescription: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const reactId = useId().replace(/:/g, "");
  const markerId = `${reactId}-arrow`;
  const detailId = `${reactId}-selected-detail`;

  const selectedNode = nodes[selectedIndex];

  const viewWidth = 920;
  const nodeY = 80;
  const nodeHeight = 104;
  const sidePadding = 12;
  const gap = nodes.length === 5 ? 15 : 40;

  const nodeWidth =
    (viewWidth -
      sidePadding * 2 -
      gap * (nodes.length - 1)) /
    nodes.length;

  return (
    <>
      <div className="overflow-x-auto p-4 sm:p-6">
        <svg
          viewBox="0 0 920 280"
          className="h-auto w-full min-w-[760px]"
          role="group"
          aria-label="Interactive project architecture. Select a component to view its description."
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path
                d="M0,0 L0,6 L7,3 z"
                fill="var(--accent)"
              />
            </marker>
          </defs>

          {nodes.map((node, index) => {
            const x = sidePadding + index * (nodeWidth + gap);

            return (
              <g key={node.title}>
                <DiagramNode
                  x={x}
                  y={nodeY}
                  width={nodeWidth}
                  node={node}
                  selected={selectedIndex === index}
                  onSelect={() => setSelectedIndex(index)}
                  detailId={detailId}
                />

                {index < nodes.length - 1 && (
                  <DiagramArrow
                    x1={x + nodeWidth + 5}
                    x2={x + nodeWidth + gap - 7}
                    y={nodeY + nodeHeight / 2}
                    markerId={markerId}
                  />
                )}
              </g>
            );
          })}

          <rect
            x="12"
            y="218"
            width="896"
            height="48"
            rx="8"
            className="fill-surface stroke-border"
            aria-hidden="true"
          />

          <text
            x="460"
            y="238"
            textAnchor="middle"
            className="fill-foreground"
            fontSize="12"
            fontWeight="600"
          >
            {noteTitle}
          </text>

          <text
            x="460"
            y="255"
            textAnchor="middle"
            className="fill-muted"
            fontSize="11"
          >
            {noteDescription}
          </text>
        </svg>
      </div>

      <div
        id={detailId}
        className="mx-4 mb-4 border border-accent/30 bg-surface p-4 sm:mx-6 sm:mb-6 sm:p-5"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Selected component
            </p>

            <h4 className="mt-2 text-base font-semibold text-foreground">
              {selectedNode.title}
            </h4>
          </div>

          {selectedNode.status && (
            <span
              className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                selectedNode.status === "planned"
                  ? "border-border text-subtle"
                  : "border-accent/30 text-accent"
              }`}
            >
              {selectedNode.status}
            </span>
          )}
        </div>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
          {selectedNode.explanation}
        </p>

        <p className="mt-4 font-mono text-[10px] text-subtle">
          COMPONENT {String(selectedIndex + 1).padStart(2, "0")} /{" "}
          {String(nodes.length).padStart(2, "0")}
        </p>
      </div>
    </>
  );
}

/* --------------------------------------------------
   1. WEBHOOK ENGINE
-------------------------------------------------- */

export function WebhookArchitectureDiagram() {
  return (
    <DiagramFrame
      title="webhook-engine / processing-flow"
      description="Jobs are persisted before acknowledgement. Workers claim jobs using leases. Failed deliveries follow exponential backoff and jitter, while exhausted jobs enter the dead-letter queue."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "HTTP API",
            subtitle: "POST /webhooks",
            detail: "Validate payload",
            explanation:
              "Accepts webhook requests, validates the payload and destination URL, and uses the idempotency key to prevent duplicate job creation.",
          },
          {
            title: "SQLite WAL",
            subtitle: "Persistent jobs",
            detail: "Idempotency key",
            explanation:
              "Persists jobs using SQLite write-ahead logging. Database constraints enforce idempotency, while stored job state survives process restarts.",
          },
          {
            title: "Lease Workers",
            subtitle: "Claim due jobs",
            detail: "Recover expired leases",
            explanation:
              "Concurrent workers claim eligible jobs using time-limited leases. Expired leases allow abandoned processing jobs to be recovered.",
          },
          {
            title: "HTTP Target",
            subtitle: "Webhook delivery",
            detail: "Success or failure",
            explanation:
              "The delivery layer sends the stored payload to its destination and records the outcome so the job can be completed or scheduled for retry.",
          },
        ]}
        noteTitle="Retry policy + Dead-letter queue"
        noteDescription="Exponential backoff, jitter, and exhausted-job handling"
      />
    </DiagramFrame>
  );
}

/* --------------------------------------------------
   2. DURABLE LOG CACHE ENGINE
-------------------------------------------------- */

export function DurableLogCacheArchitectureDiagram() {
  return (
    <DiagramFrame
      title="durable-log-cache-engine / data-flow"
      description="The processing pipeline writes binary WAL records and syncs them to disk before updating the in-memory LRU index. The WAL supports recovery after a process restart."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "HTTP API",
            subtitle: "Submit / Lookup",
            detail: "Request handling",
            explanation:
              "Receives incoming log or task submissions and handles lookup requests through the engine's HTTP interface.",
          },
          {
            title: "Worker Pool",
            subtitle: "Concurrent goroutines",
            detail: "Process queued tasks",
            explanation:
              "Processes submitted work concurrently using a worker pool. Worker recovery helps the processing pipeline continue after an individual worker panic.",
          },
          {
            title: "Binary WAL",
            subtitle: "Append + fsync",
            detail: "Durable records",
            explanation:
              "Appends binary records to the write-ahead log and synchronizes them to disk. The log provides the durable source used during recovery.",
          },
          {
            title: "LRU Cache",
            subtitle: "In-memory index",
            detail: "Map + linked list",
            explanation:
              "Maintains a bounded in-memory cache using a map and doubly linked list, providing constant-time lookup and eviction.",
          },
        ]}
        noteTitle="Binary WAL frame layout"
        noteDescription="Payload length: 4 bytes | Timestamp: 8 bytes | Payload: N bytes"
      />
    </DiagramFrame>
  );
}

/* --------------------------------------------------
   3. AUTOMATION ENGINE
-------------------------------------------------- */

export function AutomationEngineArchitectureDiagram() {
  return (
    <DiagramFrame
      title="automation-engine / execution-flow"
      description="The dashboard communicates through a Node.js relay with the C++ backend. The backend coordinates workflow execution and dispatches work to task workers."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "React Dashboard",
            subtitle: "Frontend interface",
            detail: "Workflow management",
            explanation:
              "Provides the user interface for managing and interacting with automation workflows.",
          },
          {
            title: "Node.js Relay",
            subtitle: "Service communication",
            detail: "Request forwarding",
            explanation:
              "Acts as the communication layer between the React dashboard and the C++ backend, forwarding requests between the application components.",
          },
          {
            title: "C++ Backend",
            subtitle: "Workflow engine",
            detail: "Task orchestration",
            explanation:
              "Coordinates workflow execution, interprets JSON-driven definitions, and manages the lifecycle of automation tasks.",
          },
          {
            title: "Task Workers",
            subtitle: "Async execution",
            detail: "std::async / futures",
            explanation:
              "Execute individual operations asynchronously using the task abstraction and C++ concurrency facilities such as std::async and std::future.",
          },
        ]}
        noteTitle="Workflow execution"
        noteDescription="JSON workflows, signed service communication, and encrypted audit logs"
      />
    </DiagramFrame>
  );
}

/* --------------------------------------------------
   4. AGENT HARNESS
-------------------------------------------------- */

export function AgentHarnessArchitectureDiagram() {
  return (
    <DiagramFrame
      title="agent-harness / runtime-design"
      description="The diagram separates implemented integration components from planned runtime layers. Select each component to inspect its role and implementation status."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "CLI",
            subtitle: "Command interface",
            detail: "User interaction",
            status: "implemented",
            explanation:
              "Provides the command-line interface for interacting with the runtime, managing configuration, and working with available tools and sessions.",
          },
          {
            title: "Tool Registry",
            subtitle: "Dynamic tools",
            detail: "Tool registration",
            status: "implemented",
            explanation:
              "Maintains the shared registry of available tools. Native tools and discovered MCP tools can be registered and made available through a common interface.",
          },
          {
            title: "MCP Integration",
            subtitle: "MCP servers",
            detail: "Tool connectivity",
            status: "implemented",
            explanation:
              "Connects to MCP servers, discovers their available tools, and manages tool registration and server lifecycle operations.",
          },
          {
            title: "Jev Policy",
            subtitle: "Policy evaluation",
            detail: "Tool-action rules",
            status: "implemented",
            explanation:
              "Evaluates proposed tool actions using deterministic Allow, Confirm, and Deny decisions. This adds an explicit policy boundary around tool execution.",
          },
          {
            title: "Runtime Layers",
            subtitle: "Agent / Provider",
            detail: "Orchestration",
            status: "planned",
            explanation:
              "Represents the planned agent and provider orchestration layers. These are architectural goals, not claims that the complete runtime layers are already implemented.",
          },
        ]}
        noteTitle="Persistent sessions + provider-neutral design"
        noteDescription="The interactive CLI currently uses atomic file-based session persistence"
      />
    </DiagramFrame>
  );
}

/* --------------------------------------------------
   5. DEEPGUARD
-------------------------------------------------- */

export function DeepGuardArchitectureDiagram() {
  return (
    <DiagramFrame
      title="deepguard / monitoring-flow"
      description="The monitoring service collects system resource metrics and database endpoint connectivity information. Health conditions feed the alerting workflow, which records alerts and can trigger native operating-system notifications."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "System Collectors",
            subtitle: "CPU / RAM / Disk",
            detail: "Resource metrics",
            explanation:
              "Collects supported system resource metrics, including CPU, memory, and disk information through platform-specific monitoring capabilities.",
          },
          {
            title: "Health Checks",
            subtitle: "MySQL / PostgreSQL",
            detail: "Endpoint connectivity",
            explanation:
              "Checks TCP connectivity to configured MySQL and PostgreSQL endpoints. These checks establish endpoint reachability, not authenticated database health.",
          },
          {
            title: "Alert Engine",
            subtitle: "Condition handling",
            detail: "Alert generation",
            explanation:
              "Evaluates monitoring results against configured thresholds and generates alerts when monitored conditions require attention.",
          },
          {
            title: "Notifications",
            subtitle: "OS notifications",
            detail: "Alert delivery",
            explanation:
              "Surfaces generated alerts through supported operating-system notification mechanisms.",
          },
        ]}
        noteTitle="Thread-safe alert logging"
        noteDescription="Mutex-protected XOR-based log obfuscation"
      />
    </DiagramFrame>
  );
}

/* --------------------------------------------------
   6. TASK SCHEDULER
-------------------------------------------------- */

export function TaskSchedulerArchitectureDiagram() {
  return (
    <DiagramFrame
      title="task-scheduler / execution-flow"
      description="Tasks are submitted to a priority queue. Worker threads retrieve scheduled tasks and execute them using synchronization primitives to coordinate concurrent access."
    >
      <ArchitectureFlow
        nodes={[
          {
            title: "Task Submission",
            subtitle: "New tasks",
            detail: "Scheduling requests",
            explanation:
              "Accepts callable tasks and their scheduled execution times, making them available to the scheduler.",
          },
          {
            title: "Priority Queue",
            subtitle: "std::priority_queue",
            detail: "Time ordering",
            explanation:
              "Maintains tasks in scheduled-time order so the scheduler can identify which task becomes eligible to execute next.",
          },
          {
            title: "Thread Pool",
            subtitle: "Worker threads",
            detail: "Concurrent execution",
            explanation:
              "Provides worker threads that retrieve eligible tasks and execute them concurrently.",
          },
          {
            title: "Task Execution",
            subtitle: "Scheduled work",
            detail: "Task processing",
            explanation:
              "Runs the submitted callable tasks. The implementation uses C++ callable abstractions such as lambdas and std::function.",
          },
        ]}
        noteTitle="Thread synchronization"
        noteDescription="std::mutex, std::condition_variable, and std::chrono"
      />
    </DiagramFrame>
  );
}
