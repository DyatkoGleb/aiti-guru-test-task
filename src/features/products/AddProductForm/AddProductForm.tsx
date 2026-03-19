import type { FC } from 'react';
import type { AddProductFormProps } from './types';
import { useAddProductFormModel } from './model/useAddProductFormModel';

export const AddProductForm: FC<AddProductFormProps> = ({ onAdd, onClose }) => {
  const { form, error, update, handleSubmit } = useAddProductFormModel({ onAdd, onClose });

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-product-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          minWidth: 400,
          maxWidth: '90vw',
          boxShadow: '0 24px 28px rgba(0,0,0,0.12)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="add-product-title" style={{ margin: '0 0 16px', fontSize: 20 }}>
          Добавить товар
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Наименование</span>
              <input
                type="text"
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e2e2e2' }}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Цена</span>
              <input
                type="text"
                value={form.price}
                onChange={(e) => update('price', e.target.value)}
                placeholder="0,00"
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e2e2e2' }}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Вендор</span>
              <input
                type="text"
                value={form.brand}
                onChange={(e) => update('brand', e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e2e2e2' }}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Артикул</span>
              <input
                type="text"
                value={form.sku}
                onChange={(e) => update('sku', e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e2e2e2' }}
              />
            </label>
          </div>
          {error && <p style={{ margin: '8px 0 0', color: '#c00', fontSize: 14 }}>{error}</p>}
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 20px',
                borderRadius: 8,
                border: '1px solid #e2e2e2',
                background: '#fff',
              }}
            >
              Отмена
            </button>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                borderRadius: 8,
                border: 'none',
                background: '#242edb',
                color: '#fff',
                fontWeight: 600,
              }}
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
