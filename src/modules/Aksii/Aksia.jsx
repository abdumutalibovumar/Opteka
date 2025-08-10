import React from 'react'
import '../../assets/scss/modules/_aksia.scss'

const aksiaProducts = [
  {
    name: 'Парацетамол',
    description: 'Жаропонижающее и обезболивающее средство',
    price: 40,
    discountPrice: 30,
    img: 'https://vivafarm.md/upload/iblock/996/zxvk1u02s0kerdsvq65p7ipgvym5m0ce/%D0%9F%D0%B0%D1%80%D0%B0%D1%86%D0%B5%D1%82%D0%B0%D0%BC%D0%BE%D0%BB%200,5%D0%B3%20%E2%84%9620.png'
  },
  {
    name: 'Цитрамон',
    description: 'Обезболивающее средство',
    price: 30,
    discountPrice: 22,
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTE8-beR3y3LvI_xu2kQL5rlcfmrbV3B0dPg&s'
  },
  {
    name: 'Лоперамид',
    description: 'Средство против диареи',
    price: 35,
    discountPrice: 28,
    img: 'https://asevalar.ru/upload/iblock/185/f4z5w57gr0n7f1akca9hl6idxya88621_1920_1080.jpg'
  },
  {
    name: 'Фенистил',
    description: 'Антигистаминное средство',
    price: 90,
    discountPrice: 75,
    img: 'https://farmamir.kg/upload/iblock/230/s712i49ua45ver1lzzdqhe7ceogv6t1z.jpg'
  },
  {
    name: 'Мезим',
    description: 'Ферментный препарат для пищеварения',
    price: 60,
    discountPrice: 45,
    img: 'https://m.apteka911.ua/content/shop/products/31135/photos/138268-31135-big-1500x1500-1cdc.jpg'
  },
  {
    name: 'Ингавирин',
    description: 'Противовирусное средство',
    price: 160,
    discountPrice: 120,
    img: 'https://farmamir.kg/upload/iblock/355/ahgdneujgejqbr73j8rfq8pxfe75ilkp.png'
  },
  {
    name: 'Но-шпа',
    description: 'Спазмолитическое средство',
    price: 55,
    discountPrice: 45,
    img: 'https://samson-pharma.ru/_next/image/?url=https%3A%2F%2Fpics.erkapharm.com%2Fimages%2Fgoods%2F339606%2Fmain.jpg&w=732&q=90'
  },
  {
    name: 'Ренни',
    description: 'Средство от изжоги',
    price: 40,
    discountPrice: 30,
    img: 'https://farmamir.kg/upload/iblock/da0/47zxyes7h0s5aex7xae037ym3thnbvr2.jpg'
  },
  {
    name: 'Аспирин',
    description: 'Обезболивающее и противовоспалительное средство',
    price: 50,
    discountPrice: 40,
    img: 'https://www.aspirin.ru/sites/g/files/vrxlpx38761/files/2024-01/%D0%AD%D0%BA%D1%81%D0%BF%D1%80%D0%B5%D1%81%D1%81%20%D0%BD%D0%BE%D0%B2%D1%8B%D0%B9.png'
  },
  {
    name: 'Мукалтин',
    description: 'Отхаркивающее средство',
    price: 35,
    discountPrice: 25,
    img: 'https://cdn.etabl.ru/thumbnails/000145027_v1.webp'
  },
  {
    name: 'Амоксициллин',
    description: 'Антибиотик для лечения инфекций',
    price: 120,
    discountPrice: 95,
    img: 'https://ozerki.ru/er-pics/images/goods/313661/main'
  },
  {
    name: 'Диклофенак',
    description: 'Противовоспалительное средство',
    price: 60,
    discountPrice: 45,
    img: 'https://narod-apteka.ru/Storage/diklofenak-sintez-gelj-5percent-100-g.jpg'
  },
  {
    name: 'Витамин C',
    description: 'Иммуномодулятор',
    price: 25,
    discountPrice: 20,
    img: 'https://naturalsupp.ru/upload/iblock/49f/3tcjm02iogcta9ig2co5dx7mtcrdc8xg.jpg'
  },
  {
    name: 'Цефтриаксон',
    description: 'Антибиотик широкого спектра действия',
    price: 200,
    discountPrice: 160,
    img: 'https://borimed.com/sites/default/files/product/ceftriakson-05-g-v.jpg'
  },
  {
    name: 'Пантопразол',
    description: 'Средство для снижения кислотности желудка',
    price: 85,
    discountPrice: 65,
    img: 'https://lekpharm.by/assets/resized/464-419-fit-t/uploads/catalog/pantoprazol/pantoprazol-40-30-small.jpg'
  },
  {
    name: 'Гептрал',
    description: 'Гепатопротектор',
    price: 140,
    discountPrice: 115,
    img: 'https://liki.uz/content/shop/products/20422/geptral-tabletki-po-500-mg-20-2-blistera-x-10-tabletok-abbvi-prod-400x400-06dc.jpg'
  },
  {
    name: 'Органика',
    description: 'Биологически активная добавка',
    price: 120,
    discountPrice: 95,
    img: 'https://wine-shop.kz/p/items/xl/xl-organika-tiger-special-0-7-1406.jpg'
  },
  {
    name: 'Флуконазол',
    description: 'Противогрибковое средство',
    price: 140,
    discountPrice: 115,
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK72j9S6Ps5VzbE8rrO1L2sCfq79ixPe2RBg&s'
  },
  {
    name: 'Ибупрофен',
    description: 'Противовоспалительное средство',
    price: 70,
    discountPrice: 50,
    img: 'https://ozerki.ru/er-pics/images/goods/77719/main'
  },
  {
    name: 'Метформин',
    description: 'Препарат для лечения диабета',
    price: 110,
    discountPrice: 90,
    img: 'https://borimed.com/sites/default/files/product/metformin-500-mg.jpg'
  }
]

export default function Aksia() {
  return (
    <div className="aksia-page">
      {aksiaProducts.map((product, index) => (
        <div key={index} className="aksia-card">
          <img src={product.img} alt={product.name} />
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <div className="price-box">
            <span className="old">{product.price} сом</span>
            <span className="new">{product.discountPrice} сом</span>
          </div>
        </div>
      ))}
    </div>
  )
}
