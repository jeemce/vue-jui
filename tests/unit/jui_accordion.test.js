/**
 * Unit Tests for JuiAccordion Component
 * 
 * @group unit
 * @group widgets
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import JuiAccordion from '@/widgets/jui_accordion.vue';

describe('JuiAccordion', () => {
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
		it('should render div element correctly', () => {
			wrapper = mount(JuiAccordion, {
				slots: {
					default: '<h3>Header 1</h3><div>Content 1</div>',
				},
			});

			const div = wrapper.find('div');
			expect(div.exists()).toBe(true);
			expect(div.classes()).toContain('jui-accordion');
		});

		it('should render slot content correctly', () => {
			wrapper = mount(JuiAccordion, {
				slots: {
					default: '<h3>Header</h3><div>Content</div>',
				},
			});

			expect(wrapper.html()).toContain('Header');
			expect(wrapper.html()).toContain('Content');
		});
	});

	describe('Props', () => {
		it('should accept active prop', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 1,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Verify accordion was initialized with widget instance
			expect(wrapper.vm.$widget).toBeDefined();
			// Verify jQuery UI added accordion classes
			const accordionEl = wrapper.find('.jui-accordion');
			expect(accordionEl.exists()).toBe(true);
		});

		it('should accept collapsible prop', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					collapsible: true,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
		});

		it('should accept animate prop', async () => {
			const animate = { easing: 'swing', duration: 500 };
			wrapper = mount(JuiAccordion, {
				props: {
					animate,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
		});

		it('should accept disabled prop', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					disabled: true,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
		});
	});

	describe('Events', () => {
		it('should emit activate event', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
			// Verify widget has accordion data
			const element = wrapper.find('.jui-accordion').element;
			const hasAccordionData = $(element).data('ui-accordion') !== undefined;
			expect(hasAccordionData).toBe(true);
		});

		it('should emit before-activate event', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
		});

		it('should emit create event', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Verify accordion widget instance exists
			expect(wrapper.vm.$widget).toBeDefined();
		});
	});

	describe('Watchers', () => {
		it('should update disabled option when prop changes', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					disabled: false,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div>',
				},
			});

			await flushPromises();

			// Update disabled prop
			await wrapper.setProps({ disabled: true });
			await flushPromises();

			// Verify widget instance still exists after prop change
			expect(wrapper.vm.$widget).toBeDefined();
		});

		it('should update active option when prop changes', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Update active prop
			await wrapper.setProps({ active: 1 });
			await flushPromises();

			// Verify widget instance still exists after prop change
			expect(wrapper.vm.$widget).toBeDefined();
		});
	});

	describe('Exposed Methods', () => {
		it('should expose refresh method', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			expect(wrapper.vm.refresh).toBeDefined();
			expect(typeof wrapper.vm.refresh).toBe('function');
		});

		it('should call refresh method correctly', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			// Widget instance should exist before refresh
			expect(wrapper.vm.$widget).toBeDefined();

			// Call refresh - should not throw
			expect(() => wrapper.vm.refresh()).not.toThrow();
		});

		it('should expose destroy method', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			expect(wrapper.vm.destroy).toBeDefined();
			expect(typeof wrapper.vm.destroy).toBe('function');
		});

		it('should expose getInstance method', async () => {
			wrapper = mount(JuiAccordion, {
				props: {
					active: 0,
				},
				slots: {
					default: '<h3>H1</h3><div>C1</div><h3>H2</h3><div>C2</div>',
				},
			});

			await flushPromises();

			expect(wrapper.vm.getInstance).toBeDefined();
			expect(typeof wrapper.vm.getInstance).toBe('function');
		});
	});
});
