// src/Resources.jsx
import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export default function Resources() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const selectedMood = params.get('mood')

  // nav classes (same as others)
  const navBase = 'text-sm font-medium leading-normal transition-opacity'
  const navInactive = 'text-text-light dark:text-text-dark opacity-70 hover:opacity-100'
  const navActive = 'text-primary dark:text-white hover:opacity-80'
  const navClass = ({ isActive }) => `${navBase} ${isActive ? navActive : navInactive}`

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        {/* header */}
        <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-gray-300/50 dark:border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4 text-primary dark:text-white">
                <div className="text-2xl">
                  <span className="material-symbols-outlined">self_improvement</span>
                </div>
                <h2 className="text-primary dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">
                  MindWell
                </h2>
              </div>
              <nav className="hidden md:flex items-center gap-9">
                <NavLink to="/dashboard" className={navClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/reports" className={navClass}>
                  Reports
                </NavLink>
                <NavLink to="/resources" className={navClass}>
                  Resources
                </NavLink>
              </nav>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHxXEInK5-ujeZgwDRlHS-ree9WQOiUenJLsZNYmiueMvHctoe3W5kafq6Mz9ksoQSGkHWUcgy6K-Rg5FKiT6A4_j-tuJwGd3pCh8DCoK7ClYgxm5OWOTTvZPIzeVD6TzJmrvKVfgPfp8NfNrwef5e8tIffycUuFMQQV6OQIcmgE1rJuA4pr5ZQKM38tKDn5PCiNE2zMhAAs-n0qkfCtpEcbsw9z5ZsRWBmnd6PmG1HxMhVQ2GIWjhwzx7fL9_ePbCVBjsqzb0zsEo")',
                }}
              />
            </div>
          </div>
        </header>

        {/* main */}
        <main className="layout-container flex h-full grow flex-col">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="layout-content-container flex flex-col w-full gap-8">
              <div className="flex flex-wrap justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <p className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                    Resources
                  </p>
                  {!selectedMood ? (
                    <p className="text-text-muted-light dark:text-text-muted-dark text-lg font-normal leading-normal">
                      Helpful articles, tools, and support contacts for your mental well-being.
                    </p>
                  ) : (
                    <p className="text-text-muted-light dark:text-text-muted-dark text-lg font-normal leading-normal">
                      Showing resources related to <strong>{selectedMood}</strong>.
                    </p>
                  )}
                </div>
              </div>

              {/* we’ll just show all 14 cards like in your HTML */}
              <div className="flex flex-col gap-12">
                <section>
                  <h2 className="text-2xl font-bold text-text-light dark:text-white mb-6">
                    Featured Articles for Your Mood
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {/* I’m not changing the images/structure you copied from Stitch — keeping it exact */}
                    {/* Calm */}
                    <ArticleCard
                      title="Finding Your Calm"
                      desc="Techniques to soothe your mind and embrace tranquility."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
                      mood="Calm"
                      selectedMood={selectedMood}
                    />
                    {/* Happy */}
                    <ArticleCard
                      title="Cultivating Happiness"
                      desc="Practical steps to boost your mood and find joy in everyday life."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
                      mood="Happy"
                      selectedMood={selectedMood}
                    />
                    {/* Energetic */}
                    <ArticleCard
                      title="Boosting Your Energy"
                      desc="How to overcome fatigue and feel more vibrant and alive."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNlwgRw5o7pWI1ziBl0MhtS50Z8YiBNQZ4uiHt-S9Xzuamd8x5JLw6maM4PyP1btYp-K0U06N-DxQ8G1kuzIWj3-VHjCV0MfSdtP9F9WRMoNj222ZiWX7v93vxb_Q-3QYNSUGsiqp7XeXUxg1N_cMLVSAnWv-rAbWYbaH0KxtcfObI2288ac4cQKS5Er0vueVIpoFIF4LshmVCEt1h_9qRGaOvNKfBVfE1pAo933MxGJlh3j3gXMip5dYu4pnVkNaczbPfootnmY7"
                      mood="Energetic"
                      selectedMood={selectedMood}
                    />
                    {/* Frisky */}
                    <ArticleCard
                      title="Embracing Playfulness"
                      desc="Rediscover your spontaneous and frisky side for better well-being."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
                      mood="Frisky"
                      selectedMood={selectedMood}
                    />
                    {/* Moodswings */}
                    <ArticleCard
                      title="Navigating Mood Swings"
                      desc="Understand and manage the ups and downs of your emotional state."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
                      mood="Moodswings"
                      selectedMood={selectedMood}
                    />
                    {/* Irritated */}
                    <ArticleCard
                      title="Coping with Irritation"
                      desc="Strategies for dealing with feelings of frustration and annoyance."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNlwgRw5o7pWI1ziBl0MhtS50Z8YiBNQZ4uiHt-S9Xzuamd8x5JLw6maM4PyP1btYp-K0U06N-DxQ8G1kuzIWj3-VHjCV0MfSdtP9F9WRMoNj222ZiWX7v93vxb_Q-3QYNSUGsiqp7XeXUxg1N_cMLVSAnWv-rAbWYbaH0KxtcfObI2288ac4cQKS5Er0vueVIpoFIF4LshmVCEt1h_9qRGaOvNKfBVfE1pAo933MxGJlh3j3gXMip5dYu4pnVkNaczbPfootnmY7"
                      mood="Irritated"
                      selectedMood={selectedMood}
                    />
                    {/* Anxious */}
                    <ArticleCard
                      title="Managing Anxiety"
                      desc="Learn to quiet anxious thoughts and regain a sense of control."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
                      mood="Anxious"
                      selectedMood={selectedMood}
                    />
                    {/* Depressed */}
                    <ArticleCard
                      title="Understanding Depression"
                      desc="Finding light in the darkness and ways to cope with depression."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
                      mood="Depressed"
                      selectedMood={selectedMood}
                    />
                    {/* Feeling Guilty */}
                    <ArticleCard
                      title="Overcoming Guilt"
                      desc="How to process feelings of guilt and move towards self-forgiveness."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNlwgRw5o7pWI1ziBl0MhtS50Z8YiBNQZ4uiHt-S9Xzuamd8x5JLw6maM4PyP1btYp-K0U06N-DxQ8G1kuzIWj3-VHjCV0MfSdtP9F9WRMoNj222ZiWX7v93vxb_Q-3QYNSUGsiqp7XeXUxg1N_cMLVSAnWv-rAbWYbaH0KxtcfObI2288ac4cQKS5Er0vueVIpoFIF4LshmVCEt1h_9qRGaOvNKfBVfE1pAo933MxGJlh3j3gXMip5dYu4pnVkNaczbPfootnmY7"
                      mood="Feeling Guilty"
                      selectedMood={selectedMood}
                    />
                    {/* Obsessive thoughts */}
                    <ArticleCard
                      title="Breaking Obsessive Cycles"
                      desc="Techniques to manage intrusive and obsessive thoughts effectively."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
                      mood="Obsessive thoughts"
                      selectedMood={selectedMood}
                    />
                    {/* Low energy */}
                    <ArticleCard
                      title="Dealing with Low Energy"
                      desc="Tips to recharge your mind and body when you're feeling drained."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
                      mood="Low energy"
                      selectedMood={selectedMood}
                    />
                    {/* Apathetic */}
                    <ArticleCard
                      title="When You Feel Apathetic"
                      desc="How to find motivation and re-engage with your life and passions."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNlwgRw5o7pWI1ziBl0MhtS50Z8YiBNQZ4uiHt-S9Xzuamd8x5JLw6maM4PyP1btYp-K0U06N-DxQ8G1kuzIWj3-VHjCV0MfSdtP9F9WRMoNj222ZiWX7v93vxb_Q-3QYNSUGsiqp7XeXUxg1N_cMLVSAnWv-rAbWYbaH0KxtcfObI2288ac4cQKS5Er0vueVIpoFIF4LshmVCEt1h_9qRGaOvNKfBVfE1pAo933MxGJlh3j3gXMip5dYu4pnVkNaczbPfootnmY7"
                      mood="Apathetic"
                      selectedMood={selectedMood}
                    />
                    {/* Confused */}
                    <ArticleCard
                      title="Navigating Confusion"
                      desc="Find clarity and direction when your thoughts feel scattered."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuCat2YmIdemKr8trJY_bQSqIH5cTRYUCsev8fJKMbb2bIEhV3FZPRcCg4qTPUwOJjdqU72WqfAObKTYtU4iSCPmi3HarFB4WXOKt_kHTUSSQGUeeByxOq7dONjP4vLIw41A2RIpAmfoq1O4OFhoBiR9ZVUvRmvCPse_TXdfgBTuKZcUXXTcIQwJN42vvlhTNXny9J2aD30x3zS43Zl7ejjM37hCkxgJ1WW_Gft6niDrzj9qQia3myJz3kL9dpfA1bdbPVyHbcFlex9s"
                      mood="Confused"
                      selectedMood={selectedMood}
                    />
                    {/* Very self-critical */}
                    <ArticleCard
                      title="Quieting Self-Criticism"
                      desc="Learn to practice self-compassion and silence your inner critic."
                      img="https://lh3.googleusercontent.com/aida-public/AB6AXuAJX3BYMAO3_gOHPYKvFFH09DMNx5wJbT5XopWiHhCqP1cTSo_-WF0tZxjBiFhLoc8YV8v1_OJa1vB0ksS1Wa8Ww2ZXdT75fTKqzlLiCfoCNYpBSFS3XYiESDvmbmfAf04zXVOwj_9FalHauMbdGGQmsTj9wnzM32lKfoHBi4ob7DhRvwnym8Pifmf1y-zRNJv21XsC7Y44AJpRMA5NU-BblUbeSTd2Icg-Gn5ucEB3En__trK3ZpCePOOM27tQq3_1zECxKrlitto2"
                      mood="Very self-critical"
                      selectedMood={selectedMood}
                    />
                  </div>
                </section>

                {/* support cards from your HTML */}
                <section>
                  <h2 className="text-2xl font-bold text-text-light dark:text-white mb-6">Support &amp; Helplines</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-sm border border-black/5 dark:border-white/5">
                      <h3 className="text-lg font-bold text-text-light dark:text-white mb-2">University Counseling Services</h3>
                      <p className="text-text-muted-light dark:text-text-muted-dark text-sm mb-4">
                        Confidential support from licensed professionals. Available for all students.
                      </p>
                      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        Book Appointment
                      </button>
                    </div>
                    <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-sm border border-black/5 dark:border-white/5">
                      <h3 className="text-lg font-bold text-text-light dark:text-white mb-2">24/7 Crisis Hotline</h3>
                      <p className="text-text-muted-light dark:text-text-muted-dark text-sm mb-4">
                        If you are in crisis or need immediate support, please reach out. Help is available.
                      </p>
                      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        Call Now
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

// tiny helper component so JSX stays clean
function ArticleCard({ title, desc, img, mood, selectedMood }) {
  // if there is a selectedMood, we can make non-matching ones a bit faded
  const faded = selectedMood && selectedMood !== mood
  return (
    <div
      className={`flex flex-col bg-card-light dark:bg-card-dark rounded-xl shadow-sm overflow-hidden border border-black/5 dark:border-white/5 group transition-opacity ${
        faded ? 'opacity-60' : 'opacity-100'
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
          src={img}
          alt={title}
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-text-light dark:text-white mb-2">{title}</h3>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm mb-4 flex-grow">{desc}</p>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-5 mt-auto bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
          Read Article
        </button>
      </div>
    </div>
  )
}
