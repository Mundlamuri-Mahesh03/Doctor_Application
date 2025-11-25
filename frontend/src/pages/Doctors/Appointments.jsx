import React, { useState,useEffect } from 'react'
import {useParams} from 'react-router'
import DocData from './Doctors.json'
import 'react-datepicker/dist/react-datepicker.css';
import {setHours,setMinutes} from 'date-fns';
import DatePicker from "react-datepicker";

const Appointments = () => {
  const {id} = useParams()
  const [docInfo,setDocInfo] = useState({})
  const [selectedDate,setSelectedDate] = useState(new Date())
  
  const getDocInfo = async () =>{
    let docInfo = DocData.find((doc)=>doc.id ==id)
    setDocInfo(docInfo)
  }

  useEffect(()=>{
   getDocInfo()
  },[id])

  return (
    <>
     <div className="container docinfo-container">
      <div className="row m-3">
        <div className="col-md-3 d-flex flex-column justify-content-center align-items-center">
          <img src={docInfo?.pic} alt='docImg' height={200} width={200}/>
          <h6>{docInfo?.name}</h6>
          <h6 className={`${docInfo?.available ? 'text-success':'text-danger'}`}>{docInfo?.available ? 'Available':'Not Available'}</h6>
        </div>
       <div className="col-md-8 d-flex flex-column justify-content-center m-3">
        <h6>Experience: {docInfo?.experience}</h6>
        <h6>About Doctor:</h6>
        <p>{docInfo?.about}</p>
        <h5>Consultation Fee:{docInfo?.fee}</h5>
       <div className="date-time mt-3">
        <DatePicker 
        className='calender'
        minDate={new Date()}
        selected={selectedDate}
        onChange={date =>setSelectedDate(date)}
        showTimeSelect
        timeFormat="h:mm aa"
        dateFormat={"d-MM-yyyy h:mm aa"}
        timeIntervals={30}
        minTime={new Date()}
        maxTime={setHours(setMinutes(new Date(),2),22)}
        />
        <p>
          Your Booking Time:
          {selectedDate?selectedDate.toLocaleString():"Please Select a date & Time"}
        </p>
       </div>
        <button className='btn btn-primary w-50' disabled={!docInfo?.available}>
          {docInfo?.available ? "Book Now":"Doctor Not Available"}
        </button>
       </div>
      </div>

     </div>
    </>
  )
}

export default Appointments