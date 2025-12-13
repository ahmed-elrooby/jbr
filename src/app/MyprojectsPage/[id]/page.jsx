import ProjectDetails from '@/components/ProjectDetails/ProjectDetails'
import React from 'react'

const page = ({params}) => {
    const {id}=React.use(params)
  return <>
  <ProjectDetails id={id}/>
  </>
}

export default page
