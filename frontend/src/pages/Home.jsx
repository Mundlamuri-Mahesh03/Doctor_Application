import React from 'react'
import Slider from '../components/Slider/Slider'
import ContactMessage from '../components/Static/ContactMessage/ContactMessage'
import Facilities from '../components/Static/Facility/Facility'
import PatientReviews from '../components/Static/PatientReviews/PatientReviews'
import ShortIntro from '../components/Static/ShortIntro/ShortIntro'
import WhyChoose from '../components/Static/WhyChoose/WhyChoose'

const Home = () => {
  return (
    <>
    <Slider/>
    <Facilities/>
    <ShortIntro/>
    <WhyChoose/>
    <PatientReviews/>
    <ContactMessage/>
    </>
  )
}

export default Home