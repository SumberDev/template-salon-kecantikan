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

useTitle(() => `${t('auth.register.title')} · ${t('brand.name')}`);
const router = useRouter();

const form = reactive({ name: '', business: '', email: '', password: '' });
const agree = ref(false);
const loading = ref(false);
/** @type {Record<string, string>} */
const errors = reactive({});

async function submit() {
	for (const k of Object.keys(errors)) delete errors[k];
	if (form.name.trim().length < 3) errors.name = t('validation.required');
	if (form.business.trim().length < 2) errors.business = t('validation.required');
	if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = t('validation.email');
	if (form.password.length < 8) errors.password = t('validation.minPassword', { min: 8 });
	if (!agree.value) errors.agree = t('validation.agree');
	if (Object.keys(errors).length) return;
	loading.value = true;
	await new Promise((r) => setTimeout(r, 700));
	loading.value = false;
	toast.success(t('auth.register.success'));
	router.push('/dashboard');
}
</script>

<template>
	<h1 class="font-display text-[clamp(2.6rem,9vw,4rem)] leading-[1.02] font-medium tracking-tight text-balance text-fg">{{ t('auth.greet.register') }}</h1>
	<p class="mt-5 text-base text-muted"><span class="font-medium text-fg">{{ t('auth.register.title') }}.</span> {{ t('auth.register.subtitle') }}</p>

	<form class="mt-8 grid grid-cols-1 gap-5" novalidate @submit.prevent="submit">
		<Input line v-model="form.name" :label="t('form.fullName')" autocomplete="name" required :error="errors.name" />
		<Input line v-model="form.business" :label="t('form.businessName')" autocomplete="organization" required :error="errors.business" />
		<Input line v-model="form.email" :label="t('form.email')" type="email" autocomplete="email" required :error="errors.email" />
		<Input
			line
			v-model="form.password"
			:label="t('form.password')"
			type="password"
			autocomplete="new-password"
			required
			:hint="t('auth.register.passwordHint')"
			:error="errors.password"
		/>
		<div>
			<Checkbox v-model="agree" :label="t('auth.register.agree')" />
			<p v-if="errors.agree" class="mt-1 text-xs text-bad">{{ errors.agree }}</p>
		</div>
		<Button type="submit" size="lg" class="justify-self-start" :loading="loading">{{ t('auth.register.submit') }}</Button>
	</form>

	<p class="mt-10 text-sm text-muted">
		{{ t('auth.register.haveAccount') }}
		<a :href="link('/login')" class="font-semibold text-primary hover:underline">{{ t('auth.register.login') }}</a>
	</p>
</template>
