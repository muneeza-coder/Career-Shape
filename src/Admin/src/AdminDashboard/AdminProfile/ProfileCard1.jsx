// import React from 'react'
// import { useContext } from 'react'
// import { AdminContexts } from '../AdminContext/AdminContext'

// const ProfileCard1 = () => {
//     const { editProfile, seteditProfile, city, setcity, depAd, setdepAd, Email, setEmmail, About, setAbout, phone, setphone, jobTitle, setjobTitle, name, setname } = useContext(AdminContexts)
//     const name1 = name
//     const city1 = city
//     const depAd1 = depAd
//     const adbout1 = About
//     const email1 = Email
//     const phone1 = phone
//     const jonTitle1 = jobTitle
//     console.log("name1", name1)
//     return (
//         <div className='border  border-gray-300 rounded-xl p-5 flex flex-wrap sm:flex-nowrap justify-between items-center bg-white mt-3 '>

//             <div className='flex items-center gap-4 '>
//                 <span className='rounded-full flex items-center justify-center font-bold text-3xl text-[#432277] bg-[#DBC9F7] p-10 h-10 w-10'>J</span>
//                 <div className='flex flex-col flex-wrap sm:flex-nowrap'>
//                     <h4 className='font-bold text-lg text-[#1B2340]'>Muneeza Zia</h4>
//                     <p className='text-[#6B7391] text-[15px] flex flex-wrap'>Platform Administrator Operations</p>
//                     <span className='flex gap-1 mt-2 flex-wrap sm:flex-nowrap'>
//                         <h6 className='rounded px-2 py-1 bg-[#E8ECFF]   text-[#3D5AFE] text-xs'>Administrator</h6>
//                         <h6 className='rounded px-2 py-1  bg-[#16B890]/20  text-[#16B890]  text-xs'>Active</h6>
//                     </span>
//                 </div>

//             </div>
//             {/* <button onClick={() => {
//                 seteditProfile(true)
//                 console.log("edit", editProfile)
//             }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Edit Profile</button>
//             <div className={`flex gap-2 ${editProfile===true}`}>
//                 <button onClick={() => {
//                 seteditProfile(true)
//                 console.log("edit", editProfile)
//             }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Cancel</button>
//         <button onClick={() => {
//                 seteditProfile(true)
//                 console.log("edit", editProfile)
//             }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Save Changes</button>
//             </div> */}
//             <button onClick={() => {
//                 seteditProfile(true)
//                 console.log("edit", editProfile)
//             }} className={`mt-3 sm:mt-0 ml-23 sm:ml-0 ${editProfile === false ? "flex" : "hidden"} bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-bold rounded-xl`}>Edit Profile</button>
//             <div className={`flex gap-2 ${editProfile === true ? "flex" : "hidden"}`}>
//                 <button onClick={() => {
//                     seteditProfile(false)
//                     if (name1 != name) {
//                         setname(name1)
//                     }
//                     if (phone1 != phone) {
//                         setphone(phone1)
//                     }
//                     if (email1 != Email) {
//                         setEmmail(email1)
//                     }
//                     if (adbout1 != About) {
//                         setAbout(adbout1)
//                     }
//                     if (city1 != city) {
//                         setcity(city1)
//                     }
//                     if (depAd1 != depAd1) {
//                         setdepAd(depAd1)
//                     }
//                     if (jonTitle1 != jobTitle) {
//                         setjobTitle(jonTitle1)
//                     }
//                     console.log("edit", editProfile)

//                 }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#E8ECFF] text-[#3D5AFE] whitespace-nowrap  active:scale-95 py-3 px-4 text-sm font-bold rounded-xl'>Cancel</button>
//                 <button onClick={() => {
//                     seteditProfile(false)
//                     console.log("edit", editProfile)
//                 }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-bold rounded-xl'>Save Changes</button>
//             </div>
//         </div>
//     )
// }

// export default ProfileCard1
import React from 'react'
import { useContext } from 'react'
import { AdminContexts } from '../AdminContext/AdminContext'

const ProfileCard1 = () => {
    const { save, setsave, about1, setabout1, jobTitle1, setjobTitle1, phone1, setphone1, depAd1, setdepAd1, city1, setcity1, name1, setname1, email1, setemail1, editProfile, seteditProfile, cancel, setcancel, city, setcity, depAd, setdepAd, Email, setEmmail, About, setAbout, phone, setphone, jobTitle, setjobTitle, name, setname } = useContext(AdminContexts)
    // const name1 = name
    // const city1 = city
    // const depAd1 = depAd
    // const adbout1 = About
    // const email1 = Email
    // const phone1 = phone
    // const jonTitle1 = jobTitle
    console.log("name1", name1)
    return (
        <div className='border  border-gray-300 rounded-xl p-5 flex flex-wrap sm:flex-nowrap justify-between items-center bg-white mt-3 '>

            <div className='flex items-center gap-4 '>
                <span className='rounded-full flex items-center justify-center font-bold text-3xl text-[#432277] bg-[#DBC9F7] p-10 h-10 w-10'>J</span>
                <div className='flex flex-col flex-wrap sm:flex-nowrap'>
                    <h4 className='font-bold text-lg text-[#1B2340]'>Muneeza Zia</h4>
                    <p className='text-[#6B7391] text-[15px] flex flex-wrap'>Platform Administrator Operations</p>
                    <span className='flex gap-1 mt-2 flex-wrap sm:flex-nowrap'>
                        <h6 className='rounded px-2 py-1 bg-[#E8ECFF]   text-[#3D5AFE] text-xs'>Administrator</h6>
                        <h6 className='rounded px-2 py-1  bg-[#16B890]/20  text-[#16B890]  text-xs'>Active</h6>
                    </span>
                </div>

            </div>
            {/* <button onClick={() => {
                seteditProfile(true)
                console.log("edit", editProfile)
            }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Edit Profile</button>
            <div className={`flex gap-2 ${editProfile===true}`}>
                <button onClick={() => {
                seteditProfile(true)
                console.log("edit", editProfile)
            }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Cancel</button>
        <button onClick={() => {
                seteditProfile(true)
                console.log("edit", editProfile)
            }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-semibold rounded-xl'>Save Changes</button>
            </div> */}
            <button onClick={() => {
                seteditProfile(true)
                console.log("edit", editProfile)
            }} className={`mt-3 sm:mt-0 ml-23 sm:ml-0 ${editProfile === false ? "flex" : "hidden"} bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-bold rounded-xl`}>Edit Profile</button>
            <div className={`flex gap-2 ${editProfile === true ? "flex" : "hidden"}`}>
                <button onClick={() => {
                    seteditProfile(false)
                    setcancel(true)
                    setsave(false)

                    // if (name1 != name) {
                    //     setname(name1)
                    // }
                    // if (phone1 != phone) {
                    //     setphone(phone1)
                    // }
                    // if (email1 != Email) {
                    //     setEmmail(email1)
                    // }
                    // if (adbout1 != About) {
                    //     setAbout(adbout1)
                    // }
                    // if (city1 != city) {
                    //     setcity(city1)
                    // }
                    // if (depAd1 != depAd1) {
                    //     setdepAd(depAd1)
                    // }
                    // if (jonTitle1 != jobTitle) {
                    //     setjobTitle(jonTitle1)
                    // }
                    console.log("edit", editProfile)

                }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#E8ECFF] text-[#3D5AFE] whitespace-nowrap  active:scale-95 py-3 px-4 text-sm font-bold rounded-xl'>Cancel</button>
                <button onClick={() => {
                    seteditProfile(false)
                    setcancel(false)
                    setsave(true)
                    console.log("saved", save)
                    if (save == true) {
                        if (email1 !== "") {
                            setEmmail(email1)
                        }
                        if (name1 !== "") {
                            setname(name1)
                        }
                        if (city1 !== "") {
                            setcity(city1)

                        }
                        if (about1 !== "") {
                            setAbout(about1)
                        }
                        if (jobTitle1 !== "") {
                            setjobTitle(jobTitle1)
                        }
                        if (depAd1 !== "") {
                            setdepAd(depAd1)
                        }
                        if (phone1 !== "") {
                            setphone(phone1)
                        }



                        console.log("saved")
                    }
                    console.log("edit", editProfile)
                }} className=' mt-3 sm:mt-0 ml-23 sm:ml-0 bg-[#3D5AFE] whitespace-nowrap text-[#ffff] active:scale-95 py-3 px-4 text-sm font-bold rounded-xl'>Save Changes</button>
            </div>
        </div>
    )
}

export default ProfileCard1