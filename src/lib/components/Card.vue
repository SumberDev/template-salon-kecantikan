<script setup>
/**
 * Kartu konten bergaris rambut (tanpa bayangan). title/description berupa teks yang sudah diterjemahkan.
 * Props: title, description, padded. Slot: default dan actions.
 */
defineProps({
	title: { type: String, default: undefined },
	description: { type: String, default: undefined },
	padded: { type: Boolean, default: true }
});
</script>

<template>
	<section class="min-w-0 rounded-[var(--radius-card)] border border-line bg-surface">
		<header v-if="title || $slots.actions" :class="['flex flex-wrap items-start justify-between gap-3 px-5 pt-5', padded ? '' : 'pb-4']">
			<div class="min-w-0">
				<h2 v-if="title" class="font-display text-lg leading-snug font-semibold text-fg">{{ title }}</h2>
				<p v-if="description" class="mt-0.5 text-sm text-muted">{{ description }}</p>
			</div>
			<div v-if="$slots.actions" class="flex shrink-0 items-center gap-2"><slot name="actions" /></div>
		</header>
		<div :class="padded ? 'p-5' : ''">
			<slot />
		</div>
	</section>
</template>
