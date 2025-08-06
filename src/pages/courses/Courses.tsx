import React from 'react'
import Button from '../../components/ui/button/Button'
import BasicTableOne from '../../components/tables/BasicTables/BasicTableOne'
import { useNavigate } from 'react-router'

const Courses = () => {
  const navigate=useNavigate()
  return (
    <div className='flex flex-col gap-4'>
    <div className='w-full flex justify-end'>
      <Button onClick={()=>navigate('/course/add')}>Add Courses</Button>
    </div>
        <BasicTableOne />
  </div>
  )
}

export default Courses