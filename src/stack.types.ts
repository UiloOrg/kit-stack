/** 堆叠方向。 */
export type StackDirection = 'row' | 'column';

/** 间距。 */
export type StackGap = 'none' | 'sm' | 'md' | 'lg';

/** 交叉轴对齐。 */
export type StackAlign = 'start' | 'center' | 'end' | 'stretch';

/** 主轴对齐。 */
export type StackJustify = 'start' | 'center' | 'end' | 'between';

/** 堆叠布局属性。 */
export interface Props {
  /**
   * 排列方向。
   * @default 'column'
   */
  direction?: StackDirection;
  /**
   * 间距。
   * @default 'md'
   */
  gap?: StackGap;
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
