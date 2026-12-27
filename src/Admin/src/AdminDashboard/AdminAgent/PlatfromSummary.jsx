// import React from 'react'

// const platfromSummary = () => {
//     return (
//         <div className="flex w-full flex-col gap-5">
//             <h3 className='font-extrabold text-[26px] text-[#1B2340]'>Platform summary</h3>
//             <div className="p-4 bg-white rounded-xl hover:shadow-xl hover:shadow-[#4A3AFF]/10 w-full flex flex-col items-start gap-4 border-l-5 border-[#3D5AFE]">
//                 <p className="font-bold">✨ Platform activity summary</p>
//                 <p className="text-sm text-[#6B7391]">Summarize recruitment trends from platform data</p>
//                 <button className="text-[12px] font-bold text-[#3D5AFE] bg-[#E8ECFF] rounded-xl p-2">Run AI</button>
//             </div>
//         </div>
//     )
// }

// export default platfromSummary
// import React from 'react'

// const UnusaulActivity = () => {
//   return (
//     <div>UnusaulActivity</div>
//   )
// }

// export default UnusaulActivity
import React, { useState } from 'react'

const PlatfromSummary = () => {
    const data = ["ghjjgfjhjgh", "jbgkjbkfnkhkjh"]
    const data1 = ["Muneeza", "Eman"]
    const [shownewdata, setshownewdata] = useState("hide")
    const [showAns, setshowAns] = useState("hide")
    return (
        <div className="flex w-full flex-col gap-5">
            <h3 className='font-extrabold text-[26px] text-[#1B2340]'>Platform summary</h3>
            <div className="p-4 bg-white rounded-xl w-full flex flex-col hover:shadow-xl hover:shadow-[#4A3AFF]/10 items-start gap-4 border-l-5 border-[#3D5AFE]">
                <p className="font-bold text-[#1B2340]" >✨ Platform activity summary</p>
                <p className={`text-sm text-[#6B7391] ${showAns === "hide" ? "flex" : "hidden"}`}>Summarize recruitment trends from platform data</p>
                <ul className={`px-5 ${showAns === "show" && shownewdata === "hide" ? "list-disc flex flex-col" : "hidden"}`}>
                    {data.map((el) => {
                        return <li className={`text-sm text-[#1B2340] `}>{el}</li>
                    })}
                </ul>
                <ul className={`px-5 ${shownewdata === "show" ? "list-disc flex flex-col" : "hidden"}`}>
                    {data1.map((el) => {
                        return <li className={`text-sm text-[#1B2340] `}>{el}</li>
                    })}
                </ul>
                <button onClick={() => {
                    setshowAns("show")
                }} className={`text-[12px] font-bold text-[#3D5AFE] bg-[#E8ECFF] rounded-xl p-2 ${showAns === "hide" ? "flex" : "hidden"}`}>Run AI</button>
                <button onClick={() => {
                    setshownewdata("show")
                }} className={`text-[12px] font-bold text-[#3D5AFE] bg-[#E8ECFF] rounded-xl p-2 ${showAns === "show" ? "flex" : "hidden"}`}>Run AI Again</button>


            </div>
        </div>
    )
}

export default PlatfromSummary