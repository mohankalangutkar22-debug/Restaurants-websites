import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Booking } from '../types';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actions?: { label: string; action: string }[];
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi' | 'ko' | 'mr'>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Table Booking flow state
  const [bookingStep, setBookingStep] = useState<number | null>(null);
  const [bookingDetails, setBookingDetails] = useState<Partial<Booking>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const greetings = {
    en: 'Welcome to The Canopy Deck, Querim! I am your AI assistant. How may I help you today?',
    hi: 'नमस्ते! द केनोपी डेक, क्वेरीम में आपका स्वागत है। मैं आपका एआई सहायक हूं। आज मैं आपकी क्या सहायता कर सकता हूँ?',
    ko: 'देव बरें करूं! द केनोपी डेक, क्वेरीम खातीर तुमचे स्वागत आसा. हांव तुमकां कशी मदत करूं?',
    mr: 'नमस्कार! द कॅनोपी डेक, क्वेरीम मध्ये आपले स्वागत आहे. मी आपला एआय सहाय्यक आहे. आज मी तुम्हाला कशी मदत करू?',
  };
  const greeting = greetings[language];

  const menuReplies = {
    en: 'Our specialties include:\n- *Tiger Prawns Balchão* (₹680)\n- *Pomfret Recheado* (₹750)\n- *Wild Mushroom Xacuti* (₹460, Veg)\n- *Bebinca with Gelato* (₹380, Dessert)\n- *Feni Sour Cocktail* (₹450)\n\nWould you like me to book a table for you?',
    hi: 'हमारे विशेष व्यंजनों में शामिल हैं:\n- *टाइगर प्रॉन्स बलचाव* (₹680)\n- *पॉम्फ्रेट रेचेडो* (₹750)\n- *जंगली मशरूम शकुती* (₹460, शाकाहारी)\n- *बेबिंका जिलेटो के साथ* (₹380, मिठाई)\n- *फेनी कॉकटेल* (₹450)\n\nक्या आप एक टेबल बुक करना चाहते हैं?',
    ko: 'आमचे खास पदार्थ:\n- *सुंगटा बाल्चांव* (₹680)\n- *पांपलेट रेचाद* (₹750)\n- *तोंकचे कळ्यांचे शकुती* (₹460, शाकाहारी)\n- *बेबिका कुल्फी वांगडा* (₹380, गोड)\n- *फेणी कॉकटेल* (₹450)\n\nतुमकां टेबल बुक करपाचे आसा?',
    mr: 'आमचे विशेष पदार्थ:\n- *टायगर प्रॉन्स बलचाव* (₹680)\n- *पॉम्फ्रेट रेचेडो* (₹750)\n- *मशरूम शकुती* (₹460, शाकाहारी)\n- *बेबिंका जिलेतो सोबत* (₹380, गोड)\n- *फेणी कॉकटेल* (₹450)\n\nआपल्याला टेबल बुक करायचा आहे का?',
  };

  useEffect(() => {
    // Reset conversation based on language selection
    setMessages([
      {
        id: '1',
        sender: 'bot',
        text: greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: language === 'en' ? 'Explore Special Dishes' : 'विशेष व्यंजन', action: 'recommend' },
          { label: language === 'en' ? 'Book a Table' : 'टेबल बुक करें', action: 'book_table' },
          { label: language === 'en' ? 'Timings & Directions' : 'वेळ आणि दिशा', action: 'directions' },
          { label: language === 'en' ? 'Do you serve alcohol?' : 'मद्य मिळते का?', action: 'alcohol' },
        ],
      },
    ]);
    setBookingStep(null);
  }, [language, isOpen, greeting]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addBotMessage = (text: string, actions?: { label: string; action: string }[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          sender: 'bot',
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions,
        },
      ]);
    }, 800);
  };

  const handleAction = (action: string, label: string) => {
    // Add user message displaying click selection
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'user',
        text: label,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    processKeywordResponse(action);
  };

  const processKeywordResponse = (query: string) => {
    const text = query.toLowerCase();

    // 1. If in the middle of booking details chatbot flow
    if (bookingStep !== null) {
      handleBookingFlow(text);
      return;
    }

    // 2. Main Keyword Parser
    if (text.includes('recommend') || text.includes('food') || text.includes('dish') || text.includes('seafood') || text.includes('menu') || text.includes('special')) {
      addBotMessage(menuReplies[language], [
        { label: 'Book a Table Now', action: 'book_table' },
        { label: 'Goan Classics Only', action: 'goan_only' },
      ]);
    } 
    else if (text.includes('book') || text.includes('reserve') || text.includes('table') || text === 'book_table') {
      setBookingStep(1);
      addBotMessage('I can assist you with a quick reservation request. What is your full name?');
    }
    else if (text.includes('direction') || text.includes('locate') || text.includes('where') || text.includes('address') || text === 'directions') {
      addBotMessage(
        'We are located in Querim (Keri), North Goa, 300 meters from the Terekhol Ferry terminal. We are slightly inland, surrounded by mango orchards.\n- Map Coordinates: 15.7194° N, 73.6934° E\n- Distance to Beach: 300m walking.',
        [{ label: 'Open Google Maps', action: 'open_maps' }]
      );
    }
    else if (text.includes('open') || text.includes('time') || text.includes('hours')) {
      addBotMessage(
        'Our timings are:\n- Breakfast: 8:00 AM – 11:30 AM\n- Lunch: 12:30 PM – 4:00 PM\n- Dinner: 7:00 PM – 11:00 PM\n- We are open daily!'
      );
    }
    else if (text.includes('alcohol') || text.includes('drink') || text.includes('feni') || text.includes('beer') || text === 'alcohol') {
      addBotMessage(
        'Yes, we serve alcohol! We have a fully licensed craft bar offering local premium Fenis, pine-needle mojitos, signature cocktails, and craft beers.'
      );
    }
    else if (text.includes('parking')) {
      addBotMessage(
        'Yes! We have a spacious private parking lot adjacent to our garden patio. Parking is free and fully secured for guests.'
      );
    }
    else if (text.includes('pet') || text.includes('dog')) {
      addBotMessage(
        'Yes, we are pet-friendly! Pets are welcome in our Garden Patio area. We kindly request keeping them on a leash.'
      );
    }
    else if (text === 'open_maps') {
      window.open('https://maps.google.com/?q=Querim+Ferry+Terminal', '_blank');
      addBotMessage('Opened Google Maps in a new tab.');
    }
    else if (text.includes('support') || text.includes('human') || text.includes('talk')) {
      addBotMessage(
        'Redirecting to live support. You can call or chat with our host directly on WhatsApp.',
        [{ label: 'Open WhatsApp Support', action: 'open_whatsapp_support' }]
      );
    }
    else if (actionMapping[query]) {
      // Direct call fallback
      addBotMessage(actionMapping[query]);
    }
    else {
      addBotMessage(
        "I'm sorry, I didn't quite catch that. Would you like to check the menu, directions, or request a reservation?",
        [
          { label: 'Check Special Menu', action: 'recommend' },
          { label: 'Book a Table', action: 'book_table' },
          { label: 'Talk to Staff (WhatsApp)', action: 'open_whatsapp_support' }
        ]
      );
    }
  };

  const actionMapping: Record<string, string> = {
    goan_only: 'Our top Goan classic is the Pomfret Recheado (₹750) pan-fried in coconut oil, and Pork Vindaloo slow-cooked for 6 hours in palm vinegar.',
    open_whatsapp_support: 'Initiating support. Open whatsapp chat with +91 832 221 7890.',
  };

  // Chatbot Reservation wizard flow handler
  const handleBookingFlow = (userInput: string) => {
    if (bookingStep === 1) {
      setBookingDetails((prev) => ({ ...prev, name: userInput }));
      setBookingStep(2);
      addBotMessage(`Thanks, ${userInput}! How many guests are joining you? (Please enter a number, e.g. 2)`);
    } 
    else if (bookingStep === 2) {
      const guests = parseInt(userInput.replace(/[^0-9]/g, '')) || 2;
      setBookingDetails((prev) => ({ ...prev, guests }));
      setBookingStep(3);
      addBotMessage('Excellent. What date would you like to book? (Please enter in format YYYY-MM-DD, e.g. 2026-07-20)');
    } 
    else if (bookingStep === 3) {
      // Quick date validation check
      setBookingDetails((prev) => ({ ...prev, date: userInput }));
      setBookingStep(4);
      addBotMessage('Got it. What time slot? (e.g. 19:30 or 13:00)');
    } 
    else if (bookingStep === 4) {
      const finalBooking: Booking = {
        id: 'BK-AI-' + Math.floor(100000 + Math.random() * 900000),
        name: bookingDetails.name || 'AI Customer',
        email: 'chatbot@canopydeck.com',
        phone: '919876543210',
        date: bookingDetails.date || new Date().toISOString().split('T')[0],
        time: userInput,
        guests: bookingDetails.guests || 2,
        seating: 'forest-deck',
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const current = JSON.parse(localStorage.getItem('bookings') || '[]');
      current.push(finalBooking);
      localStorage.setItem('bookings', JSON.stringify(current));

      // Reset
      setBookingStep(null);
      setBookingDetails({});

      addBotMessage(
        `Success! I have generated a pending reservation request.\n- *Reference ID*: ${finalBooking.id}\n- *Date*: ${finalBooking.date}\n- *Time*: ${finalBooking.time}\n- *Guests*: ${finalBooking.guests}\n\nOur reservation hosts will review and confirm this shortly.`,
        [{ label: 'Book Another Table', action: 'book_table' }]
      );
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'user',
        text: userMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    setInputValue('');
    processKeywordResponse(userMsg);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary text-cream dark:bg-secondary dark:text-charcoal rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl focus:outline-none relative group"
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute right-full mr-3 bg-charcoal text-cream text-4xs font-bold font-sans tracking-widest uppercase py-1.5 px-3.5 rounded-full whitespace-nowrap shadow-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Ask Canopy AI
          </span>
        )}
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            className="absolute bottom-16 right-0 w-85 sm:w-96 bg-cream-light dark:bg-charcoal border border-timber/15 dark:border-cream/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[520px]"
          >
            
            {/* Chat Header */}
            <div className="bg-primary text-cream dark:bg-charcoal-light p-4 flex items-center justify-between border-b border-timber/5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-secondary/15 flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-secondary" />
                </div>
                <div className="text-left">
                  <h3 className="font-serif text-sm font-bold text-cream">Canopy Assistant</h3>
                  <span className="text-4xs text-green-400 font-sans uppercase font-bold tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block animate-ping"></span> Live Agent Online
                  </span>
                </div>
              </div>

              {/* Language selectors */}
              <div className="flex gap-1 items-center bg-charcoal-dark/20 p-1 rounded-full">
                {(['en', 'hi', 'ko', 'mr'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-0.5 text-4xs font-bold rounded-full transition-all ${
                      language === lang 
                        ? 'bg-secondary text-charcoal' 
                        : 'text-cream/60 hover:text-cream'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Message List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream/10">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 text-xs text-left leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-secondary text-charcoal rounded-br-none shadow-3xs'
                        : 'bg-cream dark:bg-charcoal-light border border-timber/5 text-charcoal dark:text-cream rounded-bl-none shadow-3xs'
                    }`}
                  >
                    {/* Preserve line breaks for text */}
                    <div className="whitespace-pre-line font-light">{msg.text}</div>
                    
                    <span className="block text-4xs text-charcoal/40 dark:text-cream/40 text-right mt-1 font-sans">
                      {msg.timestamp}
                    </span>

                    {/* Pre-made action pills inside bot bubbles */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 pt-2 border-t border-timber/5">
                        {msg.actions.map((act) => (
                          <button
                            key={act.action}
                            onClick={() => handleAction(act.action, act.label)}
                            className="px-2.5 py-1 text-4xs font-bold font-sans tracking-wide uppercase bg-primary text-cream dark:bg-secondary dark:text-charcoal hover:opacity-90 rounded-full transition"
                          >
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-cream dark:bg-charcoal-light border border-timber/5 rounded-2xl rounded-bl-none p-3 shadow-3xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce delay-150"></span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-300"></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form Bar */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-timber/10 bg-cream dark:bg-charcoal-light flex gap-2">
              <input
                type="text"
                placeholder={bookingStep !== null ? 'Type details here...' : 'Ask about timings, menu, parking...'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-4 py-2 text-xs rounded-full bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary"
              />
              <button
                type="submit"
                className="p-2 bg-primary text-cream dark:bg-secondary dark:text-charcoal rounded-full hover:opacity-90 transition active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
