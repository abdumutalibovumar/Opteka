import React from 'react'
import '../../assets/scss/modules/_modal.scss'

export default function Modal({ isOpen, onClose, drug, onAddToCart }) {
  if (!isOpen || !drug) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <img src={drug.img} alt={drug.name} />
        <h2>{drug.name}</h2>
        <p>{drug.description}</p>
        <p><strong>Цена:</strong> {drug.price} сом</p>

        <p><strong>Рецепт:</strong></p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
          <li><strong>Показания:</strong> Применяется для лечения соответствующих симптомов.</li>
          <li><strong>Дозировка:</strong> По инструкции или по назначению врача.</li>
          <li><strong>Противопоказания:</strong> Индивидуальная непереносимость компонентов.</li>
          <li><strong>Побочные эффекты:</strong> Аллергия, тошнота и др.</li>
          <li><strong>Хранение:</strong> В сухом, прохладном месте.</li>
        </ul>

        <button className="add-to-cart" onClick={() => onAddToCart(drug)}>Добавить в корзину</button>
      </div>
    </div>
  )
}
