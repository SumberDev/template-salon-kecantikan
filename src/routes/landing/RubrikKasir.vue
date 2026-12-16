<script setup>
/** Rubrik 02: nota bergaya kertas + teks dua kolom + kartu member bertitik. */
import { t } from '../../lib/i18n/index.js';

const used = 7;
const total = 10;
const lines = [
	{ key: 'l1', amount: 'Rp 4.800.000' },
	{ key: 'l2', amount: 'Rp 450.000' },
	{ key: 'l3', amount: 'Rp 5.250.000', strong: true, rule: true },
	{ key: 'l4', amount: 'Rp 1.500.000' },
	{ key: 'l5', amount: 'Rp 1.750.000' },
	{ key: 'l6', amount: 'Rp 2.000.000', strong: true, rule: true }
];
</script>

<template>
	<section class="border-y border-line bg-paper">
		<div class="mx-auto max-w-[72rem] px-4 py-16 sm:px-8 lg:py-24">
			<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10">
				<span class="font-display text-5xl leading-none font-light text-accent-ink tabular-nums">02</span>
				<div class="min-w-0">
					<p class="folio">{{ t('landing.rubrik.label') }} · {{ t('landing.r2.kicker') }}</p>
					<h2 class="mt-2 max-w-[22ch] text-[2.2rem] leading-[1.1] font-medium tracking-tight text-balance sm:text-[2.75rem]">{{ t('landing.r2.title') }}</h2>
				</div>
			</div>

			<div class="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
				<div class="min-w-0">
					<div class="rounded-[4px] border border-line bg-surface px-5 py-6 font-mono text-[13px] sm:px-6">
						<div class="flex items-baseline justify-between gap-4 border-b border-dashed border-line pb-3">
							<span class="font-semibold tracking-wider uppercase">{{ t('brand.name') }}</span>
							<span class="text-muted">{{ t('landing.r2.receipt') }}</span>
						</div>
						<p class="mt-3 text-muted">{{ t('landing.r2.receiptFor') }}</p>
						<ul class="mt-4 grid grid-cols-1 gap-2">
							<li
								v-for="l in lines"
								:key="l.key"
								:class="['flex items-baseline gap-2', l.strong ? 'font-semibold' : '', l.rule ? 'mt-2 border-t border-dashed border-line pt-3' : '']"
							>
								<span class="min-w-0">{{ t(`landing.r2.${l.key}`) }}</span>
								<span class="leader"></span>
								<span class="shrink-0 tabular-nums">{{ l.amount }}</span>
							</li>
						</ul>
					</div>

					<div class="mt-6 rounded-[var(--radius-card)] border border-line bg-surface p-4">
						<p class="folio">{{ t('landing.r2.member') }}</p>
						<div class="mt-3 flex items-center justify-between gap-3">
							<div class="flex gap-1.5" aria-hidden="true">
								<span
									v-for="n in total"
									:key="n"
									:class="['size-4 rounded-full border', n <= used ? 'border-primary bg-primary' : 'border-primary bg-transparent']"
								></span>
							</div>
							<span class="text-sm font-medium text-primary tabular-nums">{{ t('landing.r2.memberLeft') }}</span>
						</div>
					</div>
				</div>

				<div class="grid min-w-0 grid-cols-1 gap-x-10 gap-y-5 text-[1.0625rem] leading-[1.8] text-fg/90 lg:grid-cols-2 lg:content-start">
					<p class="dropcap">{{ t('landing.r2.p1') }}</p>
					<div class="grid grid-cols-1 gap-5">
						<p>{{ t('landing.r2.p2') }}</p>
						<p>{{ t('landing.r2.p3') }}</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
