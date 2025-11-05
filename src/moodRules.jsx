export const MOOD_RULES = {
    Calm: {
      title: 'You mostly felt Calm 😌 this week',
      followup: 'Great job keeping your emotions regulated. Keep using what works (music, quiet, prayer, journaling).',
    },
    Happy: {
      title: 'You mostly felt Happy 😊 this week',
      followup: 'Beautiful. Keep doing the things that filled you — friendships, movement, rest.',
    },
    Energetic: {
      title: 'You mostly felt Energetic ⚡ this week',
      followup: 'Channel that energy into study, workouts, or serving others.',
    },
    Frisky: {
      title: 'You mostly felt Playful / Frisky 😉 this week',
      followup: 'You were in a playful, expressive state. Keep it healthy and grounded.',
    },
    Moodswings: {
      title: 'You mostly experienced Mood Swings 🌪️ this week',
      followup: 'Your mood has been up and down. Try tracking triggers and reducing overload.',
    },
    Irritated: {
      title: 'You mostly felt Irritated 😠 this week',
      followup: 'You may be overwhelmed or not feeling heard. Try breathing + boundaries.',
    },
    Anxious: {
      title: 'You mostly felt Anxious 😟 this week',
      followup: 'Use grounding (5-4-3-2-1), talk to someone, and reduce stressors.',
    },
    Depressed: {
      title: 'You mostly felt Depressed 😞 this week',
      followup: 'Please be gentle with yourself. Add sunlight, movement, and support.',
    },
    'Feeling Guilty': {
      title: 'You mostly felt Guilty 😔 this week',
      followup: 'Process what happened, repair if needed, then release the shame.',
    },
    'Obsessive thoughts': {
      title: 'You mostly struggled with Obsessive Thoughts 🌀 this week',
      followup: 'Try thought labeling and parking your thoughts in a journal.',
    },
    'Low energy': {
      title: 'You mostly felt Low Energy 😴 this week',
      followup: 'Check sleep, hydration, and overworking. Add tiny movement breaks.',
    },
    Apathetic: {
      title: 'You mostly felt Apathetic 🤷‍♀️ this week',
      followup: 'Start very small — 3–5 minute actions to rebuild momentum.',
    },
    Confused: {
      title: 'You mostly felt Confused 😕 this week',
      followup: 'Do a mind dump and pick ONE next step.',
    },
    'Very self-critical': {
      title: 'You were Very Self-Critical 🪞 this week',
      followup: 'Replace harsh thoughts with kinder ones. You’re still growing.',
    },
  }
  
  // fallback if mood not found
  export function getRuleForMood(mood) {
    return (
      MOOD_RULES[mood] || {
        title: `You mostly felt ${mood} this week`,
        followup: 'Keep tracking your emotions and noticing your patterns.',
      }
    )
  }
  