import React, { useState } from 'react';
import { Briefcase, CheckCircle, Upload } from 'lucide-react';

export const Careers: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', position: 'Sous Chef', notes: '' });
  const [fileName, setFileName] = useState('');
  const [success, setSuccess] = useState(false);

  const jobs = [
    { title: 'Sous Chef (Goan Cuisine Specialist)', type: 'Full-time', experience: '3-5 years' },
    { title: 'Senior Mixologist & Bar Lead', type: 'Full-time', experience: '2+ years' },
    { title: 'Dining Hostess / Guest Relations', type: 'Seasonal / Full-time', experience: '1+ year' },
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    // Simulate submission
    setSuccess(true);
    setFormData({ name: '', email: '', position: 'Sous Chef', notes: '' });
    setFileName('');
    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <section className="py-24 bg-cream/10 dark:bg-charcoal border-t border-timber/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            GROW WITH US
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-cream">
            Careers at The Canopy Deck
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Join a hospitality team dedicated to Goan culinary preservation, organic farming, and premium guest experiences.
          </p>
        </div>

        {/* Grid: Openings vs Application form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
          
          {/* Left panel: Active Jobs */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="font-serif text-lg font-bold text-primary dark:text-cream mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-secondary" /> Active Openings
            </h3>
            
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.title} className="p-5 rounded-2xl bg-cream dark:bg-charcoal-light border border-timber/5 shadow-3xs">
                  <h4 className="text-xs font-bold text-charcoal dark:text-cream">{job.title}</h4>
                  <div className="flex gap-4 mt-2 text-4xs text-charcoal/60 dark:text-cream/50 uppercase font-sans font-semibold">
                    <span>Type: {job.type}</span>
                    <span>Experience: {job.experience}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Application form */}
          <div className="md:col-span-7 bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/10 shadow-xs">
            <h3 className="font-serif text-lg font-bold text-primary dark:text-cream mb-6">Submit Application</h3>
            
            <form onSubmit={handleApply} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none"
                    placeholder="Enter name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none"
                    placeholder="name@email.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Position of Interest</label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-2 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none"
                >
                  {jobs.map((j) => (
                    <option key={j.title} value={j.title}>{j.title}</option>
                  ))}
                </select>
              </div>

              {/* Mock Resume Upload */}
              <div className="space-y-1.5">
                <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Upload Resume (PDF / DOC)</label>
                <div className="border border-dashed border-timber/25 dark:border-cream/25 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/5 transition relative">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setFileName(e.target.files[0].name);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="w-6 h-6 text-charcoal/50 dark:text-cream/50 mb-1" />
                  <span className="text-4xs text-charcoal/60 dark:text-cream/60">
                    {fileName ? `Selected file: ${fileName}` : 'Click to select resume file'}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Cover Note / Comments</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none resize-none"
                  placeholder="Share a short note about your background..."
                />
              </div>

              {success && <p className="text-green-600 text-3xs font-semibold flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Application submitted successfully!</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs rounded-full transition shadow"
              >
                Submit Resume Form
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
