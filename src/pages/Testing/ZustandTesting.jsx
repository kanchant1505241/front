import { Button } from '@/components/ui/button'
import { useCount } from '@/hooks/useCount'
import React from 'react'

const ZustandTesting = ()=> {

    const count= useCount((state)=>state.Counts)
    const increasePopulation= useCount((state)=>state.increasePopulation)

  return (
    <div>

    <div>{count}
      
    </div>

<div>
    

   <button onClick={increasePopulation}>one up</button>


</div>
</div>

  )
}

export default ZustandTesting
