
import { CheckInModel } from './types';

export const CHECKIN_MODELS: CheckInModel[] = [
  {
    id: 'care',
    acronym: 'C.A.R.E.',
    title: 'Simple & Warm',
    emoji: '❤️',
    color: 'bg-pink-100 text-pink-700',
    buttonColor: 'bg-pink-500 hover:bg-pink-600 shadow-pink-200',
    description: 'Best for weekly 15-minute check-ins.',
    steps: [
      { letter: 'C', word: 'Connect', emoji: '🤝', question: 'How are we emotionally this week?' },
      { letter: 'A', word: 'Appreciate', emoji: '🌟', question: 'What is one thing I appreciated about you?' },
      { letter: 'R', word: 'Repair', emoji: '🩹', question: 'Is there anything that hurt or needs clearing up?' },
      { letter: 'E', word: 'Encourage', emoji: '🌻', question: 'How can I support you this week?' }
    ]
  },
  {
    id: 'love',
    acronym: 'L.O.V.E.',
    title: 'Very Easy to Remember',
    emoji: '💛',
    color: 'bg-rose-100 text-rose-700',
    buttonColor: 'bg-rose-500 hover:bg-rose-600 shadow-rose-200',
    description: 'Gentle and non-intimidating. Great for couples.',
    steps: [
      { letter: 'L', word: 'Listen', emoji: '👂', question: 'What’s on your heart right now?' },
      { letter: 'O', word: 'Observe', emoji: '👁️', question: 'How are you feeling — really?' },
      { letter: 'V', word: 'Value', emoji: '💎', question: 'What made you feel valued (or not valued) this week?' },
      { letter: 'E', word: 'Engage', emoji: '🗓️', question: 'What can we intentionally do together this week?' }
    ]
  },
  {
    id: 'alive',
    acronym: 'A.L.I.V.E.',
    title: 'Deeper Growth Model',
    emoji: '🔥',
    color: 'bg-fuchsia-100 text-fuchsia-700',
    buttonColor: 'bg-fuchsia-500 hover:bg-fuchsia-600 shadow-fuchsia-200',
    description: 'Best for monthly deeper conversations.',
    recommended: 'Monthly',
    steps: [
      { letter: 'A', word: 'Appreciation', emoji: '💖', question: 'What did you love about us this week?' },
      { letter: 'L', word: 'Learning', emoji: '🧠', question: 'What are we learning about each other?' },
      { letter: 'I', word: 'Issues', emoji: '🌩️', question: 'Any tension or unspoken frustration?' },
      { letter: 'V', word: 'Vision', emoji: '🔭', question: 'Are we aligned in direction (goals, family)?' },
      { letter: 'E', word: 'Intimacy', emoji: '💞', question: 'Do you feel close to me? Why or why not?' }
    ]
  },
  {
    id: 'team',
    acronym: 'T.E.A.M.',
    title: 'Strong Partnership Focus',
    emoji: '🤝',
    color: 'bg-teal-100 text-teal-700',
    buttonColor: 'bg-teal-600 hover:bg-teal-700 shadow-teal-200',
    description: 'Great for couples in leadership or ministry.',
    recommended: 'Weekly',
    steps: [
      { letter: 'T', word: 'Thankful', emoji: '🙏', question: 'One thing I’m thankful for about you.' },
      { letter: 'E', word: 'Expectations', emoji: '📋', question: 'Are we clear on expectations this week?' },
      { letter: 'A', word: 'Adjustment', emoji: '🔧', question: 'Anything we need to adjust?' },
      { letter: 'M', word: 'Mission', emoji: '🏗️', question: 'What are we building together right now?' }
    ]
  },
  {
    id: 'peace',
    acronym: 'P.E.A.C.E.',
    title: 'Faith-Based Check-In',
    emoji: '🕊️',
    color: 'bg-cyan-100 text-cyan-700',
    buttonColor: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-200',
    description: 'Ideal for couples who value spiritual depth.',
    steps: [
      { letter: 'P', word: 'Prayer', emoji: '🙏', question: 'How can I pray for you?' },
      { letter: 'E', word: 'Emotional State', emoji: '🎭', question: 'How are you emotionally?' },
      { letter: 'A', word: 'Appreciation', emoji: '🎁', question: 'What blessed you this week?' },
      { letter: 'C', word: 'Conflict', emoji: '⚖️', question: 'Any tension we need to address?' },
      { letter: 'E', word: 'Encouragement', emoji: '🗣️', question: 'Speak one life-giving word to each other.' }
    ]
  }
];

export const JOY_SUGGESTIONS: Record<string, string[]> = {
  'Daily': ['Morning Coffee ☕', 'Evening Walk 🚶', '10min Debrief 🗣️', 'Cook Dinner 🍳', 'Read Together 📖', 'Gratitude Share ✨'],
  'Weekly': ['Date Night 🍷', 'Movie Night 🎬', 'Board Games 🎲', 'Try New Restaurant 🍝', 'Nature Hike 🌲', 'Digital Detox 📵'],
  'Monthly': ['Day Trip 🚗', 'Visit Friends 👯', 'Volunteer 🤝', 'Museum Visit 🏛️', 'Spa/Massage 💆', 'Picnic 🧺'],
  'Annually': ['Vacation ✈️', 'Staycation 🏠', 'Anniversary Trip 💍', 'Retreat 🌿', 'New Skill Class 🎨'],
  '5 Years': ['Buy/Renovate House 🏠', 'Dream Vacation 🌏', 'Renew Vows 👰', 'Financial Milestone 💰']
};
