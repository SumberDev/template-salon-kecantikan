<script setup>
/**
 * Isi ruangan per jam: tinggi batang = jumlah ruangan terpakai dari kapasitas. Jam yang diminta tamu diberi tanda.
 * Props: data [{ hour, value }], capacity, highlight (jam yang ditandai), ariaLabel.
 */
import { computed } from 'vue';
import { t } from '../i18n/index.js';

const props = defineProps({
	/** @type {import('vue').PropType<{ hour: number, value: number }[]>} */
	data: { type: Array, required: true },
	capacity: { type: Number, default: 6 },
	highlight: { type: Number, default: -1 },
	ariaLabel: { type: String, required: true }
});
const W = 440;
const H = 170;
const pad = { t: 14, r: 6, b: 30, l: 26 };
const innerW = W - pad.l - pad.r;
const innerH = H - pad.t - pad.b;
const slot = computed(() => innerW / props.data.length);
const bars = computed(() =>
	props.data.map((d, i) => {
		const h = (d.value / props.capacity) * innerH;
		const full = d.value >= props.capacity;
		return { ...d, h, x: pad.l + slot.value * i + slot.value * 0.16, w: slot.value * 0.68, full, on: d.hour === Math.floor(props.highlight) };
	})
);
</script>

<template>
	<svg :viewBox="`0 0 ${W} ${H}`" class="h-auto w-full" role="img" :aria-label="ariaLabel">
		<g v-for="g in [0, props.capacity / 2, props.capacity]" :key="g">
			<line :x1="pad.l" :x2="W - pad.r" :y1="pad.t + innerH * (1 - g / capacity)" :y2="pad.t + innerH * (1 - g / capacity)" stroke="var(--line)" :stroke-dasharray="g === 0 ? '' : '2 5'" />
			<text :x="pad.l - 6" :y="pad.t + innerH * (1 - g / capacity)" dy="0.35em" text-anchor="end" font-size="13" fill="var(--muted)">{{ g }}</text>
		</g>
		<g v-for="b in bars" :key="b.hour">
			<rect v-if="b.on" :x="b.x - 4" :y="pad.t - 6" :width="b.w + 8" :height="innerH + 6" rx="6" fill="var(--accent)" fill-opacity="0.22" />
			<rect :x="b.x" :y="pad.t + innerH - b.h" :width="b.w" :height="Math.max(b.h, 0)" rx="4" :fill="b.full ? 'var(--bad)' : 'var(--primary)'" :fill-opacity="b.value ? 0.85 : 0" />
			<text :x="b.x + b.w / 2" :y="H - 10" text-anchor="middle" font-size="13" :font-weight="b.on ? 700 : 400" :fill="b.on ? 'var(--fg)' : 'var(--muted)'">{{ b.hour }}</text>
		</g>
		<text :x="W - pad.r" :y="10" text-anchor="end" font-size="12" fill="var(--muted)">{{ t('chart.roomsOf', { n: capacity }) }}</text>
	</svg>
</template>
