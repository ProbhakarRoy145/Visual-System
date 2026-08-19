export type Track = "system-design" | "ai-ml";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type LessonMeta = {
  slug: string;
  title: string;
  track: Track;
  difficulty: Difficulty;
  estimatedMinutes: number;
  concepts: string[];
  summary: string;
  status: "available" | "coming-soon";
  quiz: QuizQuestion[];
};

const SYSTEM_DESIGN_LESSONS: LessonMeta[] = [
  {
    slug: "load-balancer",
    title: "Load Balancer",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 18,
    concepts: ["Traffic distribution", "Health checks", "Horizontal scaling", "Failover"],
    summary:
      "Explore how traffic moves through a distributed system. Push the infrastructure past its limit, break a server, and restore stability.",
    status: "available",
    quiz: [
      {
        id: "lb-q1",
        prompt: "A load balancer detects that Server 2 is unhealthy. What should it do?",
        options: [
          "Keep sending traffic to Server 2",
          "Remove Server 2 from rotation",
          "Shut down all servers",
          "Disable the database",
        ],
        correctIndex: 1,
        explanation:
          "The load balancer should stop routing to unhealthy servers and reroute traffic to the remaining healthy pool.",
      },
      {
        id: "lb-q2",
        prompt: "Why does adding more servers reduce average latency under high traffic?",
        options: [
          "It increases network bandwidth automatically",
          "It spreads requests across more capacity, lowering per-server load",
          "It disables the routing algorithm",
          "It has no effect on latency",
        ],
        correctIndex: 1,
        explanation:
          "More healthy servers mean each one handles a smaller share of requests, which keeps queues and CPU usage lower.",
      },
      {
        id: "lb-q3",
        prompt: "Which routing algorithm sends each request to the server with the fewest active requests?",
        options: ["Round robin", "Random", "Least connections", "IP hashing"],
        correctIndex: 2,
        explanation:
          "Least connections routing tracks in-flight requests per server and favors the least busy one.",
      },
      {
        id: "lb-q4",
        prompt:
          "Traffic is 8,000 req/s and total healthy capacity is 3,600 req/s. What happens to the extra requests?",
        options: [
          "They are silently created into new capacity",
          "They are dropped or queued, increasing the error rate",
          "They are cached forever",
          "They are converted into health checks",
        ],
        correctIndex: 1,
        explanation:
          "When traffic exceeds total capacity, the excess requests cannot be served, which raises latency and the error rate.",
      },
    ],
  },
  {
    slug: "caching",
    title: "Caching",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 16,
    concepts: ["Cache hit/miss", "TTL", "Eviction policy", "Write-through vs write-back"],
    summary:
      "See how a cache absorbs read traffic in front of a database, and what happens when it is too small or too stale.",
    status: "available",
    quiz: [
      {
        id: "cache-q1",
        prompt: "What happens on a cache miss in the cache-aside pattern?",
        options: [
          "The request fails immediately",
          "The application reads from the database and writes the result into the cache",
          "The cache doubles its capacity automatically",
          "The request is sent to another cache node",
        ],
        correctIndex: 1,
        explanation:
          "On a miss, the application falls through to the database, then populates the cache so the next request for that key is a hit.",
      },
      {
        id: "cache-q2",
        prompt: "Which eviction policy removes the entry that was accessed the longest time ago?",
        options: [
          "FIFO (first in, first out)",
          "LFU (least frequently used)",
          "LRU (least recently used)",
          "Random replacement",
        ],
        correctIndex: 2,
        explanation:
          "LRU tracks the last access time for each entry and evicts whichever one has gone the longest without being touched.",
      },
      {
        id: "cache-q3",
        prompt: "Why would you set a TTL (time-to-live) on cache entries?",
        options: [
          "To make the cache use more memory",
          "To force stale data to expire and be refreshed from the database",
          "To increase the hit rate permanently",
          "To disable eviction entirely",
        ],
        correctIndex: 1,
        explanation:
          "A TTL guarantees data freshness by expiring entries after a fixed time, even if they are still popular.",
      },
      {
        id: "cache-q4",
        prompt: "A hot key expires and thousands of requests miss the cache at the same instant. What is this called?",
        options: [
          "A thundering herd / cache stampede",
          "A cache-aside pattern",
          "A write-back failure",
          "Horizontal sharding",
        ],
        correctIndex: 0,
        explanation:
          "When many requests miss simultaneously and all hit the database at once, it is called a thundering herd or cache stampede.",
      },
    ],
  },
  {
    slug: "database-replication",
    title: "Database Replication",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 20,
    concepts: ["Leader/follower", "Replication lag", "Read replicas", "Failover"],
    summary:
      "Watch writes flow to a primary and replicate to followers, and see what replication lag looks like under load.",
    status: "available",
    quiz: [],
  },
  {
    slug: "message-queue",
    title: "Message Queue",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 20,
    concepts: ["Producers/consumers", "Backpressure", "At-least-once delivery", "Dead letter queue"],
    summary:
      "Decouple producers from consumers and observe how a queue smooths out traffic spikes.",
    status: "available",
    quiz: [],
  },
  {
    slug: "consistent-hashing",
    title: "Consistent Hashing",
    track: "system-design",
    difficulty: "advanced",
    estimatedMinutes: 22,
    concepts: ["Hash ring", "Virtual nodes", "Rebalancing", "Partition tolerance"],
    summary:
      "Distribute keys across a hash ring and see why consistent hashing minimizes reshuffling when nodes change.",
    status: "available",
    quiz: [],
  },
  {
    slug: "solid-principles",
    title: "SOLID Principles",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 25,
    concepts: ["Single Responsibility", "Open/Closed", "Liskov Substitution", "Interface Segregation", "Dependency Inversion"],
    summary:
      "Walk through the five SOLID principles with visual examples showing how each one keeps code flexible and maintainable.",
    status: "available",
    quiz: [],
  },
  {
    slug: "strategy-pattern",
    title: "Strategy Pattern",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 15,
    concepts: ["Encapsulate algorithms", "Runtime swapping", "Open/Closed principle"],
    summary:
      "Swap algorithms at runtime without changing the class that uses them.",
    status: "available",
    quiz: [],
  },
  {
    slug: "factory-pattern",
    title: "Factory Pattern",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 15,
    concepts: ["Object creation", "Decoupling", "Factory method vs Abstract factory"],
    summary:
      "Delegate object creation to a factory and see how it decouples construction from usage.",
    status: "available",
    quiz: [],
  },
  {
    slug: "observer-pattern",
    title: "Observer Pattern",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 16,
    concepts: ["Publish/subscribe", "Event-driven", "Loose coupling"],
    summary:
      "Watch events propagate from a subject to its observers in real time.",
    status: "available",
    quiz: [],
  },
  {
    slug: "singleton-pattern",
    title: "Singleton Pattern",
    track: "system-design",
    difficulty: "beginner",
    estimatedMinutes: 12,
    concepts: ["Single instance", "Global access point", "Thread safety"],
    summary:
      "Ensure a class has only one instance and visualize how global access works.",
    status: "available",
    quiz: [],
  },
  {
    slug: "builder-pattern",
    title: "Builder Pattern",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 16,
    concepts: ["Step-by-step construction", "Fluent interface", "Complex objects"],
    summary:
      "Build complex objects step by step and see how the builder separates construction from representation.",
    status: "available",
    quiz: [],
  },
  {
    slug: "decorator-pattern",
    title: "Decorator Pattern",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 16,
    concepts: ["Wrapping behavior", "Composition over inheritance", "Dynamic extension"],
    summary:
      "Layer new behavior onto objects dynamically without modifying their code.",
    status: "available",
    quiz: [],
  },
  {
    slug: "state-pattern",
    title: "State Pattern",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 17,
    concepts: ["State machine", "Transition rules", "Encapsulated state"],
    summary:
      "Visualize state transitions and see how behavior changes as an object moves between states.",
    status: "available",
    quiz: [],
  },
  {
    slug: "adapter-pattern",
    title: "Adapter Pattern",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 14,
    concepts: ["Interface conversion", "Legacy integration", "Wrapper"],
    summary:
      "Bridge incompatible interfaces by wrapping one in an adapter that speaks the expected language.",
    status: "available",
    quiz: [],
  },
  {
    slug: "command-pattern",
    title: "Command Pattern",
    track: "system-design",
    difficulty: "intermediate",
    estimatedMinutes: 16,
    concepts: ["Encapsulate requests", "Undo/redo", "Command queue"],
    summary:
      "Turn requests into objects that can be queued, logged, and undone.",
    status: "available",
    quiz: [],
  },
  {
    slug: "chain-of-responsibility",
    title: "Chain of Responsibility",
    track: "system-design",
    difficulty: "advanced",
    estimatedMinutes: 18,
    concepts: ["Handler chain", "Request passing", "Decoupled senders/receivers"],
    summary:
      "Pass a request along a chain of handlers and watch each one decide whether to process or forward it.",
    status: "available",
    quiz: [],
  },
];

const AI_ML_LESSONS: LessonMeta[] = [
  {
    slug: "linear-regression",
    title: "Linear Regression",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 15,
    concepts: ["Line of best fit", "Loss surface", "Coefficients"],
    summary: "Fit a line to data points and watch the loss shrink as parameters converge.",
    status: "available",
    quiz: [
      {
        id: "linreg-q1",
        prompt: "What does mean squared error (MSE) measure?",
        options: [
          "The number of data points in the dataset",
          "The average of the squared vertical distance between each point and the line",
          "The slope of the regression line",
          "The learning rate used during training",
        ],
        correctIndex: 1,
        explanation:
          "MSE averages the squared error (predicted minus actual) across every point, penalizing larger mistakes more heavily.",
      },
      {
        id: "linreg-q2",
        prompt: "What happens if the learning rate is set too high?",
        options: [
          "Training converges instantly with zero loss",
          "The model ignores the data entirely",
          "Parameter updates can overshoot the minimum and the loss can oscillate or diverge",
          "The R² score becomes negative infinity",
        ],
        correctIndex: 2,
        explanation:
          "A learning rate that's too large causes each step to overshoot the minimum, which can make training unstable instead of converging.",
      },
      {
        id: "linreg-q3",
        prompt: "An R² score of 0.95 means:",
        options: [
          "The model is wrong 95% of the time",
          "95% of the variation in y is explained by the line",
          "The learning rate is 0.95",
          "The dataset has 95 points",
        ],
        correctIndex: 1,
        explanation:
          "R² represents the proportion of variance in the target variable explained by the model, so 0.95 means a very good fit.",
      },
      {
        id: "linreg-q4",
        prompt: "Why might mean squared error never reach exactly zero, even after many training steps?",
        options: [
          "Gradient descent always stops after 100 steps",
          "Noise in the data creates irreducible error a straight line cannot fully capture",
          "The learning rate always decays to zero",
          "R² scores cap the loss at 0.01",
        ],
        correctIndex: 1,
        explanation:
          "If the data has noise around the true relationship, no line can fit every point perfectly, so some loss always remains.",
      },
    ],
  },
  {
    slug: "gradient-descent",
    title: "Gradient Descent",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 17,
    concepts: ["Learning rate", "Loss landscape", "Convergence"],
    summary: "Roll a ball down a loss landscape and see how learning rate changes the path.",
    status: "available",
    quiz: [],
  },
  {
    slug: "neural-network",
    title: "Neural Network",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 22,
    concepts: ["Layers", "Activations", "Forward propagation"],
    summary: "Watch activations glow as signals move through layers toward a prediction.",
    status: "available",
    quiz: [],
  },
  {
    slug: "backpropagation",
    title: "Backpropagation",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 22,
    concepts: ["Chain rule", "Gradients", "Weight updates"],
    summary: "See gradients flow backward through the network and update every weight.",
    status: "available",
    quiz: [],
  },
  {
    slug: "transformer-attention",
    title: "Transformer Attention",
    track: "ai-ml",
    difficulty: "advanced",
    estimatedMinutes: 25,
    concepts: ["Query/Key/Value", "Softmax", "Multi-head attention"],
    summary: "Click a token and trace which other tokens it attends to, and by how much.",
    status: "available",
    quiz: [],
  },
  {
    slug: "logistic-regression",
    title: "Logistic Regression",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 16,
    concepts: ["Sigmoid function", "Decision boundary", "Binary classification"],
    summary: "Watch a decision boundary form as logistic regression learns to separate two classes.",
    status: "available",
    quiz: [],
  },
  {
    slug: "k-nearest-neighbors",
    title: "K-Nearest Neighbors",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 14,
    concepts: ["Distance metrics", "K value", "Voting"],
    summary: "Drop a point onto a scatter plot and see its K nearest neighbors vote on its class.",
    status: "available",
    quiz: [],
  },
  {
    slug: "decision-tree",
    title: "Decision Tree",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 18,
    concepts: ["Splitting criteria", "Information gain", "Pruning"],
    summary: "Watch a tree grow by splitting data at each node to maximize information gain.",
    status: "available",
    quiz: [],
  },
  {
    slug: "naive-bayes",
    title: "Naive Bayes",
    track: "ai-ml",
    difficulty: "beginner",
    estimatedMinutes: 15,
    concepts: ["Bayes theorem", "Conditional probability", "Feature independence"],
    summary: "See how prior and likelihood combine to produce a posterior prediction.",
    status: "available",
    quiz: [],
  },
  {
    slug: "support-vector-machine",
    title: "Support Vector Machine",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 20,
    concepts: ["Hyperplane", "Margin maximization", "Kernel trick"],
    summary: "Visualize the maximum-margin hyperplane and see how support vectors define it.",
    status: "available",
    quiz: [],
  },
  {
    slug: "random-forest",
    title: "Random Forest",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 18,
    concepts: ["Ensemble learning", "Bagging", "Feature randomness"],
    summary: "Watch many decision trees vote together and see how the ensemble outperforms any single tree.",
    status: "available",
    quiz: [],
  },
  {
    slug: "k-means-clustering",
    title: "K-Means Clustering",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 16,
    concepts: ["Centroids", "Assignment step", "Update step", "Convergence"],
    summary: "Watch centroids shift across a scatter plot as clusters form and stabilize.",
    status: "available",
    quiz: [],
  },
  {
    slug: "principal-component-analysis",
    title: "Principal Component Analysis",
    track: "ai-ml",
    difficulty: "intermediate",
    estimatedMinutes: 20,
    concepts: ["Dimensionality reduction", "Eigenvalues", "Variance explained"],
    summary: "Project high-dimensional data onto principal components and see variance preserved.",
    status: "available",
    quiz: [],
  },
  {
    slug: "convolutional-neural-network",
    title: "Convolutional Neural Network",
    track: "ai-ml",
    difficulty: "advanced",
    estimatedMinutes: 24,
    concepts: ["Convolution filters", "Pooling", "Feature maps"],
    summary: "Watch filters slide across an image and see feature maps light up at each layer.",
    status: "available",
    quiz: [],
  },
  {
    slug: "recurrent-neural-network",
    title: "Recurrent Neural Network",
    track: "ai-ml",
    difficulty: "advanced",
    estimatedMinutes: 22,
    concepts: ["Hidden state", "Sequence modeling", "Vanishing gradients"],
    summary: "Trace how hidden state carries information across time steps in a sequence.",
    status: "available",
    quiz: [],
  },
  {
    slug: "generative-adversarial-network",
    title: "Generative Adversarial Network",
    track: "ai-ml",
    difficulty: "advanced",
    estimatedMinutes: 24,
    concepts: ["Generator", "Discriminator", "Adversarial training"],
    summary: "Watch a generator and discriminator compete as generated samples improve over training rounds.",
    status: "available",
    quiz: [],
  },
];

const ALL_LESSONS: Record<Track, LessonMeta[]> = {
  "system-design": SYSTEM_DESIGN_LESSONS,
  "ai-ml": AI_ML_LESSONS,
};

export function getLessonsByTrack(track: Track): LessonMeta[] {
  return ALL_LESSONS[track];
}

export function getLessonBySlug(track: Track, slug: string): LessonMeta | undefined {
  return ALL_LESSONS[track].find((lesson) => lesson.slug === slug);
}

export function getAdjacentLesson(track: Track, slug: string): LessonMeta | undefined {
  const lessons = ALL_LESSONS[track];
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return index === -1 ? undefined : lessons[index + 1];
}

export const TRACKS: { id: Track; label: string; description: string }[] = [
  {
    id: "system-design",
    label: "System Design",
    description: "Load balancers, caches, queues, and distributed systems, taught visually.",
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    description: "Gradient descent, neural networks, and transformers, taught visually.",
  },
];
