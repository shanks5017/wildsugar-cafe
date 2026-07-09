import { useState, useId, FormEvent } from 'react';
import { Clock, Phone, Send, Sparkles } from 'lucide-react';
import { BRAND_FACTS } from '../data';
import { handleImageError } from '../utils/imageUtils';
import StaggeredText from './StaggeredText';
import MagneticButton from './MagneticButton';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: '7:00 PM',
    guests: '2 Guests',
    specialNote: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const nameInputId = useId();
  const phoneInputId = useId();
  const dateInputId = useId();
  const timeInputId = useId();
  const guestsInputId = useId();
  const noteInputId = useId();

  const timeSlots = [
    "11:00 AM", "12:30 PM", "2:00 PM", "3:30 PM", "5:00 PM", "6:30 PM", "7:00 PM", "8:30 PM", "10:00 PM"
  ];

  const guestCounts = [
    "1 Guest", "2 Guests", "3 Guests", "4 Guests", "5-6 Guests", "7-10 Guests", "Large Gathering (10+)"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill in your Name, Phone Number, and Date.");
      return;
    }
    setIsSubmitted(true);
  };

  // Generate elegant WhatsApp deep link message
  const whatsappReservationMessage = () => {
    const note = formData.specialNote ? ` (Special Note: ${formData.specialNote})` : "";
    const baseMessage = `Hi Wild Sugar Patisserie! I would like to request a table reservation.\n\n` +
      `• Name: ${formData.name}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Date: ${formData.date}\n` +
      `• Time: ${formData.timeSlot}\n` +
      `• Guests: ${formData.guests}${note}`;
    return `https://wa.me/916362337299?text=${encodeURIComponent(baseMessage)}`;
  };

  return (
    <section id="reserve-table" className="py-24 bg-cream scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Main layout: Grid with description left, form right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch bg-paper border border-rose/10 shadow-lg">
          
          {/* Left Column: Intimate Callout (5 cols) */}
          <div className="lg:col-span-5 bg-cocoa text-cream p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
            {/* Fine decoration lines */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose/10 rounded-bl-[120px]" />
            <div className="absolute bottom-6 left-6 w-12 h-12 border border-rose/20 rounded-full" />

            <div className="space-y-6 relative z-10">
              <span className="text-[10px] font-bold text-rose uppercase tracking-widest block">
                Save Your Seat
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light leading-tight flex flex-col items-start">
                <StaggeredText text="An Afternoon in" el="span" className="text-cream font-light" staggerDelay={0.03} />
                <StaggeredText text="Tilakwadi" el="span" className="italic font-normal text-rose" staggerDelay={0.03} />
              </h2>
              <p className="text-xs text-cream-dark/80 leading-relaxed font-light">
                Whether you're gathering for premium hand-steeped teas, planning an elegant weekend dessert run, or treating loved ones to gourmet burgers and custom chocolate mousse cakes, we ensure your table is warm and ready.
              </p>
              
              <div className="space-y-3 pt-4 text-xs text-cream-dark/90 font-light">
                <p className="flex items-center">
                  <Phone className="w-4 h-4 text-rose mr-3 shrink-0" />
                  <span>Direct Hotline: {BRAND_FACTS.phone}</span>
                </p>
                <p className="flex items-center">
                  <Clock className="w-4 h-4 text-rose mr-3 shrink-0" />
                  <span>Seating daily until 10:30 PM</span>
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-rose/15 relative z-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-cream-dark border-2 border-rose/20">
                  <img 
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=450&fit=crop&q=80" /* DEMO STOCK IMAGE */ 
                    alt="Attentive Cafe Hostess" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => handleImageError(e, 'reservation-host.webp', 150, 150)}
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-rose">Attentive Staff</p>
                  <p className="text-[10px] text-cream-dark/60">At your complete service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form (7 cols) */}
          <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-light text-cocoa">Request Reservation</h3>
                  <p className="text-xs text-cocoa-light font-light">
                    Submit your detail; our host will message you on WhatsApp to confirm within 15 minutes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor={nameInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                      Your Full Name
                    </label>
                    <input
                      id={nameInputId}
                      type="text"
                      required
                      placeholder="e.g. Aditi Deshpande"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-cream border border-rose/10 px-4 py-3 text-xs text-cocoa placeholder-cocoa-light/40 outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor={phoneInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                      WhatsApp Phone Number
                    </label>
                    <input
                      id={phoneInputId}
                      type="tel"
                      required
                      placeholder="e.g. +91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-cream border border-rose/10 px-4 py-3 text-xs text-cocoa placeholder-cocoa-light/40 outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Date */}
                  <div className="space-y-1.5">
                    <label htmlFor={dateInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                      Desired Date
                    </label>
                    <input
                      id={dateInputId}
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-cream border border-rose/10 px-3 py-3 text-xs text-cocoa outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300"
                    />
                  </div>

                  {/* Time slot */}
                  <div className="space-y-1.5">
                    <label htmlFor={timeInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                      Preferred Time
                    </label>
                    <select
                      id={timeInputId}
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full bg-cream border border-rose/10 px-3 py-3 text-xs text-cocoa outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300 rounded-none appearance-none cursor-pointer"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>

                  {/* Guests */}
                  <div className="space-y-1.5">
                    <label htmlFor={guestsInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                      Party Size
                    </label>
                    <select
                      id={guestsInputId}
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full bg-cream border border-rose/10 px-3 py-3 text-xs text-cocoa outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300 rounded-none appearance-none cursor-pointer"
                    >
                      {guestCounts.map((count) => (
                        <option key={count} value={count}>{count}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Note */}
                <div className="space-y-1.5">
                  <label htmlFor={noteInputId} className="text-[10px] font-bold text-cocoa-light uppercase tracking-widest block">
                    Special Requests / Dietary Prefs
                  </label>
                  <textarea
                    id={noteInputId}
                    rows={2}
                    placeholder="e.g. Birthday celebration, eggless desserts, wheelchair access..."
                    value={formData.specialNote}
                    onChange={(e) => setFormData({ ...formData, specialNote: e.target.value })}
                    className="w-full bg-cream border border-rose/10 px-4 py-3 text-xs text-cocoa placeholder-cocoa-light/40 outline-none focus:border-rose focus:ring-1 focus:ring-rose transition-all duration-300 resize-none"
                  />
                </div>

                <MagneticButton type="submit" className="w-full">
                  <span className="w-full bg-cocoa hover:bg-rose text-cream hover:text-cocoa font-medium text-xs tracking-wider uppercase py-4 transition-all duration-300 border border-cocoa hover:border-rose flex items-center justify-center space-x-2 shadow-md cursor-pointer block">
                    <Send className="w-3.5 h-3.5 inline-block mr-2" />
                    <span>Submit Reservation Request</span>
                  </span>
                </MagneticButton>
              </form>
            ) : (
              <div className="text-center py-8 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-rose/10 rounded-full flex items-center justify-center mx-auto text-rose">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-3xl font-light text-cocoa">Stirred with Love!</h3>
                  <p className="text-sm text-cocoa-light font-light max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="font-bold text-cocoa">{formData.name}</strong>. We have registered your reservation request for <strong className="font-medium text-cocoa">{formData.date} at {formData.timeSlot}</strong> for <strong className="font-medium text-cocoa">{formData.guests}</strong>.
                  </p>
                </div>

                <div className="p-4 bg-cream/60 border border-rose/10 text-xs text-cocoa-light space-y-3 rounded-none max-w-md mx-auto">
                  <p className="font-bold uppercase tracking-wider text-rose">Next Step for Confirmation</p>
                  <p className="font-light">
                    Our guest host will verify table availability and message you directly on <strong className="font-bold">{formData.phone}</strong>.
                  </p>
                  
                  <div className="pt-2">
                    <MagneticButton
                      href={whatsappReservationMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="inline-flex items-center bg-[#25D366] hover:bg-[#20ba5a] text-white text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 transition-all duration-200 block">
                        Fast-Track via WhatsApp
                      </span>
                    </MagneticButton>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', phone: '', date: '', timeSlot: '7:00 PM', guests: '2 Guests', specialNote: '' });
                  }}
                  className="text-xs text-cocoa-light underline hover:text-rose transition-colors cursor-pointer"
                >
                  Book another table
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
