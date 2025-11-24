// src/moodRules.js

// Map each emotion to one of the 5 mental status levels
// Stable, Stressed, Burnt Out, Depressed, Manic
export function getStatusForEmotion(emotion) {
  if (!emotion) return 'Stable'
  const e = emotion.trim().toLowerCase()

  // Stable → Focused, Calm, Emotionally balanced
  if (['focused', 'calm', 'emotionally balanced'].includes(e)) {
    return 'Stable'
  }

  // Stressed → Anxious, Pre-occupied, Preoccupied, Mentally fatigued
  if (['anxious', 'pre-occupied', 'preoccupied', 'mentally fatigued'].includes(e)) {
    return 'Stressed'
  }

  // Burnt Out → Overwhelmed, Low energy, Difficulty concentrating
  if (['overwhelmed', 'low energy', 'difficulty concentrating'].includes(e)) {
    return 'Burnt Out'
  }

  // Depressed → Withdrawn, Hopeless, Disengaged
  if (['withdrawn', 'hopeless', 'disengaged'].includes(e)) {
    return 'Depressed'
  }

  // Manic → Impulsive, Racing thoughts, Overly energetic
  if (['impulsive', 'racing thoughts', 'overly energetic'].includes(e)) {
    return 'Manic'
  }

  // Default bucket if something is unknown
  return 'Stable'
}

// Simple summaries for the 5 mental statuses
export const STATUS_RULES = {
  Stable: {
    title: 'Your overall mood has been mostly Stable 💜',
    followup:
      'You seem to be emotionally balanced right now. Keep maintaining your routines, boundaries, and healthy coping strategies.',
  },
  Stressed: {
    title: 'Your overall mood has been mostly Stressed 😟',
    followup:
      'You may be carrying a heavy mental load. Try scheduling short breaks, using breathing techniques, and reaching out for support when needed.',
  },
  'Burnt Out': {
    title: 'Your overall mood has been mostly Burnt Out 🔥',
    followup:
      'Your energy and focus might be very low. Consider rest, reduced workload if possible, and gentle activities that help you recover slowly.',
  },
  Depressed: {
    title: 'Your overall mood has been mostly Depressed 😞',
    followup:
      'You may be feeling down, flat, or disengaged. Please be kind to yourself, add small doses of movement and light, and reach out to trusted support.',
  },
  Manic: {
    title: 'Your overall mood has been mostly Manic ⚡',
    followup:
      'You might be experiencing very high energy, racing thoughts, or impulsive decisions. Try to slow things down and seek professional support if this feels intense or unmanageable.',
  },
}

// Used by Reports + download summary
export function getRuleForMood(status) {
  if (!status) {
    return {
      title: 'No clear overall mood yet',
      followup: 'Keep logging your moods to see a clearer pattern over time.',
    }
  }

  return (
    STATUS_RULES[status] || {
      title: `Your overall mood has been mostly ${status}`,
      followup: 'Keep tracking your experiences and notice what influences your mental status.',
    }
  )
}
