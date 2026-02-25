import React from 'react'

const Student = () => {
    const sname="Abc";
    const course="MCA";
    const year="2026";
  return (
    <>
    <h1>Student Details</h1>
    <h2 style={{color:"green"}}>Student Name: {sname}</h2>
    <h2>Course: {course}</h2>
    <h2>Year: {year}</h2>
    </>

)
}

export default Student