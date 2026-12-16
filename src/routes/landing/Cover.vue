<script setup>
/** Sampul majalah: judul besar, adegan 3D terpotong tepi layar, judul edisi, dan cover lines. */
import { computed } from 'vue';
import ThreeCanvas from '../../lib/three/ThreeCanvas.vue';
import CoverArt from './CoverArt.vue';
import Button from '../../lib/components/Button.vue';
import { t, tm } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const loadScene = () => import('../../lib/three/scenes/cover.js');
const lines = computed(() => tm('landing.cover.lines'));
</script>

<template>
	<section class="relative isolate overflow-hidden">
		<div class="border-b border-line">
			<div class="mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-4 py-2.5 sm:px-8">
				<p class="folio">{{ t('landing.cover.masthead1') }}</p>
				<p class="folio hidden md:block">{{ t('landing.cover.masthead2') }}</p>
				<p class="folio">{{ t('landing.cover.masthead3') }}</p>
			</div>
		</div>

		<div class="mx-auto max-w-[84rem] px-4 pt-10 pb-12 sm:px-8 sm:pt-14 lg:pb-16">
			<div class="relative z-10">
				<h1
					class="fade-up max-w-[22ch] text-[clamp(2.6rem,8.2vw,8rem)] leading-[0.96] font-medium tracking-[-0.025em] text-balance text-fg lg:max-w-[13em]"
				>
					{{ t('landing.cover.title') }}
				</h1>
				<p class="fade-up mt-8 max-w-xl text-lg leading-relaxed text-fg/85 lg:max-w-[34rem]" style="animation-delay: 0.12s">
					{{ t('landing.cover.lede') }}
				</p>
				<div class="fade-up mt-7 flex flex-wrap gap-3" style="animation-delay: 0.2s">
					<Button :href="link('/dashboard')" size="lg">{{ t('landing.cover.cta') }}</Button>
					<Button href="#tarif" variant="outline" size="lg">{{ t('landing.cover.ctaTarif') }}</Button>
				</div>
			</div>

			<ThreeCanvas
				:load="loadScene"
				:label="t('landing.cover.sceneLabel')"
				class="pointer-events-none z-0 -mx-4 mt-8 h-[20rem] w-[calc(100%+2rem)] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:absolute lg:mx-0 lg:top-10 lg:right-0 lg:bottom-0 lg:mt-0 lg:h-auto lg:w-[52%] xl:w-[48%]"
			>
				<template #fallback><CoverArt /></template>
			</ThreeCanvas>

			<div class="relative z-10 mt-12 grid grid-cols-1 gap-8 border-t border-line pt-6 lg:mt-16 lg:max-w-[55%] lg:grid-cols-[0.85fr_1.15fr]">
				<div>
					<p class="folio">{{ t('landing.cover.issueLabel') }}</p>
					<p class="mt-2 font-display text-2xl leading-snug text-fg italic">{{ t('landing.cover.issue') }}</p>
				</div>
				<ol class="divide-y divide-line border-y border-line">
					<li v-for="l in lines" :key="l.page" class="flex items-baseline gap-4 py-2.5">
						<span class="folio w-14 shrink-0 text-accent-ink">{{ l.page }}</span>
						<span class="text-sm leading-snug text-fg">{{ l.text }}</span>
					</li>
				</ol>
			</div>
		</div>
	</section>
</template>
