<script setup>
/** Kolom tanya jawab redaksi: <details> bawaan (dapat diakses keyboard), judul menempel di kiri pada layar lebar. */
import { computed } from 'vue';
import { Plus } from '@lucide/vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('landing.faq.items'));
</script>

<template>
	<section id="faq" class="mx-auto max-w-[70rem] scroll-mt-20 px-4 py-16 sm:px-8 lg:py-24">
		<div class="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_1fr] lg:gap-16">
			<div>
				<p class="folio">{{ t('landing.faq.kicker') }}</p>
				<h2 class="mt-3 text-4xl leading-tight font-medium tracking-tight">{{ t('landing.faq.title') }}</h2>
			</div>
			<div class="border-t border-fg/30">
				<details v-for="it in items" :key="it.q" class="group border-b border-line">
					<summary class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg leading-snug font-medium marker:content-none [&::-webkit-details-marker]:hidden">
						{{ it.q }}
						<Plus class="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
					</summary>
					<p class="max-w-[38rem] pb-6 leading-relaxed text-fg/85">{{ it.a }}</p>
				</details>
			</div>
		</div>
	</section>
</template>
