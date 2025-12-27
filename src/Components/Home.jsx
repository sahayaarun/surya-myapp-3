import React from 'react'
import Mystyle from '../assets/Mystyle.jpg'
import {Link} from 'react-router-dom'

function Home() {
  return (
    <section
    style={{
      backgroundImage: `url(${Mystyle})`,
      backgroundSize: 'cover',
      backgroundPosition:'center',
      height:'60vh',
      width:'100%'

    }}
    >

      <div className='py-43 '>
        <h1 className='text-4xl  text-center text-white py-3'>my website</h1>
        <p className='text-4xl text-center text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
           Eligendi a debitis rem assumenda natus. Fugiat repellat,
            animi est blanditiis voluptates veritatis enim commodi aut, 
            aliquid eius cum ea ipsum. Eos.</p>
            <div className='text-center py-4'>
            <button className='px-5 py-3 bg-blue-600 text-white rounded-4xl text-align: center;'>explore about</button>
            </div>
      </div>

    </section>
  )
}

export default Home
