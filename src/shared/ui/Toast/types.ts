export interface ToastProps {
  /** Текст сообщения */
  message: string;
  /** Обработчик закрытия toast */
  onClose: () => void;
  /** Длительность показа в миллисекундах */
  duration?: number;
}
