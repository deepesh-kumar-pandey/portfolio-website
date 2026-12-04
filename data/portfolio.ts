
export interface ProjectBenchmark {
  label: string;
  value: string;
  detail?: string;
}

export interface BenchmarkChartItem {
  label: string;
  value: number;
  displayValue: string;
  detail?: string;
}

export interface BenchmarkChartGroup {
  title: string;
  description: string;
  unit: string;
  items: BenchmarkChartItem[];
}

export interface ProjectCaseStudy {
  problem: string;
  designDecisions: {
    title: string;
    description: string;
  }[];
  failureHandling: {
    title: string;
    description: string;
  }[];
  tradeoffs: {
    title: string;
    description: string;
  }[];
}

export interface ProjectItem {
  title: string;
  description: string;
  category: string;
  status?: string;
  repoUrl: string;
  techStack: string[];
  highlights: string[];
  benchmarks?: ProjectBenchmark[];
  benchmarkCharts?: BenchmarkChartGroup[];
  benchmarkNote?: string;
  caseStudy?: ProjectCaseStudy;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const PROFILE = {
  fullName: "Deepesh Kumar Pandey",
  role: "Aspiring Backend and Systems Software Engineer",
  email: "deepesh040505@gmail.com",
  emailHref: "mailto:deepesh040505@gmail.com",
  github: "https://github.com/deepesh-kumar-pandey",
  linkedin: "https://www.linkedin.com/in/deepesh-kumar-pandey-013233288/",
  hackerrank: "https://www.hackerrank.com/profile/deepesh040505",
};

export const HERO_INTERESTS: string[] = [
  "Backend Engineering",
  "Systems Programming",
  "Go and C++",
  "Databases and Infrastructure",
  "Concurrency",
  "Reliability and Performance",
];

export const HERO_STATS = [
  { value: "Go", label: "Backend Development" },
  { value: "C++", label: "Systems Programming" },
  { value: "6", label: "Engineering Projects" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming Languages",
    skills: ["Go", "C++", "SQL", "Bash"],
  },
  {
    title: "Backend and Systems",
    skills: [
      "HTTP",
      "REST APIs",
      "Concurrency",
      "Multithreading",
      "Database Systems",
      "Persistent Storage",
    ],
  },
  {
    title: "Build Systems and Dependency Management",
    skills: ["CMake", "vcpkg"],
  },
  {
    title: "Tools and Infrastructure",
    skills: ["Git", "Docker", "Linux"],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    title: "Webhook Engine",
    category: "Backend Systems",
    description:
      "A reliable asynchronous webhook and background-job delivery engine built in Go, focused on durability, fault tolerance, and predictable job processing.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/webhook-engine",
    techStack: [
      "Go",
      "SQLite",
      "SQLite WAL",
      "HTTP",
      "Concurrent Workers",
    ],
    highlights: [
      "SQLite WAL mode with separate read and write connection pools",
      "Unique-constraint-based idempotency for duplicate request prevention",
      "Lease-based job processing with expired-lease recovery",
      "Exponential backoff with jitter for retry scheduling",
      "Dead-letter queue for jobs that exhaust their retry attempts",
      "SSRF protection for webhook destination URLs",
      "Crash recovery and persistent job state",
    ],
    benchmarks: [
      {
        label: "Optimized throughput",
        value: "14,559 jobs/s",
        detail: "50.6% improvement over the 9,668 jobs/s baseline",
      },
      {
        label: "Allocation reduction",
        value: "41.1%",
        detail: "From 1.605M to 945,320 allocations",
      },
      {
        label: "15K burst throughput",
        value: "5,314 jobs/s",
        detail: "Four workers",
      },
      {
        label: "Isolated full claim operation",
        value: "19.2× faster",
        detail: "Compared with the previous claim implementation",
      },
    ],
    benchmarkCharts: [
      {
        title: "Delivery throughput",
        description:
          "Comparison of baseline and optimized job-processing throughput.",
        unit: "Jobs per second",
        items: [
          {
            label: "Baseline",
            value: 9668,
            displayValue: "9,668 jobs/s",
          },
          {
            label: "Optimized",
            value: 14559,
            displayValue: "14,559 jobs/s",
            detail: "50.6% higher throughput",
          },
        ],
      },
      {
        title: "Memory allocation count",
        description:
          "Allocation count before and after optimization. Lower is better.",
        unit: "Allocations",
        items: [
          {
            label: "Before optimization",
            value: 1605000,
            displayValue: "1.605M",
          },
          {
            label: "After optimization",
            value: 945320,
            displayValue: "945,320",
            detail: "41.1% fewer allocations",
          },
        ],
      },
    ],
    benchmarkNote:
      "Local benchmarks on AMD Ryzen 5 5600H, Linux amd64. Refer to the repository README for benchmark methodology and measurements.",

    caseStudy: {
      problem:
        "Webhook delivery cannot depend on a client keeping an HTTP request open while an external service processes an event. Destination failures, worker interruptions, duplicate submissions, and transient network errors can cause lost or repeated deliveries. The engine addresses these problems through persistent job storage and asynchronous processing.",

      designDecisions: [
        {
          title: "Persistent storage with SQLite WAL",
          description:
            "Jobs are persisted before the API acknowledges ingestion. SQLite WAL mode, separate read and write connection pools, and database indexes support concurrent access and efficient job processing.",
        },
        {
          title: "Database-enforced idempotency",
          description:
            "A unique constraint on the idempotency key prevents duplicate job creation. The ingestion path uses the database constraint instead of performing an unnecessary preliminary lookup.",
        },
        {
          title: "Lease-based worker coordination",
          description:
            "Workers claim eligible jobs using time-limited leases. This provides a way to identify and recover jobs whose processing ownership has expired.",
        },
        {
          title: "Controlled retry scheduling",
          description:
            "Exponential backoff with jitter distributes retries over time, avoiding immediate repeated delivery attempts against failing destinations.",
        },
        {
          title: "Destination URL validation",
          description:
            "SSRF protections validate webhook destination URLs before delivery, reducing the risk of requests being directed toward unintended internal resources.",
        },
      ],

      failureHandling: [
        {
          title: "Worker interruption",
          description:
            "Expired leases make abandoned processing jobs eligible for recovery rather than leaving them permanently locked.",
        },
        {
          title: "Temporary delivery failures",
          description:
            "Failed delivery attempts are rescheduled using the retry policy, allowing transient destination or network failures to recover.",
        },
        {
          title: "Retry exhaustion",
          description:
            "Jobs that exhaust their configured attempts transition to the dead-letter state for later inspection.",
        },
        {
          title: "Duplicate submissions",
          description:
            "The unique idempotency constraint prevents repeated client submissions with the same key from creating multiple jobs.",
        },
      ],

      tradeoffs: [
        {
          title: "SQLite versus a distributed database",
          description:
            "SQLite keeps deployment simple and provides persistent storage without a separate database service. Its write-concurrency characteristics still require careful connection and transaction management.",
        },
        {
          title: "At-least-once delivery semantics",
          description:
            "A destination may receive a webhook even if the worker crashes before recording success. Recovery can cause another delivery, so receiving systems must tolerate duplicates.",
        },
        {
          title: "Lease duration",
          description:
            "Short leases improve recovery speed but can cause a still-running job to become eligible for another worker. Lease duration must account for delivery time and worker behavior.",
        },
      ],
    },
  },

  {
    title: "Durable Log Cache Engine",
    category: "Systems Engineering",
    description:
      "A persistent log ingestion and caching engine built in Go, combining durable storage, efficient in-memory caching, concurrent processing, and rate limiting.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/durable-log-cache-engine",
    techStack: [
      "Go",
      "Write-Ahead Logging",
      "LRU Cache",
      "Worker Pools",
      "Concurrency",
      "Docker",
    ],
    highlights: [
      "Binary write-ahead log frames with fsync-backed persistence",
      "Crash recovery through persistent log storage",
      "O(1) bounded LRU caching",
      "Self-healing worker pool design",
      "Token-bucket rate limiting",
      "Performance benchmarking of storage and concurrency components",
    ],
    benchmarks: [
      {
        label: "LRU cache hit",
        value: "~5.4M ops/s",
        detail: "183 ns/op",
      },
      {
        label: "WAL write and sync",
        value: "~348K ops/s",
        detail: "2.8 µs/op",
      },
      {
        label: "Concurrent rate limiter",
        value: "~5.2M ops/s",
        detail: "189 ns/op, zero allocations",
      },
    ],
    benchmarkCharts: [
      {
        title: "Component throughput",
        description:
          "Measured throughput for individual engine components. These operations represent different workloads.",
        unit: "Operations per second",
        items: [
          {
            label: "LRU cache hit",
            value: 5400000,
            displayValue: "~5.4M ops/s",
          },
          {
            label: "WAL write and sync",
            value: 348000,
            displayValue: "~348K ops/s",
          },
          {
            label: "Concurrent rate limiter",
            value: 5200000,
            displayValue: "~5.2M ops/s",
          },
        ],
      },
    ],

    caseStudy: {
      problem:
        "A log ingestion service must handle concurrent submissions while preserving data across process restarts. Keeping everything in memory makes recovery difficult, while writing every lookup directly to disk can increase read latency. This project combines a durable write-ahead log with an in-memory cache and concurrent processing pipeline.",

      designDecisions: [
        {
          title: "Binary write-ahead logging",
          description:
            "The engine records structured binary frames in an append-only WAL. Synchronizing writes to disk before acknowledging committed data prioritizes durability over write latency.",
        },
        {
          title: "Commit records containing original payloads",
          description:
            "COMMIT records store the task identifier and encoded original payload. This allows recovery to reconstruct the actual data rather than relying on placeholder records.",
        },
        {
          title: "Bounded O(1) LRU cache",
          description:
            "A map and doubly linked list provide constant-time cache lookup and eviction. The bounded cache keeps frequently accessed data in memory without allowing unbounded growth.",
        },
        {
          title: "Concurrent worker pipeline",
          description:
            "A configurable worker pool processes submitted tasks concurrently. Worker panic recovery and replacement help keep the processing pipeline operational.",
        },
        {
          title: "Token-bucket rate limiting",
          description:
            "A token-bucket limiter controls incoming workload using configurable refill and burst capacity. Excess requests are rejected with HTTP 429 responses.",
        },
      ],

      failureHandling: [
        {
          title: "Process restart",
          description:
            "On startup, the engine replays WAL records and restores committed payloads into the cache before opening the API for normal traffic.",
        },
        {
          title: "Incomplete operations",
          description:
            "Recovery distinguishes committed records from START or CRASH records, skipping incomplete or failed work.",
        },
        {
          title: "Worker panic",
          description:
            "The worker pipeline includes panic recovery and self-healing replacement to reduce the impact of an individual worker failure.",
        },
        {
          title: "Excessive incoming traffic",
          description:
            "The rate limiter sheds excess load instead of allowing unlimited work to enter the processing queue.",
        },
      ],

      tradeoffs: [
        {
          title: "Durability versus write latency",
          description:
            "Synchronous WAL writes improve persistence guarantees but introduce disk synchronization costs. The benchmark results demonstrate the cost of this durability boundary.",
        },
        {
          title: "Bounded cache versus complete in-memory history",
          description:
            "The LRU cache prioritizes frequently accessed entries, but older entries can be evicted. Cache capacity therefore affects the balance between memory usage and cache hit rate.",
        },
        {
          title: "Single-instance storage model",
          description:
            "The WAL and in-memory cache are designed around a local engine instance. Coordinating shared state across multiple independent instances would require additional storage and synchronization mechanisms.",
        },
      ],
    },
  },

  {
    title: "Automation Engine",
    category: "Systems and Automation",
    description:
      "An extensible automation orchestration system built with C++, featuring asynchronous task execution, polymorphic workers, secure service communication, and a React dashboard.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/Automation-Engine",
    techStack: [
      "C++",
      "CMake",
      "vcpkg",
      "OpenSSL",
      "React",
      "TypeScript",
      "Docker",
    ],
    highlights: [
      "Asynchronous execution using std::async and std::future",
      "Extensible polymorphic Task worker architecture",
      "JSON-driven workflow execution",
      "HMAC-SHA256 service signing",
      "AES-256-GCM encrypted audit logging",
      "React and TypeScript dashboard",
    ],
    benchmarks: [
      {
        label: "Throughput",
        value: "1,258 req/s",
        detail: "300K requests with no errors",
      },
      {
        label: "Steady-state average latency",
        value: "50.58 ms",
      },
      {
        label: "Steady-state p95 latency",
        value: "94.24 ms",
      },
      {
        label: "Steady-state p99 latency",
        value: "128.97 ms",
      },
      {
        label: "Burst average latency",
        value: "193.56 ms",
      },
      {
        label: "Burst p95 latency",
        value: "508.39 ms",
      },
    ],
    benchmarkCharts: [
      {
        title: "Steady-state latency",
        description:
          "Average, p95 and p99 request latency under steady-state load. Lower is better.",
        unit: "Milliseconds",
        items: [
          {
            label: "Average",
            value: 50.58,
            displayValue: "50.58 ms",
          },
          {
            label: "p95",
            value: 94.24,
            displayValue: "94.24 ms",
          },
          {
            label: "p99",
            value: 128.97,
            displayValue: "128.97 ms",
          },
        ],
      },
      {
        title: "Burst latency",
        description:
          "Average and p95 latency during burst load. Lower is better.",
        unit: "Milliseconds",
        items: [
          {
            label: "Average",
            value: 193.56,
            displayValue: "193.56 ms",
          },
          {
            label: "p95",
            value: 508.39,
            displayValue: "508.39 ms",
          },
        ],
      },
    ],

    caseStudy: {
      problem:
        "Manual operational workflows often involve repetitive actions across applications, services, and infrastructure. These actions need a consistent execution model, configurable workflows, and visibility into task outcomes. The Automation Engine provides a JSON-driven orchestration system with asynchronous C++ workers and a dashboard.",

      designDecisions: [
        {
          title: "Polymorphic task architecture",
          description:
            "An abstract Task interface allows different operations to be implemented as independent workers. This separates workflow orchestration from the implementation of individual capabilities.",
        },
        {
          title: "Asynchronous execution",
          description:
            "std::async and std::future support asynchronous task execution and result handling, allowing the engine to coordinate work without making every operation synchronous.",
        },
        {
          title: "JSON-driven workflows",
          description:
            "Workflow definitions are stored as JSON, separating routine configuration from the C++ execution engine.",
        },
        {
          title: "Relay-based application architecture",
          description:
            "The React dashboard communicates through a Node.js relay service, which connects the frontend to the C++ automation backend.",
        },
        {
          title: "Authenticated service communication",
          description:
            "HMAC-SHA256 signatures protect communication between the IP-blocking task and the rate-limiter service. AES-256-GCM is used for encrypted audit logs.",
        },
      ],

      failureHandling: [
        {
          title: "Task execution failures",
          description:
            "The task lifecycle distinguishes Pending, Running, Completed, and Failed states, making task outcomes explicit.",
        },
        {
          title: "Invalid or malicious network input",
          description:
            "The threat analyzer inspects incoming TCP requests for SQL injection patterns and blocks identified malicious IP addresses.",
        },
        {
          title: "Service communication",
          description:
            "The BlockIPTask uses signed requests when communicating with the rate-limiter service, allowing the receiving service to verify request authenticity.",
        },
        {
          title: "Audit log confidentiality",
          description:
            "Audit records are encrypted using AES-256-GCM before being written to disk, and the LogViewer utility supports reading the encrypted records.",
        },
      ],

      tradeoffs: [
        {
          title: "Flexible shell execution",
          description:
            "ShellTask enables powerful automation by executing shell commands, but it also introduces security risks. Workflow definitions and execution permissions must be controlled carefully.",
        },
        {
          title: "Multiple service dependencies",
          description:
            "The frontend, Node.js relay, C++ backend, and rate-limiter service are separate components. This provides modularity but adds deployment and communication complexity.",
        },
        {
          title: "External rate-limiter dependency",
          description:
            "The BlockIPTask communicates with a separate rate-limiter service. Its availability and response behavior affect the completion of that operation.",
        },
      ],
    },
  },

  {
    title: "Agent Harness",
    category: "Agent Infrastructure",
    status: "Under Active Development",
    description:
      "A provider-neutral agent runtime and CLI built in Go, exploring agent orchestration, dynamic tool registration, MCP integration, policy-based tool execution, and persistent sessions.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/Agent-harness",
    techStack: [
      "Go",
      "Ollama",
      "Model Context Protocol",
      "SQLite",
      "Agent Orchestration",
    ],
    highlights: [
      "Modular agent runtime and command-line interface",
      "Dynamic tool registration",
      "Model Context Protocol server integration",
      "Jev policy layer for deterministic tool-action evaluation",
      "Persistent session management",
      "Provider-neutral runtime architecture",
    ],

    caseStudy: {
      problem:
        "Building conversational agents around different model providers becomes difficult when provider-specific APIs, tool execution, session history, and action policies are tightly coupled. Agent Harness addresses this by providing a modular Go runtime that coordinates model providers, tools, MCP servers, and persistent conversations through shared interfaces.",

      designDecisions: [
        {
          title: "Provider-neutral architecture",
          description:
            "A common Provider abstraction separates agent orchestration from model-specific request and response formats. The runtime integrates Ollama, OpenAI, Anthropic, Google Gemini, and Mistral through provider implementations.",
        },
        {
          title: "Centralized tool registry",
          description:
            "Native tools and tools discovered through MCP are adapted into a shared registry. The agent can therefore invoke different tool sources through a common execution path.",
        },
        {
          title: "Jev action-evaluation layer",
          description:
            "Tool actions pass through a deterministic evaluation layer that supports Allow, Confirm, and Deny decisions. This separates action policy from the model's proposed tool calls.",
        },
        {
          title: "MCP integration and lifecycle management",
          description:
            "The runtime supports MCP server connections, tool discovery, registration, removal, and configuration through the CLI.",
        },
        {
          title: "Persistent session architecture",
          description:
            "Session storage is abstracted across in-memory, file-based, and database-backed implementations. The interactive CLI currently uses atomic file-based session persistence.",
        },
      ],

      failureHandling: [
        {
          title: "Restricted tool actions",
          description:
            "The Jev evaluator can allow, request confirmation for, or deny proposed actions. Shell actions have a confirmation policy to prevent unrestricted execution.",
        },
        {
          title: "Provider differences",
          description:
            "Provider-specific request and response formats are isolated behind the common interface, reducing the impact of provider differences on the orchestration layer.",
        },
        {
          title: "Session persistence",
          description:
            "Atomic file-based persistence protects the CLI's stored conversation history against partially written session files.",
        },
        {
          title: "MCP lifecycle changes",
          description:
            "MCP server registration and removal are managed through the runtime and CLI, allowing tool availability to change without redesigning the agent's native tool interface.",
        },
      ],

      tradeoffs: [
        {
          title: "Provider abstraction versus provider-specific features",
          description:
            "A shared provider interface makes integrations interchangeable at the orchestration level, but provider-specific capabilities and behavior still need individual handling.",
        },
        {
          title: "Local-first versus cloud providers",
          description:
            "Ollama enables local model execution, while cloud providers require credentials and external connectivity. The runtime supports both, but their operational requirements differ.",
        },
        {
          title: "Session storage selection",
          description:
            "Multiple storage implementations provide flexibility. However, the interactive CLI currently uses file-based sessions rather than the available database-backed store.",
        },
        {
          title: "Tool flexibility versus execution safety",
          description:
            "Native and MCP tools make the runtime extensible, but tool execution introduces security boundaries that must be enforced through action evaluation and confirmation policies.",
        },
      ],
    },
  },
];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    title: "DeepGuard",
    category: "Systems Monitoring",
    description:
      "A cross-platform C++17 system-monitoring service that tracks platform-specific resource metrics, checks database endpoint connectivity, and provides alert logging and native OS notifications.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/Health-Monitoring-Service",
    techStack: [
      "C++17",
      "CMake",
      "Docker",
      "Multithreading",
      "System Monitoring",
    ],
    highlights: [
      "Platform-specific CPU load and RAM monitoring",
      "Cross-platform disk-space monitoring",
      "TCP connectivity checks for MySQL and PostgreSQL endpoints",
      "Mutex-protected XOR-based alert log obfuscation",
      "Native operating system notifications",
    ],

    caseStudy: {
      problem:
        "System administrators need visibility into resource usage and database endpoint connectivity to identify potential failures before they affect applications. DeepGuard provides a lightweight cross-platform C++ monitoring service with configurable thresholds, XOR-obfuscated alert logging, and native notifications.",

      designDecisions: [
        {
          title: "Modular monitoring architecture",
          description:
            "Configuration and monitoring responsibilities are separated into modules. Environment-based configuration allows monitoring thresholds and runtime settings to be changed without hardcoding secrets.",
        },
        {
          title: "Platform-aware system monitoring",
          description:
            "The monitoring implementation uses platform-specific capabilities: RAM tracking on Windows, CPU load average monitoring on Linux, and disk-space monitoring across both.",
        },
        {
          title: "Database endpoint connectivity checks",
          description:
            "TCP socket checks monitor the availability of configured MySQL and PostgreSQL endpoints. These checks verify endpoint connectivity rather than performing authenticated database health queries.",
        },
        {
          title: "Thread-safe alert logging",
          description:
            "Mutex-protected logging coordinates concurrent alert writes and applies XOR-based transformation before storing alert records.",
        },
        {
          title: "Native notifications",
          description:
            "The service integrates with operating-system notification mechanisms, including Windows MessageBox alerts and Linux notify-send.",
        },
      ],

      failureHandling: [
        {
          title: "Resource threshold violations",
          description:
            "Configurable thresholds allow the monitor to identify resource conditions that require attention and generate alerts.",
        },
        {
          title: "Database endpoint connectivity problems",
          description:
            "TCP connectivity checks identify when configured MySQL and PostgreSQL endpoints cannot be reached, independently of system resource monitoring.",
        },
        {
          title: "Concurrent alert writes",
          description:
            "Mutex-protected logging prevents concurrent threads from modifying the alert log at the same time.",
        },
        {
          title: "Platform-specific notification delivery",
          description:
            "Native notification mechanisms provide a platform-integrated way to surface monitoring alerts to the user.",
        },
      ],

      tradeoffs: [
        {
          title: "Platform-specific monitoring capabilities",
          description:
            "A cross-platform design provides a common monitoring service, but some metrics differ by operating system. CPU load and RAM monitoring are not identical across the supported platforms.",
        },
        {
          title: "XOR-based log transformation",
          description:
            "XOR transformation provides basic obfuscation of stored alerts, but it is not a modern cryptographic encryption scheme and should not be treated as strong protection for sensitive data.",
        },
        {
          title: "Monitoring versus remediation",
          description:
            "The service focuses on collecting health information and notifying users. Detecting an issue does not automatically mean the underlying system or database problem is repaired.",
        },
      ],
    },
  },

  {
    title: "Task Scheduler",
    category: "Systems Programming",
    description:
      "A multithreaded C++ task scheduling system using time-ordered task scheduling, thread pools, and synchronization primitives for concurrent task execution.",
    repoUrl:
      "https://github.com/deepesh-kumar-pandey/Task-Scheduler",
    techStack: [
      "C++",
      "Thread Pools",
      "Priority Queues",
      "Concurrency",
      "Synchronization",
    ],
    highlights: [
      "Scheduled-time ordering using std::priority_queue",
      "Concurrent task execution using thread pools",
      "Thread synchronization with std::mutex",
      "Worker coordination using std::condition_variable",
      "Time-based scheduling with std::chrono",
    ],

    caseStudy: {
      problem:
        "Executing delayed tasks sequentially can waste available CPU resources and make scheduling unpredictable when multiple tasks are waiting. The Task Scheduler addresses this with a priority queue ordered by scheduled execution time and a multithreaded worker pool.",

      designDecisions: [
        {
          title: "Time-ordered priority queue scheduling",
          description:
            "std::priority_queue organizes tasks according to their scheduled execution time, allowing the scheduler to identify the next task that should run.",
        },
        {
          title: "Thread pool execution",
          description:
            "A pool of worker threads processes scheduled tasks concurrently, separating task scheduling from task execution.",
        },
        {
          title: "Synchronization primitives",
          description:
            "std::mutex protects shared scheduler state, while std::condition_variable coordinates worker threads and allows them to wait for work.",
        },
        {
          title: "Flexible task definitions",
          description:
            "Lambda functions and std::function allow task behavior to be supplied as callable objects rather than requiring a separate class for every task.",
        },
        {
          title: "Time-based scheduling",
          description:
            "std::chrono provides time-related operations for calculating delays and determining when tasks become eligible for execution.",
        },
      ],

      failureHandling: [
        {
          title: "Concurrent scheduler access",
          description:
            "Mutex-based synchronization protects shared scheduling state when multiple threads interact with the task queue.",
        },
        {
          title: "Worker coordination",
          description:
            "Condition variables coordinate workers waiting for scheduled work, avoiding the need for continuous polling.",
        },
        {
          title: "Execution visibility",
          description:
            "The scheduler reports task execution and completion through its runtime output, making individual task activity observable during operation.",
        },
      ],

      tradeoffs: [
        {
          title: "In-memory scheduling",
          description:
            "The priority queue provides efficient runtime scheduling, but the documented implementation does not establish durable task persistence across process restarts.",
        },
        {
          title: "Time-based queue ordering",
          description:
            "The queue efficiently identifies the next scheduled task, but it is not a general-purpose priority system with support for arbitrary scheduling policies.",
        },
        {
          title: "Worker count and concurrency",
          description:
            "A thread pool enables concurrent execution, but the number of workers and the nature of scheduled tasks influence throughput and resource consumption.",
        },
      ],
    },
  },
];
