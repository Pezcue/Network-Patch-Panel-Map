<template>
  <div class="panel-node">
    <div class="panel-header">{{ effectiveTitle }}</div>
    <div class="ports-grid">
      <div
        v-for="port in effectivePorts"
        :key="port"
        class="port-tile"
        :class="{ empty: isEmpty(port), active: activeSet.has(port) }"
        @click.stop="handlePortClick(port)"
        @dblclick.stop="handlePortDblClick(port)"
      >
        <div class="port-label">{{ port }}</div>
        <Handle
          type="target"
          :id="port"
          :position="Position.Left"
          :style="handleStyleLeft"
        />
        <Handle
          type="source"
          :id="port"
          :position="Position.Right"
          :style="handleStyleRight"
        />
      </div>
    </div>
  </div>
  
</template>

<script setup>
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'

const props = defineProps({
  id: { type: String, required: false },
  // Direct props per requirements
  title: { type: String, required: false },
  ports: { type: Array, required: false, default: () => [] },
  // Optional highlighting + click callback (also allowed via data)
  activePorts: { type: Array, required: false, default: () => [] },
  onPortClick: { type: Function, required: false },
  onPortDblClick: { type: Function, required: false },
  // Vue Flow will pass a single `data` prop; support that too.
  data: { type: Object, required: false },
})

const effectiveTitle = computed(() => props.title ?? props.data?.title ?? '')
const effectivePorts = computed(() =>
  (props.ports && props.ports.length ? props.ports : (props.data?.ports ?? []))
)
const activeSet = computed(() => {
  const list = props.activePorts && props.activePorts.length
    ? props.activePorts
    : (props.data?.activePorts ?? [])
  return new Set(list)
})

const handleStyleLeft = { left: '-8px', transform: 'none' }
const handleStyleRight = { right: '-8px', transform: 'none' }

function isEmpty(port) {
  return String(port).toLowerCase().includes('empty')
}

function handlePortClick(port) {
  const cb = props.onPortClick || props.data?.onPortClick
  if (cb && !isEmpty(port)) cb(port)
}

function handlePortDblClick(port) {
  const cb = props.onPortDblClick || props.data?.onPortDblClick
  if (cb && !isEmpty(port)) cb(port)
}
</script>

<style scoped>
.panel-node {
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  background: white;
  color: #0f172a;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  min-width: 520px;
  padding: 12px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
}

.panel-header {
  font-weight: 600;
  margin-bottom: 10px;
  font-size: 14px;
}

.ports-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 8px;
}

.port-tile {
  position: relative;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 8px 10px;
  text-align: center;
  font-size: 12px;
  cursor: pointer;
  transition: border-color 120ms ease, background 120ms ease, box-shadow 120ms ease;
}

.port-tile:hover {
  border-color: #94a3b8;
  box-shadow: 0 1px 0 rgba(0,0,0,0.02);
}

.port-tile.active {
  border-color: #1C5D7D;
  background: #E6EEF5;
}

.port-tile.empty {
  color: #64748b;
  background: #f1f5f9;
  border-style: dashed;
  cursor: default;
}

.port-label {
  pointer-events: none;
  user-select: none;
}

/* Position the handles at mid-left and mid-right of each tile */
:deep(.vue-flow__handle) {
  width: 8px;
  height: 8px;
  border: 1px solid #1C5D7D;
  background: white;
}

.port-tile :deep(.vue-flow__handle[data-handlepos="left"]) {
  position: absolute;
  top: 50%;
  left: -8px;
  transform: translateY(-50%);
  background: #ffffff;
}

.port-tile :deep(.vue-flow__handle[data-handlepos="right"]) {
  position: absolute;
  top: 50%;
  right: -8px;
  transform: translateY(-50%);
  background: #ffffff;
}

.port-tile.empty :deep(.vue-flow__handle) {
  border-color: #94a3b8;
}
</style>
