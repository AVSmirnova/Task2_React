import './Modal.css';
import close from '../../assets/close.svg';
export function Modal({ handleClick }) {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <div onClick={handleClick} className="close-button">
                    <img src={close} alt="Close" />
                </div>

                <h2>Связаться со мной</h2>
                <input type="email" placeholder="Email" />
                <input type="text" placeholder="Имя" />
                <button
                    className="button-contact"
                    onClick={handleClick}
                >
                    Отправить
                </button>
            </div>
        </div>
    )
}