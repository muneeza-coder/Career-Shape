// import { createContext, useState } from 'react'
// export const AgentContext = createContext()
// const AdminAgentContext = (props) => {
//     const [questionSend, setquestionSend] = useState("")
//     const [fromAnsquestionSend, setfromAnsquestionSend] = useState("")
//     const [showans, setshowans] = useState(false)
//     const [questionList, setquestionList] = useState([])
//     const [ansList, setansList] = useState([])
//     return (
//         <div>
//             <AgentContext.Provider value={{ questionSend, setquestionSend, showans, setshowans, fromAnsquestionSend, setfromAnsquestionSend }}>
//                 {props.children}
//             </AgentContext.Provider>
//         </div >
//     )
// }

// export default AdminAgentContext
import { createContext, useState } from 'react'
export const AgentContext = createContext()
const AdminAgentContext = (props) => {
    const [questionSend, setquestionSend] = useState("")
    const [fromAnsquestionSend, setfromAnsquestionSend] = useState("")
    const [showans, setshowans] = useState(false)
    const [questionList, setquestionList] = useState([])
    const [ansList, setansList] = useState(["Active job posts: Frontend Developer, Product Designer, Sales Manager, Web Developer, gry, erhyty, hjjj, hjjj"])
    return (
        <div>
            <AgentContext.Provider value={{ questionSend, setquestionSend, showans, setshowans, fromAnsquestionSend, setfromAnsquestionSend, questionList, setquestionList, ansList, setansList }}>
                {props.children}
            </AgentContext.Provider>
        </div >
    )
}

export default AdminAgentContext