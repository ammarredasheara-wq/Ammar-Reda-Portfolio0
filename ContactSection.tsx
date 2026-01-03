import { Mail, Phone, Linkedin, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="section-padding earth-gradient text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-earth-warm blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-ocean-deep blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="text-earth-light">Touch</span>
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Interested in collaboration or have questions about geophysical projects? 
            Let's connect and explore the possibilities together.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <a
                href="mailto:ammarredasheara@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 group"
              >
                <div className="w-12 h-12 rounded-full bg-earth-warm/20 flex items-center justify-center group-hover:bg-earth-warm/30 transition-colors">
                  <Mail className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Email</p>
                  <p className="font-medium">ammarredasheara@gmail.com</p>
                </div>
              </a>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+201040484502"
                  className="flex-1 flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 group"
                >
                  <div className="w-12 h-12 rounded-full bg-earth-warm/20 flex items-center justify-center group-hover:bg-earth-warm/30 transition-colors">
                    <Phone className="w-5 h-5 text-earth-warm" />
                  </div>
                  <div>
                    <p className="text-sm text-primary-foreground/60">Phone 1</p>
                    <p className="font-medium text-sm">+20 104 048 4502</p>
                  </div>
                </a>

                <a
                  href="tel:+201554407330"
                  className="flex-1 flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 group"
                >
                  <div className="w-12 h-12 rounded-full bg-earth-warm/20 flex items-center justify-center group-hover:bg-earth-warm/30 transition-colors">
                    <Phone className="w-5 h-5 text-earth-warm" />
                  </div>
                  <div>
                    <p className="text-sm text-primary-foreground/60">Phone 2</p>
                    <p className="font-medium text-sm">+20 155 440 7330</p>
                  </div>
                </a>
              </div>

              <a
                href="https://www.linkedin.com/in/ammar-reda-sheara"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 group"
              >
                <div className="w-12 h-12 rounded-full bg-earth-warm/20 flex items-center justify-center group-hover:bg-earth-warm/30 transition-colors">
                  <Linkedin className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">LinkedIn</p>
                  <p className="font-medium">linkedin.com/in/ammar-reda-sheara</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20">
                <div className="w-12 h-12 rounded-full bg-earth-warm/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Location</p>
                  <p className="font-medium">Qalyubia, Egypt</p>
                </div>
              </div>
            </div>

            {/* Contact Form Placeholder */}
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20">
              <h3 className="font-display text-xl font-semibold mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-primary-foreground/80">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-earth-warm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-primary-foreground/80">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-earth-warm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-primary-foreground/80">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-earth-warm transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-earth-warm hover:bg-earth-warm/90 text-primary font-medium transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
