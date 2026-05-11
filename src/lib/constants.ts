import {
  Dumbbell,
  Zap,
  Heart,
  Target,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Equipment", href: "#equipment" },
  { label: "Plans", href: "#pricing" },
  { label: "Trainers", href: "#trainers" },
  { label: "Results", href: "#transformations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Timings", href: "#timings" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 8, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Transformations" },
  { value: 10, suffix: "+", label: "Expert Trainers" },
  { value: 4.5, suffix: "★", label: "Google Rating" },
];

export const EQUIPMENT_CATEGORIES = [
  {
    title: "Strength Training",
    description: "Power racks, Olympic barbells, plate-loaded machines, dumbbells up to 50kg",
    icon: Dumbbell,
    features: ["Power Racks", "Smith Machine", "Cable Crossover", "Leg Press"],
  },
  {
    title: "CrossFit Zone",
    description: "Battle ropes, tractor tires, sledgehammers, pull-up rigs, kettlebells",
    icon: Zap,
    features: ["Battle Ropes", "Tire Flips", "Kettlebells", "Box Jumps"],
  },
  {
    title: "Cardio Floor",
    description: "Commercial treadmills, ellipticals, spin bikes, rowing machines",
    icon: Heart,
    features: ["Treadmills", "Ellipticals", "Spin Bikes", "Rowing Machines"],
  },
  {
    title: "Functional Training",
    description: "TRX suspension, resistance bands, medicine balls, agility ladders",
    icon: Target,
    features: ["TRX System", "Resistance Bands", "Medicine Balls", "Agility Tools"],
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Starter",
    duration: "3 Months",
    price: 5000,
    pricePerMonth: 1667,
    features: [
      "Full gym access",
      "Locker facility",
      "Basic workout plan",
      "Group sessions",
    ],
    popular: false,
  },
  {
    name: "Warrior",
    duration: "6 Months",
    price: 7000,
    pricePerMonth: 1167,
    features: [
      "Full gym access",
      "Locker facility",
      "Customized workout plan",
      "Diet consultation",
      "Group sessions",
      "Body composition analysis",
    ],
    popular: true,
  },
  {
    name: "Spartan Elite",
    duration: "12 Months",
    price: 8900,
    pricePerMonth: 742,
    features: [
      "Full gym access",
      "Premium locker",
      "Personal workout plan",
      "Monthly diet planning",
      "All group sessions",
      "Body composition tracking",
      "Priority trainer access",
      "Guest passes (2/month)",
    ],
    popular: false,
  },
];

export const TRAINERS = [
  {
    name: "Coach Vikram",
    specialization: "Strength & Conditioning",
    certifications: ["K11 Certified", "CrossFit L1"],
    experience: "6+ years",
    bio: "Specialist in powerlifting and functional strength. Helped 200+ members achieve their body transformation goals.",
  },
  {
    name: "Coach Priya",
    specialization: "Weight Loss & Toning",
    certifications: ["K11 Certified", "ACE CPT"],
    experience: "4+ years",
    bio: "Expert in fat loss programming and body recomposition. Passionate about helping women build confidence through fitness.",
  },
  {
    name: "Coach Rohit",
    specialization: "CrossFit & HIIT",
    certifications: ["K11 Certified", "CrossFit L2"],
    experience: "5+ years",
    bio: "High-intensity training specialist. Designs challenging group workouts that push your limits and deliver results.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Aditya Sharma",
    text: "Lost 18kg in 6 months! The trainers at Spartans are incredibly knowledgeable and supportive. Best gym in Dombivli, hands down.",
    rating: 5,
    transformation: "Lost 18kg",
  },
  {
    name: "Sneha Patil",
    text: "As a woman, I was nervous about joining a hardcore gym. But Spartans is truly unisex — the environment is motivating and the trainers are respectful and skilled.",
    rating: 5,
    transformation: "Gained confidence",
  },
  {
    name: "Rajesh Gupta",
    text: "The CrossFit zone is unmatched in this area. Battle ropes, tire flips — it's like training for war. My strength has doubled in 8 months.",
    rating: 5,
    transformation: "2x Strength",
  },
  {
    name: "Pooja Deshmukh",
    text: "The personal training program changed my life. Coach Priya designed a plan that fit my schedule perfectly. Down 12kg and feeling amazing!",
    rating: 5,
    transformation: "Lost 12kg",
  },
];

export const GYM_TIMINGS = {
  weekdays: {
    label: "Monday – Saturday",
    slots: [
      { name: "Morning", time: "5:30 AM – 11:00 AM" },
      { name: "Evening", time: "4:00 PM – 10:00 PM" },
    ],
  },
  sunday: {
    label: "Sunday",
    slots: [
      { name: "Morning", time: "7:00 AM – 11:00 AM" },
    ],
  },
};

export const FAQ_ITEMS = [
  {
    question: "What are the gym timings?",
    answer:
      "We're open Monday to Saturday from 5:30 AM to 11:00 AM and 4:00 PM to 10:00 PM. Sundays we operate from 7:00 AM to 11:00 AM.",
  },
  {
    question: "Do you offer personal training?",
    answer:
      "Yes! We have K11-certified personal trainers who create customized workout and diet plans tailored to your specific goals — whether it's weight loss, muscle gain, or general fitness.",
  },
  {
    question: "Is this gym suitable for beginners?",
    answer:
      "Absolutely! Our trainers work with all fitness levels from complete beginners to advanced athletes. You'll receive proper guidance on form, technique, and programming from day one.",
  },
  {
    question: "Do you have facilities for women?",
    answer:
      "Yes, Spartans is a fully unisex gym with a welcoming environment for all genders. We have dedicated female trainers and separate changing facilities.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, UPI (Google Pay, PhonePe, Paytm), debit/credit cards, and bank transfers. EMI options are available for annual memberships.",
  },
  {
    question: "Can I get a trial session before joining?",
    answer:
      "Yes! We offer a complimentary trial session so you can experience our facility, equipment, and training style before committing to a membership.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes, there is parking available near the gym. We're located on the 1st Floor of Shiv Krupa Building, near Dominos Pizza, Ramnagar, Dombivli East.",
  },
];

export const CONTACT_INFO = {
  phone: "+91 9594321999",
  whatsapp: "919594321999",
  email: "spartansgym.dombivli@gmail.com",
  address:
    "1st Floor, Shiv Krupa CHS, Shiv Mandir Road, Ramnagar, Dombivli East, Maharashtra 421201",
  landmark: "Near Dominos Pizza",
  instagram: "https://www.instagram.com/spartans.g/",
  googleMaps:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.0!2d73.09!3d19.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSpartans+Hardcore+Fitness+Gym!5e0!3m2!1sen!2sin!4v1",
};
