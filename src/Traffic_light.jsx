import React, { useEffect, useState } from 'react'

const Traffic_light = () => {
    const light = {
        red :'red',
        green :'green',
        yellow :'yellow'
    }
    const [active , setactive] = useState(light.red)

    useEffect(()=>{
        switch(active){
            case light.red:
                setTimeout(() => {
                    setactive(light.yellow);
                }, 1000);
                break;
            case light.yellow:
                setTimeout(() => {
                    setactive(light.green)
                }, 2000);    
                break;
            case light.green:
                setTimeout(() => {
                   setactive(light.red) 
                }, 3000); 
                break;   
        }
    },[active])

  return (
  <>
  <div className='wrapper'>
    <div
     className='light green' style={active!==light.green ? {opacity : 0.4} : null}>A</div>
    <div className='light yellow'  style={active!==light.yellow ? {opacity : 0.4} : null}> B</div>
    <div className=' light red'  style={active!==light.red ? {opacity : 0.4} : null}>C</div>
    
  </div>
  </>
  )
}

export default Traffic_light