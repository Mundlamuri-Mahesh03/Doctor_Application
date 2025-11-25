import React from 'react'
import './PatientsReviews.css'
import ReviewData from './patientsreviews.json'

const PatientReviews = () => {
  return (
   <>
   <div className="review-container">
       <div className="heading-container">
           <p>Testimonial</p>
           <h1>
               What Our Patients
           </h1>
           <h1>Says About us.</h1>
          <h1>Says About us</h1>
       </div>
       <div className="row why-container">
           {ReviewData.map((d)=>(
               <div className="col-md-3" key={d.id}>
                   <img src={d.pic} alt='userpic' width={'100px'}/>
                   <p>{d.name} <br/> {d.address}</p>
                   <div className='d-flex flex-row'>
                         <h6 className='icon'>
                          <span className='fas fa-star active-start'></span>
                          <span className='fas fa-star active-start'></span>
                          <span className='fas fa-star active-start'></span>
                          <span className='fas fa-star active-start'></span>
                          <span className='fas fa-star-hald-alt active-start'></span>
                         </h6>
                   </div>
                   <h2>{d.commentTitle}</h2>
                   <p>{d.commetDescription}</p>
               </div>
           ))}
       </div>
   </div>
   </>
  )
}

export default PatientReviews