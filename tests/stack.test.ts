import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UStack } from '../src';

describe('UStack', () => {
  it('默认纵向排列', () => {
    const wrapper = mount(UStack);
    expect(wrapper.attributes('style')).toContain('flex-direction: column');
  });

  it('支持横向与换行', () => {
    const wrapper = mount(UStack, { props: { direction: 'row', wrap: true } });
    expect(wrapper.attributes('style')).toContain('flex-direction: row');
    expect(wrapper.attributes('style')).toContain('flex-wrap: wrap');
  });
});
