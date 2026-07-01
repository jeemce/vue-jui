<template>
	<div ref="widgetRef" class="jui-widget">
		<slot />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, getCurrentInstance } from 'vue';

/**
 * Komponen dasar wrapper untuk jQuery UI Widget
 * Semua widget spesifik akan meng-extend atau menggunakan komponen ini
 */

const props = defineProps({
	// Nama widget jQuery UI (misal: 'accordion', 'datepicker', 'dialog', dll)
	widgetName: {
		type: String,
		required: true,
	},
	// Opsi konfigurasi widget (akan digabung dengan default dari plugin)
	options: {
		type: Object,
		default: () => ({}),
	},
	// Event handlers (mapping nama event ke handler function)
	events: {
		type: Object,
		default: () => ({}),
	},
	// Apakah widget harus di-destroy saat komponen unmount
	autoDestroy: {
		type: Boolean,
		default: true,
	},
	// JSON file path untuk default options (opsional)
	pluginConfigPath: {
		type: String,
		default: null,
	},
});

const emit = defineEmits([
	'widget-ready',
	'widget-destroy',
	'update:modelValue',
]);

// Refs
const widgetRef = ref(null);
let widgetInstance = null;
let defaultOptions = {};

// Instance untuk akses $ jika diperlukan
const instance = getCurrentInstance();

/**
 * Load default options dari JSON file jika ada
 */
async function loadDefaultOptions() {
	if (props.pluginConfigPath) {
		try {
			const response = await fetch(props.pluginConfigPath);
			if (response.ok) {
				const config = await response.json();
				defaultOptions = config.options || {};
			}
		} catch (error) {
			console.warn(`[vue-jui] Failed to load plugin config from ${props.pluginConfigPath}:`, error);
		}
	}
}

/**
 * Merge options: default < plugin JSON < props.options
 */
const mergedOptions = computed(() => {
	return {
		...defaultOptions,
		...props.options,
	};
});

/**
 * Inisialisasi widget jQuery UI
 */
function initWidget() {
	if (!widgetRef.value) return;

	// Pastikan jQuery dan widget tersedia
	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn[props.widgetName]) {
		console.error(`[vue-jui] jQuery or widget "${props.widgetName}" not found. Make sure jQuery UI is loaded.`);
		return;
	}

	// Destroy existing widget if any
	if (widgetInstance) {
		destroyWidget();
	}

	// Setup event handlers
	const optionsWithEvents = { ...mergedOptions.value };

	// Bind events - jQuery UI events akan dipasang sebagai callbacks pada options
	Object.keys(props.events).forEach((eventName) => {
		const handler = props.events[eventName];
		if (typeof handler === 'function') {
			// Simpan handler asli untuk dipanggil nanti
			optionsWithEvents[eventName] = handler;
		}
	});

	// Initialize widget
	const $element = $(widgetRef.value);
	$element[props.widgetName](optionsWithEvents);

	// Store widget instance
	widgetInstance = $element.data(`ui-${props.widgetName}`) || $element.data(props.widgetName);

	// Emit event bahwa widget sudah siap
	emit('widget-ready', {
		widgetName: props.widgetName,
		instance: widgetInstance,
		element: widgetRef.value,
	});

	console.log(`[vue-jui] Widget "${props.widgetName}" initialized.`);
}

/**
 * Destroy widget jQuery UI
 */
function destroyWidget() {
	if (!widgetRef.value || !widgetInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn[props.widgetName]) return;

	const $element = $(widgetRef.value);

	// Check if widget has destroy method
	if (typeof $element[props.widgetName] === 'function') {
		try {
			$element[props.widgetName]('destroy');
		} catch (e) {
			// Widget mungkin sudah di-destroy
		}
	}

	widgetInstance = null;

	emit('widget-destroy', {
		widgetName: props.widgetName,
		element: widgetRef.value,
	});
}

/**
 * Method publik untuk mengakses instance widget
 */
function getWidgetInstance() {
	return widgetInstance;
}

/**
 * Method publik untuk memanggil method widget
 */
function widgetMethod(methodName, ...args) {
	if (!widgetRef.value) return null;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn[props.widgetName]) return null;

	const $element = $(widgetRef.value);
	return $element[props.widgetName](methodName, ...args);
}

/**
 * Method publik untuk update option
 */
function setOption(optionName, value) {
	return widgetMethod('option', optionName, value);
}

/**
 * Method publik untuk mendapatkan option
 */
function getOption(optionName) {
	return widgetMethod('option', optionName);
}

// Lifecycle hooks
onMounted(async () => {
	await loadDefaultOptions();
	initWidget();
});

onUnmounted(() => {
	if (props.autoDestroy) {
		destroyWidget();
	}
});

// Watch for options changes
watch(
	() => props.options,
	(newOptions, oldOptions) => {
		if (widgetInstance && JSON.stringify(newOptions) !== JSON.stringify(oldOptions)) {
			// Update widget options
			Object.keys(newOptions).forEach((key) => {
				setOption(key, newOptions[key]);
			});
		}
	},
	{ deep: true }
);

// Expose public methods
defineExpose({
	getWidgetInstance,
	widgetMethod,
	setOption,
	getOption,
	initWidget,
	destroyWidget,
});
</script>

<style scoped>
.jui-widget {
	display: contents;
}
</style>
