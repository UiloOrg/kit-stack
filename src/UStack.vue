<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';

import type { Props, Slots } from './stack.types';

const props = withDefaults(defineProps<Props>(), {
  direction: 'column',
  gap: 'md',
  align: 'stretch',
  justify: 'start',
  wrap: false,
});
defineSlots<Slots>();

const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' };
const JUSTIFY = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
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
  gap: GAP[props.gap],
  alignItems: ALIGN[props.align],
  justifyContent: JUSTIFY[props.justify],
  flexWrap: props.wrap ? 'wrap' : 'nowrap',
}));
</script>

<template>
  <div class="u-stack" :style="layoutStyle"><slot /></div>
</template>
