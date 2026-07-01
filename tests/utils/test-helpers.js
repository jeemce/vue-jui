/**
 * Test Helpers and Utilities
 * 
 * Common helper functions for testing vue-jui components
 */

import { vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';

/**
 * Creates a mock jQuery widget instance
 * @param {string} widgetName - Name of the widget
 * @param {object} options - Widget options
 * @returns {object} Mock widget instance
 */
export function createMockWidgetInstance(widgetName, options = {}) {
	return {
		widgetName,
		options,
		element: null,
		uuid: `mock-${widgetName}-${Math.random().toString(36).substring(2, 9)}`,
		destroy: vi.fn(),
		option: vi.fn((key, value) => {
			if (value !== undefined) {
				options[key] = value;
				return;
			}
			return options[key];
		}),
		refresh: vi.fn(),
		disable: vi.fn(),
		enable: vi.fn(),
	};
}

/**
 * Creates a mock jQuery element with widget methods
 * @param {string} selector - CSS selector or element
 * @returns {object} Mock jQuery element
 */
export function createMockJQueryElement(selector) {
	const mockElement = {
		selector,
		length: 1,
		0: document.createElement('div'),
		on: vi.fn(),
		off: vi.fn(),
		trigger: vi.fn(),
		find: vi.fn(() => mockElement),
		closest: vi.fn(() => mockElement),
		parent: vi.fn(() => mockElement),
		children: vi.fn(() => mockElement),
		addClass: vi.fn(() => mockElement),
		removeClass: vi.fn(() => mockElement),
		toggleClass: vi.fn(() => mockElement),
		hasClass: vi.fn(),
		attr: vi.fn(),
		prop: vi.fn(),
		data: vi.fn(),
		css: vi.fn(),
		html: vi.fn(),
		text: vi.fn(),
		val: vi.fn(),
		show: vi.fn(() => mockElement),
		hide: vi.fn(() => mockElement),
		fadeIn: vi.fn(() => mockElement),
		fadeOut: vi.fn(() => mockElement),
		slideUp: vi.fn(() => mockElement),
		slideDown: vi.fn(() => mockElement),
		animate: vi.fn(() => mockElement),
		append: vi.fn(() => mockElement),
		prepend: vi.fn(() => mockElement),
		appendTo: vi.fn(() => mockElement),
		prependTo: vi.fn(() => mockElement),
		insertAfter: vi.fn(() => mockElement),
		insertBefore: vi.fn(() => mockElement),
		remove: vi.fn(() => mockElement),
		empty: vi.fn(() => mockElement),
		clone: vi.fn(() => mockElement),
		replaceWith: vi.fn(() => mockElement),
		unwrap: vi.fn(() => mockElement),
		wrap: vi.fn(() => mockElement),
		wrapAll: vi.fn(() => mockElement),
		wrapInner: vi.fn(() => mockElement),
		each: vi.fn(() => mockElement),
		map: vi.fn(() => mockElement),
		filter: vi.fn(() => mockElement),
		not: vi.fn(() => mockElement),
		is: vi.fn(),
		has: vi.fn(() => mockElement),
		first: vi.fn(() => mockElement),
		last: vi.fn(() => mockElement),
		eq: vi.fn(() => mockElement),
		index: vi.fn(),
		slice: vi.fn(() => mockElement),
		pushStack: vi.fn(() => mockElement),
		sort: vi.fn(() => mockElement),
		splice: vi.fn(() => mockElement),
		extend: vi.fn(() => mockElement),
		makeArray: vi.fn(() => []),
		merge: vi.fn(() => []),
		unique: vi.fn(() => []),
		grep: vi.fn(() => []),
		map: vi.fn(() => []),
		parseJSON: vi.fn(() => ({})),
		noop: vi.fn(),
		now: vi.fn(() => Date.now()),
		error: vi.fn(),
		trim: vi.fn((str) => str.trim()),
		type: vi.fn(() => 'object'),
		isArray: vi.fn(Array.isArray),
		isFunction: vi.fn((fn) => typeof fn === 'function'),
		isPlainObject: vi.fn(() => true),
		isEmptyObject: vi.fn(() => true),
		inArray: vi.fn(() => -1),
		isNumeric: vi.fn(() => false),
		isWindow: vi.fn(() => false),
	};

	// Widget methods will be added dynamically
	return mockElement;
}

/**
 * Waits for a widget to be fully initialized
 * @param {VueWrapper} wrapper - Vue test wrapper
 * @param {number} timeout - Maximum wait time in ms
 * @returns {Promise<void>}
 */
export async function waitForWidget(wrapper, timeout = 1000) {
	const startTime = Date.now();
	
	while (Date.now() - startTime < timeout) {
		if (wrapper.vm.getInstance && wrapper.vm.getInstance()) {
			return;
		}
		await new Promise(resolve => setTimeout(resolve, 50));
	}
	
	throw new Error('Widget initialization timeout');
}

/**
 * Simulates user interaction with a widget
 * @param {VueWrapper} wrapper - Vue test wrapper
 * @param {string} action - Action to perform (e.g., 'click', 'hover')
 * @param {object} options - Additional options
 */
export async function simulateUserInteraction(wrapper, action, options = {}) {
	switch (action) {
		case 'click':
			await wrapper.trigger('click');
			break;
		case 'hover':
			await wrapper.trigger('mouseenter');
			break;
		case 'focus':
			await wrapper.find('input, button, select').element?.focus();
			break;
		case 'blur':
			await wrapper.find('input, button, select').element?.blur();
			break;
		default:
			await wrapper.trigger(action);
	}
	
	await flushPromises();
}

/**
 * Creates a test page with multiple widgets for complex scenarios
 * @param {object} config - Widget configuration
 * @returns {VueWrapper} Mounted test component
 */
export function createComplexTestPage(config = {}) {
	const {
		widgets = [],
		interactions = [],
	} = config;

	const TestComponent = {
		name: 'ComplexTestPage',
		template: `
			<div class="test-page">
				<slot />
			</div>
		`,
		data() {
			return {
				widgets,
				interactions,
			};
		},
	};

	return mount(TestComponent);
}

/**
 * Asserts that a widget emits specific events in order
 * @param {VueWrapper} wrapper - Vue test wrapper
 * @param {string} eventName - Event name to check
 * @param {number} expectedCount - Expected number of emissions
 */
export function assertEventEmissions(wrapper, eventName, expectedCount) {
	const emitted = wrapper.emitted(eventName);
	expect(emitted).toBeTruthy();
	expect(emitted).toHaveLength(expectedCount);
}

/**
 * Asserts that widget options are correctly passed to jQuery
 * @param {Function} mockFn - Mocked jQuery function
 * @param {object} expectedOptions - Expected options
 */
export function assertWidgetOptions(mockFn, expectedOptions) {
	expect(mockFn).toHaveBeenCalled();
	const callArgs = mockFn.mock.calls[0];
	expect(callArgs[0]).toMatchObject(expectedOptions);
}

// Export all helpers
export default {
	createMockWidgetInstance,
	createMockJQueryElement,
	waitForWidget,
	simulateUserInteraction,
	createComplexTestPage,
	assertEventEmissions,
	assertWidgetOptions,
};
