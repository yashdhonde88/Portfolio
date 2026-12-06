import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, AlertCircle, CheckCircle, Sparkles } from 'lucide-react'
import { submitContact } from '@/services/portfolioService'
import { personalInfo } from '@/data/personalInfo'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters'

    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email'

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    else if (formData.subject.trim().length < 2) newErrors.subject = 'Subject must be at least 2 characters'

    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setLoading(true)
    setStatus(null)
    try {
      const res = await submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      })
      if (res?.data?.emailSent === false) {
        setStatus({
          type: 'warning',
          message: `Message saved, but email notification was not delivered: ${res.data.emailError || 'Check backend Resend configuration and restart backend.'}`,
        })
      } else {
        setStatus({
          type: 'success',
          message: 'Message sent & email notification delivered!',
        })
      }
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to send message. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  const contactCards = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: '#contact',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/yashdhonde88',
      href: personalInfo.github,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yash-dhonde',
      href: personalInfo.linkedin,
    },
  ]

  return (
    <section
      id="contact"
      className="relative z-20 py-14 sm:py-24 px-4 sm:px-10 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="Welcome-box py-[6px] px-[12px] border border-[#7042f88b]">
            <Sparkles className="text-[#b49bff] mr-2 h-4 w-4" />
            <span className="Welcome-text text-[12px] font-medium">Let&apos;s Connect</span>
          </div>

          <h2 className="text-3xl sm:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 leading-tight">
            Get In Touch
          </h2>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Have an exciting MERN project, collaboration, or engineering opportunity? Send a message
            directly — saved securely to MongoDB Atlas via Express API.
          </p>

          <div className="space-y-4 pt-2">
            {contactCards.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#09031D]/80 border border-[#2A0E61] hover:border-[#7042f8] transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#7042f8]/15 border border-[#7042f8]/40 flex items-center justify-center text-[#b49bff] group-hover:bg-[#7042f8] group-hover:text-white transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm font-medium text-white">{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Form Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 cosmic-card p-5 sm:p-8 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

          {status && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                  : status.type === 'warning'
                    ? 'bg-amber-500/10 border border-amber-500/30 text-amber-300'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <span>{status.message}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-gray-300 mb-1.5">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`w-full px-4 py-3 rounded-lg bg-[#030014]/90 border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#7042f8] transition-colors ${
                    errors.name ? 'border-rose-500' : 'border-[#2A0E61]'
                  }`}
                />
                {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-gray-300 mb-1.5">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`w-full px-4 py-3 rounded-lg bg-[#030014]/90 border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#7042f8] transition-colors ${
                    errors.email ? 'border-rose-500' : 'border-[#2A0E61]'
                  }`}
                />
                {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-gray-300 mb-1.5">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                className={`w-full px-4 py-3 rounded-lg bg-[#030014]/90 border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#7042f8] transition-colors ${
                  errors.subject ? 'border-rose-500' : 'border-[#2A0E61]'
                }`}
              />
              {errors.subject && <p className="text-xs text-rose-400 mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-gray-300 mb-1.5">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className={`w-full px-4 py-3 rounded-lg bg-[#030014]/90 border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#7042f8] transition-colors ${
                  errors.message ? 'border-rose-500' : 'border-[#2A0E61]'
                }`}
              />
              {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-lg button-primary text-white font-medium text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span>Sending to Orbit...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
