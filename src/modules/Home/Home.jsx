import '../../assets/scss/modules/_home.scss';
import heroimg from '../../assets/images/hero.png';
import aptkea_1 from '../../assets/images/apteka_1.jpg'
import aptkea_2 from '../../assets/images/apteka_2.jpg'
import aptkea_3 from '../../assets/images/apteka_3.webp'
import aptkea_4 from '../../assets/images/apteka_4.jpg'
import aptkea_5 from '../../assets/images/apteka_5.png'
import robot from '../../assets/images/robot.jpg'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    useEffect(() => {
        AOS.init({
            duration: 2000,
            once: true
        });
    }, []);

    return (
        <div>
            <div className="hero">
                <div className="container">
                    <div className="hero_wrapper">
                        <div className="hero_item">
                            <div className="hero_item_1">
                                <h1 data-aos="zoom-in-right" className="hero_title">
                                    Теперь найти лекарства легко! Найдите ближайшую аптеку и сравните лекарства.
                                </h1>
                                <button
                                    data-aos="zoom-in-left"
                                    className="hero_btn"
                                    onClick={() => navigate('/lekar')} // 💡 Bu yerda yo‘naltirish bor
                                >
                                    Начать поиск
                                </button>
                            </div>
                            <img data-aos="zoom-in-left" className="hero_img" src={heroimg} alt="Hero" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="partners" data-aos="fade-right">
                <h3 className="partners__title">Наши партнёры</h3>
                <div className="partners__logos">
                    <img src={aptkea_1} alt="Apteka" />
                    <img src={aptkea_2} alt="PharmaGroup" />
                    <img src={aptkea_3} alt="Здоровье+" />
                    <img src={aptkea_4} alt="VitaPharm" />
                    <img src={aptkea_5} alt="GreenMed" />
                </div>
            </div>

            <div className="about" data-aos="fade-up">
                <div className="container about__wrapper">
                    <div className="about__text">
                        <h2>О нашем помощнике</h2>
                        <p>
                            Наш виртуальный аптечный помощник — это умный AI-ассистент, который поможет вам найти подходящее лекарство по симптомам.
                            Просто напишите, что вас беспокоит, и система предложит вам эффективное решение.
                            <br /><br />
                            Быстро, удобно и без лишних вопросов. Всё, что вам нужно — всегда под рукой!
                        </p>
                    </div>
                    <div className="about__image">
                        <img src={robot} alt="AI Assistant" />
                    </div>
                </div>
            </div>
        </div>
    );
}
