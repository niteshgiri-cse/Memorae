import React from 'react'
import Home from '../Home/Home'
import ProblemStatement from '../MemoraeLanding/IntegrationSection/ProblemStatement'
import VideoPlayer from '../VideoPlayer/VideoPlayer'
import FloatingText from '../MemoraeLanding/FeatureCards/FloatingText'
import AboutAI from '../AboutAI/AboutAI'
import SuperpowerShowcase from '../MemoraeLanding/Descover/SuperpowerShowcase'
import MemoraeLanding from '../MemoraeLanding/FeatureCards/MemoraeLanding'
import Toast from '../MemoraeLanding/Testimonials/Testimonials'
import Services from '../../components/Services'
import Pricing from '../MemoraeLanding/BenefitsSection/Pricing'
import FrquentlyAskQsn from '@/components/FrquentlyAskQsn'


const Dashboard = () => {
  return (
    <>
        <Home/>
        <ProblemStatement/>
      <VideoPlayer/>
      <FloatingText/>
      <Services/>
      <AboutAI/>
      <SuperpowerShowcase/>
      <MemoraeLanding/>
      <Toast/>
        <Pricing />
      <FrquentlyAskQsn />
  
    </>
  )
}

export default Dashboard