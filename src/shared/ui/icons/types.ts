/** Пропсы для компонентов-иконок */
export type IconProps = {
  /** Классы для задания размеров/цвета через Tailwind или CSS */
  className?: string;
  /**
   * Цвет заполнения некоторых иконок (например, точки в `DotsIcon`).
   * Используется, когда `stroke="currentColor"` недостаточно.
   */
  fillColor?: string;
};
