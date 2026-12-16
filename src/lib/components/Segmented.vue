<script setup>
/**
 * Kontrol pilihan segmen (filter cepat). Bisa digulir mendatar di layar sempit.
 * Pakai: Segmented dengan v-model, daftar options (value, label, count) dan aria-label dari i18n.
 */
const model = defineModel({ type: String, default: '' });
defineProps({
	/** @type {import('vue').PropType<{ value: string, label: string, count?: number }[]>} */
	options: { type: Array, required: true },
	ariaLabel: { type: String, required: true }
});
</script>

<template>
	<div class="relative max-w-full overflow-x-auto" role="group" :aria-label="ariaLabel">
		<div class="inline-flex gap-1 rounded-[14px] border border-line bg-surface p-1">
			<button
				v-for="o in options"
				:key="o.value"
				type="button"
				:aria-pressed="model === o.value"
				:class="[
					'inline-flex h-10 items-center gap-1.5 rounded-[10px] px-3 text-sm font-medium whitespace-nowrap transition',
					model === o.value ? 'bg-primary text-primary-fg' : 'text-muted hover:bg-surface-2 hover:text-fg'
				]"
				@click="model = o.value"
			>
				{{ o.label }}
				<span v-if="o.count != null" class="text-xs tabular-nums">{{ o.count }}</span>
			</button>
		</div>
	</div>
</template>
