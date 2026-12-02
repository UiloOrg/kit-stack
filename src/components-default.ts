import type { Props as UStackProps, Slots as UStackSlots } from './UStack.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UStack?: UiloComponentDefault<UStackProps, object, UStackSlots>;
  }
}
