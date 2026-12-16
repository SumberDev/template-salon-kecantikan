<script setup>
/** Lencana status berwarna. Prop tone dan dot, isi lewat slot. */
defineProps({
	/** @type {import('vue').PropType<'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
	tone: { type: String, default: 'neutral' },
	dot: { type: Boolean, default: false }
});

const tones = {
	neutral: 'bg-surface-2 text-muted',
	primary: 'bg-primary-soft text-primary-soft-fg',
	accent: 'bg-accent/25 text-accent-ink',
	success: 'bg-ok-soft text-ok',
	warning: 'bg-warn-soft text-warn',
	danger: 'bg-bad-soft text-bad',
	info: 'bg-info-soft text-info'
};
</script>

<template>
	<span :class="['inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap', tones[tone] ?? tones.neutral]">
		<span v-if="dot" class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
		<slot />
	</span>
</template>
