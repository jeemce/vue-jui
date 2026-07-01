<template>
	<input
		ref="datepickerRef"
		type="text"
		class="jui-datepicker"
		:value="modelValue"
		@input="handleInput"
	/>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiDatepicker - Vue wrapper untuk jQuery UI Datepicker
 *
 * @see https://api.jqueryui.com/datepicker/
 * @see https://jqueryui.com/datepicker/
 */

const props = defineProps({
	modelValue: {
		type: String,
		default: '',
	},
	// Opsi jQuery UI Datepicker
	altField: {
		type: String,
		default: '',
	},
	altFormat: {
		type: String,
		default: '',
	},
	appendText: {
		type: String,
		default: '',
	},
	autoSize: {
		type: Boolean,
		default: false,
	},
	beforeShow: {
		type: Function,
		default: null,
	},
	beforeShowDay: {
		type: Function,
		default: null,
	},
	buttonImage: {
		type: String,
		default: '',
	},
	buttonImageOnly: {
		type: Boolean,
		default: false,
	},
	buttonText: {
		type: String,
		default: '...',
	},
	calculateWeek: {
		type: Function,
		default: null,
	},
	changeMonth: {
		type: Boolean,
		default: false,
	},
	changeYear: {
		type: Boolean,
		default: false,
	},
	closeText: {
		type: String,
		default: 'Done',
	},
	constrainInput: {
		type: Boolean,
		default: true,
	},
	currentText: {
		type: String,
		default: 'Today',
	},
	dateFormat: {
		type: String,
		default: 'mm/dd/yy',
	},
	dayNames: {
		type: Array,
		default: () => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
	},
	dayNamesMin: {
		type: Array,
		default: () => ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
	},
	dayNamesShort: {
		type: Array,
		default: () => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
	},
	defaultDate: {
		type: [Date, Number, String],
		default: null,
	},
	duration: {
		type: [String, Number],
		default: 'normal',
	},
	firstDay: {
		type: Number,
		default: 0,
	},
	gotoCurrent: {
		type: Boolean,
		default: false,
	},
	hideIfNoPrevNext: {
		type: Boolean,
		default: false,
	},
	isRTL: {
		type: Boolean,
		default: false,
	},
	maxDate: {
		type: [Date, Number, String],
		default: null,
	},
	minDate: {
		type: [Date, Number, String],
		default: null,
	},
	monthNames: {
		type: Array,
		default: () => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
	},
	monthNamesShort: {
		type: Array,
		default: () => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	},
	navigationAsDateFormat: {
		type: Boolean,
		default: false,
	},
	nextText: {
		type: String,
		default: 'Next',
	},
	numberOfMonths: {
		type: [Number, Array],
		default: 1,
	},
	onChangeMonthYear: {
		type: Function,
		default: null,
	},
	onClose: {
		type: Function,
		default: null,
	},
	onSelect: {
		type: Function,
		default: null,
	},
	prevText: {
		type: String,
		default: 'Prev',
	},
	selectOtherMonths: {
		type: Boolean,
		default: false,
	},
	shortYearCutoff: {
		type: [String, Number],
		default: '+10',
	},
	showAnim: {
		type: String,
		default: 'show',
	},
	showButtonPanel: {
		type: Boolean,
		default: false,
	},
	showCurrentAtPos: {
		type: Number,
		default: 0,
	},
	showMonthAfterYear: {
		type: Boolean,
		default: false,
	},
	showOn: {
		type: String,
		default: 'focus',
	},
	showOptions: {
		type: Object,
		default: () => ({}),
	},
	showOtherMonths: {
		type: Boolean,
		default: false,
	},
	showWeek: {
		type: Boolean,
		default: false,
	},
	stepMonths: {
		type: Number,
		default: 1,
	},
	weekHeader: {
		type: String,
		default: 'Wk',
	},
	yearRange: {
		type: String,
		default: 'c-10:c+10',
	},
	yearSuffix: {
		type: String,
		default: '',
	},
});

const emit = defineEmits(['update:modelValue', 'change', 'select', 'close']);

const datepickerRef = ref(null);
let datepickerInstance = null;

// Build options object dari props
const buildOptions = () => {
	const options = {};
	const propsList = [
		'altField', 'altFormat', 'appendText', 'autoSize', 'beforeShow', 'beforeShowDay',
		'buttonImage', 'buttonImageOnly', 'buttonText', 'calculateWeek', 'changeMonth',
		'changeYear', 'closeText', 'constrainInput', 'currentText', 'dateFormat', 'dayNames',
		'dayNamesMin', 'dayNamesShort', 'defaultDate', 'duration', 'firstDay', 'gotoCurrent',
		'hideIfNoPrevNext', 'isRTL', 'maxDate', 'minDate', 'monthNames', 'monthNamesShort',
		'navigationAsDateFormat', 'nextText', 'numberOfMonths', 'onChangeMonthYear', 'onClose',
		'onSelect', 'prevText', 'selectOtherMonths', 'shortYearCutoff', 'showAnim',
		'showButtonPanel', 'showCurrentAtPos', 'showMonthAfterYear', 'showOn', 'showOptions',
		'showOtherMonths', 'showWeek', 'stepMonths', 'weekHeader', 'yearRange', 'yearSuffix',
	];

	propsList.forEach((prop) => {
		if (props[prop] !== undefined && props[prop] !== null) {
			options[prop] = props[prop];
		}
	});

	// Setup onSelect callback
	const originalOnSelect = props.onSelect;
	options.onSelect = (dateText, inst) => {
		emit('update:modelValue', dateText);
		emit('select', dateText, inst);
		if (originalOnSelect) originalOnSelect(dateText, inst);
	};

	// Setup onClose callback
	const originalOnClose = props.onClose;
	options.onClose = (dateText, inst) => {
		emit('close', dateText, inst);
		if (originalOnClose) originalOnClose(dateText, inst);
	};

	// Setup onChangeMonthYear callback
	const originalOnChangeMonthYear = props.onChangeMonthYear;
	options.onChangeMonthYear = (year, month, inst) => {
		if (originalOnChangeMonthYear) originalOnChangeMonthYear(year, month, inst);
	};

	return options;
};

const handleInput = (event) => {
	emit('update:modelValue', event.target.value);
	emit('change', event.target.value);
};

const initDatepicker = () => {
	if (!datepickerRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.datepicker) {
		console.error('[vue-jui] jQuery UI Datepicker not found.');
		return;
	}

	const $element = $(datepickerRef.value);
	const options = buildOptions();

	$element.datepicker(options);

	datepickerInstance = $element.data('ui-datepicker');
};

const destroyDatepicker = () => {
	if (!datepickerRef.value || !datepickerInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.datepicker) return;

	try {
		$(datepickerRef.value).datepicker('destroy');
	} catch (e) {
		// Already destroyed
	}

	datepickerInstance = null;
};

const setDate = (date) => {
	if (datepickerInstance) {
		const $ = window.jQuery || window.$;
		$(datepickerRef.value).datepicker('setDate', date);
	}
};

const getDate = () => {
	if (datepickerInstance) {
		const $ = window.jQuery || window.$;
		return $(datepickerRef.value).datepicker('getDate');
	}
	return null;
};

// Watch untuk perubahan props
watch(() => props.modelValue, (newValue) => {
	if (datepickerInstance && newValue) {
		const $ = window.jQuery || window.$;
		const currentDate = $(datepickerRef.value).datepicker('getDate');
		if (!currentDate || $.datepicker.formatDate(props.dateFormat, currentDate) !== newValue) {
			$(datepickerRef.value).datepicker('setDate', newValue);
		}
	}
});

watch(() => props.disabled, (newVal) => {
	if (datepickerInstance) {
		const $ = window.jQuery || window.$;
		$(datepickerRef.value).datepicker('option', 'disabled', newVal);
	}
});

// Lifecycle
onMounted(() => {
	initDatepicker();
});

onUnmounted(() => {
	destroyDatepicker();
});

// Expose methods
defineExpose({
	getInstance: () => datepickerInstance,
	setDate,
	getDate,
	destroy: destroyDatepicker,
});
</script>

<style scoped>
.jui-datepicker {
	box-sizing: border-box;
}
</style>
