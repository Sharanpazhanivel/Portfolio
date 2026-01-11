import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { AnimatedBackground } from './AnimatedBackground';
import { toast } from 'sonner';
import { MagneticButton } from './MagneticButton';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    subject?: boolean;
    message?: boolean;
  }>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! (This is a demo - no actual message was sent)', {
        duration: 5000,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setTouched({});
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error for this field when user starts typing
    if (touched[name as keyof typeof touched]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof typeof errors];
        return newErrors;
      });
    }
  };

  const handleBlur = (field: keyof typeof formData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateForm();
  };

  return (
    <section id="contact" className="min-h-screen px-6 py-32 relative overflow-hidden">
      <AnimatedBackground variant="waves" opacity={0.3} />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 tracking-tight" style={{ fontWeight: 600 }}>Get In Touch</h2>
          <p className="text-zinc-400 text-lg max-w-2xl" style={{ fontSize: '18px' }}>
            Have a project in mind or just want to chat? Feel free to reach out. I'm always open to
            discussing new opportunities and ideas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
              style={{ borderColor: '#333333', padding: '24px' }}
            >
              <h3 className="text-xl mb-6" style={{ fontWeight: 600, fontSize: '24px', marginBottom: '24px' }}>Contact Information</h3>

              <div className="space-y-4" style={{ gap: '16px' }}>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                  style={{ gap: '16px' }}
                >
                  <div className="p-2 bg-zinc-800 rounded-lg" style={{ padding: '8px', borderRadius: '8px' }}>
                    <Mail size={20} className="text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-1" style={{ fontSize: '14px', marginBottom: '4px' }}>Email</p>
                    <a
                      href="mailto:alex.chen@example.com"
                      className="text-zinc-300 hover:text-white transition-colors"
                      style={{ transitionDuration: '0.3s', transitionTimingFunction: 'ease-in-out' }}
                    >
                      sharanpazhani@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                  style={{ gap: '16px' }}
                >
                  <div className="p-2 bg-zinc-800 rounded-lg" style={{ padding: '8px', borderRadius: '8px' }}>
                    <Phone size={20} className="text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-1" style={{ fontSize: '14px', marginBottom: '4px' }}>Phone</p>
                    <a
                      href="tel:+15208340670"
                      className="text-zinc-300 hover:text-white transition-colors"
                      style={{ transitionDuration: '0.3s', transitionTimingFunction: 'ease-in-out' }}
                    >
                      +1 (520) 834 0670
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                  style={{ gap: '16px' }}
                >
                  <div className="p-2 bg-zinc-800 rounded-lg" style={{ padding: '8px', borderRadius: '8px' }}>
                    <MapPin size={20} className="text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 mb-1" style={{ fontSize: '14px', marginBottom: '4px' }}>Location</p>
                    <p className="text-zinc-300">Tucson, AZ</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8"
              style={{ borderColor: '#333333', padding: '32px' }}
            >
              <h3 className="text-xl mb-6" style={{ fontWeight: 600, fontSize: '24px', marginBottom: '24px' }}>Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6" style={{ gap: '24px' }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ gap: '24px' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <label htmlFor="name" className="block text-sm text-zinc-400 mb-2" style={{ fontSize: '14px', marginBottom: '8px' }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      className="w-full px-4 py-3 bg-zinc-800 border rounded-lg focus:outline-none transition-all text-white"
                      style={{ 
                        padding: '12px 16px',
                        borderRadius: '8px',
                        borderColor: errors.name && touched.name ? '#00d9ff' : touched.name && !errors.name ? '#00ff88' : '#52525b',
                        transitionDuration: '0.3s',
                        transitionTimingFunction: 'ease-in-out',
                        boxShadow: errors.name && touched.name ? '0 0 0 2px rgba(0, 217, 255, 0.1)' : touched.name && !errors.name ? '0 0 0 2px rgba(0, 255, 136, 0.1)' : 'none'
                      }}
                      placeholder="John Doe"
                    />
                    {errors.name && touched.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-1"
                        style={{ fontSize: '14px', marginTop: '4px' }}
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <label htmlFor="email" className="block text-sm text-zinc-400 mb-2" style={{ fontSize: '14px', marginBottom: '8px' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      className="w-full px-4 py-3 bg-zinc-800 border rounded-lg focus:outline-none transition-all text-white"
                      style={{ 
                        padding: '12px 16px',
                        borderRadius: '8px',
                        borderColor: errors.email && touched.email ? '#00d9ff' : touched.email && !errors.email ? '#00ff88' : '#52525b',
                        transitionDuration: '0.3s',
                        transitionTimingFunction: 'ease-in-out',
                        boxShadow: errors.email && touched.email ? '0 0 0 2px rgba(0, 217, 255, 0.1)' : touched.email && !errors.email ? '0 0 0 2px rgba(0, 255, 136, 0.1)' : 'none'
                      }}
                      placeholder="john@example.com"
                    />
                    {errors.email && touched.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-1"
                        style={{ fontSize: '14px', marginTop: '4px' }}
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <label htmlFor="subject" className="block text-sm text-zinc-400 mb-2" style={{ fontSize: '14px', marginBottom: '8px' }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={() => handleBlur('subject')}
                    className="w-full px-4 py-3 bg-zinc-800 border rounded-lg focus:outline-none transition-all text-white"
                    style={{ 
                      padding: '12px 16px',
                      borderRadius: '8px',
                      borderColor: errors.subject && touched.subject ? '#00d9ff' : touched.subject && !errors.subject ? '#00ff88' : '#52525b',
                      transitionDuration: '0.3s',
                      transitionTimingFunction: 'ease-in-out',
                      boxShadow: errors.subject && touched.subject ? '0 0 0 2px rgba(0, 217, 255, 0.1)' : touched.subject && !errors.subject ? '0 0 0 2px rgba(0, 255, 136, 0.1)' : 'none'
                    }}
                    placeholder="Project Inquiry"
                  />
                  {errors.subject && touched.subject && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1"
                      style={{ fontSize: '14px', marginTop: '4px' }}
                    >
                      {errors.subject}
                    </motion.p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <label htmlFor="message" className="block text-sm text-zinc-400 mb-2" style={{ fontSize: '14px', marginBottom: '8px' }}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows={6}
                    className="w-full px-4 py-3 bg-zinc-800 border rounded-lg focus:outline-none transition-all text-white resize-none"
                    style={{ 
                      padding: '12px 16px',
                      borderRadius: '8px',
                      borderColor: errors.message && touched.message ? '#00d9ff' : touched.message && !errors.message ? '#00ff88' : '#52525b',
                      transitionDuration: '0.3s',
                      transitionTimingFunction: 'ease-in-out',
                      boxShadow: errors.message && touched.message ? '0 0 0 2px rgba(0, 217, 255, 0.1)' : touched.message && !errors.message ? '0 0 0 2px rgba(0, 255, 136, 0.1)' : 'none'
                    }}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && touched.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1"
                      style={{ fontSize: '14px', marginTop: '4px' }}
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    padding: '12px 32px',
                    gap: '8px',
                    background: 'linear-gradient(135deg, #00d9ff, #0891b2)',
                    color: '#0a0a0a',
                    borderRadius: '8px',
                    fontWeight: 600,
                    transitionDuration: '0.3s',
                    transitionTimingFunction: 'ease-in-out',
                    boxShadow: '0 4px 12px rgba(0, 255, 136, 0.2)'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Send size={20} />
                      </motion.div>
                      <span style={{ fontWeight: 600 }}>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span style={{ fontWeight: 600 }}>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}