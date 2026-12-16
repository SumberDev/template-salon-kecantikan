<script setup>
/** Judul halaman dashboard bergaya kepala rubrik: folio, judul serif, garis ganda, aksi. */
defineProps({
	title: { type: String, required: true },
	description: { type: String, default: undefined },
	folio: { type: String, default: undefined }
});
</script>

<template>
	<div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div class="min-w-0">
			<p v-if="folio" class="folio mb-1.5">{{ folio }}</p>
			<h1 class="font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-fg sm:text-[2.1rem]">{{ title }}</h1>
			<p v-if="description" class="mt-1.5 max-w-2xl text-sm text-muted">{{ description }}</p>
		</div>
		<div v-if="$slots.actions" class="flex flex-wrap items-center gap-2"><slot name="actions" /></div>
	</div>
</template>
