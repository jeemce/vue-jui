<template>
	<div ref="sliderRef" class="jui-slider"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiSlider - Vue wrapper untuk jQuery UI Slider
 *
 * @see https://api.jqueryui.com/slider/
 * @see https://jqueryui.com/slider/
 */

const props = defineProps({
	// v-model value
	modelValue: {
		type: [Number, Array],
		default: 0,
	},
	animate: {
		type: [Boolean, String],
		default: false,
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	max: {
		type: Number,
		default: 100,
	},
	min: {
		type: Number,
		default: 0,
	},
	orientation: {
		type: String,
		default: 'horizontal',
	},
	range: {
		type: [Boolean, String],
		default: false,
	},
	step: {
		type: Number,
		default: 1,
	},
	value: {
		type: Number,
		default: 0,
	},
	values: {
		type: Array,
		default: null,
	},
	// Event handlers
	onChange: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onSlide: {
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
	'slide',
	'start',
	'stop',
	'update:modelValue',
]);

const sliderRef = ref(null);
let sliderInstance = null;

const buildOptions = () => {
	const options = {
		animate: props.animate,
		disabled: props.disabled,
		max: props.max,
		min: props.min,
		orientation: props.orientation,
		range: props.range,
		step: props.step,
	};

	// Handle value/values based on range and modelValue
	if (props.range === true || props.range === 'min' || props.range === 'max') {
		// Range slider expects values array
		if (Array.isArray(props.modelValue)) {
			options.values = props.modelValue;
		} else if (props.values) {
			options.values = props.values;
		} else {
			options.values = [props.min, props.max];
		}
	} else {
		// Single value slider
		options.value = typeof props.modelValue === 'number' ? props.modelValue : props.value;
	}

	// Event callbacks
	options.change = (event, ui) => {
		emit('change', { event, ui });
		if (props.onChange) props.onChange(event, ui);
	};

	options.create = (event, ui) => {
		emit('create', { event, ui });
		if (props.onCreate) props.onCreate(event, ui);
	};

	options.slide = (event, ui) => {
		// Update v-model during slide
		if (props.range && ui.values) {
			emit('update:modelValue', ui.values);
		} else if (ui.value !== undefined) {
			emit('update:modelValue', ui.value);
		}
		emit('slide', { event, ui });
		if (props.onSlide) props.onSlide(event, ui);
	};

	options.start = (event, ui) => {
		emit('start', { event, ui });
		if (props.onStart) props.onStart(event, ui);
	};

	options.stop = (event, ui) => {
		emit('stop', { event, ui });
		if (props.onStop) props.onStop(event, ui);
	};

	return options;
};

const initSlider = () => {
	if (!sliderRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.slider) {
		console.error('[vue-jui] jQuery UI Slider not found.');
		return;
	}

	if (sliderInstance) {
		destroySlider();
	}

	const $element = $(sliderRef.value);
	const options = buildOptions();

	$element.slider(options);
	sliderInstance = $element.data('ui-slider');

	console.log('[vue-jui] Slider initialized.');
};

const destroySlider = () => {
	if (!sliderRef.value || !sliderInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.slider) return;

	try {
		$(sliderRef.value).slider('destroy');
	} catch (e) {
		// Already destroyed
	}

	sliderInstance = null;
};

const setValue = (value) => {
	if (sliderInstance) {
		const $ = window.jQuery || window.$;
		$(sliderRef.value).slider('value', value);
	}
};

const getValue = () => {
	if (sliderInstance) {
		const $ = window.jQuery || window.$;
		return $(sliderRef.value).slider('value');
	}
	return null;
};

// Watch untuk perubahan props
watch(() => props.modelValue, (newVal) => {
	if (sliderInstance && newVal !== undefined) {
		const $ = window.jQuery || window.$;
		const currentValue = $(sliderRef.value).slider(props.range ? 'values' : 'value');
		if (JSON.stringify(currentValue) !== JSON.stringify(newVal)) {
			if (props.range && Array.isArray(newVal)) {
				$(sliderRef.value).slider('values', newVal);
			} else {
				$(sliderRef.value).slider('value', newVal);
			}
		}
	}
}, { deep: true });

watch(() => props.disabled, (newVal) => {
	if (sliderInstance) {
		const $ = window.jQuery || window.$;
		$(sliderRef.value).slider('option', 'disabled', newVal);
	}
});

watch(() => [props.min, props.max, props.step], () => {
	if (sliderInstance) {
		initSlider();
	}
}, { deep: true });

// Lifecycle
onMounted(() => {
	initSlider();
});

onUnmounted(() => {
	destroySlider();
});

// Expose methods
defineExpose({
	getInstance: () => sliderInstance,
	setValue,
	getValue,
	destroy: destroySlider,
});
</script>

<style scoped>
.jui-slider {
	box-sizing: border-box;
}
</style>
