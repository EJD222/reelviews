import { useState } from 'react';
import emailjs from '@emailjs/browser';
import PageBanner from '../components/PageBanner';
import bannerImage from '../assets/images/contact-workspace.jpg';
import { EMAILJS } from '../config/emailjs';

const MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7702.315023158315!2d120.59047839177359!3d15.149691991617216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f2402dee0d49%3A0x6ccb1574d15b576d!2sAngeles%20University%20Foundation!5e0!3m2!1sen!2sph!4v1702713591419!5m2!1sen!2sph';

export default function ContactPage({ username }) {
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.target;
    setIsSending(true);
    try {
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form, EMAILJS.publicKey);
      form.reset();
      alert('Message Successfully Sent.');
    } catch {
      alert('Message Failed to Send.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <PageBanner name="contact-us" title="CONTACT US" image={bannerImage} />
      <div className="contact-container">
        <div className="contact-form">
          <h2 className="lget-in-touch-title h2">LET&apos;S GET IN TOUCH</h2>
          <p>
            We value your feedback, suggestions, and inquiries at Reelviews. If you have any
            questions, comments, or would like to get in touch with us, we are here to assist you.
            Please feel free to reach out to us using the contact information provided below.
          </p>
          <form onSubmit={sendEmail}>
            <input type="text" name="from_name" aria-label="Name" value={username} readOnly />
            <br />
            <br />
            <input type="email" name="email" aria-label="Email" placeholder="Email" required />
            <br />
            <br />
            <input type="text" name="subject" aria-label="Subject" placeholder="Subject" required />
            <br />
            <br />
            <textarea name="message" aria-label="Message" placeholder="Message" />
            <br />
            <br />
            <input type="submit" value="SEND MESSAGE" className="text-white" disabled={isSending} />
          </form>
        </div>
        <div className="contact-details">
          <h2 className="contact-information-title">MORE CONTACT INFORMATION</h2>
          <b>Address</b>
          <p>Angeles City</p>
          <b>Email Us</b>
          <p>reelviews@gmail.com</p>
          <b>Call Us</b>
          <p>800-123-456</p>
          <b>Follow Us</b>
          <div className="follow-us-icons">
            <i className="bi bi-instagram follow-us-icon" aria-hidden="true" />
            <i className="bi bi-facebook follow-us-icon" aria-hidden="true" />
            <i className="bi bi-github follow-us-icon" aria-hidden="true" />
          </div>
          <iframe
            title="Google Map"
            src={MAP_URL}
            width="661"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </>
  );
}
