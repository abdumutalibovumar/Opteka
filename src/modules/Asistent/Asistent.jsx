import React, { useState } from 'react'
import drugs from '../../assets/data/drugs.json' 
import '../../assets/scss/modules/_asistent.scss'

export default function Assistant() {
    const [input, setInput] = useState('')
    const [resultDrug, setResultDrug] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        const lower = input.toLowerCase()

        const symptomMap = [
            { symptom: 'голова', name: 'Аспирин' },
            { symptom: 'температура', name: 'Парацетамол' },
            { symptom: 'живот', name: 'Но-шпа' },
            { symptom: 'кашель', name: 'Мукалтин' },
            { symptom: 'простуда', name: 'Ингавирин' },
            { symptom: 'понос', name: 'Лоперамид' },
            { symptom: 'аллергия', name: 'Фенистил' },
            { symptom: 'насморк', name: 'Називин' },
            { symptom: 'ангина', name: 'Гексорал' },
            { symptom: 'боль в горле', name: 'Стрепсилс' },
            { symptom: 'зуб', name: 'Кетанов' },
            { symptom: 'усталость', name: 'Цитрамон' },
            { symptom: 'бессонница', name: 'Мелатонин' },
            { symptom: 'тошнота', name: 'Церукал' },
            { symptom: 'изжога', name: 'Ренни' },
            { symptom: 'давление', name: 'Каптоприл' },
            { symptom: 'головокружение', name: 'Бетасерк' },
            { symptom: 'боль в спине', name: 'Диклофенак' },
            { symptom: 'вздутие', name: 'Эспумизан' },
            { symptom: 'аппетит', name: 'Мезим' }
        ]

        const match = symptomMap.find(s => lower.includes(s.symptom))
        if (match) {
            const drug = drugs.find(d => d.name.toLowerCase() === match.name.toLowerCase())
            setResultDrug(drug || null)
        } else {
            setResultDrug(null)
        }
    }

    return (
        <div className="assistant">
            <h3>🤖 Виртуальный помощник</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Например: у меня болит голова"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit">Поиск</button>
            </form>

            {resultDrug ? (
                <div className="assistant__card">
                    <img src={resultDrug.img} alt={resultDrug.name} />
                    <h4>{resultDrug.name}</h4>
                    <p>{resultDrug.description}</p>
                    <div className="price">Цена: {resultDrug.price} сом.</div>
                </div>
            ) : (
                input && <p className="assistant__notfound">К сожалению, подходящего лекарства не найдено.</p>
            )}
        </div>
    )
}
