<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '../../lib/components/Button.vue';
import Input from '../../lib/components/Input.vue';
import Checkbox from '../../lib/components/Checkbox.vue';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('auth.login.title')} · ${t('brand.name')}`);
const router = useRouter();

const email = ref('admin@contoh.id');
const password = ref('rahasia123');
const remember = ref(true);
const loading = ref(false);
/** @type {Record<string, string>} */
const errors = reactive({});

async function submit() {
	for (const k of Object.keys(errors)) delete errors[k];
	if (!/^\S+@\S+\.\S+$/.test(email.value)) errors.email = t('validation.email');
	if (password.value.length < 6) errors.password = t('validation.minPassword', { min: 6 });
	if (Object.keys(errors).length) return;
	loading.value = true;
	await new Promise((r) => setTimeout(r, 600));
	loading.value = false;
	toast.success(t('auth.login.success'));
	router.push('/dashboard');
}
</script>

<template>
	<h1 class="font-display text-[clamp(2.6rem,9vw,4rem)] leading-[1.02] font-medium tracking-tight text-balance text-fg">{{ t('auth.greet.login') }}</h1>
	<p class="mt-5 text-base text-muted"><span class="font-medium text-fg">{{ t('auth.login.title') }}.</span> {{ t('auth.login.subtitle') }}</p>

	<form class="mt-12 grid grid-cols-1 gap-7" novalidate @submit.prevent="submit">
		<Input line v-model="email" :label="t('form.email')" type="email" autocomplete="email" required :error="errors.email" />
		<Input
			line
			v-model="password"
			:label="t('form.password')"
			type="password"
			autocomplete="current-password"
			required
			:error="errors.password"
		/>
		<div class="flex items-center justify-between gap-3">
			<Checkbox v-model="remember" :label="t('auth.login.remember')" />
			<a :href="link('/forgot-password')" class="inline-flex min-h-8 items-center text-sm font-medium text-primary hover:underline">{{
				t('auth.login.forgot')
			}}</a>
		</div>
		<Button type="submit" size="lg" class="justify-self-start" :loading="loading">{{ t('auth.login.submit') }}</Button>
	</form>

	<p class="mt-10 text-sm text-muted">
		{{ t('auth.login.noAccount') }}
		<a :href="link('/register')" class="font-semibold text-primary hover:underline">{{ t('auth.login.register') }}</a>
	</p>
</template>
