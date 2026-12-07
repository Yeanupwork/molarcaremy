import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronRight, ChevronLeft, X, ChevronDown } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogOverlay } from
"@/components/ui/dialog";
import { announcements } from "@/data/announcements";

const events = [
{
  id: 10,
  date: "Dec 2026",
  time: "",
  status: "upcoming" as const,
  title: "The First Original Innovative Treatment Solution from Malaysia",
  description: `Another remarkable milestone achieved!

We are delighted to share that MolarCare RinseGard is *officially listed* in MIMS – Mouth & Ear, Chapter 15.

This recognition marks an important achievement in Theragon's journey, highlighting the progress of our locally developed innovation within the healthcare industry.

From product innovation and development to professional recognition, this milestone reinforces our commitment to introducing innovative treatment solutions and creating greater value for healthcare professionals and patients.

We are proud to bring Malaysian innovation onto a wider healthcare platform.

Innovation Begins Locally. Recognition Moves Us Forward.

Healing in Infinite Ways.`
},
{
  id: 9,
  date: "Nov 2026",
  time: "",
  status: "upcoming" as const,
  title: "Theragon x PERDIM: MolarCare RinseGard On-Ground Event – PERDIM AGM @ Terengganu!",
  description: `Theragon, together with PERDIM, successfully brought the MolarCare RinseGard on-ground event to the East Coast, marking another milestone in expanding our reach to healthcare professionals across Malaysia.

Through this initiative, we aim to further strengthen engagement with healthcare professionals, increase product awareness, and enhance the accessibility and availability of MolarCare RinseGard to Malaysians nationwide.

A meaningful step forward in bringing our locally developed innovation closer to more healthcare professionals and the Malaysian public!

Reaching Further. Connecting More. Making RinseGard More Accessible.`
},
{
  id: 7,
  date: "Sept 2026",
  time: "                                                                          ",
  status: "upcoming" as const,
  title: "Theragon x PERDIM: Manufacturing Site Visit & Endorsement Agreement",
  description: `A meaningful milestone for Theragon and MolarCare RinseGard.

We were honoured to host the Executive Committee of PERDIM for a visit to the manufacturing site of MolarCare RinseGard, providing a first-hand look at the manufacturing processes and standards behind the product.

The visit concluded with the signing of an Endorsement Agreement between Theragon Healthcare and PERDIM to promote MolarCare RinseGard — another important step in advancing Antibiotic Stewardship and addressing Antimicrobial Resistance (AMR).

Invented and researched in Malaysia, MolarCare RinseGard is a patented Malaysian innovation developed as an adjunctive approach to Upper Respiratory Tract Infection (URTI) treatment. As of latest knowledge, it is currently the only product in the world with this specific patented indication and application.

At the centre of this innovation is the BFD Factor — Biofilm Dissolving Factor.

Biofilms existed in all human body surfaces, it can provide microorganisms with a protective environment that may reduce their susceptibility to antimicrobial intervention. RinseGard is designed to address this often-overlooked factor and complement appropriate antibiotic therapy and clinical management.

This connects to a much bigger challenge: Antibiotic Stewardship, it is not simply about using fewer antibiotics.

It is about using antibiotics appropriately, only when indicated, while creating better conditions for treatment success and reducing unnecessary antimicrobial exposure.

Addressing AMR therefore requires an ecosystem: appropriate prescribing, diagnostics, patient adherence, infection prevention, education and innovations addressing factors that may affect antimicrobial effectiveness.

For Theragon, our collaboration with PERDIM goes beyond product endorsement. It is an opportunity to bring Antibiotic Stewardship, AMR and the Biofilm Dissolving Factor closer to everyday primary care — while bringing a homegrown Malaysian pharmaceutical innovation further forward.

Our sincere appreciation to the PERDIM EXCO for their visit, engagement and support.

Healing in Infinite Ways.`
},
{
  id: 8,
  date: "Sept 2026",
  time: "",
  status: "upcoming" as const,
  title: "Theragon x Disruptive Doctors Conference 2026 – Menara KEN!",
  description: `Theragon successfully participated in the Disruptive Doctors Conference 2026 at Menara KEN!

The event provided a valuable platform to connect with doctors and healthcare professionals, introduce MolarCare RinseGard, and strengthen product awareness through direct engagement with the medical community.

Through this initiative, we aim to strengthen our engagement with healthcare professionals, promote greater public awareness of responsible + Antibiotic Use and Antimicrobial Stewardship , and support the adoption of innovative healthcare solutions that contribute to better patient outcomes.

Another significant milestone in Theragon's continued commitment to advancing healthcare innovation, empowering medical professionals, and contributing to a healthier Malaysia.`
},
{
  id: 6,
  date: "Aug 2026",
  time: "                                                                          ",
  status: "upcoming" as const,
    title: "A New Milestone: MolarCare RinseGard Is Now Officially Listed in all claimable TPA panels",
    description: "We are pleased to announce that MolarCare RinseGard is now officially listed in PMCare, MiCare, Healthconnect & RedAlert TPA Panel system, marking another important milestone in expanding its accessibility within the healthcare community."
},
{
  id: 0,
  date: "May 2026",
  time: "                                                                          ",
  status: "upcoming" as const,
  title: "BFD Factor Recognized by MIMS",
  description: "We are honored to announce that our BFD Factor has been officially recognized for listing in the Monthly Index of Medical Specialties (MIMS)."
},
{
  id: 1,
  date: "Feb 2026",
  time: "27.02.26 | 11AM",
  status: "upcoming" as const,
  title: "Webinar (Only for Healthcare Professional)",
  description: "We are pleased to invite healthcare professionals to an exclusive webinar featuring Dr. Chng Wee Keat, Founder and CEO of Theragon Healthcare. Dr. Chng will review new anatomical evidence regarding the limited penetration of conventional rinses and explore the pharmacological mechanisms required to disrupt sessile bacteria within deep tonsillar crypts.\n\nWatch the webinar replay at the following link:\nWebinar Replay (for HCP only)"
},
{
  id: 3,
  date: "Nov 2025",
  time: "                                                                                                                    ",
  status: "ongoing" as const,
  title: "Collaboration: RinseGard x Independent Clinics",
  description: "Our latest clinical study shows significant improvement in biofilm disruption compared to traditional mouthwashes. We are excited to share this evidence-based research with independent clinics nationwide."
},
{
  id: 4,
  date: "Oct 2025 ",
  time: "                                                                          ",
  status: "ongoing" as const,
  title: "RinseGard Product Launching",
  description: "We're excited to announce the official launch of RinseGard, our revolutionary oral rinse with BFD Factor technology."
}];


const Announcement = () => {
  const [searchParams] = useSearchParams();
  const announcementId = searchParams.get("announcement");
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const index = announcements.findIndex(item => String(item.id) === announcementId);
    setCurrentSlide(Math.max(0, index));
  }, [announcementId]);
  const [showFullText, setShowFullText] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  const toggleExpanded = (id: number) =>
  setExpandedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const renderEmphasis = (part: string, key: number) =>
  part.split(/(\*[^*]+\*)/g).map((chunk, j) =>
  chunk.length > 2 && chunk.startsWith("*") && chunk.endsWith("*") ?
  <strong key={`${key}-${j}`} className="font-semibold text-navy">{chunk.slice(1, -1)}</strong> :
  chunk
  );

  const renderDescription = (text: string) =>
  text.split(/(https?:\/\/[^\s]+|Webinar Replay \(for HCP only\))/g).map((part, i) =>
  part.match(/^https?:\/\//) || part === "Webinar Replay (for HCP only)" ?
  <a key={i} href={part === "Webinar Replay (for HCP only)" ? "https://www.youtube.com/live/mlhkMOgOEu0?si=bLdIqb6eoXPcD9CC" : part} target="_blank" rel="noopener noreferrer" className="text-accent underline break-all">{part}</a> :
  <span key={i}>{renderEmphasis(part, i)}</span>
  );

  const slidePhotos = announcements[currentSlide].images ?? [announcements[currentSlide].image];

  useEffect(() => {
    setPhotoIndex(0);
  }, [currentSlide]);

  useEffect(() => {
    if (slidePhotos.length < 2) return;
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % slidePhotos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slidePhotos.length, currentSlide]);


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % announcements.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom mx-auto px-4 md:px-8 py-12">
        {/* Announcements Section */}
        <section className="mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2">Announcements</h1>
          <p className="text-muted-foreground mb-8">Here's what we've been working on</p>
          
          {/* Carousel */}
          <div className="relative">
          <div className="bg-card rounded-2xl shadow-lg-custom overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0 items-stretch">
                {/* Content */}
                <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3">
                    {announcements[currentSlide].title}
                  </h2>
                  <p className="text-muted-foreground mb-5 whitespace-pre-line text-sm md:text-base leading-relaxed">
                    {renderDescription(announcements[currentSlide].description.split(/\n\s*\n/).slice(0, 2).join("\n\n"))}
                  </p>
                  <button
                    onClick={() => setShowFullText(true)}
                    className="text-accent font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Read More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Image / photo slideshow */}
                <div className="bg-muted flex flex-col items-center justify-center overflow-hidden p-4 md:p-6 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(slidePhotos[photoIndex])}
                    className="w-full flex-1 flex items-center justify-center">
                    <img
                      key={slidePhotos[photoIndex]}
                      src={slidePhotos[photoIndex]}
                      alt={announcements[currentSlide].title}
                      className="w-full h-[360px] md:h-[500px] object-contain animate-in fade-in duration-700" />
                  </button>
                  {slidePhotos.length > 1 &&
                  <div className="flex items-center justify-center gap-2">
                      {slidePhotos.map((_, i) =>
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      aria-label={`Photo ${i + 1}`}
                      className={`w-2 h-2 rounded-full transition-colors ${
                      i === photoIndex ? "bg-navy" : "bg-navy/25 hover:bg-navy/50"}`} />

                    )}
                    </div>
                  }
                </div>
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background shadow-lg rounded-full p-2 transition-colors hidden md:block">
              
              <ChevronLeft className="w-5 h-5 text-navy" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background shadow-lg rounded-full p-2 transition-colors hidden md:block">
              
              <ChevronRight className="w-5 h-5 text-navy" />
            </button>
          </div>
          
          {/* Dots Navigation */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {announcements.map((_, index) =>
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ?
              "bg-navy" :
              "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`
              } />

            )}
          </div>
        </section>

        {/* Events Section */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8">Events</h2>
          
          <div className="space-y-3">
            {events.map((event) => {
              const isOpen = expandedIds.includes(event.id);
              const isLong = event.description.length > 160;
              return (
                <div
                  key={event.id}
                  className="bg-card rounded-2xl border border-border/60 shadow-sm hover:shadow-md hover:border-navy/20 transition-all overflow-hidden">
                  <button
                    type="button"
                    onClick={() => isLong && toggleExpanded(event.id)}
                    className={`w-full text-left flex flex-col sm:flex-row items-stretch ${isLong ? "cursor-pointer" : "cursor-default"}`}>
                    {/* Date Box */}
                    <div className={`flex-shrink-0 w-full sm:w-[150px] px-5 py-3 sm:py-6 flex items-center justify-center ${
                    event.status === "upcoming" ?
                    "bg-navy" :
                    "bg-navy/5"}`
                    }>
                      <span className={`text-base md:text-lg font-bold whitespace-nowrap ${
                      event.status === "upcoming" ? "text-white" : "text-navy"}`
                      }>{event.date.trim()}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 p-5 flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <span className={`text-[11px] font-semibold uppercase tracking-wider ${
                        event.status === "upcoming" ? "text-accent" : event.status === "ongoing" ? "text-blue-600" : "text-lime-600"}`
                        }>
                          {event.status === "upcoming" ? "Announcement" : event.status === "ongoing" ? "EVENT ONGOING" : "Event Ended"}
                        </span>
                        <h3 className="text-base md:text-lg font-bold text-navy mt-1">
                          {event.title}
                        </h3>
                        {!isOpen &&
                        <p className="text-muted-foreground text-sm leading-relaxed mt-1.5 line-clamp-2">
                          {event.description.replace(/\*/g, "")}
                        </p>
                        }
                      </div>
                      {isLong &&
                      <span className="flex-shrink-0 flex items-center gap-1 text-xs font-semibold text-navy/70 mt-1">
                        <span className="hidden sm:inline">{isOpen ? "Show Less" : "Read More"}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </span>
                      }
                    </div>
                  </button>

                  {isOpen &&
                  <div className="px-5 pb-5 sm:pl-[170px]">
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {renderDescription(event.description)}
                    </p>
                  </div>
                  }
                </div>);

            })}
          </div>
        </section>
      </main>

      <Footer />

      <Dialog open={showFullText} onOpenChange={setShowFullText}>
        <DialogContent className="max-w-2xl max-h-[85svh] overflow-y-auto p-6 md:p-10">
          <DialogTitle className="pr-6 text-2xl font-bold text-navy">
            {announcements[currentSlide].title}
          </DialogTitle>
          <DialogDescription asChild>
            <div className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
              {renderDescription(announcements[currentSlide].description)}
            </div>
          </DialogDescription>
        </DialogContent>
      </Dialog>

      {/* Full-screen Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-transparent border-none shadow-none">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors">
            
            <X className="w-6 h-6" />
          </button>
          {selectedImage &&
          <img
            src={selectedImage}
            alt="Full size announcement"
            className="w-full h-full max-h-[90vh] object-contain rounded-lg" />

          }
        </DialogContent>
      </Dialog>
    </div>);

};

export default Announcement;