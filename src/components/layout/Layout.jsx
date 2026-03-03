import './Layout.css';
import smirnovana from '../../assets/SmirnovaAV.jpg'
export function Layout({ children }) {

    return (
        <main className="layout">
            {children}

            <div className="info"> 
                    <div className="info__text">
                        <h1 >Меня зовут Смирнова Анастасия,</h1>
                        <h1>  я преподаю в колледже и  </h1>
                        <h1> сейчас изучаю веб-разработку</h1>
                    </div>
                        <p className='info-p'>Моя цель - научиться разрабатывать веб-сайты с помощью библиотеки React</p>

            </div>
                        

            <img src={smirnovana} alt="Smirvova Anastasia" className='myfoto'/>        
        
        </main>
    )
}