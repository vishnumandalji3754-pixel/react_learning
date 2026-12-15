import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
//    const [data, setData] = useState([])
//     useEffect(() =>{
//        fetch("https://api.github.com/users/vishnumandalji3754-pixel")
//         .then(res => res.json())
//         .then(data => {
//             console.log(data);
//             setData(data)
            
//         })
//     }, [])
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-4xl'>Github follewrs:  {data.followers} 
    <img className='' alt="github_profile_pic" src={data.avatar_url}/>
    </div>

  )
}

export default Github

export const githubInfoLoader = async () => {
    const responce = await fetch('https://api.github.com/users/vishnumandalji3754-pixel')
    return responce.json()
}