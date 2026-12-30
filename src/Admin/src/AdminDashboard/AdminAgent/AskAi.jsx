// import React, { useContext } from 'react'
// import Group9 from "../../../../assets/Group9.svg"
// import QuestionsAsk from './QuestionsAsk'
// import { useState } from 'react'
// import { AgentContext } from '../AdminContext/AdminAgentContext'
// const AskAi = () => {
//     const [removeChat, setremoveChat] = useState(false)
//     const { showans, setshowans } = useContext(AgentContext)
//     return (
//         <div className="w-full px-5 lg:px-30 flex flex-col gap-3">
//             <div className="flex justify-between items-center bg-white rounded-2xl px-5 py-4 w-full border-t-5 border-[#3D5AFE]">
//                 <div className="flex gap-3 justify-center">
//                     <img src={Group9} className="w-10" alt="incoorect"></img>
//                     <div className="flex justify-center flex-col gap-1">
//                         <h6 className="text-xl font-extrabold text-[#1B2340]">Career Shape AI Assistant</h6>
//                         <p className="text-sm text-[#6B7391]">Your intelligent assisstant for recruitment, job managment, skill matching and system support  </p>
//                     </div>
//                 </div>
//                 <button onClick={() => {
//                     setremoveChat(true)
//                     setshowans(false)
//                 }} className="text-[#1B2340] font-bold text-[15px] rounded-full h-10 w-33  bg-[#E8ECFF]">+New Chat</button>
//             </div>
//             <div className="flex justify-between items-center bg-white rounded-2xl py-4 w-full">
//                 <QuestionsAsk removeChat={removeChat} setremoveChat={setremoveChat} />
//             </div>

//         </div>
//     )
// }

// export default AskAi
import React, { useContext } from 'react'
import Group9 from "../../../../assets/Group9.svg"
import QuestionsAsk from './QuestionsAsk'
import { useState } from 'react'
import { AgentContext } from '../AdminContext/AdminAgentContext'
const AskAi = () => {
    const [removeChat, setremoveChat] = useState(false)
    const { showans, setshowans } = useContext(AgentContext)
    return (
        <div className="w-full px-5 lg:px-30 flex flex-col gap-3 pb-10 md:pb-0">
            <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row justify-between items-center bg-white rounded-2xl px-5 py-4 w-full border-t-5 border-[#3D5AFE]">
                <div className="flex  gap-3 justify-center">
                    <img src={Group9} className="w-10" alt="incoorect"></img>
                    <div className="flex justify-center flex-col gap-1">
                        <h6 className="text-xl font-extrabold text-[#1B2340]">Career Shape AI Assistant</h6>
                        <p className="text-sm text-[#6B7391]">Your intelligent assisstant for recruitment, job managment, skill matching and system support  </p>
                    </div>
                </div>
                <button onClick={() => {
                    setremoveChat(true)
                    setshowans(false)
                }} className="text-[#1B2340] font-bold w-full sm:w-33 text-[15px] rounded-full h-10 bg-[#E8ECFF]">+New Chat</button>
            </div>
            <div className="flex justify-between items-center bg-white rounded-2xl py-4 w-full">
                <QuestionsAsk removeChat={removeChat} setremoveChat={setremoveChat} />
            </div>

        </div>
    )
}

export default AskAi