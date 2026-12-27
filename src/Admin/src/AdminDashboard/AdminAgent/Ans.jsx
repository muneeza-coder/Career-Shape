// import React, { useContext, useState } from 'react'
// import { AgentContext } from '../AdminContext/AdminAgentContext'

// const Ans = () => {
//     const { questionSend, setquestionSend } = useContext(AgentContext)
//     const [moreQuestion, setmoreQuestion] = useState([
//         "Give me today's system summary.", "Show total registered users.", "Show all registered companies", "Show all job seekers", "Show all active job posts.", "Summarize applications and recruitment activity.", "Help me manage tests.", "Generate a Linkedin advertisement description", "Identify job posts with missing or unclear information.", "Show suspicious activities that need review.", "Explain how to manage users and profiles."
//     ])
//     return (
//         <div className="w-full gap-4 flex flex-col">
//             <div className="w-full flex justify-end">
//                 <p className="text-sm text-white p-3 bg-[#3D5AFE] rounded-xl ">{questionSend}</p>
//             </div>
//             <div className="flex gap-2 items-center ">
//                 <div style={{ background: "linear-gradient(to right,#4A3AFF,#2B2299)" }} className=" shrink-0 text-white text-lg flex w-10 h-10 shadow-lg shadow-[#3d5afe5c] rounded-full justify-center items-center">✦</div>
//                 <div>
//                     <p className=" bg-[#F5F6FA] text-sm text-[#1B2340] rounded-xl p-3 flex flex-wrap mr-40">Active job posts (8):
//                         1. Frontend Developer · Engineering · skills: react, css, typescript, testing · applicants: 2
//                         2. Product Designer · Design · skills: figma, research, prototyping, ux · applicants: 2
//                         3. Sales Manager · Sales · skills: negotiation, crm, leadership, b2b · applicants: 1
//                         4. Web Developer · Engineering · skills: communication · applicants: 0
//                         5. gry · Engineering · skills: excel · applicants: 0
//                         6. erhyty · Design · skills: excel · applicants: 0
//                         7. hjjj · HR · skills: bnhhhj · applicants: 0
//                         8. hjjj · Marketing · skills: hhjjhj · applicants: 0</p>
//                 </div>
//             </div>
//             <div className="flex flex-row  gap-3 w-[850px] overflow-y-auto">
//                 {moreQuestion.map((el) => {
//                     return <p className="w-full whitespace-nowrap bg-red-300">{el}</p>
//                 })}
//             </div>
//         </div>
//     )
// }

// export default Ans
import React, { useContext, useState } from 'react'
import { AgentContext } from '../AdminContext/AdminAgentContext'

const Ans = () => {
    const { questionSend, setquestionSend, fromAnsquestionSend, setfromAnsquestionSend, questionList, setquestionList, ansList, setansList } = useContext(AgentContext)

    return (
        <div className="w-full gap-4 flex flex-col overflow-x-auto mb-5 px-5">
            {questionList.map((el) => {
                return <div className="flex flex-col gap-3">
                    <div className="w-full flex justify-end">
                        <p className="text-sm text-white p-3 bg-[#3D5AFE] rounded-xl ">{el}</p>
                    </div>
                    <div className="flex gap-2 items-center ">
                        <div style={{ background: "linear-gradient(to right,#4A3AFF,#2B2299)" }} className=" shrink-0 text-white text-lg flex w-10 h-10 shadow-lg shadow-[#3d5afe5c] rounded-full justify-center items-center">✦</div>
                        <div>
                            <p className=" bg-[#F5F6FA] text-sm text-[#1B2340] rounded-xl p-3 flex flex-wrap mr-40">Managing users and profiles:
                                - Job seekers tab: search by name or email, see sign-up and last-login times, and remove accounts.
                                - Companies tab: approve or reject verification requests.
                                - Profile tab: update your own admin details.
                                - Ask me to disable, re-enable or delete an account by email. I always ask you to confirm first.

                                Incomplete profiles: the job seeker profile saved in this browser is missing: headline, skills, CV. Registered job seekers: 2.</p>
                        </div>
                    </div>
                </div>
            })}

        </div>
    )
}

export default Ans