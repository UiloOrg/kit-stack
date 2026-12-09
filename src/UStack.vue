<script lang="ts">
/**
 * 堆叠方向。
 * @en Stack direction.
 */
export type StackDirection = 'row' | 'column';

/**
 * 间距。
 * @en Gap.
 */
export type StackGap = 'none' | 'sm' | 'md' | 'lg';

/**
 * 交叉轴对齐。
 * @en Cross-axis alignment.
 */
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/**
 * 主轴对齐。
 * @en Main-axis alignment.
 */
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/** 堆叠布局属性。 */
export interface Props {
  /**
   * 排列方向。
   * @default 'column'
   */
  direction?: StackDirection;
  /**
   * 间距；数字按像素处理。
   * @default 'md'
   * @en Gap; numbers are treated as pixels.
   */
  gap?: StackGap | number;
  /**
   * 交叉轴对齐。
   * @default 'stretch'
   */
  align?: StackAlign;
  /**
   * 主轴对齐。
   * @default 'start'
   */
  justify?: StackJustify;
  /**
   * 是否换行。
   * @default false
   */
  wrap?: boolean;
}

/** 堆叠布局插槽。 */
export interface Slots {
  /** 子元素。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, type CSSProperties } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  direction: 'column',
  gap: 'md',
  align: 'stretch',
  justify: 'start',
  wrap: false,
});
const props = useComponentProps('UStack', rawProps);
defineSlots<Slots>();

const ALIGN = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
  baseline: 'baseline',
};
const JUSTIFY = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
};
const GAP = {
  none: '0',
  sm: 'var(--uilo-space-2)',
  md: 'var(--uilo-space-4)',
  lg: 'var(--uilo-space-6)',
};

const layoutStyle = computed<CSSProperties>(() => ({
  display: 'flex',
  flexDirection: props.direction === 'row' ? 'row' : 'column',
  gap: typeof props.gap === 'number' ? px(props.gap) : GAP[props.gap],
  alignItems: ALIGN[props.align],
  justifyContent: JUSTIFY[props.justify],
  flexWrap: props.wrap ? 'wrap' : 'nowrap',
}));
</script>

<template>
  <div class="u-stack" :style="layoutStyle"><slot /></div>
</template>
