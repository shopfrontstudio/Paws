import { asset } from "../lib/asset";

export const business = {
  name: "Paws B Present",
  tagline: "Calm, confident, reliable dogs — built on patience, skill, and understanding.",
  location: "Maryborough & Central Victoria, Australia",
  phone: "0400 000 000",
  email: "hello@pawsbpresent.com.au",
  hours: "Mon–Sat, 8am–5pm",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
};

export const services = [
  {
    slug: "private-training",
    icon: "paw",
    image: asset("images/dogs/agility-cattle-dog.jpg"),
    title: "Private Training Sessions",
    short: "One-on-one, in-home training built around your dog and your household.",
    description:
      "Every dog learns differently — so every plan starts with your home, your routine, and your goals. In-home sessions cut out the distraction of a classroom and build real-world obedience where it actually matters: your lounge room, your street, your car boot.",
    includes: [
      "In-home assessment of your dog's behaviour and environment",
      "A tailored training plan with clear, achievable milestones",
      "Lead work, recall, impulse control and everyday obedience",
      "Take-home guidance so training continues between visits",
    ],
    idealFor: "Any age or breed, from first obedience basics to polishing an already-good dog.",
  },
  {
    slug: "puppy-training",
    icon: "bone",
    image: asset("images/dogs/puppy-cavalier-armchair.jpg"),
    title: "Puppy Training",
    short: "Guidance from the day your puppy comes home through to confident adulthood.",
    description:
      "The first twelve months set the tone for the rest of your dog's life. This program walks you through socialisation, toilet training, crate training, biting and chewing, and foundation obedience — with a former veterinary nurse's eye on health and development along the way.",
    includes: [
      "Socialisation and confidence-building during key developmental windows",
      "Toilet training, crate training and settling routines",
      "Bite inhibition, chewing and jumping management",
      "Foundation obedience: sit, drop, recall, loose-lead walking",
    ],
    idealFor: "Puppies from 8 weeks old, and adolescent dogs still building good habits.",
  },
  {
    slug: "behaviour-consultations",
    icon: "heart",
    image: asset("images/dogs/agility-collie-leap.jpg"),
    title: "Behaviour Consultations",
    short: "Customised support for reactivity, anxiety, and other behavioural challenges.",
    description:
      "For dogs whose behaviour needs more than a standard obedience refresh — reactivity, separation anxiety, fear, resource guarding, or multi-dog household friction. Consultations dig into the why behind the behaviour and build a fair, structured plan to work through it.",
    includes: [
      "In-depth behavioural assessment and history review",
      "A written, step-by-step modification plan",
      "Ongoing support and plan adjustments as your dog progresses",
      "Practical management strategies for day-to-day peace of mind",
    ],
    idealFor: "Dogs showing reactivity, anxiety, fear, or other behaviours you're not sure how to handle alone.",
  },
];

export const credentials = [
  {
    title: "Former Equine Veterinary Nurse",
    detail: "Years of hands-on animal health experience that shapes a whole-dog approach to training.",
  },
  {
    title: "Registered Cavalier King Charles Spaniel Breeder",
    detail: "First-hand experience raising puppies from birth through their earliest, most formative weeks.",
  },
  {
    title: "Certified — National Dog Trainers Federation",
    detail: "Formal certification in evidence-based, structured training methodology.",
  },
  {
    title: "Member — Professional Dog Trainers Association of Australia",
    detail: "Held to an industry code of conduct and ongoing professional development.",
  },
  {
    title: "NADAC Agility Competitor",
    detail: "Active competition experience that keeps skills sharp and training genuinely dog-driven.",
  },
];

export const values = [
  {
    title: "Patience",
    detail: "Every dog progresses at their own pace. Training plans flex around your dog, not a rigid schedule.",
  },
  {
    title: "Skill",
    detail: "Certified, evidence-based methods drawn from real veterinary and competition experience.",
  },
  {
    title: "Understanding",
    detail: "Reading a dog's body language and motivation first, so training is kind, fair, and effective.",
  },
];

export const process = [
  {
    step: "01",
    title: "Get in touch",
    detail: "Send an enquiry with a bit about your dog and what you're hoping to work on.",
  },
  {
    step: "02",
    title: "Meet & assess",
    detail: "An in-home visit to meet your dog, observe behaviour, and understand your goals.",
  },
  {
    step: "03",
    title: "Personalised plan",
    detail: "A clear, written training plan built around your dog, your home, and your household.",
  },
  {
    step: "04",
    title: "Ongoing support",
    detail: "Regular sessions and check-ins to track progress and adjust the plan as your dog grows.",
  },
];

export const testimonials = [
  {
    name: "Megan T.",
    location: "Maryborough",
    quote:
      "Our cavoodle puppy went from chaos on a lead to walking beautifully in three sessions. Sharon reads dogs better than anyone we've met.",
  },
  {
    name: "Daniel R.",
    location: "Castlemaine",
    quote:
      "We'd tried two other trainers for our reactive rescue with no luck. The behaviour plan here was the first thing that actually worked — patient, structured, and genuinely kind to our dog.",
  },
  {
    name: "Priya & Sam",
    location: "Bendigo",
    quote:
      "In-home training made all the difference. Training in the actual spot where the problem happens instead of a classroom across town just made sense.",
  },
  {
    name: "Louise M.",
    location: "Maryborough",
    quote:
      "Sharon's vet nursing background really shows — she picked up on a health issue affecting our dog's behaviour that we'd completely missed.",
  },
];

export const faqs = [
  {
    q: "Do you travel to me, or do I come to you?",
    a: "Private training and puppy sessions are held in your home, since that's where the behaviours you want to change actually happen. Behaviour consultations can be in-home or, where appropriate, in a neutral outdoor location.",
  },
  {
    q: "How many sessions will my dog need?",
    a: "It depends entirely on the goal and the dog. Basic obedience often shows real progress within 3–4 sessions, while behaviour work is typically an ongoing program with regular check-ins. You'll get an honest estimate after the initial assessment, not a one-size-fits-all package.",
  },
  {
    q: "What ages and breeds do you work with?",
    a: "All breeds, all sizes, from 8-week-old puppies through to senior dogs. Methods are adapted to each dog's age, temperament, and physical ability.",
  },
  {
    q: "My dog is reactive or fearful — can you still help?",
    a: "Yes — behaviour consultations are built specifically for reactivity, fear, anxiety, and resource guarding. These cases get a full written plan and closer, ongoing support rather than a single quick fix.",
  },
  {
    q: "Do you run group puppy classes?",
    a: "The current focus is one-on-one, in-home training so every plan can be fully tailored. Get in touch if you're after group classes and I can point you in the right direction.",
  },
];
