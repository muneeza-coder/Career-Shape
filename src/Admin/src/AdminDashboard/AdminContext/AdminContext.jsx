// import React, { createContext, useState } from 'react'
// export const AdminContexts = createContext()
// const AdminContext = (props) => {
//     const [showCards, setshowCards] = useState("all")
//     const [pending, setpending] = useState(0)
//     const [rejected, setrejected] = useState(0)
//     const [verfied, setverified] = useState(0)
//     const [allcards, setallcards] = useState(0)
//     const [searchComp, setsearchComp] = useState("")

//     const [editProfile, seteditProfile] = useState(false)
//     const [name, setname] = useState("Muneeza Zia")
//     const [jobTitle, setjobTitle] = useState("Platform Administratior")
//     const [phone, setphone] = useState("Not added")
//     const [About, setAbout] = useState("Reviews company verifications and keeps job posting safe")
//     const [Email, setEmmail] = useState("muneeza@gmail.com")
//     const [depAd, setdepAd] = useState("Operations")
//     const [city, setcity] = useState("Not added")
//     const [cancel, setcancel] = useState(false)
//     const [save, setsave] = useState(false)
//     return (

//         <div>
//             <AdminContexts.Provider value={{ save, setsave, cancel, setcancel, city, setcity, depAd, setdepAd, Email, setEmmail, About, setAbout, phone, setphone, jobTitle, setjobTitle, name, setname, editProfile, seteditProfile, searchComp, setsearchComp, allcards, setallcards, showCards, setshowCards, pending, setpending, rejected, setrejected, verfied, setverified }}>
//                 {props.children}
//             </AdminContexts.Provider>
//         </div>
//     )
// }

// export default AdminContext






import React, { createContext, useState } from 'react'
export const AdminContexts = createContext()
const AdminContext = (props) => {
    const [showCards, setshowCards] = useState("all")
    const [pending, setpending] = useState(0)
    const [rejected, setrejected] = useState(0)
    const [verfied, setverified] = useState(0)
    const [allcards, setallcards] = useState(0)
    const [searchComp, setsearchComp] = useState("")

    const [editProfile, seteditProfile] = useState(false)
    const [name, setname] = useState("Muneeza Zia")
    const [jobTitle, setjobTitle] = useState("Platform Administratior")
    const [phone, setphone] = useState("Not added")
    const [About, setAbout] = useState("Reviews company verifications and keeps job posting safe")
    const [Email, setEmmail] = useState("muneeza@gmail.com")
    const [depAd, setdepAd] = useState("Operations")
    const [city, setcity] = useState("Not added")
    const [cancel, setcancel] = useState(false)
    const [save, setsave] = useState(false)
    const [name1, setname1] = useState("")
    const [email1, setemail1] = useState("")
    const [city1, setcity1] = useState("")
    const [depAd1, setdepAd1] = useState("")
    const [about1, setabout1] = useState("")
    const [phone1, setphone1] = useState("")
    const [jobTitle1, setjobTitle1] = useState("")
    return (

        <div>
            <AdminContexts.Provider value={{ jobTitle1, setjobTitle1, phone1, setphone1, about1, setabout1, depAd1, setdepAd1, city1, setcity1, name1, setname1, email1, setemail1, save, setsave, cancel, setcancel, city, setcity, depAd, setdepAd, Email, setEmmail, About, setAbout, phone, setphone, jobTitle, setjobTitle, name, setname, editProfile, seteditProfile, searchComp, setsearchComp, allcards, setallcards, showCards, setshowCards, pending, setpending, rejected, setrejected, verfied, setverified }}>
                {props.children}
            </AdminContexts.Provider>
        </div>
    )
}

export default AdminContext

