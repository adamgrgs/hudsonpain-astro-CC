/*
 * Hudson Pain & Spine — Data Layer
 * Single source of truth for all business data, services, and content
 */

// ─── NAP (Name, Address, Phone) ─────────────────────────────────────────────
export const NAP = {
  name: "Hudson Pain and Spine",
  address: "25 Rockwood Place, Suite 335, Englewood, NJ 07631",
  street: "25 Rockwood Place, Suite 335",
  city: "Englewood",
  state: "NJ",
  zip: "07631",
  county: "Bergen County",
  region: "Central and Northern New Jersey",
  phone: "(201) 605-9000",
  phoneTel: "+12016059000",
  fax: "(201) 605-9001",
  email: "info@hudsonpain.com",
  website: "https://www.hudsonpain.com",
  hours: "Monday-Friday 9:00 AM - 5:00 PM",
  hoursShort: "Mon-Fri 9 AM - 5 PM",
  lat: 40.891197,
  lng: -73.972515,
  mapsUrl: "https://www.google.com/maps/place/25+Rockwood+Pl,+Englewood,+NJ+07631",
  parking: "Free on-site parking available",
  zocdocUrl: "https://www.zocdoc.com/doctor/saurabh-dang-md-694347",
} as const;

// ─── Provider ────────────────────────────────────────────────────────────────
export const PROVIDER = {
  name: "Dr. Saurabh Dang",
  fullName: "Dr. Saurabh Dang, MD, MBA",
  credentials: "MD, MBA",
  title: "Interventional Pain Management Specialist",
  certifications: [
    "Double Board-Certified: Pain Medicine & Anesthesiology",
    "Fellowship-Trained in Interventional Pain Management",
    "MD + MBA: Clinical expertise meets healthcare leadership",
  ],
  bio: "Dr. Saurabh Dang is a double board-certified interventional pain management specialist serving patients throughout Central and Northern New Jersey. With advanced training in minimally invasive pain procedures and an MBA in healthcare management, Dr. Dang combines clinical expertise with a patient-centered approach to help patients across Bergen, Passaic, and Middlesex counties find lasting relief from chronic pain conditions.",
  philosophy: "My goal is not just to manage your pain -- it is to help you return to the life you want to live. Every patient who walks into our Englewood office has a story, and understanding that story is the first step toward effective treatment.",
  photo: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/dr-dang-photo-new_4634b8cd.webp",
} as const;

// ─── Images ──────────────────────────────────────────────────────────────────
export const IMAGES = {
  heroMain: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/hp-hero-main-Kd9MRK9pbuZ6Do9dn8F82o.webp",
  heroAbout: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/hp-about-hero-593mCBrpaWFa3AZUHMpAzv.webp",
  heroServices: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/hp-services-hero-4M6ExC8bbqgTYDkaqeMZeC.webp",
  bergenCounty: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/hp-bergen-county-5xs24RTYDCXUrkUjGxQNHW.webp",
  heroContact: "https://d2xsxph8kpxj0f.cloudfront.net/109887639/N7rydm236tJ9HehotJBRRP/hp-contact-hero-ixoyG7k3TwVpRPdeRJHHaf.webp",
} as const;

// ─── Locations ───────────────────────────────────────────────────────────────
export interface Location {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  county: string;
  phone: string;
  hours: string;
  isPrimary: boolean;
  lat: number;
  lng: number;
  slug: string;
  communities: string[];
}

export const LOCATIONS: Location[] = [
  {
    name: "Englewood Office",
    address: "25 Rockwood Place, Suite 335",
    city: "Englewood",
    state: "NJ",
    zip: "07631",
    county: "Bergen County",
    phone: "(201) 605-9000",
    hours: "Monday-Friday 9:00 AM - 5:00 PM",
    isPrimary: true,
    lat: 40.891197,
    lng: -73.972515,
    slug: "englewood-nj",
    communities: ["Englewood Cliffs", "Teaneck", "Tenafly", "Leonia", "Bergenfield", "Fort Lee", "Hackensack"],
  },
  {
    name: "Woodland Park Office",
    address: "1225 McBride Ave, Suite 111",
    city: "Woodland Park",
    state: "NJ",
    zip: "07424",
    county: "Passaic County",
    phone: "(201) 605-9000",
    hours: "By appointment",
    isPrimary: false,
    lat: 40.8887,
    lng: -74.1946,
    slug: "woodland-park-nj",
    communities: ["Clifton", "Little Falls", "Totowa", "Wayne", "Paterson"],
  },
  {
    name: "Edison Office",
    address: "10 Parsonage Rd, Suite 102",
    city: "Edison",
    state: "NJ",
    zip: "08837",
    county: "Middlesex County",
    phone: "(201) 605-9000",
    hours: "By appointment",
    isPrimary: false,
    lat: 40.5187,
    lng: -74.3488,
    slug: "edison-nj",
    communities: ["New Brunswick", "Metuchen", "Woodbridge", "Piscataway", "South Plainfield"],
  },
];

// ─── Services ────────────────────────────────────────────────────────────────
export interface Service {
  name: string;
  slug: string;
  category: "conditions" | "treatments" | "vascular";
  description: string;
}

export const SERVICES: Service[] = [
  { name: "Back Pain", slug: "back-pain-englewood-nj", category: "conditions", description: "Comprehensive back pain treatment including epidural injections, nerve blocks, and advanced therapies." },
  { name: "Neck Pain", slug: "neck-pain-englewood-nj", category: "conditions", description: "Expert neck pain diagnosis and treatment for cervical spine conditions." },
  { name: "Chronic Pain", slug: "chronic-pain-englewood-nj", category: "conditions", description: "Personalized chronic pain management plans for lasting relief." },
  { name: "Sciatica", slug: "sciatica-treatment-englewood-nj", category: "conditions", description: "Targeted sciatica treatment to relieve sciatic nerve pain." },
  { name: "Pinched Nerve", slug: "pinched-nerve-treatment-englewood-nj", category: "conditions", description: "Advanced treatment for compressed and pinched nerves." },
  { name: "Herniated Disc", slug: "herniated-disc-treatment-englewood-nj", category: "conditions", description: "Minimally invasive herniated disc treatment options." },
  { name: "Degenerative Disc Disease", slug: "degenerative-disc-englewood-nj", category: "conditions", description: "Treatment for degenerative disc conditions and spinal deterioration." },
  { name: "Hip Pain", slug: "hip-pain-treatment-englewood-nj", category: "conditions", description: "Interventional hip pain treatment for improved mobility." },
  { name: "Knee Pain", slug: "knee-pain-treatment-englewood-nj", category: "conditions", description: "Expert knee pain diagnosis and targeted treatment." },
  { name: "Knee Pain After Surgery", slug: "knee-pain-after-surgery-englewood-nj", category: "conditions", description: "Post-surgical knee pain treatment and interventional pain management." },
  { name: "Osteoarthritis", slug: "osteoarthritis-treatment-englewood-nj", category: "conditions", description: "Advanced osteoarthritis treatment to reduce joint pain." },
  { name: "Rheumatoid Arthritis", slug: "rheumatoid-arthritis-englewood-nj", category: "conditions", description: "Comprehensive rheumatoid arthritis pain management." },
  { name: "Gout", slug: "gout-treatment-englewood-nj", category: "conditions", description: "Effective gout treatment and pain management." },
  { name: "Pelvic Pain", slug: "pelvic-pain-treatment-englewood-nj", category: "conditions", description: "Specialized pelvic pain diagnosis and treatment." },
  { name: "Headaches & Migraines", slug: "headache-migraine-treatment-englewood-nj", category: "conditions", description: "Treatment for chronic headaches and migraines including Botox therapy." },
  { name: "Sports Injuries", slug: "sports-injury-treatment-englewood-nj", category: "conditions", description: "Sports injury treatment to get you back in the game." },
  { name: "Car Accident Injuries", slug: "car-accident-injury-treatment-englewood-nj", category: "conditions", description: "Auto accident injury treatment with PIP insurance accepted." },
  { name: "Epidural Injections", slug: "epidural-injections-englewood-nj", category: "treatments", description: "Image-guided epidural steroid injections for spinal pain relief." },
  { name: "Nerve Block Injections", slug: "nerve-block-injections-englewood-nj", category: "treatments", description: "Targeted nerve block injections to interrupt pain signals." },
  { name: "Spinal Cord Stimulation", slug: "spinal-cord-stimulation-englewood-nj", category: "treatments", description: "Advanced spinal cord stimulation for chronic pain management." },
  { name: "Intrathecal Pump Therapy", slug: "intrathecal-pump-therapy-englewood-nj", category: "treatments", description: "Intrathecal drug delivery systems for severe chronic pain." },
  { name: "Botox for Headaches", slug: "botox-headaches-englewood-nj", category: "treatments", description: "FDA-approved Botox treatment for chronic migraines." },
  { name: "Varicose Vein Treatment", slug: "varicose-vein-treatment-englewood-nj", category: "vascular", description: "Minimally invasive varicose vein treatment options." },
  { name: "Chronic Venous Insufficiency", slug: "chronic-venous-insufficiency-englewood-nj", category: "vascular", description: "Comprehensive treatment for chronic venous insufficiency." },
];

// ─── Insurance ───────────────────────────────────────────────────────────────
export const INSURANCE_CARRIERS = [
  "Horizon Blue Cross Blue Shield of NJ",
  "Aetna",
  "UnitedHealthcare",
  "Cigna",
  "AmeriHealth NJ",
  "Medicare",
  "NJ Medicaid / Horizon NJ Health",
  "NJ Workers' Compensation",
  "Auto PIP (Personal Injury Protection)",
] as const;

// ─── Drive Times ─────────────────────────────────────────────────────────────
export const DRIVE_TIMES = [
  { town: "Englewood Cliffs", time: "5 min", distance: "2-3 mi", route: "Palisade Ave south" },
  { town: "Teaneck", time: "7 min", distance: "4 mi", route: "Cedar Lane east" },
  { town: "Tenafly", time: "8 min", distance: "2 mi", route: "County Road south" },
  { town: "Leonia", time: "8 min", distance: "3 mi", route: "Grand Ave / Broad Ave north" },
  { town: "Bergenfield", time: "9 min", distance: "4 mi", route: "Washington Ave south" },
  { town: "Fort Lee", time: "11 min", distance: "3-4 mi", route: "Palisade Ave / Lemoine Ave" },
  { town: "Hackensack", time: "13 min", distance: "6 mi", route: "Route 4 east" },
] as const;

// ─── Testimonials ────────────────────────────────────────────────────────────
export interface Testimonial {
  name: string;
  town: string;
  condition: string;
  driveTime: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Maria T.",
    town: "Teaneck",
    condition: "Chronic back pain",
    driveTime: "7 min",
    quote: "After years of back pain from my daily commute to Manhattan, Dr. Dang's treatment plan finally gave me relief. I can sit through my NJ Transit ride without pain for the first time in years.",
  },
  {
    name: "Robert K.",
    town: "Fort Lee",
    condition: "Sciatica",
    driveTime: "11 min",
    quote: "The sciatica was so bad I couldn't walk to the George Washington Bridge bus stop. Dr. Dang's epidural injection had me back on my feet within a week.",
  },
  {
    name: "Susan M.",
    town: "Bergenfield",
    condition: "Knee pain",
    driveTime: "9 min",
    quote: "I was ready to give up golf because of my knee pain. Dr. Dang's treatment got me back on the course at my local club in Northern New Jersey.",
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQ: FAQItem[] = [
  {
    question: "What conditions does Hudson Pain and Spine treat in Englewood?",
    answer: "We treat back pain, neck pain, sciatica, herniated discs, chronic pain, headaches/migraines, sports injuries, car accident injuries, and more at our Englewood office.",
  },
  {
    question: "Does Dr. Dang accept Horizon Blue Cross Blue Shield?",
    answer: "Yes. Hudson Pain and Spine accepts Horizon BCBS, Aetna, UnitedHealthcare, Cigna, Medicare, NJ Workers' Comp, and Auto PIP insurance.",
  },
  {
    question: "How long does it take to get to Hudson Pain and Spine from Teaneck?",
    answer: "Our Englewood office is approximately 7 minutes from Teaneck via Cedar Lane and Palisade Avenue, with free on-site parking.",
  },
  {
    question: "Do I need a referral to see Dr. Dang?",
    answer: "It depends on your insurance plan. Horizon BCBS PPO plans typically do not require a referral. HMO plans usually do. Call (201) 605-9000 and we will verify your benefits.",
  },
  {
    question: "What treatments are available for sciatica at your Englewood office?",
    answer: "Dr. Dang offers epidural steroid injections, selective nerve root blocks, physical therapy coordination, and spinal cord stimulation for sciatica at our Englewood location.",
  },
  {
    question: "Is Hudson Pain and Spine accepting new patients in New Jersey?",
    answer: "Yes, we are currently accepting new patients at all three locations -- Englewood (Bergen County), Woodland Park (Passaic County), and Edison (Middlesex County). Call (201) 605-9000 to schedule.",
  },
];

// ─── New Jersey Pain Angles ─────────────────────────────────────────────────
export const NJ_PAIN_ANGLES = [
  {
    title: "The Commuter's Burden",
    icon: "bus",
    description: "Central and Northern New Jersey residents average 33+ minute commutes. NJ Transit buses to Manhattan, George Washington Bridge traffic, and prolonged sitting create chronic back and neck pain.",
  },
  {
    title: "Winter Weather Impact",
    icon: "snowflake",
    description: "Cold and damp New Jersey winters aggravate joints and muscles. Snow shoveling causes acute back injuries, while barometric pressure changes intensify chronic pain.",
  },
  {
    title: "Active Lifestyle Injuries",
    icon: "activity",
    description: "From hiking at Flat Rock Brook Nature Center to golf at local courses and sports at MacKay Park, active lifestyles across Northern and Central NJ lead to sports injuries and joint pain.",
  },
  {
    title: "Desk Work Strain",
    icon: "monitor",
    description: "Northern New Jersey's professional workforce -- NYC office commuters and remote workers alike -- develops neck pain, back pain, and repetitive strain from prolonged desk work.",
  },
] as const;

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
] as const;

// ─── Blog Posts ──────────────────────────────────────────────────────────────
export interface BlogPostData {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  author: string;
  category: string;
  readTime: string;
  serviceLink: string;
  content: string;
}

export const BLOG_POSTS: BlogPostData[] = [
  {
    slug: "spinal-cord-stimulator-nj",
    title: "What Is a Spinal Cord Stimulator and How Does It Work?",
    description: "Learn how a spinal cord stimulator in NJ can help manage chronic pain. Dr. Saurabh Dang at Hudson Pain and Spine explains this advanced treatment.",
    publishedDate: "2026-03-18",
    author: "Dr. Saurabh Dang",
    readTime: "4 min read",
    category: "Treatment Deep-Dives",
    serviceLink: "/services/spinal-cord-stimulation-englewood-nj",
    content: `Living with chronic pain can feel like a constant battle, turning everyday activities into monumental challenges. For many in New Jersey, from the bustling streets of Englewood to the quiet suburbs of Middlesex County, finding lasting relief from persistent back, leg, or arm pain can be a frustrating journey. If you've tried conservative treatments like physical therapy, medication, and injections without success, it might be time to explore a more advanced solution. For many patients, a **spinal cord stimulator in NJ** offers a new chapter in their fight against chronic pain.

## What Is a Spinal Cord Stimulator?

A spinal cord stimulator (SCS) is a small, implanted device that works to interrupt pain signals before they can reach the brain. The system consists of three main parts:

- **A small generator:** Implanted under the skin, usually in the buttock or abdominal area.
- **Thin wires called leads:** Carefully placed in the epidural space near your spinal cord.
- **A handheld remote control:** Allows you and Dr. Dang to control the stimulation.

## How Does It Work?

The device sends tiny, mild electrical impulses through the leads to the nerves along the spinal cord. These impulses essentially 'scramble' the pain signals traveling to your brain. This treatment can be effective for:

- **Failed Back Surgery Syndrome (FBSS)**
- **Complex Regional Pain Syndrome (CRPS)**
- **Arachnoiditis**
- **Neuropathy**

## The Trial Period

One of the most significant advantages is the ability to try it before you commit. During the trial, temporary leads are placed in the epidural space, connected to an external generator. You'll go home with the system for several days to a week. If you experience a 50% or more reduction in pain, you can move forward with the permanent implant.

## Take Control of Your Chronic Pain

If you're tired of letting chronic pain control your life, call Hudson Pain and Spine at **(201) 605-9000** to schedule a consultation with Dr. Dang.

*Results may vary. Consult with Dr. Dang to determine if this treatment is right for you.*`,
  },
  {
    slug: "epidural-steroid-injection-near-me",
    title: "Epidural Steroid Injections: What to Expect Before, During, and After",
    description: "Searching for an 'epidural steroid injection near me'? Learn what to expect before, during, and after this common back pain treatment in New Jersey.",
    publishedDate: "2026-03-15",
    author: "Dr. Saurabh Dang",
    readTime: "4 min read",
    category: "Treatment Deep-Dives",
    serviceLink: "/services/epidural-injections-englewood-nj",
    content: `Living with chronic back or neck pain can be a frustrating journey. If you've been searching for an "epidural steroid injection near me," you've come to the right place.

## What is an Epidural Steroid Injection?

An epidural steroid injection is a minimally invasive treatment that delivers powerful anti-inflammatory medication directly to the source of your pain in the epidural space. This treatment can help:

- **Herniated or bulging discs**
- **Spinal stenosis**
- **Sciatica**
- **Degenerative disc disease**

## Before Your Treatment

Dr. Dang will review your medical history, perform a physical examination, and may order imaging studies like an MRI to pinpoint the exact source of your pain.

## During Your Treatment

The treatment typically lasts only 15-30 minutes. Using advanced imaging guidance, Dr. Dang carefully guides a thin needle into the epidural space and injects the steroid medication.

## After Your Treatment

Many patients experience significant pain relief within a few days, with effects lasting months.

Call Hudson Pain and Spine at **(201) 605-9000** to book your appointment.

*Results may vary. Consult with Dr. Dang to determine if this treatment is right for you.*`,
  },
  {
    slug: "herniated-disc-vs-bulging-disc-nj",
    title: "Herniated Disc vs. Bulging Disc: Understanding the Difference",
    description: "Struggling with back pain in NJ? Learn the difference between a herniated disc and a bulging disc and discover your treatment options.",
    publishedDate: "2026-03-12",
    author: "Dr. Saurabh Dang",
    readTime: "5 min read",
    category: "Conditions & Education",
    serviceLink: "/services/herniated-disc-treatment-englewood-nj",
    content: `Back pain is a common complaint. Two of the most frequent diagnoses are herniated discs and bulging discs.

## What's the Difference?

### Bulging Discs
A bulging disc occurs when the disc flattens and protrudes outward. The entire disc is affected, but the outer layer remains intact.

### Herniated Discs
A herniated disc happens when a crack in the tough outer layer allows some of the soft inner gel to leak out. The leaked material can press on nearby nerves.

## Symptoms

- **Pain:** Sharp and shooting with herniated disc; dull and achy with bulging disc
- **Numbness or Tingling:** "Pins and needles" sensation in your legs or feet
- **Weakness:** Difficulty lifting your foot or standing on your toes

## Treatment Options

- **Epidural Steroid Injections**
- **Physical Therapy**
- **Medication**

Call Hudson Pain and Spine at **(201) 605-9000** to schedule a consultation.

*Results may vary. Consult with Dr. Dang to determine if this treatment is right for you.*`,
  },
  {
    slug: "osteoarthritis-treatment-options-nj",
    title: "Living with Osteoarthritis: How Interventional Pain Management Can Help",
    description: "Struggling with osteoarthritis pain in NJ? Learn how interventional pain management can offer lasting relief.",
    publishedDate: "2026-03-09",
    author: "Dr. Saurabh Dang",
    readTime: "5 min read",
    category: "Conditions & Education",
    serviceLink: "/services/osteoarthritis-treatment-englewood-nj",
    content: `Living with osteoarthritis (OA) can be a daily struggle, with chronic joint pain impacting everything from your morning walk to enjoying time with family.

## Understanding Your Options

While traditional approaches like OTC pain relievers and physical therapy can be beneficial, interventional pain management offers a more targeted approach.

### Benefits of Interventional Pain Management

- **Minimally Invasive:** Less pain, less scarring, and quicker recovery
- **Targeted Relief:** More effective than oral medications
- **Reduced Reliance on Medication**
- **Improved Function and Quality of Life**

### Genicular Nerve Block

One of the most effective treatments for chronic knee pain caused by osteoarthritis. This involves blocking the nerves that send pain signals from the knee to the brain.

Call Hudson Pain and Spine at **(201) 605-9000** to schedule a consultation.

*Results may vary. Consult with Dr. Dang to determine if this treatment is right for you.*`,
  },
];

// ─── Extended Testimonials ───────────────────────────────────────────────────
export const ALL_TESTIMONIALS: Testimonial[] = [
  ...TESTIMONIALS,
  {
    name: "James P.",
    town: "Hackensack",
    condition: "Neck pain",
    driveTime: "13 min",
    quote: "Years of desk work left me with debilitating neck pain. Dr. Dang's nerve block gave me my life back.",
  },
  {
    name: "Linda R.",
    town: "Tenafly",
    condition: "Herniated disc",
    driveTime: "8 min",
    quote: "I was terrified of surgery. Dr. Dang explained minimally invasive options I didn't know existed. The epidural injection worked wonders.",
  },
  {
    name: "Anthony G.",
    town: "Englewood Cliffs",
    condition: "Sports injury",
    driveTime: "5 min",
    quote: "Tore my rotator cuff playing tennis. Dr. Dang had me back on the court in weeks, not months.",
  },
  {
    name: "Patricia D.",
    town: "Leonia",
    condition: "Chronic migraines",
    driveTime: "8 min",
    quote: "Botox for my migraines was a game-changer. I went from 15 migraine days a month to maybe 2.",
  },
  {
    name: "Michael S.",
    town: "Fort Lee",
    condition: "Back pain from car accident",
    driveTime: "11 min",
    quote: "After my accident on the GWB, I couldn't work. Dr. Dang's team handled my PIP insurance and got me the treatment I needed.",
  },
  {
    name: "Dorothy L.",
    town: "Bergenfield",
    condition: "Osteoarthritis",
    driveTime: "9 min",
    quote: "At 72, I thought knee pain was just something I had to accept. Dr. Dang showed me otherwise.",
  },
];

// ─── Success Stories ─────────────────────────────────────────────────────────
export interface SuccessStory {
  name: string;
  age: number;
  town: string;
  condition: string;
  treatment: string;
  story: string;
  outcome: string;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    name: "Maria T.",
    age: 45,
    town: "Teaneck",
    condition: "Chronic Lower Back Pain",
    treatment: "Epidural Steroid Injection + Physical Therapy",
    story: "Maria had been living with chronic lower back pain for over 5 years, largely due to her daily NJ Transit commute to Manhattan. The prolonged sitting and stress of the commute had taken a toll on her lumbar spine.",
    outcome: "After a series of epidural injections and a coordinated physical therapy program, Maria reported an 80% reduction in pain. She can now sit through her entire commute comfortably.",
  },
  {
    name: "Robert K.",
    age: 58,
    town: "Fort Lee",
    condition: "Severe Sciatica",
    treatment: "Selective Nerve Root Block",
    story: "Robert's sciatica was so severe that walking to the GWB bus stop -- a 5-minute walk from his home -- had become impossible. The pain radiated from his lower back down his left leg.",
    outcome: "A targeted nerve root block provided significant relief within days. Robert is now walking without assistance and has returned to his daily routine.",
  },
  {
    name: "Susan M.",
    age: 62,
    town: "Bergenfield",
    condition: "Knee Osteoarthritis",
    treatment: "Genicular Nerve Block + Radiofrequency Ablation",
    story: "Susan loved golf but had to give it up due to severe knee pain from osteoarthritis. She had tried cortisone injections and physical therapy with limited success.",
    outcome: "After a genicular nerve block confirmed the pain source, radiofrequency ablation provided 9+ months of significant relief. Susan is back on the golf course.",
  },
];

// ─── Extended FAQ ────────────────────────────────────────────────────────────
export const ALL_FAQ: FAQItem[] = [
  ...HOMEPAGE_FAQ,
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring your insurance card, a photo ID, a list of current medications, and any recent imaging results (MRI, X-ray, CT scan) if available. Arriving 15 minutes early for paperwork is recommended.",
  },
  {
    question: "How do I prepare for an epidural injection?",
    answer: "Dr. Dang will provide specific instructions based on your health history. Generally, you should avoid blood thinners for a few days before, arrange for someone to drive you home, and wear comfortable clothing.",
  },
  {
    question: "Does Hudson Pain and Spine accept workers' compensation?",
    answer: "Yes, we accept NJ Workers' Compensation insurance. Our team is experienced in managing work-related injury claims and can coordinate with your employer's insurance carrier.",
  },
  {
    question: "How long do pain management treatments take?",
    answer: "Most interventional procedures take 15-30 minutes. You may be at our office for 1-2 hours total including preparation and post-procedure monitoring.",
  },
  {
    question: "What are the side effects of epidural steroid injections?",
    answer: "Common side effects are mild and temporary: slight increase in pain for 1-2 days, flushing, and mild headache. Serious complications are rare. Dr. Dang will discuss all risks during your consultation.",
  },
  {
    question: "Can I drive after a pain management procedure?",
    answer: "We recommend having someone drive you home after most interventional procedures. You can typically resume driving the next day, depending on the specific treatment performed.",
  },
  {
    question: "Does Hudson Pain and Spine treat auto accident injuries?",
    answer: "Yes, we accept Auto PIP (Personal Injury Protection) insurance and specialize in treating car accident injuries including whiplash, back pain, and other trauma-related conditions.",
  },
  {
    question: "What is the difference between a pain management doctor and a regular doctor?",
    answer: "Pain management specialists like Dr. Dang have additional fellowship training in diagnosing and treating pain conditions. They use interventional techniques -- like injections and nerve blocks -- that general practitioners don't typically perform.",
  },
];
