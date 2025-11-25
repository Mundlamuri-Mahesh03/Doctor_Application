import React from 'react'

const LocationMap = () => {
  return (
    <>
      <div className="location-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7563.078231386635!2d73.73241879999996!3d18.5948059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1763286048707!5m2!1sen!2sin" width={600} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </>
  )
}

export default LocationMap