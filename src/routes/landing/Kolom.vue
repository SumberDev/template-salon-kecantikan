<script setup>
/** Rubrik pendek: tiga kolom teks bergaris pemisah, tanpa ikon dan tanpa kartu. */
import { computed } from 'vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('landing.short.items'));
</script>

<template>
	<section class="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
		<h2 class="folio border-y border-line py-3">{{ t('landing.short.title') }}</h2>
		<div class="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
			<article v-for="(it, i) in items" :key="it.name" :class="['py-8 md:py-10', i > 0 ? 'md:px-8' : 'md:pr-8', i === items.length - 1 ? 'md:pr-0' : '']">
				<h3 class="font-display text-2xl leading-snug font-medium">{{ it.name }}</h3>
				<p class="mt-3 max-w-[28rem] leading-relaxed text-fg/85">{{ it.text }}</p>
			</article>
		</div>
		<div class="border-t border-line"></div>
	</section>
</template>
