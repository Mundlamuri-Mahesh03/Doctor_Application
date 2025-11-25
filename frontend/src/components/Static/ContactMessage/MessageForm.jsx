import React from 'react'

const MessageForm = () => {
  return (
    <>
    <div className="mform">
      <h1>Send us Message</h1>
      <input type='text' placeholder='Enter your name' required={true}/>
      <input type='email' placeholder='enter your email' required={true}/>
      <textarea 
      placeholder='enter your message'
      name ='message'
      rows={5}
      />
      <button className='btn'>Send Message</button>
    </div>
    </>
  )
}

export default MessageForm