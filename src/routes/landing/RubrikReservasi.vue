<script setup>
/** Rubrik 01: artikel + potongan papan jadwal (HTML) + pull quote. */
import { computed } from 'vue';
import { t, tm } from '../../lib/i18n/index.js';

const rows = computed(() => tm('landing.r1.rows'));
const hours = ['14.00', '15.00', '16.00'];
/** Blok pada papan: baris, kolom awal, jumlah kolom (tiap kolom 30 menit), jenis. */
const blocks = [
	{ row: 0, from: 1, span: 4, key: 'b1', kind: 'ok' },
	{ row: 0, from: 5, span: 2, key: 'b4', kind: 'wait' },
	{ row: 1, from: 1, span: 2, key: 'b2', kind: 'ok' },
	{ row: 1, from: 3, span: 2, key: 'b5', kind: 'refused' },
	{ row: 2, from: 2, span: 3, key: 'b3', kind: 'ok' }
];
const kindCls = {
	ok: 'border-l-2 border-primary bg-primary-soft text-primary-soft-fg',
	wait: 'border-l-2 border-accent-ink bg-accent/25 text-accent-ink',
	refused: 'hatch border border-dashed border-bad text-bad'
};
</script>

<template>
	<section id="rubrik" class="mx-auto max-w-[84rem] scroll-mt-20 px-4 py-14 sm:px-8 lg:py-20">
		<div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5">
				<p class="flex items-baseline gap-3">
					<span class="font-display text-5xl leading-none font-light text-accent-ink tabular-nums">01</span>
					<span class="folio">{{ t('landing.rubrik.label') }} · {{ t('landing.r1.kicker') }}</span>
				</p>
				<h2 class="double-rule mt-5 max-w-[16ch] text-[2.4rem] leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
					{{ t('landing.r1.title') }}
				</h2>
				<p class="dropcap mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.8] text-fg/90">{{ t('landing.r1.p1') }}</p>
				<p class="mt-5 max-w-[34rem] text-[1.0625rem] leading-[1.8] text-fg/90">{{ t('landing.r1.p2') }}</p>
			</div>

			<div class="min-w-0 lg:col-span-7 lg:pt-6">
				<div class="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-6">
					<p class="folio mb-4">{{ t('landing.r1.boardTitle') }}</p>
					<div class="relative overflow-x-auto">
						<div class="min-w-[32rem]">
							<div class="grid grid-cols-[6rem_1fr] border-b border-line pb-2">
								<span></span>
								<div class="grid grid-cols-3 text-xs text-muted tabular-nums">
									<span v-for="h in hours" :key="h">{{ h }}</span>
								</div>
							</div>
							<div v-for="(r, i) in rows" :key="r.who" class="grid grid-cols-[6rem_1fr] items-center border-b border-dotted border-line">
								<div class="py-3">
									<p class="text-sm font-medium">{{ r.who }}</p>
									<p class="text-xs text-muted">{{ r.role }}</p>
								</div>
								<div class="grid h-14 grid-cols-6 items-center gap-x-0.5 py-2">
									<template v-for="b in blocks.filter((x) => x.row === i)" :key="b.key">
										<div
											:class="['flex h-full min-w-0 items-center rounded-[8px] px-2 text-xs font-medium', kindCls[b.kind]]"
											:style="{ gridColumn: `${b.from} / span ${b.span}` }"
										>
											<span class="truncate">{{ t(`landing.r1.${b.key}`) }}</span>
										</div>
									</template>
								</div>
							</div>
						</div>
					</div>
					<p class="mt-4 flex items-start gap-2 text-sm text-bad">
						<span class="hatch mt-1 inline-block h-3.5 w-5 shrink-0 rounded-sm border border-dashed border-bad" aria-hidden="true"></span>
						{{ t('landing.r1.note') }}
					</p>
					<div class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
						<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-sm bg-primary" aria-hidden="true"></span>{{ t('landing.r1.legend1') }}</span>
						<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-sm bg-accent" aria-hidden="true"></span>{{ t('landing.r1.legend2') }}</span>
					</div>
				</div>

				<figure class="mt-10 border-l-2 border-accent pl-6 sm:ml-12">
					<blockquote class="font-display text-[1.65rem] leading-snug text-balance italic sm:text-3xl">“{{ t('landing.r1.quote') }}”</blockquote>
					<figcaption class="mt-4 text-sm text-muted">{{ t('landing.r1.quoteBy') }}</figcaption>
				</figure>
			</div>
		</div>
	</section>
</template>
