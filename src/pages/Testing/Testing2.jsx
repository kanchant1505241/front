import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '@/components/ui/button'
import { decrement, increment } from '@/store/slice/counterSlice'
import { Link, Navigate,  } from 'react-router-dom'


const Testing2= () => {

const count= useSelector((state)=>state.counter.count)
const dispatch= useDispatch()

  return (
    <div className='h-screen flex items-center justify-center gap-20'>

        <div>
        <h1>{count}</h1>
        </div>

          <div>
      <Button onClick={()=>dispatch(decrement())}>decrement-1</Button>
            </div>

       <div>     
      <Button onClick ={( )=> dispatch(increment())}>increment +1</Button>
    </div>

{/* Linking */}
    <div className="flex justify-center items-center h-screen">
    <Link to={`/test`}>

 <Button>Test1</Button>

    </Link>
   </div>


{/* without link navigation */}
    {/* <button
      onClick={() => Navigate("/test")}
      className="px-6 py-2 bg-blue-500 text-white rounded"
    >
      Go to test1 page
    </button> */}

    </div>
  )
}

export default Testing2
