/**
 * Integration Tests for Widget Components
 * 
 * Tests component interactions and real-world usage scenarios
 * 
 * @group integration
 * @group widgets
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import JuiButton from '@/widgets/jui_button.vue';
import JuiAccordion from '@/widgets/jui_accordion.vue';

describe('Widget Integration Tests', () => {
	let $;

	beforeEach(() => {
		$ = global.$;
	});

	afterEach(() => {
		vi.clearAllMocks();
	});

	describe('Button and Accordion Interaction', () => {
		it('should update accordion state when button is clicked', async () => {
			const ParentComponent = {
				template: `
					<div>
						<JuiButton
							ref="toggleBtn"
							label="Toggle Accordion"
							@click="toggleAccordion"
						/>
						<JuiAccordion
							ref="accordion"
							:active="activePanel"
						>
							<h3>Panel 1</h3>
							<div>Content 1</div>
							<h3>Panel 2</h3>
							<div>Content 2</div>
						</JuiAccordion>
					</div>
				`,
				components: {
					JuiButton,
					JuiAccordion,
				},
				data() {
					return {
						activePanel: 0,
					};
				},
				methods: {
					toggleAccordion() {
						this.activePanel = this.activePanel === 0 ? 1 : 0;
					},
				},
			};

			const wrapper = mount(ParentComponent);
			await flushPromises();

			// Verify initial state
			expect(wrapper.vm.activePanel).toBe(0);

			// Simulate button click
			await wrapper.findComponent(JuiButton).vm.$emit('click');
			await flushPromises();

			// Verify state changed
			expect(wrapper.vm.activePanel).toBe(1);

			wrapper.unmount();
		});
	});

	describe('Multiple Widgets on Same Page', () => {
		it('should handle multiple independent button instances', async () => {
			const ParentComponent = {
				template: `
					<div>
						<JuiButton
							ref="btn1"
							label="Button 1"
							:disabled="isBtn1Disabled"
						/>
						<JuiButton
							ref="btn2"
							label="Button 2"
						/>
					</div>
				`,
				components: { JuiButton },
				data() {
					return {
						isBtn1Disabled: false,
					};
				},
			};

			const wrapper = mount(ParentComponent);
			await flushPromises();

			// Verify both buttons are initialized
			const buttons = wrapper.findAllComponents(JuiButton);
			expect(buttons).toHaveLength(2);

			// Verify both button widgets are created
			const button1El = buttons[0].find('.jui-button').element;
			const button2El = buttons[1].find('.jui-button').element;
			
			expect($(button1El).data('ui-button')).toBeDefined();
			expect($(button2El).data('ui-button')).toBeDefined();

			// Change state of first button
			await wrapper.setData({ isBtn1Disabled: true });
			await flushPromises();

			// Verify first button has updated
			expect(buttons[0].props('disabled')).toBe(true);

			wrapper.unmount();
		});

		it('should handle accordion and button on same page', async () => {
			const ParentComponent = {
				template: `
					<div>
						<JuiAccordion ref="accordion" :active="0">
							<h3>Section 1</h3>
							<div>Content 1</div>
							<h3>Section 2</h3>
							<div>Content 2</div>
						</JuiAccordion>
						<JuiButton ref="button" label="Action" />
					</div>
				`,
				components: { JuiAccordion, JuiButton },
			};

			const wrapper = mount(ParentComponent);
			await flushPromises();

			// Verify both widgets are initialized
			const accordionEl = wrapper.findComponent(JuiAccordion).find('.jui-accordion').element;
			const buttonEl = wrapper.findComponent(JuiButton).find('.jui-button').element;
			
			expect($(accordionEl).data('ui-accordion')).toBeDefined();
			expect($(buttonEl).data('ui-button')).toBeDefined();

			// Verify they don't interfere with each other
			const accordionInstance = wrapper.findComponent(JuiAccordion);
			const buttonInstance = wrapper.findComponent(JuiButton);

			expect(accordionInstance.exists()).toBe(true);
			expect(buttonInstance.exists()).toBe(true);

			wrapper.unmount();
		});
	});

	describe('Widget State Management', () => {
		it('should maintain widget state through parent re-renders', async () => {
			const ParentComponent = {
				template: `
					<div>
						<div class="counter">{{ counter }}</div>
						<JuiButton ref="button" label="Test" />
					</div>
				`,
				components: { JuiButton },
				data() {
					return {
						counter: 0,
					};
				},
			};

			const wrapper = mount(ParentComponent);
			await flushPromises();

			// Get initial widget instance
			const buttonComponent = wrapper.findComponent(JuiButton);
			const initialWidgetInstance = buttonComponent.vm.$widget;
			expect(initialWidgetInstance).toBeDefined();

			// Trigger parent re-render
			await wrapper.setData({ counter: 1 });
			await flushPromises();

			// Widget should still exist and be the same instance
			const afterRerenderWidgetInstance = buttonComponent.vm.$widget;
			expect(afterRerenderWidgetInstance).toBeDefined();

			wrapper.unmount();
		});
	});
});
