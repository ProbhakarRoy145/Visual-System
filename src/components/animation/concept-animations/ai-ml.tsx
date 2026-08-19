import type { ReactNode } from "react";

type Entry = { tag: string; scene: ReactNode; caption: string };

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

export const aiMlAnimations: Record<string, Entry> = {
  "linear-regression": {
    tag: "Line of best fit",
    caption: "The line rotates to minimize squared distance to every data point.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <line x1={40} y1={260} x2={480} y2={260} className="ca-line" />
        <line x1={40} y1={260} x2={40} y2={30} className="ca-line" />
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 60 + i * 24;
          const y = 250 - i * 11 + (i % 3) * 12 - (i % 4) * 8;
          return <circle key={i} cx={x} cy={y} r={4} className="ca-dot" opacity={0.7} />;
        })}
        <line x1={50} y1={250} x2={470} y2={40} className="ca-line-accent ca-dash-anim" />
      </svg>
    ),
  },
  "gradient-descent": {
    tag: "Loss landscape",
    caption: "The ball rolls down the loss curve toward the minimum, step by step.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <path d="M20,60 Q140,300 250,220 Q360,140 480,240" className="ca-line-accent" />
        <circle r={9} className="ca-dot">
          <animateMotion dur="4s" repeatCount="indefinite" path="M20,60 Q140,300 250,220 Q360,140 480,240" />
        </circle>
        <text x={250} y={40} textAnchor="middle" className="ca-text-mono">LOSS</text>
        <text x={480} y={280} textAnchor="end" className="ca-text-mono">params →</text>
      </svg>
    ),
  },
  "neural-network": {
    tag: "Layered activations",
    caption: "Signals cascade forward through input, hidden, and output neurons.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[80, 200, 320, 440].map((x, li) => {
          const count = li === 0 || li === 3 ? 3 : 4;
          return (
            <g key={li}>
              {Array.from({ length: count }).map((_, i) => {
                const y = 60 + i * (180 / (count - 1));
                return (
                  <circle key={i} cx={x} cy={y} r={12} className="ca-node-accent ca-blink-anim"
                    style={{ animationDelay: `${li * 0.4 + i * 0.1}s` }} />
                );
              })}
            </g>
          );
        })}
        {[80, 200, 320].map((x, li) => {
          const c1 = li === 0 ? 3 : 4;
          const c2 = li === 2 ? 3 : 4;
          const nx = [80, 200, 320, 440][li + 1];
          return Array.from({ length: c1 }).flatMap((_, i) =>
            Array.from({ length: c2 }).map((_, j) => {
              const y1 = 60 + i * (180 / (c1 - 1));
              const y2 = 60 + j * (180 / (c2 - 1));
              return <line key={`${li}-${i}-${j}`} x1={x} y1={y1} x2={nx} y2={y2} className="ca-line" opacity={0.35} />;
            }),
          );
        })}
      </svg>
    ),
  },
  backpropagation: {
    tag: "Gradients flowing back",
    caption: "Error propagates backward, adjusting each weight along the way.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[80, 230, 380].map((x, li) =>
          [80, 150, 220].map((y, i) => (
            <circle key={`${li}-${i}`} cx={x} cy={y} r={16} className="ca-node-accent" />
          )),
        )}
        {[80, 230].map((x, li) =>
          [80, 150, 220].flatMap((y1, i) =>
            [80, 150, 220].map((y2, j) => (
              <line key={`${li}-${i}-${j}`} x1={x} y1={y1} x2={[230, 380][li]} y2={y2} className="ca-line" opacity={0.4} />
            )),
          ),
        )}
        <path d="M380,150 Q230,240 80,150" className="ca-line-accent ca-dash-anim" strokeDasharray="8 4" />
        <text x={230} y={280} textAnchor="middle" className="ca-text-accent">← gradient</text>
      </svg>
    ),
  },
  "transformer-attention": {
    tag: "Query · Key · Value",
    caption: "Each token attends to every other token with a learned weight.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {["The", "cat", "sat", "on", "mat"].map((tok, i) => (
          <g key={tok}>
            <rect x={40 + i * 90} y={120} width={70} height={40} rx={3} className="ca-node-accent" />
            <text x={75 + i * 90} y={145} textAnchor="middle" className="ca-text-accent">{tok}</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) =>
          [0, 1, 2, 3, 4].filter((j) => j !== i).map((j) => (
            <path key={`${i}-${j}`}
              d={`M${75 + i * 90},120 Q${(75 + i * 90 + 75 + j * 90) / 2},60 ${75 + j * 90},120`}
              className="ca-line-accent ca-blink-anim"
              style={{ animationDelay: `${(i * 5 + j) * 0.12}s` }}
              opacity={0.5} />
          )),
        )}
      </svg>
    ),
  },
  "logistic-regression": {
    tag: "Sigmoid boundary",
    caption: "The S-curve maps any input to a probability between 0 and 1.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <line x1={40} y1={260} x2={480} y2={260} className="ca-line" />
        <line x1={40} y1={260} x2={40} y2={30} className="ca-line" />
        <path d="M40,250 C180,250 240,50 480,50" className="ca-line-accent ca-dash-anim" />
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={`neg-${i}`} cx={70 + i * 20} cy={230 + (i % 3) * 12} r={4} className="ca-dot-warn" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={`pos-${i}`} cx={310 + i * 20} cy={70 + (i % 3) * 12} r={4} className="ca-dot" />
        ))}
        <text x={260} y={155} textAnchor="middle" className="ca-text-mono">0.5</text>
      </svg>
    ),
  },
  "k-nearest-neighbors": {
    tag: "Vote among neighbors",
    caption: "The query point takes the majority class of its K closest points.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[
          { x: 120, y: 90, c: "warn" }, { x: 160, y: 130, c: "warn" },
          { x: 200, y: 100, c: "warn" }, { x: 340, y: 200, c: "acc" },
          { x: 380, y: 240, c: "acc" }, { x: 300, y: 220, c: "acc" },
          { x: 250, y: 160, c: "warn" }, { x: 280, y: 180, c: "acc" },
        ].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} className={p.c === "warn" ? "ca-dot-warn" : "ca-dot"} />
        ))}
        <circle cx={250} cy={150} r={70} fill="none" className="ca-line-accent ca-dash-anim" />
        <circle cx={250} cy={150} r={8} fill="var(--ink)" className="ca-pulse-anim" />
        <text x={250} y={40} textAnchor="middle" className="ca-text-mono">K = 5</text>
      </svg>
    ),
  },
  "decision-tree": {
    tag: "Split by feature",
    caption: "At each node, the data is partitioned by the most informative feature.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <g className="ca-fade-anim">
          <circle cx={250} cy={60} r={22} className="ca-node-accent" />
          <text x={250} y={65} textAnchor="middle" className="ca-text-accent">x&lt;5</text>
        </g>
        <g className="ca-fade-anim" style={{ animationDelay: "0.4s" }}>
          <circle cx={140} cy={160} r={22} className="ca-node-accent" />
          <text x={140} y={165} textAnchor="middle" className="ca-text-accent">y&lt;3</text>
          <circle cx={360} cy={160} r={22} className="ca-node-accent" />
          <text x={360} y={165} textAnchor="middle" className="ca-text-accent">y&lt;7</text>
        </g>
        <g className="ca-fade-anim" style={{ animationDelay: "0.8s" }}>
          {[80, 200, 300, 420].map((x, i) => (
            <g key={i}>
              <rect x={x - 22} y={230} width={44} height={30} rx={3} className={i % 2 === 0 ? "ca-node" : "ca-node-warn"} />
              <text x={x} y={250} textAnchor="middle" className="ca-text">{i % 2 === 0 ? "A" : "B"}</text>
            </g>
          ))}
        </g>
        <line x1={232} y1={78} x2={158} y2={143} className="ca-line" />
        <line x1={268} y1={78} x2={342} y2={143} className="ca-line" />
        <line x1={125} y1={182} x2={95} y2={230} className="ca-line" />
        <line x1={155} y1={182} x2={185} y2={230} className="ca-line" />
        <line x1={345} y1={182} x2={315} y2={230} className="ca-line" />
        <line x1={375} y1={182} x2={405} y2={230} className="ca-line" />
      </svg>
    ),
  },
  "naive-bayes": {
    tag: "Prior × Likelihood",
    caption: "The posterior probability is the product of prior and likelihood, normalized.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[
          { label: "P(A)", h: 60, delay: 0 },
          { label: "P(B|A)", h: 100, delay: 0.4 },
          { label: "P(C|A)", h: 140, delay: 0.8 },
          { label: "= P(A|B,C)", h: 180, delay: 1.2 },
        ].map((b, i) => (
          <g key={i}>
            <rect x={80 + i * 100} y={260 - b.h} width={70} height={b.h} rx={3}
              className={i === 3 ? "ca-node-accent" : "ca-node"}
              style={{ transformBox: "fill-box", transformOrigin: "bottom", animation: `ca-grow 3s ease-in-out infinite`, animationDelay: `${b.delay}s` }} />
            <text x={115 + i * 100} y={280} textAnchor="middle" className={i === 3 ? "ca-text-accent" : "ca-text-mono"}>{b.label}</text>
          </g>
        ))}
      </svg>
    ),
  },
  "support-vector-machine": {
    tag: "Maximum margin",
    caption: "The hyperplane sits equidistant from the closest points of each class.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <line x1={40} y1={260} x2={480} y2={40} className="ca-line-accent" />
        <line x1={40} y1={220} x2={480} y2={0} className="ca-line ca-dash-anim" />
        <line x1={40} y1={300} x2={480} y2={80} className="ca-line ca-dash-anim" />
        {[
          { x: 100, y: 90 }, { x: 150, y: 60 }, { x: 200, y: 100 }, { x: 130, y: 130 },
        ].map((p, i) => (
          <circle key={`a-${i}`} cx={p.x} cy={p.y} r={5} className="ca-dot-warn" />
        ))}
        {[
          { x: 340, y: 220 }, { x: 400, y: 250 }, { x: 380, y: 190 }, { x: 300, y: 240 },
        ].map((p, i) => (
          <circle key={`b-${i}`} cx={p.x} cy={p.y} r={5} className="ca-dot" />
        ))}
        <circle cx={210} cy={140} r={8} fill="none" stroke="var(--warning)" strokeWidth={2} />
        <circle cx={290} cy={200} r={8} fill="none" stroke="var(--accent)" strokeWidth={2} />
      </svg>
    ),
  },
  "random-forest": {
    tag: "Ensemble vote",
    caption: "Many independent trees vote; the forest's answer is the majority.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[80, 200, 320, 440].map((x, i) => (
          <g key={i} className="ca-fade-anim" style={{ animationDelay: `${i * 0.4}s` }}>
            <circle cx={x} cy={60} r={12} className="ca-node-accent" />
            <line x1={x} y1={72} x2={x - 25} y2={120} className="ca-line" />
            <line x1={x} y1={72} x2={x + 25} y2={120} className="ca-line" />
            <circle cx={x - 25} cy={130} r={10} className="ca-node" />
            <circle cx={x + 25} cy={130} r={10} className="ca-node" />
            <line x1={x - 25} y1={140} x2={x - 40} y2={175} className="ca-line" />
            <line x1={x - 25} y1={140} x2={x - 10} y2={175} className="ca-line" />
            <line x1={x + 25} y1={140} x2={x + 10} y2={175} className="ca-line" />
            <line x1={x + 25} y1={140} x2={x + 40} y2={175} className="ca-line" />
            {[-40, -10, 10, 40].map((dx, j) => (
              <circle key={j} cx={x + dx} cy={185} r={8} className="ca-node-accent" />
            ))}
            <text x={x} y={230} textAnchor="middle" className="ca-text-mono">Tree {i + 1}</text>
          </g>
        ))}
        <text x={250} y={280} textAnchor="middle" className="ca-text-accent">→ majority vote</text>
      </svg>
    ),
  },
  "k-means-clustering": {
    tag: "Centroids converge",
    caption: "Points get reassigned; centroids drift until the clusters stabilize.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[
          { x: 110, y: 90, k: 0 }, { x: 130, y: 130, k: 0 }, { x: 90, y: 110, k: 0 }, { x: 140, y: 80, k: 0 },
          { x: 380, y: 100, k: 1 }, { x: 400, y: 130, k: 1 }, { x: 360, y: 150, k: 1 }, { x: 420, y: 90, k: 1 },
          { x: 220, y: 220, k: 2 }, { x: 260, y: 240, k: 2 }, { x: 200, y: 250, k: 2 }, { x: 240, y: 200, k: 2 },
        ].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4} className={["ca-dot", "ca-dot-warn", "ca-dot"][p.k]} opacity={0.7} />
        ))}
        <g className="ca-shift-anim">
          <path d="M110,110 L20,20 M115,105 L20,20 M120,100 L20,20" stroke="none" />
          <polygon points="120,105 130,95 122,90" fill="var(--accent)" />
        </g>
        {[
          { x: 120, y: 105, d: "0s" },
          { x: 390, y: 120, d: "0.5s" },
          { x: 230, y: 225, d: "1s" },
        ].map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={9} fill="none" stroke="var(--ink)" strokeWidth={2} className="ca-pulse-anim" style={{ animationDelay: c.d }} />
            <text x={c.x} y={c.y + 4} textAnchor="middle" className="ca-text">×</text>
          </g>
        ))}
        <text x={250} y={40} textAnchor="middle" className="ca-text-mono">K = 3</text>
      </svg>
    ),
  },
  "principal-component-analysis": {
    tag: "Project onto axes",
    caption: "The first principal component captures the direction of maximum variance.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <ellipse cx={250} cy={150} rx={160} ry={50} transform="rotate(-25 250 150)" fill="none" className="ca-line" />
        {Array.from({ length: 30 }).map((_, i) => {
          const t = (i / 30) * 2 * Math.PI;
          const x = 250 + 155 * Math.cos(t) * Math.cos(-0.44) - 45 * Math.sin(t) * Math.sin(-0.44) + ((i * 37) % 20) - 10;
          const y = 150 + 155 * Math.cos(t) * Math.sin(-0.44) + 45 * Math.sin(t) * Math.cos(-0.44) + ((i * 53) % 20) - 10;
          return <circle key={i} cx={x} cy={y} r={3} className="ca-dot" opacity={0.6} />;
        })}
        <line x1={100} y1={220} x2={400} y2={80} className="ca-line-accent ca-dash-anim" />
        <text x={410} y={80} className="ca-text-accent">PC1</text>
        <line x1={200} y1={100} x2={310} y2={190} className="ca-line ca-dash-anim" />
        <text x={315} y={195} className="ca-text-mono">PC2</text>
      </svg>
    ),
  },
  "convolutional-neural-network": {
    tag: "Filter sliding",
    caption: "A small filter slides across the image, activating on learned patterns.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <g>
          {Array.from({ length: 6 }).map((_, i) =>
            Array.from({ length: 6 }).map((_, j) => (
              <rect key={`${i}-${j}`} x={40 + j * 30} y={60 + i * 30} width={28} height={28} rx={2}
                fill={`rgba(107,231,183,${(i + j) % 3 === 0 ? 0.3 : 0.08})`}
                stroke="var(--line)" />
            )),
          )}
        </g>
        <g className="ca-shift-anim" style={{ transformOrigin: "0 0" }}>
          <rect x={40} y={60} width={88} height={88} fill="none" stroke="var(--accent)" strokeWidth={2} />
        </g>
        <g>
          {Array.from({ length: 4 }).map((_, i) =>
            Array.from({ length: 4 }).map((_, j) => (
              <rect key={`fm-${i}-${j}`} x={290 + j * 34} y={80 + i * 34} width={32} height={32} rx={2}
                fill={`rgba(107,231,183,${((i * j) % 2 === 0 ? 0.5 : 0.2)})`}
                stroke="var(--line)" className="ca-blink-anim" style={{ animationDelay: `${(i + j) * 0.1}s` }} />
            )),
          )}
        </g>
        <text x={110} y={40} textAnchor="middle" className="ca-text-mono">INPUT</text>
        <text x={355} y={60} textAnchor="middle" className="ca-text-accent">FEATURE MAP</text>
      </svg>
    ),
  },
  "recurrent-neural-network": {
    tag: "Unrolled through time",
    caption: "Hidden state carries information from step to step across the sequence.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        {[70, 180, 290, 400].map((x, i) => (
          <g key={i}>
            <rect x={x - 30} y={130} width={60} height={40} rx={4} className="ca-node-accent" />
            <text x={x} y={155} textAnchor="middle" className="ca-text-accent">h{i}</text>
            <circle cx={x} cy={80} r={12} className="ca-node" />
            <text x={x} y={84} textAnchor="middle" className="ca-text">x{i}</text>
            <circle cx={x} cy={220} r={12} className="ca-node" />
            <text x={x} y={224} textAnchor="middle" className="ca-text">y{i}</text>
            <line x1={x} y1={92} x2={x} y2={130} className="ca-line" markerEnd="url(#ca-arrow)" />
            <line x1={x} y1={170} x2={x} y2={208} className="ca-line" markerEnd="url(#ca-arrow)" />
            {i < 3 && (
              <>
                <line x1={x + 30} y1={150} x2={x + 80} y2={150} className="ca-line-accent" markerEnd="url(#ca-arrow-a)" />
                <circle r="4" className="ca-dot ca-flow-anim" style={{ offsetPath: `path('M${x + 30},150 L${x + 80},150')`, animationDelay: `${i * 0.4}s` }} />
              </>
            )}
          </g>
        ))}
      </svg>
    ),
  },
  "generative-adversarial-network": {
    tag: "Generator vs Discriminator",
    caption: "The generator tries to fool the discriminator; both improve as they compete.",
    scene: (
      <svg viewBox="0 0 500 300">
        <Defs />
        <rect x={40} y={80} width={130} height={60} rx={4} className="ca-node-accent" />
        <text x={105} y={115} textAnchor="middle" className="ca-text-accent">Generator</text>
        <rect x={40} y={180} width={130} height={60} rx={4} className="ca-node" />
        <text x={105} y={215} textAnchor="middle" className="ca-text-mono">real data</text>
        <rect x={310} y={130} width={150} height={70} rx={4} className="ca-node-accent" />
        <text x={385} y={160} textAnchor="middle" className="ca-text-accent">Discriminator</text>
        <text x={385} y={185} textAnchor="middle" className="ca-text-mono">real / fake?</text>
        <line x1={170} y1={110} x2={310} y2={155} className="ca-line-accent" markerEnd="url(#ca-arrow-a)" />
        <line x1={170} y1={210} x2={310} y2={175} className="ca-line" markerEnd="url(#ca-arrow)" />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M170,110 L310,155')" }} />
        <circle r="5" className="ca-dot ca-flow-anim" style={{ offsetPath: "path('M170,210 L310,175')", animationDelay: "1s" }} />
        <path d="M310,165 Q220,50 105,110" className="ca-line ca-dash-anim" markerEnd="url(#ca-arrow)" />
        <text x={210} y={60} textAnchor="middle" className="ca-text-mono">feedback</text>
      </svg>
    ),
  },
};
