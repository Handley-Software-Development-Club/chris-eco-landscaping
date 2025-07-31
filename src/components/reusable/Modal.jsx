import React from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';
import Button from './Button';

const Modal = ({ isOpen, onClose, success, message }) => {
    if (!isOpen) return null;

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div style={{ marginBottom: 20, textAlign: 'center' }}>
                    {success ? (
                        <IconCheck size={48} color="#19de12" />
                    ) : (
                        <IconX size={48} color="#d1350a" />
                    )}
                </div>
                <p style={{ textAlign: 'center', marginBottom: 20 }}>
                    {message}
                </p>
                <Button
                    text="Close"
                    onClick={onClose}
                    style={{ width: '100%' }}
                />
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
    },
    modal: {
        background: 'var(--secondary)',
        padding: 30,
        borderRadius: 10,
        width: 300,
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    },
};

export default Modal;
