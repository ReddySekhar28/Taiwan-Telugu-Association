
import React, { useEffect, useMemo, useState } from "react";
import FoundersJourney from "./FoundersJourney";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Sparkles,
  Flower2,
  Music2,
  Users,
  Heart,
  Camera,
  Play,
  Mail,
  Send,
  CheckCircle2,
} from "lucide-react";
import "./App.css";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1583391733956-6c78276477e4?auto=format&fit=crop&w=2000&q=90",
  dance: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=85",
  gopuram: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85",
  sankranti: "https://images.unsplash.com/photo-1603905179139-d4c9f8b5b7d8?auto=format&fit=crop&w=1000&q=85",
  pongal: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85",
  bathukamma: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85",
  ugadi: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85",
  dasara: "https://images.unsplash.com/photo-1604608672516-7d7c4a8e4a2e?auto=format&fit=crop&w=1000&q=85",
  rangoli: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85",
  music: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85",
  community: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  children: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
  traditional: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85",
};

const copy = {
  en: {
    top: "Celebrating Telugu heritage in Taiwan",
    home: "Home",
    about: "About Us",
    culture: "Our Culture",
    festivals: "Festivals",
    events: "Events",
    founders: "Founders & Alumni",
    gallery: "Gallery",
    videos: "Videos",
    membership: "Membership",
    contact: "Contact",
    join: "Become a Member",
    heroTag: "మన తెలుగు సంస్కృతి • మన గర్వం",
    heroTitle: "Keeping Our Telugu Roots Alive in Taiwan",
    heroText:
      "A home away from home for Telugu people in Taiwan. Together, we celebrate our language, traditions, festivals and community.",
    explore: "Explore Our Culture",
    upcoming: "Upcoming Events",
    aboutTag: "మన గురించి",
    aboutTitle: "A little piece of Telugu home in Taiwan",
    aboutText:
      "Taiwan Telugu Association brings Telugu-speaking families, students and professionals together. We create opportunities to celebrate our heritage, build friendships and pass our traditions to the next generation.",
    aboutText2:
      "From vibrant festivals and cultural performances to community gatherings, TTA is a place where everyone belongs.",
    learn: "Discover our story",
    cultureTag: "మన సంస్కృతి",
    cultureTitle: "Traditions that bring us together",
    cultureText:
      "Our language, dance, music, food and customs connect generations and keep our identity alive.",
    dance: "Classical Dance",
    danceText: "Celebrating the grace of Kuchipudi and Telugu dance traditions.",
    music: "Music & Arts",
    musicText: "Sharing Telugu songs, music, creativity and artistic expression.",
    community: "Community",
    communityText: "Building friendships and supporting Telugu families in Taiwan.",
    festivalsTag: "మన పండుగలు",
    festivalsTitle: "Celebrating festivals, celebrating together",
    festivalsText:
      "Every festival carries a story, a tradition and a beautiful reason to come together.",
    sankranti: "Sankranti & Pongal",
    sankrantiText:
      "The harvest celebration of gratitude, colorful rangoli, sugarcane and the joy of Pongal.",
    bathukamma: "Bathukamma",
    bathukammaText:
      "A beautiful floral festival celebrating nature, flowers, women and togetherness.",
    ugadi: "Ugadi",
    ugadiText:
      "Welcoming the Telugu New Year with new hopes, traditions and Ugadi pachadi.",
    dasara: "Dasara",
    dasaraText:
      "Celebrating the victory of good over evil with devotion and cultural festivities.",
    pongalTag: "సంక్రాంతి శుభాకాంక్షలు",
    pongalTitle: "A harvest of happiness and togetherness",
    pongalText:
      "From colorful muggu designs and sugarcane to the joyful tradition of Pongal, Sankranti brings families together in gratitude and celebration.",
    eventsTag: "కార్యక్రమాలు",
    eventsTitle: "What's happening at TTA",
    eventsText: "Join our upcoming celebrations, gatherings and cultural programs.",
    eventOne: "Telugu Cultural Day",
    eventOneDesc: "An evening of Telugu dance, music, food and community celebration.",
    eventTwo: "Sankranti Celebration",
    eventTwoDesc: "Celebrate the harvest festival with traditional activities and performances.",
    eventThree: "Community Get-together",
    eventThreeDesc: "Meet fellow Telugu families, students and friends in Taiwan.",
    register: "Register Interest",
    viewAll: "View all events",
    galleryTag: "చిత్రాలు",
    galleryTitle: "Moments from our community",
    galleryText: "A glimpse of our celebrations, performances and shared memories.",
    all: "All",
    performances: "Performances",
    festivalsFilter: "Festivals",
    communityFilter: "Community",
    videosTag: "వీడియోలు",
    videosTitle: "Experience our celebrations",
    videosText: "Watch performances, festival memories and moments from our community.",
    watch: "Watch video",
    memberTag: "మన సంఘంలో చేరండి",
    memberTitle: "Be part of the Telugu family in Taiwan",
    memberText:
      "Whether you are a student, professional or family, there is a place for you in our community.",
    memberButton: "Apply for Membership",
    memberNote: "Membership applications are reviewed by the association.",
    contactTag: "మమ్మల్ని సంప్రదించండి",
    contactTitle: "Let's stay connected",
    contactText:
      "Have a question, an event idea or want to collaborate? We would love to hear from you.",
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    message: "Your message",
    send: "Send Message",
    address: "Taiwan",
    footerText: "Celebrating Telugu culture, creating connections and building community in Taiwan.",
    quickLinks: "Quick Links",
    follow: "Follow Our Journey",
    rights: "All rights reserved.",
    formSuccess: "Thank you! This is a frontend demo. Your form is not submitted to a server yet.",
    close: "Close",
    membershipTitle: "Membership Application",
    membershipDesc: "Share your details to express interest in joining TTA.",
    fullName: "Full name",
    phone: "Phone number",
    city: "City in Taiwan",
    reason: "Tell us a little about yourself",
    submit: "Submit Application",
    videoOne: "Telugu Cultural Performances",
    videoTwo: "Festival Celebrations",
    videoThree: "Our Community Moments",
  },
  te: {
    top: "తైవాన్‌లో తెలుగు సంస్కృతిని జరుపుకుందాం",
    home: "హోమ్",
    about: "మా గురించి",
    culture: "మన సంస్కృతి",
    festivals: "పండుగలు",
    events: "కార్యక్రమాలు",
    founders: "వ్యవస్థాపకులు & పూర్వ విద్యార్థులు",
    gallery: "గ్యాలరీ",
    videos: "వీడియోలు",
    membership: "సభ్యత్వం",
    contact: "సంప్రదించండి",
    join: "సభ్యులుగా చేరండి",
    heroTag: "మన తెలుగు సంస్కృతి • మన గర్వం",
    heroTitle: "తైవాన్‌లో మన తెలుగు మూలాలను కాపాడుకుందాం",
    heroText:
      "తైవాన్‌లో నివసిస్తున్న తెలుగు ప్రజలకు ఒక ఆత్మీయ వేదిక. మన భాష, సంప్రదాయాలు, పండుగలు మరియు సమాజాన్ని కలిసి జరుపుకుందాం.",
    explore: "మన సంస్కృతిని చూడండి",
    upcoming: "రాబోయే కార్యక్రమాలు",
    aboutTag: "మన గురించి",
    aboutTitle: "తైవాన్‌లో మన తెలుగు ఇల్లు",
    aboutText:
      "తైవాన్ తెలుగు అసోసియేషన్ తెలుగు కుటుంబాలు, విద్యార్థులు మరియు ఉద్యోగులను ఒకచోట చేర్చుతుంది. మన సంప్రదాయాలను జరుపుకోవడానికి, స్నేహాలను పెంపొందించడానికి ఇది ఒక వేదిక.",
    aboutText2:
      "పండుగలు, సాంస్కృతిక ప్రదర్శనలు మరియు సమావేశాల ద్వారా మన వారసత్వాన్ని తరువాతి తరాలకు అందిద్దాం.",
    learn: "మా గురించి తెలుసుకోండి",
    cultureTag: "మన సంస్కృతి",
    cultureTitle: "మనల్ని కలిపే సంప్రదాయాలు",
    cultureText: "మన భాష, నృత్యం, సంగీతం మరియు సంప్రదాయాలు మన గుర్తింపును నిలబెడతాయి.",
    dance: "శాస్త్రీయ నృత్యం",
    danceText: "కూచిపూడి మరియు తెలుగు నృత్య సంప్రదాయాల వైభవం.",
    music: "సంగీతం & కళలు",
    musicText: "తెలుగు పాటలు, సంగీతం మరియు సృజనాత్మక కళల వేడుక.",
    community: "సమాజం",
    communityText: "తైవాన్‌లో తెలుగు కుటుంబాలు మరియు విద్యార్థుల మధ్య స్నేహ బంధాలు.",
    festivalsTag: "మన పండుగలు",
    festivalsTitle: "కలిసి పండుగలు జరుపుకుందాం",
    festivalsText: "ప్రతి పండుగలో ఒక కథ, ఒక సంప్రదాయం మరియు కలిసే ఆనందం ఉంటుంది.",
    sankranti: "సంక్రాంతి & పొంగల్",
    sankrantiText: "పంటల పండుగ, రంగవల్లులు, చెరకు మరియు పొంగలి ఆనందం.",
    bathukamma: "బతుకమ్మ",
    bathukammaText: "పూలతో ప్రకృతిని, మహిళలను మరియు ఐక్యతను జరుపుకునే పండుగ.",
    ugadi: "ఉగాది",
    ugadiText: "కొత్త ఆశలు, సంప్రదాయాలు మరియు ఉగాది పచ్చడితో తెలుగు నూతన సంవత్సరం.",
    dasara: "దసరా",
    dasaraText: "చెడుపై మంచి విజయాన్ని భక్తి మరియు సంబరాలతో జరుపుకుందాం.",
    pongalTag: "సంక్రాంతి శుభాకాంక్షలు",
    pongalTitle: "సంతోషం, పంట మరియు ఐక్యతల పండుగ",
    pongalText:
      "రంగురంగుల ముగ్గులు, చెరకు మరియు పొంగలి సంప్రదాయాలతో సంక్రాంతి కుటుంబాలను ఒక్కచోట చేర్చుతుంది.",
    eventsTag: "కార్యక్రమాలు",
    eventsTitle: "TTAలో ఏమి జరుగుతోంది?",
    eventsText: "మన రాబోయే పండుగలు, సమావేశాలు మరియు సాంస్కృతిక కార్యక్రమాల్లో పాల్గొనండి.",
    eventOne: "తెలుగు సాంస్కృతిక దినోత్సవం",
    eventOneDesc: "తెలుగు నృత్యం, సంగీతం, ఆహారం మరియు సమాజ వేడుకల సాయంత్రం.",
    eventTwo: "సంక్రాంతి సంబరాలు",
    eventTwoDesc: "సంప్రదాయ కార్యక్రమాలు మరియు ప్రదర్శనలతో పంటల పండుగను జరుపుకుందాం.",
    eventThree: "ఆత్మీయ సమావేశం",
    eventThreeDesc: "తైవాన్‌లోని తెలుగు కుటుంబాలు, విద్యార్థులు మరియు స్నేహితులను కలుసుకోండి.",
    register: "ఆసక్తిని నమోదు చేయండి",
    viewAll: "అన్ని కార్యక్రమాలు",
    galleryTag: "చిత్రాలు",
    galleryTitle: "మన సమాజంలోని మధుర క్షణాలు",
    galleryText: "మన వేడుకలు, ప్రదర్శనలు మరియు జ్ఞాపకాల చిత్రాలు.",
    all: "అన్నీ",
    performances: "ప్రదర్శనలు",
    festivalsFilter: "పండుగలు",
    communityFilter: "సమాజం",
    videosTag: "వీడియోలు",
    videosTitle: "మన వేడుకలను వీక్షించండి",
    videosText: "మన ప్రదర్శనలు, పండుగలు మరియు సమాజ జ్ఞాపకాలను చూడండి.",
    watch: "వీడియో చూడండి",
    memberTag: "మన సంఘంలో చేరండి",
    memberTitle: "తైవాన్ తెలుగు కుటుంబంలో భాగం అవ్వండి",
    memberText: "విద్యార్థి అయినా, ఉద్యోగి అయినా, కుటుంబమైనా మన సంఘంలో మీకు స్థానం ఉంది.",
    memberButton: "సభ్యత్వానికి దరఖాస్తు",
    memberNote: "సభ్యత్వ దరఖాస్తులను సంఘం పరిశీలిస్తుంది.",
    contactTag: "మమ్మల్ని సంప్రదించండి",
    contactTitle: "మన అనుబంధాన్ని కొనసాగిద్దాం",
    contactText: "మీ ప్రశ్నలు, ఆలోచనలు మరియు సహకారాన్ని మేము స్వాగతిస్తాము.",
    name: "మీ పేరు",
    email: "ఈమెయిల్ చిరునామా",
    subject: "విషయం",
    message: "మీ సందేశం",
    send: "సందేశం పంపండి",
    address: "తైవాన్",
    footerText: "తెలుగు సంస్కృతిని జరుపుకుంటూ, స్నేహాలను పెంచుతూ, తైవాన్‌లో సమాజాన్ని నిర్మిద్దాం.",
    quickLinks: "ముఖ్యమైన లింకులు",
    follow: "మాతో కలిసుండండి",
    rights: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
    formSuccess: "ధన్యవాదాలు! ఇది ఫ్రంట్‌ఎండ్ డెమో మాత్రమే. మీ వివరాలు సర్వర్‌కు పంపబడలేదు.",
    close: "మూసివేయండి",
    membershipTitle: "సభ్యత్వ దరఖాస్తు",
    membershipDesc: "TTAలో చేరడానికి మీ వివరాలను నమోదు చేయండి.",
    fullName: "పూర్తి పేరు",
    phone: "ఫోన్ నంబర్",
    city: "తైవాన్‌లో మీ నగరం",
    reason: "మీ గురించి కొంచెం తెలియజేయండి",
    submit: "దరఖాస్తు పంపండి",
    videoOne: "తెలుగు సాంస్కృతిక ప్రదర్శనలు",
    videoTwo: "పండుగ వేడుకలు",
    videoThree: "మన సమాజ క్షణాలు",
  },
};

const festivals = [
  {
    id: 1,
    key: "sankranti",
    image: IMAGES.sankranti,
    category: "Harvest Festival",
    color: "green",
  },
  {
    id: 2,
    key: "bathukamma",
    image: IMAGES.bathukamma,
    category: "Floral Festival",
    color: "red",
  },
  {
    id: 3,
    key: "ugadi",
    image: IMAGES.ugadi,
    category: "Telugu New Year",
    color: "yellow",
  },
  {
    id: 4,
    key: "dasara",
    image: IMAGES.dasara,
    category: "Festival of Victory",
    color: "green",
  },
];

const activities = [
  {
    key: "dance",
    image: IMAGES.dance,
    icon: Music2,
    number: "01",
  },
  {
    key: "music",
    image: IMAGES.music,
    icon: Sparkles,
    number: "02",
  },
  {
    key: "community",
    image: IMAGES.community,
    icon: Users,
    number: "03",
  },
];

const events = [
  {
    id: 1,
    key: "eventOne",
    desc: "eventOneDesc",
    date: "Coming Soon",
    location: "Taiwan",
    image: IMAGES.dance,
  },
  {
    id: 2,
    key: "eventTwo",
    desc: "eventTwoDesc",
    date: "Coming Soon",
    location: "Taiwan",
    image: IMAGES.sankranti,
  },
  {
    id: 3,
    key: "eventThree",
    desc: "eventThreeDesc",
    date: "Coming Soon",
    location: "Taiwan",
    image: IMAGES.community,
  },
];

const galleryItems = [
  { id: 1, image: IMAGES.dance, category: "performances", title: "Cultural dance" },
  { id: 2, image: IMAGES.bathukamma, category: "festivalsFilter", title: "Flower celebrations" },
  { id: 3, image: IMAGES.gopuram, category: "festivalsFilter", title: "Telugu heritage" },
  { id: 4, image: IMAGES.community, category: "communityFilter", title: "Community gathering" },
  { id: 5, image: IMAGES.music, category: "performances", title: "Music and arts" },
  { id: 6, image: IMAGES.rangoli, category: "festivalsFilter", title: "Festival traditions" },
  { id: 7, image: IMAGES.children, category: "communityFilter", title: "Next generation" },
  { id: 8, image: IMAGES.traditional, category: "festivalsFilter", title: "Celebration moments" },
];

const videos = [
  {
    id: 1,
    titleKey: "videoOne",
    image: IMAGES.dance,
    youtubeId: "ScMzIvxBSi4",
  },
  {
    id: 2,
    titleKey: "videoTwo",
    image: IMAGES.sankranti,
    youtubeId: "ysz5S6PUM-U",
  },
  {
    id: 3,
    titleKey: "videoThree",
    image: IMAGES.community,
    youtubeId: "jfKfPfyJRdk",
  },
];

function SectionHeading({ tag, title, text, light = false }) {
  return (
    <div className={`section-heading reveal ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow">{tag}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      <span className="heading-decoration" aria-hidden="true">
        ✦
      </span>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(null);
  const [notice, setNotice] = useState("");

  const t = copy[language];

  const navItems = [
    ["home", "#home"],
    ["about", "#about"],
    ["culture", "#culture"],
    ["festivals", "#festivals"],
    ["events", "#events"],
    ["founders", "#founders-journey"],
    ["gallery", "#gallery"],
    ["videos", "#videos"],
    ["contact", "#contact"],
  ];

  const filteredGallery = useMemo(() => {
    if (galleryFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [galleryFilter, lightbox, membershipOpen, videoOpen]);

  useEffect(() => {
    document.body.style.overflow =
      lightbox || membershipOpen || videoOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox, membershipOpen, videoOpen]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const closeMenu = () => setMenuOpen(false);

  const handleDemoSubmit = (event) => {
    event.preventDefault();
    setNotice(t.formSuccess);
    event.target.reset();
    setMembershipOpen(false);
  };

return (
  <div className="app-shell">

    {/* CINEMATIC TTA WELCOME INTRO */}
    <div className="festive-intro" aria-hidden="true">
      <div className="festive-intro-glow" />

      <div className="festive-intro-content">
        <div className="intro-flags">
          <span className="intro-flag">🇮🇳</span>
          <span className="intro-connection">✦</span>
          <span className="intro-flag">🇹🇼</span>
        </div>

        <p className="intro-overline">A CELEBRATION OF HERITAGE</p>

        <h1>తెలుగు సంస్కృతి</h1>
        <h2>Telugu Heritage • Taiwan</h2>

        <div className="intro-scenes">
          <img className="intro-temple" src={IMAGES.gopuram} alt="" />
          <img className="intro-dancer" src={IMAGES.dance} alt="" />
        </div>

        <div className="intro-divider">
          <span>✺</span>
          <span>✦</span>
          <span>✺</span>
        </div>

        <p className="intro-welcome">
          Welcome to Taiwan Telugu Association
        </p>

        <p className="intro-telugu">
          మన సంస్కృతి • మన సంప్రదాయం • మన ఐక్యత
        </p>
      </div>
    </div>

    {/* YOUR EXISTING TOPBAR STARTS HERE */}
    <div className="topbar">
      <div className="container topbar-inner">
        <span>
          <Sparkles size={14} /> {t.top}
        </span>

        <div className="topbar-right">
          <span className="topbar-location">
            <MapPin size={13} /> Taiwan
          </span>

          <button
            className={`language-switch ${language === "en" ? "active" : ""}`}
            onClick={() => setLanguage("en")}
            type="button"
          >
            EN
          </button>

          <span className="language-divider">/</span>

          <button
            className={`language-switch ${language === "te" ? "active" : ""}`}
            onClick={() => setLanguage("te")}
            type="button"
          >
            తెలుగు
          </button>
        </div>
      </div>
    </div>

      <header className="site-header">
        <div className="container nav-container">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">
              <Flower2 size={28} />
            </span>
            <span className="brand-copy">
              <strong>TTA</strong>
              <small>TAIWAN TELUGU ASSOCIATION</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            type="button"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
            {navItems.map(([key, href]) => (
              <a key={key} href={href} onClick={closeMenu}>
                {t[key]}
              </a>
            ))}
            <button
              className="nav-join"
              onClick={() => {
                setMembershipOpen(true);
                closeMenu();
              }}
              type="button"
            >
              {t.join} <ArrowUpRight size={15} />
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-background" />
          <div className="hero-overlay" />
          <div className="hero-pattern" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="hero-kicker hero-animate hero-delay-1">
                <span className="kicker-line" />
                {t.heroTag}
                <span className="kicker-line" />
              </div>
              <h1 className="hero-animate hero-delay-2">{t.heroTitle}</h1>
              <p className="hero-description hero-animate hero-delay-3">
                {t.heroText}
              </p>
              <div className="hero-actions hero-animate hero-delay-4">
                <a className="button button-yellow" href="#culture">
                  {t.explore} <ArrowRight size={17} />
                </a>
                <a className="button button-outline-light" href="#events">
                  <CalendarDays size={17} /> {t.upcoming}
                </a>
              </div>
              <div className="hero-footnote hero-animate hero-delay-4">
                <span className="hero-dot" />
                <span>మన భాష • మన సంస్కృతి • మన ఐక్యత</span>
              </div>
            </div>
            <div className="hero-side-note hero-animate hero-delay-4">
              <span className="hero-side-ornament">✦</span>
              <span>ROOTED IN CULTURE</span>
              <span className="hero-side-ornament">✦</span>
            </div>
          </div>
          <a href="#about" className="scroll-indicator" aria-label="Scroll to about">
            <span />
            <small>SCROLL TO EXPLORE</small>
          </a>
        </section>

        <div className="heritage-strip">
          <div className="heritage-item">
            <span>✦</span> తెలుగు భాష
          </div>
          <div className="heritage-item">
            <span>✦</span> సంప్రదాయం
          </div>
          <div className="heritage-item">
            <span>✦</span> సంస్కృతి
          </div>
          <div className="heritage-item">
            <span>✦</span> ఐక్యత
          </div>
        </div>

        <section className="about-section section-pad" id="about">
          <div className="container about-grid">
            <div className="about-visual reveal-left">
              <div className="about-image-main">
                <img src={IMAGES.gopuram} alt="Traditional Indian temple architecture" />
              </div>
              <div className="about-image-small">
                <img src={IMAGES.dance} alt="Indian cultural dance performance" />
              </div>
              <div className="about-stamp">
                <span>మన</span>
                <strong>తెలుగు</strong>
                <span>మన గర్వం</span>
              </div>
              <div className="about-sunburst" aria-hidden="true">✺</div>
            </div>

            <div className="about-copy reveal-right">
              <span className="eyebrow">{t.aboutTag}</span>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutText}</p>
              <p>{t.aboutText2}</p>
              <a href="#culture" className="text-link">
                {t.learn} <ArrowRight size={17} />
              </a>
              <div className="about-values">
                <div>
                  <strong>01</strong>
                  <span>Culture</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>Community</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>Connection</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="culture-section section-pad" id="culture">
          <div className="container">
            <SectionHeading
              tag={t.cultureTag}
              title={t.cultureTitle}
              text={t.cultureText}
            />
            <div className="activity-grid">
              {activities.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    className="activity-card reveal"
                    key={item.key}
                    style={{ "--reveal-delay": `${index * 130}ms` }}
                  >
                    <div className="activity-image">
                      <img src={item.image} alt={t[item.key]} loading="lazy" />
                      <span className="activity-number">{item.number}</span>
                    </div>
                    <div className="activity-content">
                      <span className="activity-icon"><Icon size={21} /></span>
                      <h3>{t[item.key]}</h3>
                      <p>{t[`${item.key}Text`]}</p>
                      <a href="#gallery" aria-label={`Explore ${t[item.key]}`}>
                        <ArrowUpRight size={19} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="festival-section section-pad" id="festivals">
          <div className="container">
            <SectionHeading
              tag={t.festivalsTag}
              title={t.festivalsTitle}
              text={t.festivalsText}
            />
            <div className="festival-grid">
              {festivals.map((festival, index) => (
                <article
                  className={`festival-card festival-${festival.color} reveal`}
                  key={festival.id}
                  style={{ "--reveal-delay": `${index * 110}ms` }}
                >
                  <div className="festival-image">
                    <img src={festival.image} alt={t[festival.key]} loading="lazy" />
                    <span className="festival-category">{festival.category}</span>
                  </div>
                  <div className="festival-info">
                    <span className="festival-flower">✿</span>
                    <h3>{t[festival.key]}</h3>
                    <p>{t[`${festival.key}Text`]}</p>
                    <a href="#gallery" aria-label={`View ${t[festival.key]} photos`}>
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="harvest-section">
          <div className="harvest-image" />
          <div className="harvest-overlay" />
          <div className="container harvest-content reveal">
            <span className="harvest-kicker">{t.pongalTag}</span>
            <h2>{t.pongalTitle}</h2>
            <p>{t.pongalText}</p>
            <a href="#gallery" className="button button-yellow">
              {t.gallery} <ArrowRight size={17} />
            </a>
          </div>
          <span className="harvest-decoration harvest-decoration-one">✺</span>
          <span className="harvest-decoration harvest-decoration-two">✿</span>
        </section>

        <section className="events-section section-pad" id="events">
          <div className="container">
            <SectionHeading
              tag={t.eventsTag}
              title={t.eventsTitle}
              text={t.eventsText}
            />
            <div className="events-grid">
              {events.map((event, index) => (
                <article
                  className="event-card reveal"
                  key={event.id}
                  style={{ "--reveal-delay": `${index * 120}ms` }}
                >
                  <div className="event-image">
                    <img src={event.image} alt={t[event.key]} loading="lazy" />
                    <span className="event-date">{event.date}</span>
                  </div>
                  <div className="event-content">
                    <div className="event-meta">
                      <span><MapPin size={14} /> {event.location}</span>
                      <span><CalendarDays size={14} /> TTA</span>
                    </div>
                    <h3>{t[event.key]}</h3>
                    <p>{t[event.desc]}</p>
                    <button
                      className="text-link"
                      onClick={() => setNotice(t.formSuccess)}
                      type="button"
                    >
                      {t.register} <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="events-bottom">
              <a href="#contact" className="button button-green">
                {t.viewAll} <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* FOUNDERS & ALUMNI — TTA JOURNEY */}
        <FoundersJourney />

        <section className="gallery-section section-pad" id="gallery">
          <div className="container">
            <SectionHeading
              tag={t.galleryTag}
              title={t.galleryTitle}
              text={t.galleryText}
            />
            <div className="gallery-filters reveal">
              {[
                ["all", t.all],
                ["performances", t.performances],
                ["festivalsFilter", t.festivalsFilter],
                ["communityFilter", t.communityFilter],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={galleryFilter === value ? "filter-active" : ""}
                  onClick={() => setGalleryFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="gallery-grid">
              {filteredGallery.map((item, index) => (
                <button
                  className="gallery-item reveal"
                  key={item.id}
                  style={{ "--reveal-delay": `${(index % 4) * 80}ms` }}
                  onClick={() => setLightbox(item)}
                  type="button"
                  aria-label={`Open image: ${item.title}`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="gallery-overlay">
                    <Camera size={22} />
                    <span>{item.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="video-section section-pad" id="videos">
          <div className="container">
            <SectionHeading
              tag={t.videosTag}
              title={t.videosTitle}
              text={t.videosText}
            />
            <div className="video-grid">
              {videos.map((video, index) => (
                <button
                  className="video-card reveal"
                  key={video.id}
                  style={{ "--reveal-delay": `${index * 120}ms` }}
                  onClick={() => setVideoOpen(video)}
                  type="button"
                >
                  <span className="video-thumbnail">
                    <img src={video.image} alt={t[video.titleKey]} loading="lazy" />
                    <span className="play-button"><Play size={22} fill="currentColor" /></span>
                  </span>
                  <span className="video-title">{t[video.titleKey]}</span>
                  <span className="video-watch">{t.watch} <ArrowUpRight size={15} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="membership-section" id="membership">
          <div className="membership-pattern" />
          <div className="container membership-inner reveal">
            <div className="membership-icon"><Heart size={30} /></div>
            <span className="eyebrow">{t.memberTag}</span>
            <h2>{t.memberTitle}</h2>
            <p>{t.memberText}</p>
            <button
              className="button button-yellow"
              onClick={() => setMembershipOpen(true)}
              type="button"
            >
              {t.memberButton} <ArrowRight size={17} />
            </button>
            <small>{t.memberNote}</small>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy reveal-left">
              <span className="eyebrow">{t.contactTag}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
              <div className="contact-details">
                <div>
                  <span className="contact-icon"><MapPin size={19} /></span>
                  <span><strong>{t.address}</strong><small>Taiwan Telugu Association</small></span>
                </div>
                <div>
                  <span className="contact-icon"><Mail size={19} /></span>
                  <span><strong>Email</strong><small>Contact details will be updated</small></span>
                </div>
              </div>
            </div>
            <form className="contact-form reveal-right" onSubmit={handleDemoSubmit}>
              <div className="form-row">
                <label>
                  {t.name}
                  <input name="name" placeholder={t.name} required />
                </label>
                <label>
                  {t.email}
                  <input name="email" type="email" placeholder={t.email} required />
                </label>
              </div>
              <label>
                {t.subject}
                <input name="subject" placeholder={t.subject} required />
              </label>
              <label>
                {t.message}
                <textarea name="message" rows="5" placeholder={t.message} required />
              </label>
              <button className="button button-green form-submit" type="submit">
                {t.send} <Send size={16} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#home">
              <span className="brand-mark"><Flower2 size={28} /></span>
              <span className="brand-copy">
                <strong>TTA</strong>
                <small>TAIWAN TELUGU ASSOCIATION</small>
              </span>
            </a>
            <p>{t.footerText}</p>
            <div className="social-links">
  <a href="#contact" aria-label="Facebook">f</a>
  <a href="#contact" aria-label="Instagram">◎</a>
  <a href="#videos" aria-label="YouTube">▶</a>
</div>
          </div>
          <div className="footer-links">
            <h3>{t.quickLinks}</h3>
            {navItems.slice(0, 5).map(([key, href]) => (
              <a key={key} href={href}>{t[key]}</a>
            ))}
          </div>
          <div className="footer-links">
            <h3>{t.follow}</h3>
            <a href="#gallery">{t.gallery}</a>
            <a href="#videos">{t.videos}</a>
            <a href="#membership">{t.membership}</a>
            <a href="#contact">{t.contact}</a>
          </div>
          <div className="footer-telugu">
            <span>మన తెలుగు</span>
            <strong>మన సంస్కృతి</strong>
            <span>మన ఐక్యత</span>
            <div>✦ ✿ ✦</div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <span>© {new Date().getFullYear()} Taiwan Telugu Association. {t.rights}</span>
            <span>Made with <Heart size={13} fill="currentColor" /> for our community</span>
          </div>
        </div>
      </footer>

      {membershipOpen && (
        <div className="modal-backdrop" onMouseDown={(e) => {
          if (e.target === e.currentTarget) setMembershipOpen(false);
        }}>
          <div className="form-modal" role="dialog" aria-modal="true">
            <button
              className="modal-close"
              onClick={() => setMembershipOpen(false)}
              aria-label={t.close}
              type="button"
            >
              <X />
            </button>
            <span className="eyebrow">{t.memberTag}</span>
            <h2>{t.membershipTitle}</h2>
            <p>{t.membershipDesc}</p>
            <form onSubmit={handleDemoSubmit}>
              <label>{t.fullName}<input name="fullName" required placeholder={t.fullName} /></label>
              <label>{t.email}<input name="email" type="email" required placeholder={t.email} /></label>
              <label>{t.phone}<input name="phone" placeholder={t.phone} /></label>
              <label>{t.city}<input name="city" placeholder={t.city} /></label>
              <label>{t.reason}<textarea name="reason" rows="3" placeholder={t.reason} /></label>
              <button className="button button-green form-submit" type="submit">
                {t.submit} <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      )}

      {lightbox && (
        <div className="lightbox-backdrop" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label={t.close}>
            <X size={28} />
          </button>
          <img
            src={lightbox.image}
            alt={lightbox.title}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="lightbox-caption">{lightbox.title}</span>
        </div>
      )}

      {videoOpen && (
        <div className="lightbox-backdrop video-backdrop" onClick={() => setVideoOpen(null)}>
          <button className="lightbox-close" onClick={() => setVideoOpen(null)} aria-label={t.close}>
            <X size={28} />
          </button>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoOpen.youtubeId}?autoplay=1`}
              title={t[videoOpen.titleKey]}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <h3>{t[videoOpen.titleKey]}</h3>
          </div>
        </div>
      )}

      {notice && (
        <div className="notice-toast" role="status">
          <CheckCircle2 size={20} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")} aria-label={t.close}>
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
