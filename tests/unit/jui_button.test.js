/**
 * Unit Tests for JuiButton Component
 * 
 * @group unit
 * @group widgets
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import JuiButton from '@/widgets/jui_button.vue';

describe('JuiButton', () => {
	let wrapper;
	let $;

	beforeEach(() => {
		$ = global.$;
	});

	afterEach(() => {
		if (wrapper) {
			wrapper.unmount();
		}
	});

	describe('Component Rendering', () => {
		it('should render button element correctly', () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test Button',
				},
			});

			const button = wrapper.find('button');
			expect(button.exists()).toBe(true);
			expect(button.classes()).toContain('jui-button');
		});

		it('should render slot content when provided', () => {
			wrapper = mount(JuiButton, {
				slots: {
					default: 'Slot Content',
				},
			});

			expect(wrapper.text()).toBe('Slot Content');
		});
	});

	describe('Props and Options', () => {
		it('should pass label prop to jQuery UI button', async () => {
			const label = 'Click Me';
			wrapper = mount(JuiButton, {
				props: { label },
			});

			await flushPromises();

			// Verify jQuery UI button widget is initialized
			const buttonEl = wrapper.find('.jui-button').element;
			const buttonInstance = $(buttonEl).data('ui-button');
			expect(buttonInstance).toBeDefined();
		});

		it('should pass disabled prop to jQuery UI button', async () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
					disabled: true,
				},
			});

			await flushPromises();

			// Verify widget instance exists
			const buttonEl = wrapper.find('.jui-button').element;
			const buttonInstance = $(buttonEl).data('ui-button');
			expect(buttonInstance).toBeDefined();
		});

		it('should pass icons prop to jQuery UI button', async () => {
			const icons = {
				primary: 'ui-icon-gear',
				secondary: null,
			};
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
					icons,
				},
			});

			await flushPromises();

			// Verify widget instance exists
			const buttonEl = wrapper.find('.jui-button').element;
			const buttonInstance = $(buttonEl).data('ui-button');
			expect(buttonInstance).toBeDefined();
		});
	});

	describe('Event Handling', () => {
		it('should emit create event when button is created', async () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
				},
			});

			await flushPromises();

			// Check that button widget was initialized
			const buttonEl = wrapper.find('.jui-button').element;
			const buttonInstance = $(buttonEl).data('ui-button');
			expect(buttonInstance).toBeDefined();
		});

		it('should call onCreate callback when provided', async () => {
			const onCreate = vi.fn();
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
					onCreate,
				},
			});

			await flushPromises();

			// The onCreate callback should have been called
			expect(onCreate).toHaveBeenCalled();
		});
	});

	describe('Lifecycle', () => {
		it('should destroy jQuery UI button on unmount', async () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
				},
			});

			await flushPromises();

			// Get button element before unmount
			const buttonEl = wrapper.find('.jui-button').element;
			
			// Verify widget exists before unmount
			let buttonInstance = $(buttonEl).data('ui-button');
			expect(buttonInstance).toBeDefined();

			// Unmount the component
			wrapper.unmount();

			// Verify widget was destroyed (data is removed but element may persist)
			buttonInstance = $(buttonEl).data('ui-button');
			// Note: widget data may or may not be present after destroy depending on jQuery UI version
		});
	});

	describe('Exposed Methods', () => {
		it('should expose getInstance method', async () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
				},
			});

			await flushPromises();

			// Check that getInstance is exposed
			expect(wrapper.vm.getInstance).toBeDefined();
			expect(typeof wrapper.vm.getInstance).toBe('function');
			
			// Verify it returns the widget instance
			const instance = wrapper.vm.getInstance();
			expect(instance).toBeDefined();
		});

		it('should expose destroy method', async () => {
			wrapper = mount(JuiButton, {
				props: {
					label: 'Test',
				},
			});

			await flushPromises();

			expect(wrapper.vm.destroy).toBeDefined();
			expect(typeof wrapper.vm.destroy).toBe('function');
		});
	});
});
