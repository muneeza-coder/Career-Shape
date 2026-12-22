import React from 'react'

const ProfileCard1 = () => {
      const[edit,setEdit]=useState('Not')
  return (
    <div>
        <div className=' flex flex-col lg:flex-row   gap-5 p-2'>
                <div className='w-1/2 flex flex-col bg-white gap-10 px-3 py-7 rounded-xl border border-gray-200'>
                  <div className='w-full '>
                    <h1  className='text-2xl font-semibold text-[#1B2340]'>Personal information</h1>
                  </div>

                  <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1 className='text-sm font-bold text-[#1B2340]'>Full Name</h1>
                           <input type='text' className={`${edit==="click" ? "  flex  p-2 text-sm  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340] ":"hidden"}`}> rfft</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2  '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Email</h1>
                           <input type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>CC company</h1>
                       </div>
                  </div>

                   <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Phone</h1>
                           <input type='email' className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>City</h1>
                           <input type='number' className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>Not added</h1>
                       </div>
                  </div>
                  <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Job title you want</h1>
                           <input type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2  '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Expected month salary</h1>
                           <input type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>Not added</h1>
                       </div>
                  </div>
                   <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full  flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>About me</h1>
                           <input type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       {/* <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Company size</h1>
                           <input type="number" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>CC company</h1>
                       </div> */}
                  </div>
                   {/* <div className='w-full flex flex-col lg:flex-row '>
                       <div className='w-full flex flex-col  gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>About company</h1>
                           <textarea row={3} type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}> BB company</h1>
                       </div>
                      
                  </div> */}
                </div>
                </div>
                 <div className=' w-full lg:w-1/2 h-fit flex flex-col gap-3 p-3 bg-white rounded-xl border border-gray-200'>
                     <div className='w-full pb-3 '>
                        <h1 className='text-2xl font-semibold text-[#1B2340]'>Account</h1>
                     </div>
                     <div className='w-full flex flex-row justify-between gap-3'>
                         <div className='flex flex-col gap-2'>
                           <h1  className=' font-bold text-[rgb(27,35,64)]'>Account type</h1>
                           <h5  className='text-sm text-[#6B7391]'>Job seeker</h5>
                         </div>
                         
                         <div  className='flex flex-col justify-center items-center' >
                            <button className='text-[#3D5AFE] bg-blue-100  px-3 py-2 rounded-xl  text-sm font-semibold'>Seeker</button>
                         </div>
                     </div>
                   
                     <div className='w-full flex flex-col gap-3 border-t border-t-gray-200 p-2' >
                           <h1 className=' font-bold text-[#1B2340]'>Email</h1>
                           <h2 className='text-sm text-[#6B7391]'>myemail</h2>
                     </div>
                   
                     <div className='w-full flex flex-col border-t border-t-gray-200 gap-3 p-2'>
                           <h1 className=' font-bold text-[#1B2340]'>Last login</h1>
                           <h3 className='text-sm text-[#6B7391]'></h3>
                     </div>
                     </div>
    </div>
  )
}

export default ProfileCard1