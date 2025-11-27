import React, { useCallback } from 'react';
import styles from './modal.module.css';
import { useStyle } from '@magento/venia-ui/lib/classify';

const Modal = ({ modalId, isOpen, onClose, heading, submitModal, children }) => {
    isOpen = true;
    const classes = useStyle(styles);

    const closeModal = () => {
        const elem = document.getElementById(modalId);
        if (elem) {
            elem.style.display = 'none';
        }
    };
    return (
        <div id={modalId} className={isOpen ? classes.overlay : classes.overlayClosed} onClick={closeModal}>
            <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                <div className={styles.headingContainer}>
                    <h3 className={styles.heading}>{heading}</h3>
                    <button className={styles.closeButton} onClick={closeModal}>X</button>
                </div>
                <div className={styles.content}>
                    {children}
                </div>
                <div className={styles.footerContainer}>
                    <button className={styles.submitButton} onClick={submitModal}>Submit</button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
