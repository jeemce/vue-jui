<template>
	<input
		ref="spinnerRef"
		type="text"
		class="jui-spinner"
		:value="modelValue"
	/>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiSpinner - Vue wrapper untuk jQuery UI Spinner
 *
 * @see https://api.jqueryui.com/spinner/
 * @see https://jqueryui.com/spinner/
 */

const props = defineProps({
	modelValue: {
		type: [Number, String],
		default: null,
	},
	culture: {
		type: String,
		default: null,
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	icons: {
		type: Object,
		default: () => ({ down: 'ui-icon-triangle-1-s', up: 'ui-icon-triangle-1-n' }),
	},
	incremental: {
		type: [Boolean, Function],
		default: true,
	},
	max: {
		type: [Number, String],
		default: null,
	},
	min: {
		type: [Number, String],
		default: null,
	},
	numberFormat: {
		type: String,
		default: null,
	},
	page: {
		type: Number,
		default: 10,
	},
	step: {
		type: [Number, String],
		default: 1,
	},
	onChange: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onSpin: {
		type: Function,
		default: null,
	},
	onStart: {
		type: Function,
		default: null,
	},
	onStop: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'change',
	'create',
	'spin',
	'start',
	'stop',
	'update:modelValue',
]);

const spinnerRef = ref(null);
let spinnerInstance = null;

const buildOptions = () => {
	const options = {
		culture: props.culture,
		disabled: props.disabled,
		icons: props.icons,
		incremental: props.incremental,
		max: props.max,
		min: props.min,
		numberFormat: props.numberFormat,
		page: props.page,
		step: props.step,
	};

	// Filter out null values
	Object.keys(options).forEach((key) => {
		if (options[key] === null) {
			delete options[key];
		}
	});

	// Event callbacks
	options.change = (event, ui) => {
		emit('change', { event, ui });
		if (props.onChange) props.onChange(event, ui);
	};

	options.create = (event, ui) => {
		emit('create', { event, ui });
		if (props.onCreate) props.onCreate(event, ui);
	};

	options.spin = (event, ui) => {
		emit('spin', { event, ui });
		if (props.onSpin) props.onSpin(event, ui);
	};

	options.start = (event, ui) => {
		emit('start', { event, ui });
		if (props.onStart) props.onStart(event, ui);
	};

	options.stop = (event, ui) => {
		// Update v-model on stop
		const value = $(spinnerRef.value).spinner('value');
		emit('update:modelValue', value);
		emit('stop', { event, ui });
		if (props.onStop) props.onStop(event, ui);
	};

	return options;
};

const initSpinner = () => {
	if (!spinnerRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.spinner) {
		console.error('[vue-jui] jQuery UI Spinner not found.');
		return;
	}

	if (spinnerInstance) {
		destroySpinner();
	}

	const $element = $(spinnerRef.value);
	const options = buildOptions();

	$element.spinner(options);
	spinnerInstance = $element.data('ui-spinner');

	console.log('[vue-jui] Spinner initialized.');
};

const destroySpinner = () => {
	if (!spinnerRef.value || !spinnerInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.spinner) return;

	try {
		$(spinnerRef.value).spinner('destroy');
	} catch (e) {
		// Already destroyed
	}

	spinnerInstance = null;
};

// Watch untuk perubahan props
watch(() => props.modelValue, (newVal) => {
	if (spinnerInstance && newVal !== undefined) {
		const $ = window.jQuery || window.$;
		const currentValue = $(spinnerRef.value).spinner('value');
		if (currentValue !== newVal) {
			$(spinnerRef.value).spinner('value', newVal);
		}
	}
});

watch(() => props.disabled, (newVal) => {
	if (spinnerInstance) {
		const $ = window.jQuery || window.$;
		$(spinnerRef.value).spinner('option', 'disabled', newVal);
	}
});

// Lifecycle
onMounted(() => {
	initSpinner();
});

onUnmounted(() => {
	destroySpinner();
});

// Expose methods
defineExpose({
	getInstance: () => spinnerInstance,
	stepUp: (pages) => {
		if (spinnerInstance) {
			const $ = window.jQuery || window.$;
			$(spinnerRef.value).spinner('stepUp', pages);
		}
	},
	stepDown: (pages) => {
		if (spinnerInstance) {
			const $ = window.jQuery || window.$;
			$(spinnerRef.value).spinner('stepDown', pages);
		}
	},
	destroy: destroySpinner,
});
</script>

<style scoped>
.jui-spinner {
	box-sizing: border-box;
}
</style>
