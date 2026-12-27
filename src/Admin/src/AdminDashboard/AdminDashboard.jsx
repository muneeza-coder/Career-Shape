import React from 'react'
import SidebarAdmin from './SidebarAdmin'
import AdminContext from './AdminContext/AdminContext'
import JobseekerContext from './AdminContext/JobseekerContext'

const AdminDashboard = () => {
    return (
        <AdminContext>
            <JobseekerContext>
                <div className='flex'>
                    <SidebarAdmin />
                </div>

            </JobseekerContext>

        </AdminContext>
    )
}

export default AdminDashboard