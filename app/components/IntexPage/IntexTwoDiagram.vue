<!--
  How the INTEX II store ran, taken from its repo: Program.cs, HomeController.cs
  and appsettings.json.
-->
<template>
  <div class="diagram-section glass-panel">
    <h3>Real-Time Inferencing &amp; E-Commerce Architecture</h3>
    <div
      class="svg-container"
      tabindex="0"
      role="region"
      aria-label="INTEX II architecture diagram"
    >
      <svg viewBox="0 0 860 440" class="architecture-svg">
        <defs>
          <marker
            id="intex2-side"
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
            id="intex2-main"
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
          <marker
            id="intex2-score"
            markerWidth="13"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
            viewBox="0 0 8 6"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#00b48b" />
          </marker>
        </defs>

        <rect
          x="275"
          y="16"
          width="570"
          height="408"
          rx="14"
          fill="#0078d4"
          fill-opacity="0.05"
          stroke="#0078d4"
          stroke-width="1.5"
          stroke-dasharray="6,4"
        />
        <rect x="757" y="28" width="76" height="22" rx="4" fill="#0078d4" />
        <text
          x="795"
          y="43"
          class="cloud-name"
          text-anchor="middle"
          font-size="10"
          font-weight="900"
          fill="white"
        >
          Azure Cloud
        </text>

        <!-- One web app: the shop, its logins and the fraud model share a process -->
        <rect
          x="300"
          y="36"
          width="290"
          height="310"
          rx="12"
          class="group-box"
        />
        <text x="445" y="58" class="title">ASP.NET Core 8 on App Service</text>

        <!-- Connections -->
        <path
          d="M 145 194 H 318"
          class="main-flow"
          marker-end="url(#intex2-main)"
        />
        <text x="212" y="186" text-anchor="middle" class="line-label">
          HTTPS
        </text>
        <path
          d="M 570 194 H 638"
          class="main-flow"
          marker-end="url(#intex2-main)"
        />
        <text x="615" y="186" text-anchor="middle" class="line-label">SQL</text>
        <path
          d="M 320 103 H 149"
          class="side-flow"
          marker-end="url(#intex2-side)"
        />
        <text x="212" y="95" text-anchor="middle" class="line-label">
          OAuth
        </text>
        <path
          d="M 395 226 V 270"
          class="main-flow"
          marker-end="url(#intex2-main)"
        />
        <text x="387" y="252" text-anchor="end" class="line-label">
          order details
        </text>
        <path
          d="M 495 272 V 228"
          class="score"
          marker-end="url(#intex2-score)"
        />
        <text x="503" y="252" text-anchor="start" class="line-label">
          0 or 1
        </text>
        <path
          d="M 145 330 C 215 330 235 303 318 303"
          class="side-flow"
          marker-end="url(#intex2-side)"
        />
        <text x="206" y="310" text-anchor="end" class="line-label">
          fraud model
        </text>
        <path
          d="M 145 368 H 735 V 250"
          class="side-flow"
          marker-end="url(#intex2-side)"
        />
        <text x="445" y="385" text-anchor="middle" class="line-label">
          pre-computed recommendations
        </text>

        <!-- Outside Azure -->
        <g class="node-group">
          <rect
            x="15"
            y="76"
            width="130"
            height="54"
            rx="9"
            class="node"
            stroke="#ea4335"
          />
          <text x="80" y="99" class="title">Google</text>
          <text x="80" y="115" class="sub">Optional sign-in</text>
        </g>
        <g class="node-group">
          <rect
            x="15"
            y="164"
            width="130"
            height="60"
            rx="9"
            class="node"
            stroke="#888"
          />
          <text x="80" y="190" class="title">Shopper&#39;s Browser</text>
          <text x="80" y="206" class="sub">Browse, cart, checkout</text>
        </g>
        <g class="node-group">
          <rect
            x="15"
            y="312"
            width="130"
            height="72"
            rx="9"
            class="node"
            stroke="#ff9900"
          />
          <text x="80" y="336" class="title">Python Notebooks</text>
          <text x="80" y="352" class="sub">Train the models</text>
          <text x="80" y="368" class="sub">ahead of time</text>
        </g>

        <!-- Inside the app -->
        <g class="node-group">
          <rect
            x="320"
            y="76"
            width="250"
            height="54"
            rx="9"
            class="node"
            stroke="#888"
          />
          <text x="445" y="99" class="title">Logins &amp; 2FA</text>
          <text x="445" y="115" class="sub">
            ASP.NET Identity, in a SQLite file
          </text>
        </g>
        <g class="node-group highlighted">
          <rect
            x="320"
            y="164"
            width="250"
            height="60"
            rx="9"
            class="node"
            stroke="var(--theme-accent)"
          />
          <text x="445" y="190" class="title">Shop, Cart &amp; Checkout</text>
          <text x="445" y="206" class="sub">C# MVC with a session cart</text>
        </g>
        <g class="node-group highlighted">
          <rect
            x="320"
            y="272"
            width="250"
            height="60"
            rx="9"
            class="node"
            stroke="#00b48b"
          />
          <text x="445" y="298" class="title">Fraud Check</text>
          <text x="445" y="314" class="sub">
            ONNX Runtime, fraud_model2.onnx
          </text>
        </g>

        <!-- Database -->
        <g class="node-group highlighted">
          <rect
            x="640"
            y="140"
            width="190"
            height="108"
            rx="9"
            class="node"
            stroke="#0078d4"
          />
          <text x="735" y="174" class="title">Azure SQL Database</text>
          <text x="735" y="190" class="sub">Products &amp; customers</text>
          <text x="735" y="206" class="sub">Orders with fraud result</text>
          <text x="735" y="222" class="sub">Recommendations</text>
        </g>
      </svg>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'IntexTwoDiagram',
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
.side-flow,
.score {
  fill: none;
}

.main-flow {
  stroke: var(--theme-accent);
  stroke-width: 2;
}

.score {
  stroke: #00b48b;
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
