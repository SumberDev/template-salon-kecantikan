<script setup>
import { ref } from 'vue';
import Button from '../../lib/components/Button.vue';
import Input from '../../lib/components/Input.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('auth.forgot.title')} · ${t('brand.name')}`);

const email = ref('');
const sent = ref(false);
const loading = ref(false);
const error = ref('');

async function submit() {
	error.value = /^\S+@\S+\.\S+$/.test(email.value) ? '' : t('validation.email');
	if (error.value) return;
	loading.value = true;
	await new Promise((r) => setTimeout(r, 600));
	loading.value = false;
	sent.value = true;
}
</script>

<template>
	<div v-if="!sent">
		<h1 class="font-display text-[clamp(2.6rem,9vw,4rem)] leading-[1.02] font-medium tracking-tight text-balance text-fg">{{ t('auth.greet.forgot') }}</h1>
		<p class="mt-5 text-base text-muted"><span class="font-medium text-fg">{{ t('auth.forgot.title') }}.</span> {{ t('auth.forgot.subtitle') }}</p>
		<form class="mt-12 grid grid-cols-1 gap-7" novalidate @submit.prevent="submit">
			<Input line v-model="email" :label="t('form.email')" type="email" autocomplete="email" required :error="error || undefined" />
			<Button type="submit" size="lg" class="justify-self-start" :loading="loading">{{ t('auth.forgot.submit') }}</Button>
		</form>
		<a :href="link('/login')" class="mt-10 inline-flex min-h-8 items-center text-sm font-medium text-muted hover:text-fg">
			{{ t('auth.forgot.back') }}
		</a>
	</div>
	<div v-else>
		<h1 class="font-display text-[clamp(2.6rem,9vw,4rem)] leading-[1.02] font-medium tracking-tight text-balance text-fg">{{ t('auth.forgot.sentTitle') }}</h1>
		<p class="mt-5 text-base text-muted">{{ t('auth.forgot.sentText', { email }) }}</p>
		<Button :href="link('/login')" variant="outline" class="mt-10">{{ t('auth.forgot.back') }}</Button>
	</div>
</template>
