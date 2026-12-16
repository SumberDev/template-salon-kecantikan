<script setup>
/** Daftar tarif ala halaman belakang majalah: tabel dengan garis titik, bukan kartu harga. */
import { computed } from 'vue';
import { t, tm } from '../../lib/i18n/index.js';

const cols = computed(() => tm('landing.tarif.cols'));
const rows = computed(() => tm('landing.tarif.rows'));
</script>

<template>
	<section id="tarif" class="scroll-mt-20 border-y border-line bg-paper">
		<div class="mx-auto max-w-[64rem] px-4 py-16 sm:px-8 lg:py-20">
			<p class="folio">{{ t('landing.tarif.kicker') }}</p>
			<h2 class="double-rule mt-3 text-4xl leading-tight font-medium tracking-tight sm:text-5xl">{{ t('landing.tarif.title') }}</h2>
			<p class="mt-6 max-w-2xl leading-relaxed text-fg/85">{{ t('landing.tarif.intro') }}</p>

			<div class="relative mt-8 overflow-x-auto">
				<table class="w-full min-w-[40rem] border-collapse text-left">
					<thead>
						<tr class="border-b border-fg/30 text-[11px] tracking-[0.12em] text-muted uppercase">
							<th v-for="(c, i) in cols" :key="c" scope="col" :class="['py-3 pr-4 font-semibold', i >= 2 ? 'text-right' : '']">{{ c }}</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="r in rows" :key="r.name" class="border-b border-dotted border-fg/30 align-baseline">
							<th scope="row" class="py-5 pr-4 font-display text-2xl font-medium whitespace-nowrap">{{ r.name }}</th>
							<td class="max-w-[16rem] py-5 pr-4 text-sm leading-snug text-fg/85">{{ r.fit }}</td>
							<td class="py-5 pr-4 text-right tabular-nums">{{ r.therapists }}</td>
							<td class="py-5 pr-4 text-right tabular-nums">{{ r.rooms }}</td>
							<td class="py-5 pr-4 text-right tabular-nums">{{ r.branches }}</td>
							<td class="py-5 text-right font-display text-xl font-semibold whitespace-nowrap tabular-nums">{{ r.price }}</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p class="mt-5 text-sm text-muted">{{ t('landing.tarif.note') }}</p>
		</div>
	</section>
</template>
