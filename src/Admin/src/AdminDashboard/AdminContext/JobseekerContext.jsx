import React, { createContext, useState } from 'react'
export const jobseekeradcontext = createContext()
const JobseekerContext = (props) => {
    const [allj, setallj] = useState("")
    const [activej, setactivej] = useState("")
    const [disablej, setdisablej] = useState("")
    const [search, setsearch] = useState("")
    const [showCardsj, setshowCardsj] = useState("all")

    return (
        <jobseekeradcontext.Provider value={{ search, setsearch, disablej, setdisablej, activej, setactivej, allj, setallj, showCardsj, setshowCardsj }}>
            <div>
                {props.children}
            </div>
        </jobseekeradcontext.Provider>
    )
}

export default JobseekerContext