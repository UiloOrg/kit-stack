import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UStack } from '../src';

describe('UStack', () => {
  it('默认纵向排列', () => {
    const wrapper = mount(UStack);
    expect((wrapper.element as HTMLElement).style.flexDirection).toBe('column');
  });

  it('支持横向与换行', () => {
    const wrapper = mount(UStack, { props: { direction: 'row', wrap: true } });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.flexDirection).toBe('row');
    expect(style.flexWrap).toBe('wrap');
  });

  it('支持数字间距、baseline 与 evenly', () => {
    const wrapper = mount(UStack, {
      props: { direction: 'row', gap: 24, align: 'baseline', justify: 'evenly' },
    });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.gap).toBe('calc(24 * var(--uilo-unit))');
    expect(style.alignItems).toBe('baseline');
    expect(style.justifyContent).toBe('space-evenly');
  });
});
