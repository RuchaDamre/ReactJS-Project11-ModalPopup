import React from "react";
import './modal.css';
import Popup from "./Popup";

function Modal() {
    const [status, setStatus] = React.useState(false);

    React.useEffect(() => {
        document.body.style.backgroundColor = status ? 'rgb(226, 247, 240)' : 'white';
    }, [status])

    function close() {
        setStatus(false);
    }

    return (
        <main>
            {
                status || <button onClick={() => setStatus(true)} className="btn">Open Modal Popup</button>
            }
            {status && <Popup close={close} headerContent='Customized Header' footerContent='Customized Footer' bodyContent='Customized Body' />}
        </main>
    )
}

export default Modal;