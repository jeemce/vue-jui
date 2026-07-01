<template>
	<div ref="dialogRef" class="jui-dialog">
		<slot />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiDialog - Vue wrapper untuk jQuery UI Dialog
 *
 * @see https://api.jqueryui.com/dialog/
 * @see https://jqueryui.com/dialog/
 */

const props = defineProps({
	// Visibility v-model
	modelValue: {
		type: Boolean,
		default: false,
	},
	// Dialog options
	appendTo: {
		type: String,
		default: 'body',
	},
	autoOpen: {
		type: Boolean,
		default: false,
	},
	buttons: {
		type: Array,
		default: () => [],
	},
	closeOnEscape: {
		type: Boolean,
		default: true,
	},
	closeText: {
		type: String,
		default: 'Close',
	},
	classes: {
		type: Object,
		default: () => ({}),
	},
	dialogClass: {
		type: String,
		default: '',
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	draggable: {
		type: Boolean,
		default: true,
	},
	height: {
		type: [Number, String],
		default: 'auto',
	},
	hide: {
		type: [Boolean, Number, String, Object],
		default: null,
	},
	maxHeight: {
		type: Number,
		default: null,
	},
	maxWidth: {
		type: Number,
		default: null,
	},
	minHeight: {
		type: Number,
		default: 150,
	},
	minWidth: {
		type: Number,
		default: 150,
	},
	modal: {
		type: Boolean,
		default: false,
	},
	position: {
		type: [String, Array, Object],
		default: 'center',
	},
	resizable: {
		type: Boolean,
		default: true,
	},
	show: {
		type: [Boolean, Number, String, Object],
		default: null,
	},
	title: {
		type: String,
		default: '',
	},
	width: {
		type: [Number, String],
		default: 300,
	},
	// Event handlers
	onBeforeClose: {
		type: Function,
		default: null,
	},
	onClose: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onDrag: {
		type: Function,
		default: null,
	},
	onDragStart: {
		type: Function,
		default: null,
	},
	onDragStop: {
		type: Function,
		default: null,
	},
	onFocus: {
		type: Function,
		default: null,
	},
	onOpen: {
		type: Function,
		default: null,
	},
	onResize: {
		type: Function,
		default: null,
	},
	onResizeStart: {
		type: Function,
		default: null,
	},
	onResizeStop: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'before-close',
	'close',
	'create',
	'drag',
	'drag-start',
	'drag-stop',
	'focus',
	'open',
	'resize',
	'resize-start',
	'resize-stop',
	'update:modelValue',
]);

const dialogRef = ref(null);
let dialogInstance = null;

const buildOptions = () => {
	const options = {};
	const propsList = [
		'appendTo', 'autoOpen', 'buttons', 'closeOnEscape', 'closeText', 'classes',
		'dialogClass', 'disabled', 'draggable', 'height', 'hide', 'maxHeight',
		'maxWidth', 'minHeight', 'minWidth', 'modal', 'position', 'resizable',
		'show', 'title', 'width',
	];

	propsList.forEach((prop) => {
		if (props[prop] !== undefined && props[prop] !== null) {
			options[prop] = props[prop];
		}
	});

	// Setup event callbacks
	const eventMap = {
		beforeClose: 'before-close',
		close: 'close',
		create: 'create',
		drag: 'drag',
		dragStart: 'drag-start',
		dragStop: 'drag-stop',
		focus: 'focus',
		open: 'open',
		resize: 'resize',
		resizeStart: 'resize-start',
		resizeStop: 'resize-stop',
	};

	Object.keys(eventMap).forEach((key) => {
		const handler = props[`on${key.charAt(0).toUpperCase() + key.slice(1)}`];
		if (handler) {
			options[key] = (event, ui) => {
				emit(eventMap[key], { event, ui });
				handler(event, ui);
			};
		}
	});

	return options;
};

const open = () => {
	if (dialogInstance) {
		const $ = window.jQuery || window.$;
		$(dialogRef.value).dialog('open');
		emit('update:modelValue', true);
	}
};

const close = () => {
	if (dialogInstance) {
		const $ = window.jQuery || window.$;
		$(dialogRef.value).dialog('close');
		emit('update:modelValue', false);
	}
};

const initDialog = () => {
	if (!dialogRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.dialog) {
		console.error('[vue-jui] jQuery UI Dialog not found.');
		return;
	}

	if (dialogInstance) {
		destroyDialog();
	}

	const $element = $(dialogRef.value);
	const options = buildOptions();

	$element.dialog(options);
	dialogInstance = $element.data('ui-dialog');

	// Open dialog if modelValue is true
	if (props.modelValue) {
		open();
	}

	console.log('[vue-jui] Dialog initialized.');
};

const destroyDialog = () => {
	if (!dialogRef.value || !dialogInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.dialog) return;

	try {
		$(dialogRef.value).dialog('destroy');
	} catch (e) {
		// Already destroyed
	}

	dialogInstance = null;
};

// Watch untuk modelValue changes
watch(() => props.modelValue, (newVal) => {
	if (dialogInstance) {
		if (newVal) {
			open();
		} else {
			close();
		}
	}
});

// Lifecycle
onMounted(() => {
	initDialog();
});

onUnmounted(() => {
	destroyDialog();
});

// Expose methods
defineExpose({
	getInstance: () => dialogInstance,
	open,
	close,
	destroy: destroyDialog,
});
</script>

<style scoped>
.jui-dialog {
	display: none;
}
</style>
