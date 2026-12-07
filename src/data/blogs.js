// Sample blog posts (general awareness content). Replace or add posts freely.
// Fields: slug, title, excerpt, category, date (YYYY-MM-DD), readTime, cover, body[] (paragraphs)
import b1 from '../assets/blog/b1.webp';
import b2 from '../assets/blog/b2.webp';
import b3 from '../assets/blog/b3.webp';
import b4 from '../assets/blog/b4.webp';
import b5 from '../assets/blog/b5.webp';
import b6 from '../assets/blog/b6.webp';
import b7 from '../assets/blog/b7.webp';
import b8 from '../assets/blog/b8.webp';

export const blogs = [
  {
    slug: 'what-to-expect-in-your-first-homeopathy-consultation',
    title: 'What to Expect in Your First Homeopathy Consultation',
    excerpt: 'A first visit is mostly a conversation. Here is how it works and how to prepare.',
    category: 'Homeopathy Basics', date: '2025-01-15', readTime: '4 min read', cover: b1,
    body: [
      'A first homeopathy consultation is usually longer than a typical clinic visit. The doctor spends time understanding you as a whole person: your main complaint, how it started, what makes it better or worse, and how it affects your daily life.',
      'You will also be asked about your sleep, appetite, energy, emotional well-being, family history and past illnesses. These details help the doctor build a complete picture, so it is helpful to answer as openly as you can.',
      'Before you come, make a short note of your symptoms and bring any previous reports or prescriptions. If you are taking other medicines, tell your doctor and continue them unless your doctor advises otherwise.',
      'At the end, the doctor will explain the plan, including any diet and lifestyle suggestions, and when to follow up. Feel free to ask questions; understanding your care is part of the process.',
    ],
  },
  {
    slug: 'homeopathy-and-children-common-seasonal-illnesses',
    title: 'Homeopathy and Children: Common Seasonal Illnesses',
    excerpt: 'Changing weather brings coughs, colds and allergies. Simple habits that help children stay comfortable.',
    category: "Children's Health", date: '2025-03-10', readTime: '5 min read', cover: b2,
    body: [
      'Children often catch coughs, colds and mild fevers when the seasons change. These are common and usually settle with rest, fluids and good care at home.',
      'Everyday habits make a real difference: regular sleep, fresh home-cooked food, enough water, hand washing and time outdoors. Keeping children away from known triggers such as dust or smoke can also ease allergy-related symptoms.',
      'Homeopathy is used by many families as a gentle form of care for children, always alongside good nutrition and hygiene. A consultation helps the doctor understand your child\'s overall pattern, not just the symptom of the day.',
      'Please seek immediate medical attention for high fever, breathing difficulty, persistent vomiting, unusual drowsiness or any symptom that worries you.',
    ],
  },
  {
    slug: 'understanding-skin-health-eczema-and-acne-care-tips',
    title: 'Understanding Skin Health: Eczema and Acne Care Tips',
    excerpt: 'Everyday skin care habits that support comfortable, healthy skin.',
    category: 'Skin Health', date: '2025-05-22', readTime: '5 min read', cover: b3,
    body: [
      'Skin conditions such as eczema and acne are very common and can be affected by many factors, including genetics, hormones, stress, diet and the environment.',
      'Gentle daily care is a good starting point: use mild, fragrance-free cleansers, moisturise regularly, avoid scratching or picking, and protect your skin from harsh sun. Wear soft, breathable fabrics if your skin is sensitive.',
      'Notice what seems to trigger flare-ups, such as certain foods, soaps, stress or sleep loss, and keep a simple diary. This helps your doctor understand your pattern.',
      'Skin symptoms can have different causes, so it is best to have them examined rather than self-treating. Book a consultation if a condition is persistent, painful or spreading.',
    ],
  },
  {
    slug: 'lifestyle-and-diet-habits-that-support-long-term-wellness',
    title: 'Lifestyle and Diet Habits That Support Long-Term Wellness',
    excerpt: 'Small, steady habits in food, movement and routine add up over the years.',
    category: 'Lifestyle', date: '2025-08-05', readTime: '4 min read', cover: b4,
    body: [
      'Long-term wellness is built on simple routines more than on dramatic changes. A balanced plate with vegetables, whole grains, pulses and seasonal fruit is a dependable foundation.',
      'Regular movement, even a brisk 30-minute walk most days, supports digestion, mood and sleep. Drinking enough water and keeping regular meal times also help.',
      'Try to reduce highly processed foods, excess sugar and late-night heavy meals. Change one habit at a time so that it lasts.',
      'If you have a long-standing health condition, speak to your doctor before making major changes to your diet or medicines.',
    ],
  },
  {
    slug: 'stress-sleep-and-mental-well-being',
    title: 'Stress, Sleep and Mental Well-being',
    excerpt: 'How stress and poor sleep feed each other, and gentle ways to break the cycle.',
    category: 'Mental Well-being', date: '2025-11-18', readTime: '5 min read', cover: b5,
    body: [
      'Stress and sleep are closely linked. Worry can make it hard to fall asleep, and poor sleep makes everyday stress feel heavier.',
      'A calming evening routine helps: keep a regular bedtime, dim the lights, put screens away an hour before bed and avoid caffeine late in the day. Slow breathing, light stretching or a few minutes of quiet time can settle the mind.',
      'Talking to someone you trust, spending time outdoors and making time for things you enjoy are all valuable forms of support.',
      'If low mood, anxiety or sleeplessness lasts for weeks or affects your daily life, please speak with a healthcare professional. You do not have to manage it alone.',
    ],
  },
  {
    slug: 'building-a-healthy-routine-for-the-whole-family',
    title: 'Building a Healthy Routine for the Whole Family',
    excerpt: 'Shared meals, regular sleep and active play: easy ways to look after everyone together.',
    category: 'Family Health', date: '2025-02-06', readTime: '4 min read', cover: b6,
    body: [
      'Healthy families tend to share a few simple routines. Eating at least one meal together each day, keeping fixed sleep and wake times, and planning some active time outdoors make a good start.',
      'Children learn by watching, so when adults choose fresh food and regular movement, children often follow naturally.',
      'Keep a small health record for each family member with vaccination dates, allergies and past illnesses. It makes every doctor visit more useful.',
      'Regular check-ups, even when everyone feels well, are a good way to catch concerns early.',
    ],
  },
  {
    slug: 'seasonal-wellness-staying-comfortable-through-the-monsoon',
    title: 'Seasonal Wellness: Staying Comfortable Through the Monsoon',
    excerpt: 'Humidity and rain bring their own health challenges. A few practical precautions go a long way.',
    category: 'Seasonal Care', date: '2025-07-09', readTime: '4 min read', cover: b7,
    body: [
      'The monsoon brings relief from the heat, but also damp surroundings, waterlogging and a rise in stomach and skin troubles.',
      'Drink boiled or filtered water, eat freshly cooked food and wash fruit and vegetables carefully. Keep your feet and skin dry, and change out of wet clothes promptly.',
      'Avoid stagnant water around your home and use nets or other protection against mosquitoes.',
      'Do not ignore fever that lasts more than a couple of days. Visit a doctor for a proper check-up.',
    ],
  },
  {
    slug: 'digestive-health-everyday-habits-for-a-happier-gut',
    title: 'Digestive Health: Everyday Habits for a Happier Gut',
    excerpt: 'Acidity, bloating and irregular digestion are often linked to daily habits.',
    category: 'Digestive Health', date: '2025-09-24', readTime: '4 min read', cover: b8,
    body: [
      'Digestive discomfort such as acidity, bloating or constipation is very common and is often influenced by what, when and how we eat.',
      'Eat at regular times, chew slowly, and avoid lying down straight after meals. Include fibre-rich foods and drink enough water through the day.',
      'Notice foods that seem to upset you and discuss them with your doctor rather than cutting out entire food groups on your own.',
      'See a doctor promptly if you have blood in the stool, unexplained weight loss, severe pain or symptoms that keep returning.',
    ],
  },
];
export const BLOGS_INITIAL_COUNT = 6;
export const BLOGS_LOAD_MORE_STEP = 6;
