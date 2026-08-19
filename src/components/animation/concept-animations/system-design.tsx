import type { ReactNode } from "react";

type Entry = { tag: string; scene: ReactNode; caption: string };

// Shared SVG helpers
const Box = ({ x, y, w = 90, h = 34, label, cls = "ca-node", labelCls = "ca-text" }: {
  x: number; y: number; w?: number; h?: number; label: string; cls?: string; labelCls?: string;
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={3} className={cls} />
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className={labelCls}>{label}</text>
  </g>
);

const Arrow = ({ x1, y1, x2, y2, cls = "ca-line" }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} className={cls} markerEnd="url(#ca-arrow)" />
);

const Defs = () => (
  <defs>
    <marker id="ca-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--line-bright)" />
    </marker>
    <marker id="ca-arrow-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
    </marker>
  </defs>
);

export const systemDesignAnimations: Record<string, Entry> = {
  "load-balancer": {
    tag: "Traffic distribution",
    caption: "Requests flow to a balancer, then fan out to the healthy server pool.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={20} y={130} w={80} label="Client" />
        <Box x={200} y={130} w={100} label="Balancer" cls="ca-node-accent" labelCls="ca-text-accent" />
        <Box x={380} y={40} w={90} label="Server 1" />
        <Box x={380} y={130} w={90} label="Server 2" />
        <Box x={380} y={220} w={90} label="Server 3" />
        <path id="lb-p1" d="M100,147 L200,147" className="ca-line" />
        <path id="lb-p2" d="M300,147 L380,57" className="ca-line" />
        <path id="lb-p3" d="M300,147 L380,147" className="ca-line" />
        <path id="lb-p4" d="M300,147 L380,237" className="ca-line" />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M100,147 L200,147')" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M300,147 L380,57')", animationDelay: "0.4s" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M300,147 L380,147')", animationDelay: "1.2s" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M300,147 L380,237')", animationDelay: "2s" }} />
      </svg>
    ),
  },
  caching: {
    tag: "Cache-aside pattern",
    caption: "Hot reads short-circuit at the cache; misses fall through to the database.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={20} y={130} w={80} label="App" />
        <Box x={190} y={130} w={100} label="Cache" cls="ca-node-accent" labelCls="ca-text-accent" />
        <Box x={370} y={130} w={100} label="Database" />
        <text x={240} y={90} textAnchor="middle" className="ca-text-mono">HIT</text>
        <text x={420} y={90} textAnchor="middle" className="ca-text-mono">MISS</text>
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M100,147 L190,147')" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M290,147 L100,147')", animationDelay: "1.5s" }} />
        <circle r="4" className="ca-dot-warn ca-flow-anim" style={{ offsetPath: "path('M290,147 L370,147')", animationDelay: "2.2s" }} />
        <path d="M190,180 Q245,240 290,180" className="ca-line-accent ca-dash-anim" />
      </svg>
    ),
  },
  "database-replication": {
    tag: "Leader / follower",
    caption: "Writes go to the leader; changes stream out to followers with some lag.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={40} y={130} w={110} h={44} label="Leader" cls="ca-node-accent" labelCls="ca-text-accent" />
        <Box x={310} y={40} w={110} h={40} label="Follower 1" />
        <Box x={310} y={135} w={110} h={40} label="Follower 2" />
        <Box x={310} y={230} w={110} h={40} label="Follower 3" />
        <path d="M150,152 L310,60" className="ca-line ca-dash-anim" />
        <path d="M150,152 L310,155" className="ca-line ca-dash-anim" />
        <path d="M150,152 L310,250" className="ca-line ca-dash-anim" />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M150,152 L310,60')" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M150,152 L310,155')", animationDelay: "0.7s" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M150,152 L310,250')", animationDelay: "1.4s" }} />
        <text x={95} y={195} textAnchor="middle" className="ca-text-mono">WRITE</text>
      </svg>
    ),
  },
  "message-queue": {
    tag: "Producer / Consumer",
    caption: "Messages buffer in the queue and drain into consumers at their own pace.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={20} y={135} w={90} label="Producer" />
        <rect x={150} y={110} width={200} height={80} rx={3} className="ca-node-accent" />
        <text x={250} y={100} textAnchor="middle" className="ca-text-mono">QUEUE</text>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={165 + i * 36} y={135} width={30} height={30} rx={2} className="ca-node" />
        ))}
        <Box x={390} y={135} w={90} label="Consumer" />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M110,150 L150,150')" }} />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M350,150 L390,150')", animationDelay: "1.5s" }} />
      </svg>
    ),
  },
  "consistent-hashing": {
    tag: "Hash ring",
    caption: "Keys land on the ring; each node owns the arc between itself and its predecessor.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <g className="ca-rotate-anim" style={{ transformOrigin: "250px 150px" }}>
          <circle cx={250} cy={150} r={100} className="ca-line-accent" fill="none" />
          {[0, 60, 120, 180, 240, 300].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            const x = 250 + 100 * Math.cos(rad);
            const y = 150 + 100 * Math.sin(rad);
            return <circle key={i} cx={x} cy={y} r={9} className={i % 2 === 0 ? "ca-node-accent" : "ca-node"} />;
          })}
        </g>
        {[15, 90, 165, 240, 315].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const x = 250 + 80 * Math.cos(rad);
          const y = 150 + 80 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r={3} className="ca-dot ca-blink-anim" style={{ animationDelay: `${i * 0.3}s` }} />;
        })}
        <text x={250} y={155} textAnchor="middle" className="ca-text-mono">RING</text>
      </svg>
    ),
  },
  "solid-principles": {
    tag: "Five principles",
    caption: "Each letter — S, O, L, I, D — pulses in turn as a reminder of its role.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {["S", "O", "L", "I", "D"].map((ch, i) => (
          <g key={ch} className="ca-fade-anim" style={{ animationDelay: `${i * 0.6}s` }}>
            <circle cx={70 + i * 90} cy={150} r={34} className="ca-node-accent" />
            <text x={70 + i * 90} y={158} textAnchor="middle" className="ca-text-accent" fontSize={22}>{ch}</text>
          </g>
        ))}
        <text x={250} y={70} textAnchor="middle" className="ca-text-mono">SINGLE · OPEN · LISKOV · INTERFACE · DEPENDENCY</text>
        <text x={250} y={240} textAnchor="middle" className="ca-text-mono">design guidelines that keep code flexible</text>
      </svg>
    ),
  },
  "strategy-pattern": {
    tag: "Swappable algorithm",
    caption: "The context stays the same; the strategy plugged into it can change at runtime.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={40} y={130} w={110} h={44} label="Context" cls="ca-node-accent" labelCls="ca-text-accent" />
        <g>
          <Box x={280} y={40} w={140} label="Strategy A" />
          <Box x={280} y={130} w={140} label="Strategy B" />
          <Box x={280} y={220} w={140} label="Strategy C" />
        </g>
        <Arrow x1={150} y1={152} x2={280} y2={60} cls="ca-line ca-dash-anim" />
        <Arrow x1={150} y1={152} x2={280} y2={150} cls="ca-line ca-dash-anim" />
        <Arrow x1={150} y1={152} x2={280} y2={240} cls="ca-line ca-dash-anim" />
        <circle r="6" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M280,60 L150,152 L280,150 L150,152 L280,240 L150,152 Z')", animationDuration: "8s" }} />
      </svg>
    ),
  },
  "factory-pattern": {
    tag: "Object creation",
    caption: "A factory hides which concrete class gets built; callers just ask for a product.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={40} y={130} w={110} h={44} label="Client" />
        <Box x={200} y={130} w={110} h={44} label="Factory" cls="ca-node-accent" labelCls="ca-text-accent" />
        <Box x={370} y={40} w={110} label="Product A" />
        <Box x={370} y={130} w={110} label="Product B" />
        <Box x={370} y={220} w={110} label="Product C" />
        <Arrow x1={150} y1={152} x2={200} y2={152} />
        <path d="M310,152 L370,60" className="ca-line" />
        <path d="M310,152 L370,152" className="ca-line" />
        <path d="M310,152 L370,240" className="ca-line" />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M310,152 L370,60')" }} />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M310,152 L370,152')", animationDelay: "1.1s" }} />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M310,152 L370,240')", animationDelay: "2.2s" }} />
      </svg>
    ),
  },
  "observer-pattern": {
    tag: "Publish / Subscribe",
    caption: "The subject broadcasts a change; every observer reacts.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <circle cx={100} cy={150} r={40} className="ca-node-accent" />
        <text x={100} y={155} textAnchor="middle" className="ca-text-accent">Subject</text>
        <Box x={330} y={30} w={140} label="Observer 1" />
        <Box x={330} y={100} w={140} label="Observer 2" />
        <Box x={330} y={170} w={140} label="Observer 3" />
        <Box x={330} y={240} w={140} label="Observer 4" />
        {[50, 120, 190, 260].map((y, i) => (
          <g key={i}>
            <path d={`M140,150 L330,${y + 17}`} className="ca-line-accent" />
            <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: `path('M140,150 L330,${y + 17}')`, animationDelay: `${i * 0.15}s` }} />
          </g>
        ))}
      </svg>
    ),
  },
  "singleton-pattern": {
    tag: "One instance",
    caption: "Every caller receives the same, single shared instance.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <circle cx={250} cy={150} r={55} className="ca-node-accent ca-pulse-anim" />
        <text x={250} y={148} textAnchor="middle" className="ca-text-accent">SINGLETON</text>
        <text x={250} y={165} textAnchor="middle" className="ca-text-mono">instance</text>
        {[
          { x: 60, y: 60 },
          { x: 60, y: 240 },
          { x: 440, y: 60 },
          { x: 440, y: 240 },
        ].map((p, i) => (
          <g key={i}>
            <Box x={p.x - 45} y={p.y - 15} w={90} h={30} label={`Client ${i + 1}`} />
            <path d={`M${p.x},${p.y} L250,150`} className="ca-line-accent ca-dash-anim" />
          </g>
        ))}
      </svg>
    ),
  },
  "builder-pattern": {
    tag: "Step-by-step build",
    caption: "Parts stack up one at a time until the fully-formed object emerges.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={40} y={130} w={110} label="Builder" cls="ca-node-accent" labelCls="ca-text-accent" />
        <g>
          {["walls", "roof", "windows", "door"].map((step, i) => (
            <g key={step} className="ca-fade-anim" style={{ animationDelay: `${i * 0.7}s` }}>
              <rect x={180 + i * 60} y={130} width={50} height={34} rx={3} className="ca-node-accent" />
              <text x={205 + i * 60} y={152} textAnchor="middle" className="ca-text-accent">{step}</text>
            </g>
          ))}
        </g>
        <g className="ca-fade-anim" style={{ animationDelay: "2.8s" }}>
          <rect x={430} y={110} width={60} height={80} rx={3} className="ca-node-accent" />
          <text x={460} y={155} textAnchor="middle" className="ca-text-accent">HOUSE</text>
        </g>
      </svg>
    ),
  },
  "decorator-pattern": {
    tag: "Wrap and extend",
    caption: "Layers add behavior around the core object without changing it.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <rect x={80} y={40} width={340} height={220} rx={4} className="ca-node ca-blink-anim" style={{ animationDelay: "0s" }} />
        <text x={250} y={65} textAnchor="middle" className="ca-text-mono">Logging</text>
        <rect x={120} y={80} width={260} height={140} rx={4} className="ca-node ca-blink-anim" style={{ animationDelay: "0.4s" }} />
        <text x={250} y={105} textAnchor="middle" className="ca-text-mono">Cache</text>
        <rect x={160} y={120} width={180} height={60} rx={4} className="ca-node-accent ca-blink-anim" style={{ animationDelay: "0.8s" }} />
        <text x={250} y={155} textAnchor="middle" className="ca-text-accent">Core object</text>
      </svg>
    ),
  },
  "state-pattern": {
    tag: "Finite state machine",
    caption: "Behavior changes as the object transitions between states.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[
          { x: 100, y: 100, label: "Idle" },
          { x: 400, y: 100, label: "Active" },
          { x: 400, y: 220, label: "Paused" },
          { x: 100, y: 220, label: "Done" },
        ].map((s, i) => (
          <g key={s.label} className="ca-fade-anim" style={{ animationDelay: `${i * 0.8}s` }}>
            <circle cx={s.x} cy={s.y} r={38} className="ca-node-accent" />
            <text x={s.x} y={s.y + 5} textAnchor="middle" className="ca-text-accent">{s.label}</text>
          </g>
        ))}
        <Arrow x1={138} y1={100} x2={362} y2={100} cls="ca-line ca-dash-anim" />
        <Arrow x1={400} y1={138} x2={400} y2={182} cls="ca-line ca-dash-anim" />
        <Arrow x1={362} y1={220} x2={138} y2={220} cls="ca-line ca-dash-anim" />
        <Arrow x1={100} y1={182} x2={100} y2={138} cls="ca-line ca-dash-anim" />
      </svg>
    ),
  },
  "adapter-pattern": {
    tag: "Interface bridge",
    caption: "The adapter translates one interface into another the client understands.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={30} y={130} w={110} h={44} label="Client" />
        <g>
          <polygon points="180,140 240,120 240,180 180,160" className="ca-node-accent" />
          <polygon points="260,120 260,180 320,160 320,140" className="ca-node-accent" />
          <text x={250} y={220} textAnchor="middle" className="ca-text-accent">Adapter</text>
        </g>
        <Box x={360} y={130} w={120} h={44} label="Legacy API" cls="ca-node-warn" labelCls="ca-text" />
        <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M140,152 L180,152 L320,152 L360,152')" }} />
      </svg>
    ),
  },
  "command-pattern": {
    tag: "Requests as objects",
    caption: "Commands queue up, execute, and can be replayed or reversed.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={30} y={130} w={100} label="Invoker" />
        <g>
          {["cmd1", "cmd2", "cmd3", "cmd4"].map((c, i) => (
            <g key={c} className="ca-fade-anim" style={{ animationDelay: `${i * 0.5}s` }}>
              <rect x={170 + i * 60} y={130} width={50} height={34} rx={3} className="ca-node-accent" />
              <text x={195 + i * 60} y={152} textAnchor="middle" className="ca-text-accent">{c}</text>
            </g>
          ))}
        </g>
        <Box x={420} y={130} w={90} label="Receiver" />
        <text x={250} y={100} textAnchor="middle" className="ca-text-mono">COMMAND QUEUE</text>
        <path d="M170,200 Q250,240 420,200" className="ca-line-accent ca-dash-anim" markerEnd="url(#ca-arrow-a)" />
        <text x={295} y={235} textAnchor="middle" className="ca-text-mono">undo</text>
      </svg>
    ),
  },
  "chain-of-responsibility": {
    tag: "Handler chain",
    caption: "Each handler decides to process the request or forward it down the chain.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <Box x={20} y={130} w={80} label="Request" />
        {["Auth", "Log", "Validate", "Handler"].map((label, i) => (
          <Box key={label} x={130 + i * 90} y={130} w={80} label={label} cls={i === 3 ? "ca-node-accent" : "ca-node"} labelCls={i === 3 ? "ca-text-accent" : "ca-text"} />
        ))}
        <path d="M100,147 L490,147" className="ca-line" />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M100,147 L490,147')", animationDuration: "4s" }} />
      </svg>
    ),
  },
};
