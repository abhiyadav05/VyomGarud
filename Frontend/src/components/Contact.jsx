import { Mail, MapPin, Phone, Send } from 'lucide-react';

function Contact({ formData, setFormData, onSubmit, formSubmitted, onViewSpecs }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmailClick = () => {
    window.location.href = 'abhshekyadav95065@gmail.com';
  };

  const handlePhoneClick = () => {
    window.location.href = '+91 9887190366';
  };

  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get in <span className="text-[#ff7b00]">Touch</span>
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Connect with our team to discuss your UAV requirements, request a demo, or learn more about our defense solutions.
            </p>

            <div className="space-y-6">
              <button
                onClick={handleEmailClick}
                className="w-full flex items-start gap-4 hover:opacity-80 transition-opacity text-left"
              >
                <div className="w-12 h-12 bg-[#ff7b00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#ff7b00]" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <div className="text-gray-400">abhshekyadav95065@gmail.com</div>
                </div>
              </button>

              <button
                onClick={handlePhoneClick}
                className="w-full flex items-start gap-4 hover:opacity-80 transition-opacity text-left"
              >
                <div className="w-12 h-12 bg-[#ff7b00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#ff7b00]" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Phone</div>
                  <div className="text-gray-400">+91 9887190366</div>
                </div>
              </button>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#ff7b00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#ff7b00]" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Location</div>
                  <div className="text-gray-400">Lucknow, Uttar Pradesh, India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 rounded-2xl border border-white/10">
            {formSubmitted && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-green-400 font-semibold">Thank you! Your message has been sent.</p>
                <p className="text-green-400/80 text-sm">We'll get back to you shortly.</p>
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-lg focus:border-[#ff7b00] focus:outline-none focus:ring-1 focus:ring-[#ff7b00] transition-colors"
                  placeholder="Abhishek Yadav"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-lg focus:border-[#ff7b00] focus:outline-none focus:ring-1 focus:ring-[#ff7b00] transition-colors"
                  placeholder="abhshekyadav95065@gmail.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Organization</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-lg focus:border-[#ff7b00] focus:outline-none focus:ring-1 focus:ring-[#ff7b00] transition-colors"
                  placeholder="Your Organization"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-lg focus:border-[#ff7b00] focus:outline-none focus:ring-1 focus:ring-[#ff7b00] transition-colors resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#ff7b00] hover:bg-[#e66f00] text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#ff7b00]/20 hover:shadow-xl hover:shadow-[#ff7b00]/30 active:scale-95"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold">
              VyomGarud
            </div>

            <div className="text-gray-400 text-sm">
              © 2025 VyomGarud. All rights reserved.

            </div>
            <div className="text-gray-400 text-sm">
              @ Designed By Abhishek Yadav.
              
            </div>

            <div className="flex gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-[#ff7b00] transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-[#ff7b00] transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
