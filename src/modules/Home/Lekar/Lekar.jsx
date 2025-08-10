import React, { useState, useEffect } from 'react'
import drugs from '../../../assets/data/drugs.json'
import '../../../assets/scss/modules/_lekar.scss'
import Assistant from '../../Asistent/Asistent'
import Modal from '../../Modal/Modal'

export default function Lekar() {
  const [query, setQuery] = useState('')
  const [filteredDrugs, setFilteredDrugs] = useState(drugs)
  const [selectedDrug, setSelectedDrug] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cart, setCart] = useState([])

  useEffect(() => {
    if (!query.trim()) {
      setFilteredDrugs(drugs)
    } else {
      const q = query.trim().toLowerCase()
      setFilteredDrugs(
        drugs.filter(d =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
        )
      )
    }
  }, [query])

  const handleAddToCart = (drug) => {
    setCart([...cart, drug])
    alert(`"${drug.name}" добавлен в корзину!`)
    setIsModalOpen(false)
  }

  return (
    <div className="lekar">
      <div className="container">
        <Assistant />

        <div className="lekar_in_h2">
          <h2 className="lekar__title">Наши Лекарства</h2>
          <div className="lekar__form">
            <input
              type="text"
              placeholder="Введите название лекарства"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="lekar__input"
            />
          </div>
        </div>

        <div className="lekar__results">
          {filteredDrugs.length ? (
            filteredDrugs.map((drug, idx) => (
              <div key={idx} className="lekar__card" onClick={() => { setSelectedDrug(drug); setIsModalOpen(true) }}>
                <img className="img_lekar" src={drug.img} alt={drug.name} />
                <div className="h_p">
                  <h3>{drug.name}</h3>
                  <p>{drug.description}</p>
                </div>
                <button className="price">Цена: {drug.price} сом.</button>
              </div>
            ))
          ) : (
            <p style={{ color: '#f0f0f0', textAlign: 'center', marginTop: '40px' }}>
              Ничего не найдено.
            </p>
          )}
        </div>

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          drug={selectedDrug}
          onAddToCart={handleAddToCart}
        />

        {/* Корзина */}
        <div className="cart">
          <h3>🛒 Корзина ({cart.length})</h3>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name}</span> — <span>{item.price} сом</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
