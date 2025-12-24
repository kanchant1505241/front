import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { toast } from 'sonner'

function AdminLayout() {

const user = localStorage.getItem('user')

if(!user){
    toast.error("login required")
    return<Navigate to='/login' replace/>
}

if(user?.data?.role !=='ADMIN'){
    toast.error("login required")
    return<Navigate to='/login' />
} 



  return (
    <div>

      <Outlet/>

    </div>
  )
}

export default AdminLayout
