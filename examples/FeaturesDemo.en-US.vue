<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Horizontal stack</h3>
    <UStack direction="row" align="center" justify="space-between" wrap gap="sm">
      <span>First</span>
      <span>Second</span>
      <span>Third</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
