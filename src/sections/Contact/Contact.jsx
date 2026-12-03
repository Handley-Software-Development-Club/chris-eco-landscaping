import './Contact.css';
import image from '../../assets/contact-image.jpeg';
import TextInput from '../../components/reusable/TextInput';
import { useState } from 'react';
import { IconPhone } from '@tabler/icons-react';
import Button from '../../components/reusable/Button';
import emailjs from '@emailjs/browser';
import Modal from '../../components/reusable/Modal';

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [description, setDescription] = useState('');

    const [modalOpen, setModalOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const handleSend = () => {
        if (!name) {
            setModalMessage('Please enter your name');
            setSuccess(false);
            setModalOpen(true);
            return;
        }
        if (!email) {
            setModalMessage('Please enter your email');
            setSuccess(false);
            setModalOpen(true);
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setModalMessage('Please enter a valid email');
            setSuccess(false);
            setModalOpen(true);
            return;
        }
        if (!description) {
            setModalMessage('Please enter your issue');
            setSuccess(false);
            setModalOpen(true);
            return;
        }

        const date = new Date();

        const formattedDate = date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        const formattedTime = date.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });

        // TODO: update emailjs to use Chris Eco Landscaping's email & template

        emailjs
            .send(
                'service_ohkfdra',
                'template_gama84n',
                {
                    name,
                    time: `${formattedDate} at ${formattedTime}`,
                    message: description,
                    email,
                },
                'VGJm_IUSqMN8aN5xB',
            )
            .then(() => {
                setModalMessage('Your message was sent successfully!');
                setSuccess(true);
                setModalOpen(true);
            })
            .catch(() => {
                setModalMessage(
                    'Failed to send your message. Please try again.',
                );
                setSuccess(false);
                setModalOpen(true);
            });
    };

    return (
        <section className="secondary contact" id="contact">
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                success={success}
                message={modalMessage}
            />
            <div className="info-container">
                <div className="inputs-container">
                    <h1>Contact us</h1>
                    <div className="phone-container">
                        <IconPhone color="#dedede" />
                        <p>(540) 877-5043</p>
                    </div>
                    <Button
                        text="Email us &rarr;"
                        type="outline"
                        style={{ width: 'fit-content', marginTop: 10 }}
                        onClick={() => {
                            // TODO: update email
                            window.open(
                                `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=chrisgranados60@gmail.com&su=Contact - Chris Eco Landscaping`,
                            );
                        }}
                    />
                </div>
                <div className="inputs-container">
                    <p
                        style={{
                            marginTop: 50,
                            marginBottom: 20,
                            fontSize: 18,
                            marginRight: 100,
                        }}
                    >
                        Serving <strong>Winchester, VA</strong> and surrounding
                        areas. Contact us for <strong>free estimates</strong> or
                        questions. We'll get back to you as soon as possible.
                    </p>
                    <TextInput
                        placeholder="Name"
                        value={name}
                        setValue={setName}
                        name="name"
                    />
                    <TextInput
                        placeholder="Email"
                        value={email}
                        setValue={setEmail}
                        type="email"
                        name="email"
                    />
                    <TextInput
                        placeholder="Describe your issue"
                        value={description}
                        setValue={setDescription}
                        multiline={true}
                        name="description"
                    />
                    <Button
                        text="Send"
                        style={{ width: 'fit-content' }}
                        onClick={handleSend}
                    />
                </div>
            </div>
            <div className="image-container">
                <img src={image} className="image" />
            </div>
        </section>
    );
}
