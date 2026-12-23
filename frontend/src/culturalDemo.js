
const dancePhoto =
  'https://commons.wikimedia.org/wiki/Special:FilePath/Kuchipudi%20dance.jpg'

const soloDancePhoto =
  'https://commons.wikimedia.org/wiki/Special:FilePath/A%20Kuchipudi%20Dancer%20from%20Andhra%20Pradesh.JPG'

const groupDancePhoto =
  'https://commons.wikimedia.org/wiki/Special:FilePath/Kuchipudi%20Dance.jpg'

export const DEMO_EVENTS = [
  {
    id: 'demo-1',
    title_en: 'Sankranti Sambaralu',
    title_te: 'సంక్రాంతి సంబరాలు',
    description_en: 'A preview of our traditional harvest festival celebrations, rangoli, cultural performances and community gathering.',
    description_te: 'ముగ్గులు, సాంస్కృతిక ప్రదర్శనలు మరియు సమాజ వేడుకలతో సంక్రాంతి సంబరాలు.',
    event_date: '2027-01-23',
    event_time: '10:00 AM',
    location: 'Taiwan · Demo event',
    category: 'Festival',
    status: 'upcoming',
    registration_open: 0,
    poster_url: dancePhoto
  },
  {
    id: 'demo-2',
    title_en: 'Ugadi Cultural Celebrations',
    title_te: 'ఉగాది సాంస్కృతిక వేడుకలు',
    description_en: 'A preview featuring Telugu traditions, music, dance, festive activities and Ugadi celebrations.',
    description_te: 'తెలుగు సంప్రదాయాలు, సంగీతం, నృత్యం మరియు ఉగాది వేడుకలు.',
    event_date: '2027-03-20',
    event_time: '5:00 PM',
    location: 'Taiwan · Demo event',
    category: 'Cultural',
    status: 'upcoming',
    registration_open: 0,
    poster_url: soloDancePhoto
  },
  {
    id: 'demo-3',
    title_en: 'Telugu Talent & Dance Night',
    title_te: 'తెలుగు ప్రతిభా ప్రదర్శన',
    description_en: 'A preview of classical dance, folk dance, singing and performances by Telugu children and adults.',
    description_te: 'క్లాసికల్ డాన్స్, జానపద నృత్యం, పాటలు మరియు పిల్లల ప్రతిభా ప్రదర్శనలు.',
    event_date: '2027-05-15',
    event_time: '4:00 PM',
    location: 'Taiwan · Demo event',
    category: 'Cultural',
    status: 'upcoming',
    registration_open: 0,
    poster_url: groupDancePhoto
  }
]

export const DEMO_PHOTOS = [
  {
    id: 'photo-1',
    title: 'Kuchipudi Classical Dance',
    category: 'Dance',
    image_url: dancePhoto
  },
  {
    id: 'photo-2',
    title: 'Traditional Dance Performance',
    category: 'Dance',
    image_url: soloDancePhoto
  },
  {
    id: 'photo-3',
    title: 'Group Cultural Performance',
    category: 'Cultural',
    image_url: groupDancePhoto
  },
  {
    id: 'photo-4',
    title: 'Telugu Cultural Traditions',
    category: 'Festival',
    image_url: dancePhoto
  },
  {
    id: 'photo-5',
    title: 'Classical Arts',
    category: 'Cultural',
    image_url: soloDancePhoto
  }
]

export const DEMO_VIDEOS = [
  {
    id: 'video-1',
    title: 'Kuchipudi Classical Dance',
    subtitle: 'Public cultural performance · SVBC TTD',
    thumbnail: soloDancePhoto,
    url: 'https://www.youtube.com/watch?v=UJlZH-t_4FA'
  },
  {
    id: 'video-2',
    title: 'Kuchipudi Dance Recital',
    subtitle: 'Public cultural performance · ETV Andhra Pradesh',
    thumbnail: groupDancePhoto,
    url: 'https://www.youtube.com/watch?v=0FjSmJ-Rjto'
  }
]

export const DEMO_ANNOUNCEMENTS = [
  {
    id: 'announcement-1',
    title_en: 'Welcome to Taiwan Telugu Association',
    title_te: 'తైవాన్ తెలుగు సంఘానికి స్వాగతం',
    body_en: 'A place to celebrate Telugu language, culture, festivals and community life in Taiwan.',
    body_te: 'తైవాన్‌లో తెలుగు భాష, సంస్కృతి, పండుగలు మరియు సమాజ జీవితాన్ని జరుపుకునే మన వేదిక.',
    publish_date: '2026-12-22'
  }
]
