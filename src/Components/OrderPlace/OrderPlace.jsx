import React from 'react'

const OrderPlace = ({setOrderPlace}) => {
  return (
    <section className="flex justify-center items-center bg-black/95 fixed inset-0 z-40">
      <div className="bg-zinc-100 p-8 w[400px] text-center rounded-lg borded-1 border-zinc-300 ">
        <h2 className='text-3xl text-blue-600 font-bold'>Order Place</h2>
        <p className='text-zinc-800 my-4'>Thanks for your purchase!</p>
        <button className='px-6 py-3 bg-green-600 active:bg-green-700 text-white 'onClick={()=>setOrderPlace(false)}>Close</button>

      </div>

    </section>
  )
}

export default OrderPlace;   