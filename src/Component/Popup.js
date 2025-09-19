import { X } from 'react-feather';

function Popup({ close, headerContent, footerContent, bodyContent }) {
    return (
        <>
            <div className="container">
                <nav>
                    <h3>{headerContent ? headerContent : 'Customized Header'}</h3>
                    <button className="close-btn" onClick={close}><X /></button>
                </nav>
                <div className="body">{bodyContent ? bodyContent : 'Customized Body'}</div>
                <footer>{footerContent ? footerContent : 'Customized Footer'}</footer>
            </div>
        </>
    )
}

export default Popup;