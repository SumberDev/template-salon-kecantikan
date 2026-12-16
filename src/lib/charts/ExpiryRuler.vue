<script setup>
/**
 * Penggaris umur simpan: dari sudah lewat (merah), segera (kuning, batas 60 hari), sampai aman (hijau).
 * Props: days (sisa hari, boleh negatif) dan ariaLabel.
 */
import { computed } from 'vue';
import { t } from '../i18n/index.js';

const props = defineProps({
	days: { type: Number, required: true },
	ariaLabel: { type: String, required: true }
});
const MIN = -30;
const MAX = 180;
const W = 440;
const pad = 12;
const x = (/** @type {number} */ d) => pad + ((Math.min(MAX, Math.max(MIN, d)) - MIN) / (MAX - MIN)) * (W - pad * 2);
const marker = computed(() => x(props.days));
const ticks = [-30, 0, 60, 120, 180];
</script>

<template>
	<svg :viewBox="`0 0 ${W} 96`" class="h-auto w-full" role="img" :aria-label="ariaLabel">
		<rect :x="x(MIN)" y="38" :width="x(0) - x(MIN)" height="16" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-opacity="0.5" />
		<rect :x="x(0)" y="38" :width="x(60) - x(0)" height="16" fill="var(--warn-soft)" stroke="var(--warn)" stroke-opacity="0.5" />
		<rect :x="x(60)" y="38" :width="x(MAX) - x(60)" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" stroke-opacity="0.5" />
		<g v-for="tk in ticks" :key="tk">
			<line :x1="x(tk)" :x2="x(tk)" y1="54" y2="62" stroke="var(--muted)" />
			<text :x="x(tk)" y="78" text-anchor="middle" font-size="13" fill="var(--muted)">{{ tk }}</text>
		</g>
		<path :d="`M${marker} 36 l-7 -12 h14 z`" fill="var(--fg)" />
		<text :x="Math.min(W - 8, Math.max(8, marker))" y="14" :text-anchor="marker > W - 60 ? 'end' : marker < 60 ? 'start' : 'middle'" font-size="13" font-weight="600" fill="var(--fg)">{{ t('chart.daysLeft', { n: days }) }}</text>
		<text :x="W - pad" y="94" text-anchor="end" font-size="11" fill="var(--muted)">{{ t('chart.daysUnit') }}</text>
	</svg>
</template>
