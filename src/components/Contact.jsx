import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MessageSquare, Send, CheckCircle2, AlertCircle, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: false, msg: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false, msg: '' });

    try {
      const response = await fetch('https://formsubmit.co/ajax/kishoreutsav04@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setStatus({
          loading: false,
          success: true,
          error: false,
          msg: 'Message sent successfully! I will get back to you soon.'
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      console.error(err);
      const mailtoLink = `mailto:kishoreutsav04@gmail.com?subject=Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      window.location.href = mailtoLink;
      setStatus({
        loading: false,
        success: true,
        error: false,
        msg: 'Opening email client...'
      });
    }
  };

  return (
    <section id="contact" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Connect
        </motion.h2>

        <p class="section-subtitle">
          I'm open to opportunities, collaborations, and discussions. Feel free to reach out.
        </p>

        <motion.div 
          class="contact-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form class="contact-form" onSubmit={handleSubmit}>
            <div class="form-input-wrapper">
              <User size={20} />
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div class="form-input-wrapper">
              <Mail size={20} />
              <input 
                type="email" 
                name="email" 
                placeholder="Your Email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div class="form-textarea-wrapper">
              <MessageSquare size={20} style={{ marginTop: '14px' }} />
              <textarea 
                name="message" 
                rows="4" 
                placeholder="Your Message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
              />
            </div>

            <button type="submit" class="form-btn-submit" disabled={status.loading}>
              {status.loading ? (
                <>Sending...</>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>

            {status.msg && (
              <div class={`form-status ${status.success ? 'success' : 'error'}`}>
                {status.success ? <CheckCircle2 size={16} style={{ display: 'inline', marginRight: '6px' }} /> : <AlertCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />}
                {status.msg}
              </div>
            )}
          </form>
        </motion.div>

        <div class="social-links">
          <a href="https://github.com/KishoreCodes0606" target="_blank" rel="noopener noreferrer" class="social-icon" title="GitHub">
            <Github size={22} />
          </a>
          <a href="https://linkedin.com/in/kishore-utsav" target="_blank" rel="noopener noreferrer" class="social-icon" title="LinkedIn">
            <Linkedin size={22} />
          </a>
          <a href="mailto:kishoreutsav04@gmail.com" class="social-icon" title="Email">
            <Mail size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
