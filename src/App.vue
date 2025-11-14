<template>
  <VueFlow
    :nodes="nodes"
    :edges="edges"
    :node-types="nodeTypes"
    :zoom-on-scroll="true"
    :pan-on-drag="true"
    :selection-on-drag="true"
    @edge-click="onEdgeClick"
    @node-dblclick="onNodeDblClick"
    @node-double-click="onNodeDblClick"
    @pane-click="clearHighlights"
  >
    <Background variant="dots" :gap="16" :size="1" />
    <MiniMap zoomable pannable />
    <Controls show-interactive />
  </VueFlow>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import PanelNode from './components/PanelNode.vue'

// Vue Flow styles
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
/* Background/Controls/MiniMap ship styles via core; no extra CSS needed */

const nodeTypes = { panelNode: PanelNode }

// ----- Data: Panels, Switches, Links -----
const makeSequential = (prefix, from, to) => Array.from({ length: (to - from + 1) }, (_, i) => `${prefix}${from + i}`)

const panels = [
  { id: 'A', title: 'Panel A (48)', ports: makeSequential('A', 1, 48) },
  { id: 'B', title: 'Panel B (48)', ports: makeSequential('B', 1, 48) },
  { id: 'C', title: 'Panel C (48)', ports: makeSequential('C', 1, 48) },
  { id: 'D', title: 'Panel D (48)', ports: makeSequential('D', 1, 48) },
]

const makeSwitchPorts = (swId, count = 48) => Array.from({ length: count }, (_, i) => `${swId}p${i + 1}`)
const switches = [
  { id: 'S1', title: 'Switch S1', ports: makeSwitchPorts('S1', 48) },
  { id: 'S2', title: 'Switch S2', ports: makeSwitchPorts('S2', 48) },
  { id: 'S3', title: 'Switch S3', ports: makeSwitchPorts('S3', 48) },
  { id: 'S4', title: 'Switch S4', ports: makeSwitchPorts('S4', 48) },
  { id: 'S5', title: 'Switch S5', ports: [...makeSwitchPorts('S5', 48), 'S5 p1'] },
  { id: 'S6', title: 'Switch S6', ports: makeSwitchPorts('S6', 48) },
]

// Additional devices
const extras = [
  { id: 'Edge', title: 'Edge Router', ports: ['EdgeEth0', 'EdgeEth1', 'EdgeEth2'] },
  { id: 'FB', title: 'Fiber Breakout', ports: ['FB1', 'FB3', 'FB4', 'FB p4'] },
  { id: 'COM', title: 'Console/Comms', ports: ['COM1', 'Com p1'] },
  { id: 'Demarc', title: 'Demarc', ports: ['Demarc p1'] },
  { id: 'Misc', title: 'Misc', ports: ['Eth2'] },
]

const links = [
  {  id: 'L1', from: 'A1', to: 'S4p2' },
  {  id: 'L2', from: 'A2', to: 'S4p4' },
  {  id: 'L3', from: 'A3', to: 'S4p6' },
  {  id: 'L4', from: 'A4', to: 'S4p12' },
  {  id: 'L5', from: 'A5', to: 'S4p8' },
  {  id: 'L6', from: 'A6', to: 'S4p10' },
  {  id: 'L7', from: 'A7', to: 'S4p16' },
  {  id: 'L8', from: 'A8', to: 'S4p20' },
  {  id: 'L9', from: 'A9', to: 'S4p22' },
  {  id: 'L10', from: 'A10', to: 'S4p14' },
  {  id: 'L11', from: 'A11', to: 'S4p18' },
  {  id: 'L12', from: 'A12', to: 'S4p24' },
  {  id: 'L13', from: 'A13', to: 'S4p28' },
  {  id: 'L14', from: 'A14', to: 'S4p30' },
  {  id: 'L15', from: 'A15', to: 'S4p32' },
  {  id: 'L16', from: 'A16', to: 'S4p34' },
  {  id: 'L17', from: 'A17', to: 'S4p36' },
  {  id: 'L18', from: 'A18', to: 'S4p48' },
  {  id: 'L19', from: 'A19', to: 'S4p26' },
  {  id: 'L20', from: 'A20', to: 'S4p40' },
  {  id: 'L21', from: 'A21', to: 'S5p47' },
  {  id: 'L22', from: 'A22', to: 'S4p42' },
  {  id: 'L23', from: 'A23', to: 'S4p46' },
  {  id: 'L24', from: 'A24', to: 'S4p44' },
  {  id: 'L25', from: 'A25', to: 'S4p38' },
  {  id: 'L26', from: 'A26', to: 'S4p11' },
  {  id: 'L27', from: 'A27', to: 'S4p9' },
  {  id: 'L28', from: 'A28', to: 'S4p5' },
  {  id: 'L29', from: 'A29', to: 'S4p1' },
  {  id: 'L30', from: 'A30', to: 'S4p7' },
  {  id: 'L31', from: 'A31', to: 'S4p3' },
  {  id: 'L32', from: 'A32', to: 'S4p23' },
  {  id: 'L33', from: 'A33', to: 'S4p25' },
  {  id: 'L34', from: 'A34', to: 'S4p27' },
  {  id: 'L35', from: 'A35', to: 'S4p29' },
  {  id: 'L36', from: 'A36', to: 'S4p35' },
  {  id: 'L37', from: 'A37', to: 'S4p33' },
  {  id: 'L38', from: 'A38', to: 'S4p21' },
  {  id: 'L39', from: 'A39', to: 'S4p19' },
  {  id: 'L40', from: 'A40', to: 'S4p17' },
  {  id: 'L41', from: 'A41', to: 'S4p15' },
  {  id: 'L42', from: 'A42', to: 'S4p13' },
  {  id: 'L43', from: 'A43', to: 'S4p41' },
  {  id: 'L44', from: 'A44', to: 'S4p33' },
  {  id: 'L45', from: 'A45', to: 'S4p31' },
  {  id: 'L46', from: 'A46', to: 'S4p43' },
  {  id: 'L47', from: 'A47', to: 'S4p37' },
  {  id: 'L48', from: 'A48', to: 'S4p45' },
  {  id: 'L49', from: 'B1', to: 'S3p8' },
  {  id: 'L50', from: 'B2', to: 'S3p10' },
  {  id: 'L51', from: 'B4', to: 'S3p12' },
  {  id: 'L52', from: 'B5', to: 'S6p1' },
  {  id: 'L53', from: 'B6', to: 'S3p2' },
  {  id: 'L54', from: 'B8', to: 'S3p22' },
  {  id: 'L55', from: 'B9', to: 'S3p14' },
  {  id: 'L56', from: 'B10', to: 'S3p16' },
  {  id: 'L57', from: 'B11', to: 'S3p18' },
  {  id: 'L58', from: 'B12', to: 'S3p20' },
  {  id: 'L59', from: 'B13', to: 'S3p24' },
  {  id: 'L60', from: 'B14', to: 'S3p26' },
  {  id: 'L61', from: 'B15', to: 'S3p30' },
  {  id: 'L62', from: 'B16', to: 'S3p36' },
  {  id: 'L63', from: 'B17', to: 'S3p28' },
  {  id: 'L64', from: 'B18', to: 'S3p34' },
  {  id: 'L65', from: 'B19', to: 'S3p44' },
  {  id: 'L66', from: 'B20', to: 'S3p38' },
  {  id: 'L67', from: 'B21', to: 'S3p40' },
  {  id: 'L68', from: 'B22', to: 'S3p42' },
  {  id: 'L69', from: 'B23', to: 'S3p46' },
  {  id: 'L70', from: 'B24', to: 'S3p48' },
  {  id: 'L71', from: 'B25', to: 'S3p5' },
  {  id: 'L72', from: 'B26', to: 'S3p7' },
  {  id: 'L73', from: 'B27', to: 'S3p9' },
  {  id: 'L74', from: 'B28', to: 'S3p11' },
  {  id: 'L75', from: 'B29', to: 'S3p3' },
  {  id: 'L76', from: 'B30', to: 'S3p1' },
  {  id: 'L77', from: 'C1', to: 'S6p5' },
  {  id: 'L78', from: 'C2', to: 'S6p7' },
  {  id: 'L79', from: 'C3', to: 'S6p9' },
  {  id: 'L80', from: 'C4', to: 'S6p11' },
  {  id: 'L81', from: 'C5', to: 'S6p13' },
  {  id: 'L82', from: 'C6', to: 'S6p15' },
  {  id: 'L83', from: 'C7', to: 'S6p17' },
  {  id: 'L84', from: 'C8', to: 'S6p19' },
  {  id: 'L85', from: 'C9', to: 'S6p21' },
  {  id: 'L86', from: 'C10', to: 'S6p23' },
  {  id: 'L87', from: 'C11', to: 'S6p25' },
  {  id: 'L88', from: 'C12', to: 'S6p27' },
  {  id: 'L89', from: 'C13', to: 'S6p29' },
  {  id: 'L90', from: 'C14', to: 'S6p31' },
  {  id: 'L91', from: 'C15', to: 'S6p33' },
  {  id: 'L92', from: 'C16', to: 'S6p35' },
  {  id: 'L93', from: 'C17', to: 'S6p37' },
  {  id: 'L94', from: 'C18', to: 'S6p39' },
  {  id: 'L95', from: 'C19', to: 'S6p41' },
  {  id: 'L96', from: 'C20', to: 'S6p43' },
  {  id: 'L97', from: 'C21', to: 'S6p45' },
  {  id: 'L98', from: 'C22', to: 'S6p47' },
  {  id: 'L99', from: 'C23', to: 'S2p45' },
  {  id: 'L100', from: 'C24', to: 'S2p47' },
  {  id: 'L101', from: 'C25', to: 'S2p46' },
  {  id: 'L102', from: 'C26', to: 'S2p48' },
  {  id: 'L103', from: 'C27', to: 'S2p44' },
  {  id: 'L104', from: 'C28', to: 'S2p42' },
  {  id: 'L105', from: 'C29', to: 'S2p40' },
  {  id: 'L106', from: 'C30', to: 'S2p1' },
  {  id: 'L107', from: 'C31', to: 'S2p3' },
  {  id: 'L108', from: 'C32', to: 'S2p5' },
  {  id: 'L109', from: 'C33', to: 'S2p7' },
  {  id: 'L110', from: 'C34', to: 'S2p9' },
  {  id: 'L111', from: 'C35', to: 'S2p11' },
  {  id: 'L112', from: 'C36', to: 'S2p13' },
  {  id: 'L113', from: 'C37', to: 'S2p15' },
  {  id: 'L114', from: 'C38', to: 'S2p17' },
  {  id: 'L115', from: 'C39', to: 'S2p19' },
  {  id: 'L116', from: 'C40', to: 'S2p21' },
  {  id: 'L117', from: 'C41', to: 'S2p23' },
  {  id: 'L118', from: 'C42', to: 'S2p25' },
  {  id: 'L119', from: 'C43', to: 'S2p27' },
  {  id: 'L120', from: 'C44', to: 'S2p29' },
  {  id: 'L121', from: 'C45', to: 'S2p31' },
  {  id: 'L122', from: 'C46', to: 'S2p33' },
  {  id: 'L123', from: 'C47', to: 'S2p35' },
  {  id: 'L124', from: 'C48', to: 'S2p38' },
  {  id: 'L125', from: 'D1', to: 'S1p13' },
  {  id: 'L126', from: 'D2', to: 'S1p15' },
  {  id: 'L127', from: 'D3', to: 'S1p17' },
  {  id: 'L128', from: 'D4', to: 'S1p19' },
  {  id: 'L129', from: 'D5', to: 'S1p21' },
  {  id: 'L130', from: 'D6', to: 'S1p23' },
  {  id: 'L131', from: 'D7', to: 'S1p25' },
  {  id: 'L132', from: 'D8', to: 'S1p27' },
  {  id: 'L133', from: 'D9', to: 'S1p29' },
  {  id: 'L134', from: 'D10', to: 'S1p31' },
  {  id: 'L135', from: 'D11', to: 'S1p33' },
  {  id: 'L136', from: 'D12', to: 'S1p35' },
  {  id: 'L137', from: 'D13', to: 'S1p37' },
  {  id: 'L138', from: 'D14', to: 'S1p39' },
  {  id: 'L139', from: 'D15', to: 'S1p41' },
  {  id: 'L140', from: 'D16', to: 'S1p43' },
  {  id: 'L141', from: 'D17', to: 'S6p37' },
  {  id: 'L142', from: 'D18', to: 'S1p47' },
  {  id: 'L143', from: 'D25', to: 'S1p1' },
  {  id: 'L144', from: 'D26', to: 'S1p3' },
  {  id: 'L145', from: 'D27', to: 'S1p5' },
  {  id: 'L146', from: 'D28', to: 'S1p7' },
  {  id: 'L147', from: 'D29', to: 'S1p9' },
  {  id: 'L148', from: 'D30', to: 'S1p11' },
  {  id: 'L149', from: 'D31', to: 'S1p14' },
  {  id: 'L150', from: 'EdgeEth0', to: 'Demarc p1' },
  {  id: 'L151', from: 'EdgeEth1', to: 'B3' },
  {  id: 'L152', from: 'EdgeEth2', to: 'FB p4' },
  {  id: 'L153', from: 'FB1', to: 'S5 p1' },
  {  id: 'L154', from: 'FB3', to: 'Com p1' },
  {  id: 'L155', from: 'FB4', to: 'Eth2' },
  {  id: 'L156', from: 'COM1', to: 'FB1' },
]

// ----- Build Node/Port mappings -----
const activePorts = ref([])

// Map: portName -> { nodeId, handleId }
const portToNode = new Map()

function registerPorts(item) {
  for (const p of item.ports) {
    if (String(p).toLowerCase().includes('empty')) continue
    portToNode.set(p, { nodeId: item.id, handleId: p })
  }
}
panels.forEach(registerPorts)
switches.forEach(registerPorts)
extras.forEach(registerPorts)

// Adjacency: port -> Set(connected ports)
const adjacency = new Map()
for (const { from, to } of links) {
  if (!adjacency.has(from)) adjacency.set(from, new Set())
  if (!adjacency.has(to)) adjacency.set(to, new Set())
  adjacency.get(from).add(to)
  adjacency.get(to).add(from)
}

// ----- Build Nodes -----
const verticalGap = 240
const baseX = 0
const nodes = ref([])

// Panels stacked vertically
panels.forEach((p, idx) => {
  nodes.value.push({
    id: p.id,
    type: 'panelNode',
    position: { x: baseX, y: idx * verticalGap },
    data: {
      title: p.title,
      ports: p.ports,
      get activePorts() { return activePorts.value },
      onPortClick: (port) => onPortClick(port),
      onPortDblClick: (port) => onPortDblClick(port),
    },
    draggable: true,
    selectable: true,
  })
})

// Switches appear below panels
const switchesOffsetY = panels.length * verticalGap + 160
switches.forEach((s, idx) => {
  nodes.value.push({
    id: s.id,
    type: 'panelNode',
    position: { x: baseX, y: switchesOffsetY + idx * verticalGap },
    data: {
      title: s.title,
      ports: s.ports,
      get activePorts() { return activePorts.value },
      onPortClick: (port) => onPortClick(port),
      onPortDblClick: (port) => onPortDblClick(port),
    },
    draggable: true,
    selectable: true,
  })
})

// Extras appear below switches
const extrasOffsetY = switchesOffsetY + switches.length * verticalGap + 160
extras.forEach((e, idx) => {
  nodes.value.push({
    id: e.id,
    type: 'panelNode',
    position: { x: baseX, y: extrasOffsetY + idx * verticalGap },
    data: {
      title: e.title,
      ports: e.ports,
      get activePorts() { return activePorts.value },
      onPortClick: (port) => onPortClick(port),
      onPortDblClick: (port) => onPortDblClick(port),
    },
    draggable: true,
    selectable: true,
  })
})

// ----- Build Edges from links -----
const defaultEdgeStyle = { stroke: '#64748b', strokeWidth: 1.5 }
const highlightedEdgeStyle = { stroke: '#1C5D7D', strokeWidth: 2.5 }
const selectedEdgeStyle = {
  stroke: '#0B7AAA',
  strokeWidth: 3.5,
  filter: 'drop-shadow(0 0 0.75px rgba(12, 74, 110, 0.7))',
}

const edges = ref(
  links
    .map((lnk) => {
      const a = portToNode.get(lnk.from)
      const b = portToNode.get(lnk.to)
      if (!a || !b) return null
      return {
        id: lnk.id,
        source: a.nodeId,
        sourceHandle: a.handleId,
        target: b.nodeId,
        targetHandle: b.handleId,
        selectable: true,
        data: { from: lnk.from, to: lnk.to },
        style: defaultEdgeStyle,
      }
    })
    .filter(Boolean)
)

function updateEdgeStyles() {
  const set = new Set(activePorts.value)
  edges.value = edges.value.map((e) => {
    const isConnected = set.has(e.data?.from) && set.has(e.data?.to)
    const isSelected = e.id === selectedEdgeId.value
    let style = isSelected
      ? selectedEdgeStyle
      : isConnected
        ? highlightedEdgeStyle
        : defaultEdgeStyle
    if (selectedEdgeId.value && !isSelected) {
      style = { ...style, opacity: 0.3 }
    }
    return {
      ...e,
      animated: !!isSelected,
      zIndex: isSelected ? 10 : 0,
      label: isSelected ? e.id : undefined,
      labelBgPadding: [4, 2],
      labelBgBorderRadius: 4,
      labelBgStyle: isSelected ? { fill: '#E6EEF5', stroke: '#1C5D7D' } : undefined,
      labelStyle: isSelected ? { fill: '#0b2331', fontWeight: 600 } : undefined,
      style,
    }
  })
}

function setActivePorts(ports) {
  const uniq = Array.from(new Set(ports))
  activePorts.value = uniq
  updateEdgeStyles()
}

function onPortClick(port) {
  const connected = Array.from(adjacency.get(port) ?? [])
  selectedEdgeId.value = null
  setActivePorts([port, ...connected])
}

function onPortDblClick(port) {
  const candidates = edges.value.filter(e => e.data?.from === port || e.data?.to === port)
  if (candidates.length === 0) {
    clearHighlights()
    return
  }
  // If more than one (rare), pick deterministically by id
  const chosen = candidates.length === 1
    ? candidates[0]
    : candidates.slice().sort((a, b) => String(a.id).localeCompare(String(b.id)))[0]
  selectedEdgeId.value = chosen.id
  const a = chosen.data?.from
  const b = chosen.data?.to
  if (a && b) setActivePorts([a, b])
}

function onEdgeClick(event, edge) {
  // Prefer (event, edge); fallback to (custom) { edge }
  if (!edge) edge = event?.edge
  if (!edge) return
  const a = edge.data?.from
  const b = edge.data?.to
  if (a && b) {
    selectedEdgeId.value = edge.id
    setActivePorts([a, b])
  }
}

function clearHighlights() {
  selectedEdgeId.value = null
  setActivePorts([])
}

// Fit view on mount
const { fitView } = useVueFlow()
const selectedEdgeId = ref(null)
const nodeCycleIndex = new Map()

function onNodeDblClick(event, node) {
  // Prefer (event, node); fallback to (custom) { node }
  if (!node) node = event?.node
  if (!node) return
  const nodeId = node.id
  const connected = edges.value.filter(e => e.source === nodeId || e.target === nodeId)
  if (connected.length === 0) {
    clearHighlights()
    return
  }
  // Deterministic order (by edge id), then cycle selection per node
  const ordered = connected.slice().sort((a, b) => String(a.id).localeCompare(String(b.id)))
  const prevIdx = nodeCycleIndex.get(nodeId) ?? -1
  const nextIdx = (prevIdx + 1) % ordered.length
  nodeCycleIndex.set(nodeId, nextIdx)
  const chosen = ordered[nextIdx]
  selectedEdgeId.value = chosen.id
  // Highlight just the two endpoints like clicking the edge
  const a = chosen.data?.from
  const b = chosen.data?.to
  if (a && b) setActivePorts([a, b])
}
onMounted(() => {
  requestAnimationFrame(() => fitView({ padding: 0.2 }))
})
</script>

<style>
html, body, #app {
  height: 100%;
}

.vue-flow__minimap {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #e2e8f0;
}
</style>
