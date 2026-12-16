<script setup>
/** Rubrik 03: rak produk (botol SVG buatan sendiri) dengan penanda kedaluwarsa, lalu kolom teks sempit dengan catatan pinggir. */
import { t } from '../../lib/i18n/index.js';

const items = [
	{ n: 1, state: 'ok', shape: 'serum' },
	{ n: 2, state: 'soon', shape: 'toner' },
	{ n: 3, state: 'soon', shape: 'jar' },
	{ n: 4, state: 'over', shape: 'cream' },
	{ n: 5, state: 'ok', shape: 'oil' }
];
const tagCls = {
	ok: 'bg-ok-soft text-ok',
	soon: 'bg-warn-soft text-warn',
	over: 'bg-bad-soft text-bad'
};
const stateKey = { ok: 'tag1', soon: 'tag2', over: 'tag3' };
</script>

<template>
	<section class="mx-auto max-w-[64rem] px-4 py-16 sm:px-8 lg:py-24">
		<div class="text-center">
			<span class="font-display text-5xl leading-none font-light text-accent-ink tabular-nums">03</span>
			<p class="folio mt-3">{{ t('landing.rubrik.label') }} · {{ t('landing.r3.kicker') }}</p>
			<h2 class="mx-auto mt-3 max-w-[20ch] text-[2.2rem] leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">{{ t('landing.r3.title') }}</h2>
		</div>

		<div class="mt-12 sm:mt-14" role="group" :aria-label="t('landing.r3.shelfLabel')">
			<ul class="grid grid-cols-5 items-end gap-1 sm:gap-6">
				<li v-for="it in items" :key="it.n" class="flex min-w-0 flex-col items-center text-center">
					<svg viewBox="0 0 60 110" class="h-24 w-auto sm:h-32" aria-hidden="true" fill="none" stroke="var(--primary)" stroke-width="1.5">
						<template v-if="it.shape === 'serum'">
							<rect x="14" y="40" width="32" height="64" rx="8" fill="var(--primary-soft)" />
							<rect x="22" y="26" width="16" height="14" fill="var(--surface-2)" />
							<path d="M26 26V10a4 4 0 0 1 8 0v16" stroke="var(--accent)" fill="var(--accent)" fill-opacity="0.5" />
							<rect x="19" y="62" width="22" height="22" fill="var(--surface)" stroke-width="1" />
						</template>
						<template v-else-if="it.shape === 'toner'">
							<rect x="10" y="38" width="40" height="66" rx="10" fill="var(--primary-soft)" />
							<rect x="22" y="24" width="16" height="14" fill="var(--surface-2)" />
							<rect x="20" y="14" width="20" height="12" rx="3" fill="var(--accent)" fill-opacity="0.5" stroke="var(--accent)" />
							<rect x="15" y="60" width="30" height="26" fill="var(--surface)" stroke-width="1" />
						</template>
						<template v-else-if="it.shape === 'jar'">
							<rect x="6" y="66" width="48" height="38" rx="8" fill="var(--primary-soft)" />
							<rect x="4" y="52" width="52" height="16" rx="5" fill="var(--accent)" fill-opacity="0.5" stroke="var(--accent)" />
							<rect x="14" y="76" width="32" height="18" fill="var(--surface)" stroke-width="1" />
						</template>
						<template v-else-if="it.shape === 'cream'">
							<rect x="8" y="78" width="44" height="26" rx="7" fill="var(--primary-soft)" />
							<rect x="6" y="68" width="48" height="12" rx="4" fill="var(--accent)" fill-opacity="0.5" stroke="var(--accent)" />
							<rect x="14" y="84" width="32" height="12" fill="var(--surface)" stroke-width="1" />
						</template>
						<template v-else>
							<rect x="16" y="46" width="28" height="58" rx="6" fill="var(--primary-soft)" />
							<path d="M24 46V28h12v18" fill="var(--surface-2)" />
							<rect x="22" y="18" width="16" height="12" rx="3" fill="var(--accent)" fill-opacity="0.5" stroke="var(--accent)" />
							<rect x="20" y="66" width="20" height="24" fill="var(--surface)" stroke-width="1" />
						</template>
					</svg>
					<p class="mt-3 w-full truncate text-xs font-medium sm:text-sm">{{ t(`landing.r3.item${it.n}`) }}</p>
					<p :class="['mt-1.5 w-full rounded-[6px] px-1 py-1 text-[11px] leading-tight font-medium sm:text-xs', tagCls[it.state]]">
						<span class="block truncate sm:overflow-visible sm:whitespace-normal">{{ t(`landing.r3.${stateKey[it.state]}`) }}</span>
						<span class="block opacity-90">{{ t(`landing.r3.d${it.n}`) }}</span>
					</p>
				</li>
			</ul>
			<div class="hatch mt-3 h-3 border-y border-fg/40" aria-hidden="true"></div>
		</div>

		<div class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_15rem] lg:gap-12">
			<div class="text-[1.0625rem] leading-[1.8] text-fg/90">
				<p>{{ t('landing.r3.p1') }}</p>
				<p class="mt-5">{{ t('landing.r3.p2') }}</p>
			</div>
			<aside class="border-t border-line pt-4 font-display text-base leading-relaxed text-muted italic lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
				{{ t('landing.r3.aside') }}
			</aside>
		</div>
	</section>
</template>
