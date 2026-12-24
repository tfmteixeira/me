import { ReactNode } from "react";

// Five drawings of the same screen, this site's opening, each from one layer's point of view.
const Frame = ({ fill, stroke, children }: { fill: string; stroke: string; children: ReactNode }) => (
  <svg viewBox="0 0 480 300">
    <rect x="1" y="1" width="478" height="298" rx="16" fill={fill} stroke={stroke} strokeWidth="2" />
    {children}
  </svg>
);

const MONO = "ui-monospace, Menlo, Consolas, monospace";

export const InterfaceLayer = () => (
  <Frame fill="#ffffff" stroke="#d5d9e2">
    <g fill="#000000">
      <text x="232" y="84" fontSize="13" textAnchor="end">Hi there!</text>
      <text x="248" y="84" fontSize="13">I am Tiago,</text>
      <text x="232" y="126" fontSize="42" textAnchor="end">Frontend</text>
      <text x="248" y="126" fontSize="42">Engineer</text>
    </g>
    <image href="/assets/memoji-mac.webp" x="174" y="169" width="132" height="129" />
  </Frame>
);

export const ComponentsLayer = () => (
  <Frame fill="#eef2ff" stroke="#3f63e0">
    <g fill="#ffffff" stroke="#3f63e0" strokeWidth="2" strokeDasharray="7 5">
      <rect x="34" y="62" width="412" height="80" rx="8" />
      <rect x="166" y="166" width="148" height="116" rx="8" />
    </g>
    <g fill="#3f63e0">
      <rect x="34" y="38" width="76" height="24" rx="5" />
      <rect x="166" y="260" width="92" height="22" rx="5" />
    </g>
    <g fill="#ffffff" fontSize="14" fontWeight="600">
      <text x="46" y="55">Title</text>
      <text x="177" y="276">Memoji</text>
    </g>
    <g fill="#c9d4fb">
      <rect x="54" y="88" width="170" height="28" rx="6" />
      <rect x="256" y="88" width="170" height="28" rx="6" />
      <circle cx="240" cy="212" r="28" />
    </g>
  </Frame>
);

export const CodeLayer = () => (
  <Frame fill="#0d1b33" stroke="#0d1b33">
    <g fontFamily={MONO} fontSize="19" fill="#dbe4f5" xmlSpace="preserve">
      <text x="34" y="62"><tspan fill="#ff9d8a">export const</tspan> Intro = () =&gt; (</text>
      <text x="56" y="98">&lt;<tspan fill="#7fd6c2">Title</tspan> name=<tspan fill="#f4c979">&quot;Tiago&quot;</tspan>&gt;</text>
      <text x="78" y="134">Frontend Engineer</text>
      <text x="56" y="170">&lt;/<tspan fill="#7fd6c2">Title</tspan>&gt;</text>
      <text x="56" y="206">&lt;<tspan fill="#7fd6c2">Memoji</tspan> /&gt;</text>
      <text x="34" y="242">);</text>
    </g>
  </Frame>
);

const CHECKS = ["shows the title", "works with a keyboard", "respects reduced motion", "fits a small phone"];

export const TestsLayer = () => (
  <Frame fill="#eaf7f0" stroke="#0b7a4b">
    {CHECKS.map((check, i) => (
      <g key={check} transform={`translate(40 ${60 + i * 60})`}>
        <circle cx="13" r="13" fill="#0b7a4b" />
        <path d="M7 0.5 L11.5 5 L19.5 -4.5" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="42" y="7" fontSize="21" fill="#0a3f28">{check}</text>
      </g>
    ))}
  </Frame>
);

export const AgentsLayer = () => (
  <Frame fill="#020d1f" stroke="#020d1f">
    <rect x="150" y="34" width="298" height="50" rx="14" fill="#23385f" />
    <text x="170" y="66" fontSize="18" fill="#ffffff">Make the title open on scroll</text>
    <g fontFamily={MONO} fontSize="17" fill="#a9b8d3">
      <circle cx="40" cy="117" r="5" fill="#3ecf8e" />
      <text x="58" y="123">reading intro.section</text>
      <circle cx="40" cy="151" r="5" fill="#3ecf8e" />
      <text x="58" y="157">4 checks passed</text>
    </g>
    <rect x="150" y="190" width="298" height="76" rx="14" fill="#23385f" />
    <g fontSize="18" fill="#ffffff">
      <text x="170" y="222">Good. Slower at the end,</text>
      <text x="170" y="248">then it ships.</text>
    </g>
  </Frame>
);
