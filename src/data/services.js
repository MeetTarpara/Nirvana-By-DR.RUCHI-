// Icon names map to lucide icons in components/icons.js
export const services = [
  { id: 'headaches', icon: 'Brain', title: 'Headaches & Migraines', description: 'Comprehensive diagnosis and treatment for chronic headaches, migraines, and related neurological conditions.' },
  { id: 'children', icon: 'Baby', title: "Children's Illnesses", description: 'Specialized pediatric care for common childhood illnesses, bedwetting, worms, cough & cold, Sinusitis, Bronchitis, Asthma, Tonsillitis, Allergies, ADHD, Autism.' },
  { id: 'skin', icon: 'Sparkles', title: 'Skin Diseases', description: 'Diagnosis and treatment of various dermatological conditions including eczema, Lichen planus, Psoriasis, Acne, Hairfall, warts, Urticaria, Fungal infections, etc.' },
  { id: 'women', icon: 'Flower2', title: "Women's Health", description: "Comprehensive women's healthcare for Menstrual problems, PCOS, Painful periods, Ovarian cyst, Fibroids, etc." },
  { id: 'mental', icon: 'HeartPulse', title: 'Mental Diseases', description: 'Management for Neurosis, Anxiety, Depression, Panic, Schizophrenia, etc.' },
  { id: 'musculoskeletal', icon: 'Bone', title: 'Musculoskeletal Care', description: 'Treatment for joint pains, arthritis, muscle aches, sports injuries, Rheumatism, Myositis, etc.' },
  { id: 'gastric', icon: 'Salad', title: 'Gastric Diseases', description: 'Quick relief in Indigestion, Acidity, Constipation, Diarrhoea, and treatment of IBS, Ulcerative colitis, Piles.' },
  { id: 'geriatric', icon: 'Users', title: 'Geriatric Care', description: 'Management of Age related joint pains, nerve problems, ILD, tremors, weakness and more.' },
  { id: 'acute', icon: 'Thermometer', title: 'Acute Illness Care', description: 'Treatment for infections, flu, colds, and other sudden onset illnesses requiring immediate attention.' },
  { id: 'hormonal', icon: 'Activity', title: 'Hormonal Disturbances', description: 'Regulation of thyroid disorders and other hormonal problems.' },
  { id: 'infertility', icon: 'Sprout', title: 'Infertility', description: 'Gentle and non-invasive treatment for both Male and Female infertility issues.' },
  { id: 'lifestyle', icon: 'Apple', title: 'Lifestyle Disease Management', description: 'Ongoing care for diabetes, hypertension with lifestyle and diet advice.' },
  { id: 'autoimmune', icon: 'ShieldCheck', title: 'Autoimmune condition', description: "Safe and reliable treatment for all autoimmune conditions such as Psoriasis, SLE, Sjogren's syndrome, Myositis, Rheumatoid Arthritis, etc." },
];

// Used only on the Home page preview (3 cards). `homeDescription` overrides the text.
export const homeServices = [
  { id: 'general', icon: 'Stethoscope', title: 'General Medicine', description: 'Comprehensive care for common and chronic conditions with personalized treatment plans', imageKey: 'general' },
  { id: 'children', icon: 'Baby', title: "Children's Illnesses", description: 'Specialized pediatric care for common childhood illnesses', imageKey: 'children' },
  { id: 'skin', icon: 'Sparkles', title: 'Skin Diseases', description: 'Diagnosis and treatment of various dermatological conditions', imageKey: 'skin' },
];

// General Medicine is also kept here so it can be added to the full list if desired.
export const generalMedicine = homeServices[0];

export const highlights = [
  { icon: 'ShieldCheck', title: 'Preventive Care', description: 'Comprehensive health assessments and personalized wellness plans' },
  { icon: 'Users', title: 'Family Medicine', description: 'Quality care for patients of all ages' },
  { icon: 'BookOpen', title: 'Patient Education', description: 'Empowering patients with knowledge for better health outcomes' },
];
