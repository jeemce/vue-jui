<template>
	<button ref="buttonRef" type="button" class="jui-button">
		<slot />
	</button>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiButton - Vue wrapper untuk jQuery UI Button
 *
 * @see https://api.jqueryui.com/button/
 * @see https://jqueryui.com/button/
 */

const props = defineProps({
	disabled: {
		type: Boolean,
		default: false,
	},
	icons: {
		type: Object,
		default: () => ({ primary: null, secondary: null }),
	},
	label: {
		type: String,
		default: null,
	},
	text: {
		type: Boolean,
		default: true,
	},
	// Event handlers
	onCreate: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits(['create']);

const buttonRef = ref(null);
let buttonInstance = null;

const initButton = () => {
	if (!buttonRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.button) {
		console.error('[vue-jui] jQuery UI Button not found.');
		return;
	}

	if (buttonInstance) {
		destroyButton();
	}

	const $element = $(buttonRef.value);
	const options = {
		disabled: props.disabled,
		icons: props.icons,
		label: props.label,
		text: props.text,
		create: (event, ui) => {
			emit('create', { event, ui });
			if (props.onCreate) props.onCreate(event, ui);
		},
	};

	$element.button(options);
	buttonInstance = $element.data('ui-button');

	console.log('[vue-jui] Button initialized.');
};

const destroyButton = () => {
	if (!buttonRef.value || !buttonInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.button) return;

	try {
		$(buttonRef.value).button('destroy');
	} catch (e) {
		// Already destroyed
	}

	buttonInstance = null;
};

// Watch untuk perubahan props
watch(() => props.disabled, (newVal) => {
	if (buttonInstance) {
		const $ = window.jQuery || window.$;
		$(buttonRef.value).button('option', 'disabled', newVal);
	}
});

watch(() => props.label, (newVal) => {
	if (buttonInstance) {
		const $ = window.jQuery || window.$;
		$(buttonRef.value).button('option', 'label', newVal);
	}
});

watch(() => props.icons, (newVal) => {
	if (buttonInstance) {
		const $ = window.jQuery || window.$;
		$(buttonRef.value).button('option', 'icons', newVal);
	}
}, { deep: true });

// Lifecycle
onMounted(() => {
	initButton();
});

onUnmounted(() => {
	destroyButton();
});

// Expose methods and properties
defineExpose({
	$widget: buttonInstance,
	getInstance: () => buttonInstance,
	destroy: destroyButton,
});
</script>

<style scoped>
.jui-button {
	cursor: pointer;
}
</style>
