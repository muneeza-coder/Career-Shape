// // import React from 'react'
// // import Navbar from './Home/Navbar.jsx'
// // import { Route, Routes } from 'react-router-dom'
// // import Home from './pages/Home.jsx'
// // import Company from './pages/Company.jsx'
// // import Emplyee from './pages/Emplyee.jsx'
// // import bgimg from './assets/bluw.jpg'
// // import SliderContent from './Home/SliderContent.jsx'
// // const App = () => {
// //   return (

// //     <div
// //       style={{
// //         backgroundImage: `url(${bgimg})`,
// //         backgroundSize: 'cover',
// //         backgroundPosition: 'center',
// //         backgroundRepeat: 'no-repeat',
// //       }}
// //       className='min-h-screen w-full flex flex-col'>

// //       <Navbar />
// //       <SliderContent />
// //       {/* // Changed h-screen to min-h-screen */}
// //       <Routes>
// //         <Route path='/' element={<Home />} />
// //         <Route path='/company' element={<Company />} />
// //         <Route path='/jobseeker' element={<Emplyee />} />

// //       </Routes>
// //     </div>
// //   )
// // }

// // export default App
// import React from 'react'
// import Navbar from './Home/Navbar.jsx'
// import { Route, Routes } from 'react-router-dom'
// import Home from './pages/Home.jsx'
// import Company from './pages/Company.jsx'
// import Emplyee from './pages/Emplyee.jsx'
// import bgimg from './assets/bluw.jpg'
// import SliderContent from './Home/SliderContent.jsx'
// const App = () => {
//   return (

//     <div
//       className='h-screen w-full flex flex-col bg-[#b9e0f62e]'>

//       <Navbar />
//       <SliderContent />
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/company' element={<Company />} />
//         <Route path='/jobseeker' element={<Emplyee />} />

//       </Routes>
//     </div>
//   )
// }

// export default App
// import React from 'react'
// import Navbar from './Home/Navbar.jsx'
// import { Route, Routes } from 'react-router-dom'
// import Home from './pages/Home.jsx'
// import Company from './pages/Company.jsx'
// import Emplyee from './pages/Emplyee.jsx'
// import bgimg from './assets/bluw.jpg'
// import SliderContent from './Home/SliderContent.jsx'
// const App = () => {
//   return (

//     <div
//       style={{
//         backgroundImage: `url(${bgimg})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//       className='min-h-screen w-full flex flex-col'>

//       <Navbar />
//       <SliderContent />
//       {/* // Changed h-screen to min-h-screen */}
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/company' element={<Company />} />
//         <Route path='/jobseeker' element={<Emplyee />} />

//       </Routes>
//     </div>
//   )
// }

// export default App

// import { Route, Routes } from 'react-router-dom'
// import Home from './pages/Home.jsx'
// import Company from './pages/Company.jsx'
// import Emplyee from './pages/Emplyee.jsx'
// import Main from './Home/Main.jsx'
// import Signup1 from './Signup/Signup1.jsx'
// import Login1 from './Login/Login1.jsx'
// import AboutYou from './jobseeker profile/Aboutyou.jsx'
// import SideBar from './jobseeker profile/Sidebar1.jsx'
// import Company_detail from './Company_Profile/Company_details.jsx'
// import Company_DB from './Company_DB/Sidebar.jsx'
// import TellAbout from './jobseeker profile/Tellabout.jsx'

// import AdminProfile from './AdminProfile/AdminProfile.jsx'
// import AdminDashboard from './AdminDashboard/AdminDashboard.jsx'
// const App = () => {
//   return (

//     <div
//       className='flex flex-col h-full w-full '>
//       <Routes>
//         <Route path='/' element={<Main />} />
//         <Route path='/Signup' element={<Signup1 />} />
//         <Route path='/company' element={<Company />} />
//         <Route path='/jobseeker' element={<Emplyee />} />
//  <Route path='/login' element={<Login1 />} />
//  <Route path='/jobseekerprofile' element={<AboutYou/>}/>
//         <Route path='/login' element={<Login1 />} />
//         <Route path='/Company_Detail' element={< Company_detail/>}/>
//         <Route path='/Company_Dashboard' element={<Company_DB/>}/>
//         <Route path='/adminprofile' element={<AdminProfile />} />
//         <Route path='/login' element={<Login1 />} />
//         <Route path='/admindashboard' element={<AdminDashboard />} />
//       </Routes>
//     </div>
//   )
// }

// export default App
import { Route, Routes } from 'react-router-dom'
import Main from './Home/Main.jsx'
import Signup1 from './Authentication/src/Signup/Signup1.jsx'
import Login1 from './Authentication/src/Login/Login1.jsx'
import AboutYou from './Jobseeker/src/jobseeker profile/Aboutyou.jsx'
import SideBar from './Jobseeker/src/jobseeker profile/Sidebar1.jsx'
import Company_detail from './Company/src/Company_Profile/Company_details.jsx'
import Company_DB from './Company/src/Company_DB/MainDB.jsx'
import AdminProfile from "./Admin/src/AdminDashboard/AdminProfile/AdminProfile.jsx"
import AdminDashboard from './Admin/src/AdminDashboard/AdminDashboard.jsx'
import MainPart from './Splash Screen/MainPart.jsx'
import AdminOverview from './Admin/src/AdminDashboard/Admin Overview/AdminOverview.jsx'
import AdminModerate from './Admin/src/AdminDashboard/AdminModerate/AdminModerate.jsx'
import Admincompanies from './Admin/src/AdminDashboard/Admincompanies/Admincompanies.jsx'
import AdminJobseeker from './Admin/src/AdminDashboard/AdminJobseeker/AdminJobseeker.jsx'
import AdminAgent from './Admin/src/AdminDashboard/AdminAgent/AdminAgent.jsx'

const App = () => {
  return (

    <div
      className='flex flex-col h-full w-full '>
      {/* <NetBackground /> */}
      <Routes>
        <Route path='/' element={<MainPart />} />
        <Route path='home' element={<Main />} />
        <Route path="admin-overview" element={<AdminOverview />} />
        <Route path="admin-profile" element={<AdminProfile />} />
        <Route path="admin-moderate" element={<AdminModerate />} />
        <Route path="admin-companies" element={<Admincompanies />} />
        <Route path="admin-jobseeker" element={<AdminJobseeker />} />
        <Route path="admin-ai-agent" element={<AdminAgent />} />



        <Route path='/Signup' element={<Signup1 />} />
        <Route path='/login' element={<Login1 />} />
        <Route path='/aboutYou' element={<AboutYou />} />
        <Route path='/sidebar' element={<SideBar />} />
        <Route path='/jobseekerprofile' element={<AboutYou />} />
        <Route path='/Company_Detail' element={< Company_detail />} />
        <Route path='/Company_Dashboard' element={<Company_DB />} />
        <Route path='/adminprofile' element={<AdminProfile />} />
        <Route path='/admindashboard' element={<AdminDashboard />} />
        {/* <Route path="/splashscreen" element={<MainPart />} /> */}
      </Routes>
    </div>
  )
}

export default App