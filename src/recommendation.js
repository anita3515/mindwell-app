// src/recommendation.js
export const MOODS = [
    "Calm","Happy","Energetic","Frisky","Moodswings","Irritated",
    "Anxious","Depressed","Feeling Guilty","Obsessive thoughts",
    "Low energy","Apathetic","Confused","Very self-critical"
  ]
  
  const RULES = {
    "Anxious": {
      title: "Guided Meditation for Anxiety",
      desc: "Find calm in just 5 minutes with this guided session designed to ease anxious thoughts.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
    },
    "Energetic": {
      title: "5-Minute High-Energy Workout",
      desc: "Boost your mood and energy with this quick and effective full-body workout.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaNlwgRw5o7pWI1ziBl0MhtS50Z8YiBNQZ4uiHt-S9Xzuamd8x5JLw6maM4PyP1btYp-K0U06N-DxQ8G1kuzIWj3-VHjCV0MfSdtP9F9WRMoNj222ZiWX7v93vxb_Q-3QYNSUGsiqp7XeXUxg1N_cMLVSAnWv-rAbWYbaH0KxtcfObI2288ac4cQKS5Er0vueVIpoFIF4LshmVCEt1h_9qRGaOvNKfBVfE1pAo933MxGJlh3j3gXMip5dYu4pnVkNaczbPfootnmY7"
    },
    "Very self-critical": {
      title: "Article: Understanding Self-Criticism",
      desc: "Learn about the roots of self-criticism and find strategies to practice self-compassion.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
    }
  }
  
  // sensible fallbacks for the rest
  export function getRecommendation(mood) {
    if (RULES[mood]) return RULES[mood]
    if (mood === "Depressed" || mood === "Low energy" || mood === "Apathetic") {
      return {
        title: "Tiny Step: 5-Minute Walk",
        desc: "Low-pressure movement boosts mood chemistry. Try a short walk and a glass of water.",
        image: "https://images.unsplash.com/photo-1513194971521-07d43e7fcd13?q=80&w=1600&auto=format&fit=crop"
      }
    }
    if (mood === "Irritated" || mood === "Moodswings") {
      return {
        title: "Box Breathing (4-4-4-4)",
        desc: "Inhale 4, hold 4, exhale 4, hold 4 — repeat for 1–2 minutes to calm the nervous system.",
        image: "https://images.unsplash.com/photo-1523246196311-7a052aed4b1b?q=80&w=1600&auto=format&fit=crop"
      }
    }
    if (mood === "Happy" || mood === "Calm" || mood === "Frisky") {
      return {
        title: "Lock It In: Gratitude Note",
        desc: "Write 1 thing you’re grateful for to reinforce positive mood pathways.",
        image: "https://images.unsplash.com/photo-1517976487492-576ea6b2936d?q=80&w=1600&auto=format&fit=crop"
      }
    }
    if (mood === "Obsessive thoughts" || mood === "Confused" || mood === "Feeling Guilty") {
      return {
        title: "Brain Dump + Reframe",
        desc: "Write your thought uncensored, then rewrite a kinder, realistic version beside it.",
        image: "https://images.unsplash.com/photo-1491841651911-c44c30c34548?q=80&w=1600&auto=format&fit=crop"
      }
    }
    return {
      title: "2-Minute Body Scan",
      desc: "Close your eyes and scan from head to toe. Notice tension and release gently.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1600&auto=format&fit=crop"
    }
  }
  