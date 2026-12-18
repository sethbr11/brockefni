<!--
  How the INTEX I site ran, taken from its repo: index.js, .ebextensions,
  .platform/hooks/postdeploy and the README.
-->
<template>
  <div class="diagram-section glass-panel">
    <h3>System &amp; Data Pipeline Architecture</h3>
    <div
      class="svg-container"
      tabindex="0"
      role="region"
      aria-label="INTEX I architecture diagram"
    >
      <svg viewBox="0 0 860 440" class="architecture-svg">
        <defs>
          <marker
            id="intex1-side"
            markerWidth="13"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
            viewBox="0 0 8 6"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#888" />
          </marker>
          <marker
            id="intex1-main"
            markerWidth="13"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
            viewBox="0 0 8 6"
          >
            <polygon points="0 0, 8 3, 0 6" fill="var(--theme-accent)" />
          </marker>
        </defs>

        <rect
          x="275"
          y="16"
          width="570"
          height="408"
          rx="14"
          fill="#ff9900"
          fill-opacity="0.05"
          stroke="#ff9900"
          stroke-width="1.5"
          stroke-dasharray="6,4"
        />
        <rect x="287" y="390" width="76" height="22" rx="4" fill="#ff9900" />
        <text
          x="325"
          y="405"
          class="cloud-name"
          text-anchor="middle"
          font-size="10"
          font-weight="900"
          fill="white"
        >
          AWS Cloud
        </text>

        <!-- Elastic Beanstalk environment: Nginx in front of the Express app -->
        <rect
          x="310"
          y="170"
          width="290"
          height="124"
          rx="12"
          class="group-box"
        />
        <text x="455" y="191" class="title">Elastic Beanstalk</text>

        <!-- Connections -->
        <path
          d="M 165 238 H 324"
          class="main-flow"
          marker-end="url(#intex1-main)"
        />
        <text x="232" y="230" text-anchor="middle" class="line-label">
          HTTPS
        </text>
        <path
          d="M 434 238 H 464"
          class="main-flow"
          marker-end="url(#intex1-main)"
        />
        <path
          d="M 585 238 H 674"
          class="main-flow"
          marker-end="url(#intex1-main)"
        />
        <text x="639" y="230" text-anchor="middle" class="line-label">SQL</text>
        <path
          d="M 165 218 Q 235 125 308 118"
          class="side-flow"
          marker-end="url(#intex1-side)"
        />
        <text x="212" y="136" text-anchor="end" class="line-label">
          DNS lookup
        </text>
        <path
          d="M 45 206 V 96"
          class="side-flow"
          marker-end="url(#intex1-side)"
        />
        <text x="54" y="178" text-anchor="start" class="line-label">
          embedded dashboard
        </text>
        <path
          d="M 755 206 V 62 H 169"
          class="side-flow"
          marker-end="url(#intex1-side)"
        />
        <text x="560" y="54" text-anchor="middle" class="line-label">
          survey form responses
        </text>
        <path
          d="M 165 358 H 374"
          class="side-flow"
          marker-end="url(#intex1-side)"
        />
        <text x="220" y="350" text-anchor="middle" class="line-label">
          git push
        </text>
        <path
          d="M 455 328 V 298"
          class="side-flow"
          marker-end="url(#intex1-side)"
        />
        <text x="464" y="316" text-anchor="start" class="line-label">
          deploys
        </text>

        <!-- Outside AWS -->
        <g class="node-group">
          <rect
            x="15"
            y="32"
            width="150"
            height="60"
            rx="9"
            class="node"
            stroke="#4e79a7"
          />
          <text x="90" y="58" class="title">Tableau Public</text>
          <text x="90" y="74" class="sub">Interactive dashboard</text>
        </g>
        <g class="node-group">
          <rect
            x="15"
            y="208"
            width="150"
            height="60"
            rx="9"
            class="node"
            stroke="#888"
          />
          <text x="90" y="234" class="title">Visitor&#39;s Browser</text>
          <text x="90" y="250" class="sub">Survey, data &amp; admin pages</text>
        </g>
        <g class="node-group">
          <rect
            x="15"
            y="328"
            width="150"
            height="60"
            rx="9"
            class="node"
            stroke="#888"
          />
          <text x="90" y="354" class="title">GitHub</text>
          <text x="90" y="370" class="sub">Source code</text>
        </g>

        <!-- Inside AWS -->
        <g class="node-group">
          <rect
            x="310"
            y="90"
            width="150"
            height="56"
            rx="9"
            class="node"
            stroke="#ff9900"
          />
          <text x="385" y="114" class="title">Route 53</text>
          <text x="385" y="130" class="sub">Points the domain at the app</text>
        </g>
        <g class="node-group">
          <rect
            x="326"
            y="206"
            width="108"
            height="72"
            rx="9"
            class="node"
            stroke="#2196f3"
          />
          <text x="380" y="230" class="title">Nginx</text>
          <text x="380" y="246" class="sub">HTTPS certificate</text>
          <text x="380" y="262" class="sub">from Certbot</text>
        </g>
        <g class="node-group highlighted">
          <rect
            x="466"
            y="206"
            width="119"
            height="72"
            rx="9"
            class="node"
            stroke="var(--theme-accent)"
          />
          <text x="525.5" y="230" class="title">Node.js Express</text>
          <text x="525.5" y="246" class="sub">EJS pages, logins</text>
          <text x="525.5" y="262" class="sub">Knex queries</text>
        </g>
        <g class="node-group highlighted">
          <rect
            x="676"
            y="208"
            width="150"
            height="60"
            rx="9"
            class="node"
            stroke="#336791"
          />
          <text x="751" y="234" class="title">PostgreSQL on RDS</text>
          <text x="751" y="250" class="sub">Surveys &amp; admin accounts</text>
        </g>
        <g class="node-group">
          <rect
            x="376"
            y="330"
            width="158"
            height="56"
            rx="9"
            class="node"
            stroke="#ff9900"
          />
          <text x="455" y="354" class="title">CodePipeline</text>
          <text x="455" y="370" class="sub">Deploys each new version</text>
        </g>
      </svg>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'IntexOneDiagram',
})
</script>

<style scoped>
/* Glass panel styling */
.glass-panel {
  background: var(--background-variant);
  border: 1px solid var(--outline-color);
  border-radius: 16px;
  box-shadow: 0 8px 30px var(--shadow);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.diagram-section {
  padding: 2rem;
  margin-bottom: 2.5rem;
  text-align: left;
}

.diagram-section h3 {
  font-size: 1.3rem;
  font-weight: 800;
  margin-top: 0;
  margin-bottom: 1.5rem;
}

.svg-container {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  background: var(--background-color);
  border: 1px solid var(--outline-color);
  border-radius: 12px;
  padding: 1rem;
  box-shadow: inset 0 2px 8px var(--shadow);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.architecture-svg {
  width: 100%;
  min-width: 600px;
  max-width: 100%;
  height: auto;
  display: block;
}

.node {
  fill: var(--background-lighter-variant);
  stroke-width: 1.5;
}

.highlighted .node {
  stroke-width: 2.5;
}

.group-box {
  fill: var(--background-color);
  stroke: var(--theme-accent);
  stroke-width: 2;
}

.title,
.sub {
  text-anchor: middle;
}

.title {
  fill: var(--text-color);
  font-size: 12.5px;
  font-weight: 700;
}

.sub {
  fill: var(--secondary-text-color);
  font-size: 10.5px;
}

.line-label {
  fill: var(--secondary-text-color);
  font-size: 10.5px;
  font-style: italic;
}

.main-flow,
.side-flow {
  fill: none;
}

.main-flow {
  stroke: var(--theme-accent);
  stroke-width: 2;
}

.side-flow {
  stroke: #888;
  stroke-width: 1.5;
  stroke-dasharray: 5 4;
}

.node-group rect {
  transition: all 0.25s ease;
}

.node-group:hover rect {
  fill: var(--background-variant);
  stroke-width: 3px;
}

.node-group:hover {
  cursor: default;
  filter: drop-shadow(0 4px 14px var(--theme-accent-glow));
}

.node-group.highlighted:hover {
  filter: drop-shadow(0 6px 18px var(--theme-accent-glow));
}

@media (max-width: 768px) {
  .diagram-section {
    padding: 1rem;
  }

  .svg-container {
    padding: 0.5rem;
  }
}
</style>
