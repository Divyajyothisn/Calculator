import React, { useState } from 'react'

const Cal = () => {

    const [getval,setval]=useState("")
    let temp=0;
    function Display(ele)
    
    {
         temp=ele.target.innerText;
        if(temp=='=')
        {
            setval((eval(getval)))
        }
        else if(temp=="AC")
        {
            setval("")
        }
        else if(temp=="DEL")
        {
            setval(getval.slice(0,getval.length-1))
        }
        else
        {
            setval(getval+temp)
        }
        console.log(ele.target.innerText)

    }
  return (
    <div className='flex items-center justify-center mt-8'>
        <div className='bg-amber-200 w-[60vh] h-[85vh]   ' >

            <div className='flex items-center justify-center '>
                <div className='bg-amber-100 w-[60vh] h-[15vh] text-2xl px-4 py-2  rounded-2xl'>
                    {getval}
                </div>
            </div>
            <div className='grid grid-cols-4 grid-rows-5 h-[70vh] w-[60vh] gap-2 '>
                <button onClick={Display} className='bg-blue-200 col-span-2 text-2xl '>AC</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>DEL</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>+</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>1</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>2</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>3</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>-</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>4</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>5</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>6</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>*</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>7</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>8</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>9</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>/</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>0</button>
                <button onClick={Display} className='bg-blue-200 col-span-1 text-2xl'>.</button>
                <button onClick={Display} className='bg-blue-200 col-span-2 text-2xl'>=</button>

            </div>
        </div>
      
    </div>
  )
}

export default Cal
