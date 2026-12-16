<script setup>
/** Landing "Sampul Majalah": sampul 3D, tiga rubrik, rubrik pendek, daftar tarif, tanya redaksi, kolofon. */
import LandingNav from './landing/LandingNav.vue';
import Cover from './landing/Cover.vue';
import RubrikReservasi from './landing/RubrikReservasi.vue';
import RubrikKasir from './landing/RubrikKasir.vue';
import RubrikStok from './landing/RubrikStok.vue';
import Kolom from './landing/Kolom.vue';
import Tarif from './landing/Tarif.vue';
import Faq from './landing/Faq.vue';
import Kolofon from './landing/Kolofon.vue';
import { t } from '../lib/i18n/index.js';
import { useTitle } from '../lib/utils/head.js';

useTitle(() => `${t('brand.name')}: ${t('landing.cover.masthead1')}`);
</script>

<template>
	<a href="#main" class="sr-only z-[60] rounded-lg bg-primary text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2">{{ t('a11y.skipToContent') }}</a>
	<LandingNav />
	<main id="main">
		<Cover />
		<RubrikReservasi />
		<RubrikKasir />
		<RubrikStok />
		<Kolom />
		<Tarif />
		<Faq />
	</main>
	<Kolofon />
</template>
