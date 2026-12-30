// import React from 'react'
// import { useState } from 'react'
// const QuestionsAsk = () => {
//     const [askQues, setaskQues] = useState("")
//     const Question = ["Give me today's system summary.", "Show total registered users.", "Show all registered companies.", "Show all jobseekers.", "Show all active job posts.", "Summarize applications and recruitment activity.", "Help me manage tests.", "Generate a LinkdIn advertisement description.", "Identify job posts with missing or unclear information.", "Show suspicious activities that need review.", "Explain how manage users and profiles?"]
//     return (
//         <div className="w-full flex flex-col gap-3 px-30 h-[400px] overflow-x-auto">
//             <div className="w-full flex justify-center flex-col items-center gap-3 ">
//                 <div style={{ background: "linear-gradient(to right,#4A3AFF,#2B2299)" }} className="text-white text-[28px] flex w-15 h-15 shadow-lg shadow-[#3d5afe5c] rounded-full justify-center items-center">✦</div>
//                 <h6 className="text-xl font-bold text-[#1B2340]">Career Shape AI Assistant</h6>
//                 <p className="text-center  text-[15px] text-[#6B7391]">Hello! I Career Shape AI Assistant. I can help you manage recruitment tasks, create
//                     job descriptions, review applications, manage tests, analyze skills and understand your dashborad. How can I help you today?
//                 </p>
//             </div>
//             <div className="w-full grid grid-cols-2 gap-3 ">
//                 {Question.map((el, indx) => {
//                     return <button key={indx} className="border border-gray-300 p-3 rounded-xl text-[15px] font-bold text-[#1B2340] flex items-center text-start  hover:bg-[#E8ECFF] hover:border-[#3D5AFE]">{el}</button>
//                 })}
//             </div>
//             <div>
//                 <input type="text" placeholder="Ask about users,jobs,applications,tests..." value={askQues} onChange={(e) => {
//                     setaskQues(e.target.value)
//                     console.log(askQues)
//                 }}></input>
//             </div>
//         </div>
//     )
// }

// export default QuestionsAsk
import React, { useEffect } from 'react'
import { useState, useContext } from 'react'
import { AgentContext } from '../AdminContext/AdminAgentContext'
import Ans from './Ans'
const QuestionsAsk = (props) => {
    const [moreQuestion, setmoreQuestion] = useState([
        "Give me today's system summary.", "Show total registered users.", "Show all registered companies", "Show all job seekers", "Show all active job posts.", "Summarize applications and recruitment activity.", "Help me manage tests.", "Generate a Linkedin advertisement description", "Identify job posts with missing or unclear information.", "Show suspicious activities that need review.", "Explain how to manage users and profiles."
    ])

    const { questionSend, setquestionSend, showans, setshowans, fromAnsquestionSend, setfromAnsquestionSend, questionList, setquestionList, ansList, setansList } = useContext(AgentContext)
    console.log(questionSend)
    console.log(props.removeChat)
    const [askQues, setaskQues] = useState("")
    useEffect(() => {
        if (props.removeChat === true) {
            setaskQues("")
        }
    }, [props.removeChat])

    const Question = ["Give me today's system summary.", "Show total registered users.", "Show all registered companies.", "Show all jobseekers.", "Show all active job posts.", "Summarize applications and recruitment activity.", "Help me manage tests.", "Generate a LinkdIn advertisement description.", "Identify job posts with missing or unclear information.", "Show suspicious activities that need review.", "Explain how manage users and profiles?"]
    return (
        <div className="w-full">
            <div className={`w-full flex flex-col gap-3 px-3 pb-2 sm:pb-0 sm:px-10 xl:px-40 h-[350px] overflow-x-auto ${showans === false ? "flex" : "hidden"}`}>
                <div className={`w-full flex justify-center flex-col items-center gap-3 `}>
                    <div style={{ background: "linear-gradient(to right,#4A3AFF,#2B2299)" }} className="text-white text-[28px] flex w-15 h-15 shadow-lg shadow-[#3d5afe5c] rounded-full justify-center items-center">✦</div>
                    <h6 className="text-xl font-bold text-[#1B2340]">Career Shape AI Assistant</h6>
                    <p className="text-center  text-[15px] text-[#6B7391]">Hello! I Career Shape AI Assistant. I can help you manage recruitment tasks, create
                        job descriptions, review applications, manage tests, analyze skills and understand your dashborad. How can I help you today?
                    </p>
                </div>
                <div className={`w-full grid grid-cols-1 sm:grid-cols-2 gap-3 ${showans === false ? "flex" : "hidden"}`}>
                    {Question.map((el, indx) => {
                        return <button onClick={() => {
                            setquestionSend(el)
                            const list = [...questionList]
                            list.push(el)
                            setquestionList(list)
                            console.log(setquestionSend)
                            setshowans(true)
                        }} key={indx} className="border border-gray-300 p-3 rounded-xl text-[15px] font-bold text-[#1B2340] flex items-center text-start  hover:bg-[#E8ECFF] hover:border-[#3D5AFE]">{el}</button>
                    })}
                </div>


            </div>
            <div className={`w-full flex flex-col gap-3  h-[350px] ${showans === true ? "flex" : "hidden"} `}>
                <Ans />
            </div>
            <div className="flex  flex-col ">
                <div className={`flex border-t border-gray-300 pt-3 px-3 flex-row  gap-2 w-[930px] overflow-x-auto  ${showans === true ? "flex" : "hidden"} `}>
                    {moreQuestion.map((el) => {
                        return <button onClick={() => {
                            setfromAnsquestionSend(el)
                            const list = [...questionList]
                            list.push(el)
                            setquestionList(list)
                        }} className="w-full rounded-full py-2 px-3 font-bold text-[13px] border  border-gray-300 whitespace-nowrap ">{el}</button>
                    })}
                </div>
                {/* <div className="mt-3 px-3 w-full border-t border-gray-300 flex  gap-2 items-center justify-start">
                    <input className="mt-3 text-[16px] p-3 bg-[#F5F6FA] w-[75%] md:w-[90%] rounded-full" type="text" placeholder="Ask about users,jobs,applications,tests..." value={askQues} onChange={(e) => {
                        setaskQues(e.target.value)
                        console.log(askQues)
                        // const list = [...questionList]
                        // list.push(askQues)
                        // setquestionList(list)
                        props.setremoveChat(false)
                    }}></input>
                    <button onClick={() => {
                        setshowans(true)
                        const list = [...questionList]
                        list.push(askQues)
                        setquestionList(list)
                        setaskQues("")
                    }} className={`rounded-full w-[20%] md:w-[10%] font-bold text-white bg-[#3D5AFE] px-3 py-3 mt-3 ${askQues === "" ? "opacity-60" : "opacity-100"}`}>Send</button>
                </div> */}
                <div className="mt-3 px-3 w-full border-t border-gray-300 flex  gap-2 items-center justify-start">
                    <input className="mt-3 text-[16px] p-3 bg-[#F5F6FA] flex-1 min-w-0 rounded-full" type="text" placeholder="Ask about users,jobs,applications,tests..." value={askQues} onChange={(e) => {
                        setaskQues(e.target.value)
                        console.log(askQues)
                        // const list = [...questionList]
                        // list.push(askQues)
                        // setquestionList(list)
                        props.setremoveChat(false)
                    }}></input>
                    <button onClick={() => {
                        setshowans(true)
                        const list = [...questionList]
                        list.push(askQues)
                        setquestionList(list)
                        setaskQues("")
                    }} className={`rounded-full shrink-0 font-bold text-white bg-[#3D5AFE] px-3 py-3 mt-3 ${askQues === "" ? "opacity-60" : "opacity-100"}`}>Send</button>
                </div>
                {/* <div className="mt-3 px-3 w-full border-t border-gray-300 flex gap-2 items-center">

                    <input
                        className="mt-3 text-[16px] p-3 bg-[#F5F6FA] flex-1 min-w-0 rounded-full"
                        type="text"
                        placeholder="Ask about users,jobs,applications,tests..."
                        value={askQues}
                        onChange={(e) => {
                            setaskQues(e.target.value)
                            props.setremoveChat(false)
                        }}
                    />

                    <button
                        onClick={() => {
                            setshowans(true)
                            const list = [...questionList]
                            list.push(askQues)
                            setquestionList(list)
                            setaskQues("")
                        }}
                        className={`rounded-full shrink-0 font-bold text-white bg-[#3D5AFE] px-5 py-3 mt-3 ${askQues === "" ? "opacity-60" : "opacity-100"
                            }`}
                    >
                        Send
                    </button>

                </div> */}
            </div>
        </div>
    )
}

export default QuestionsAsk