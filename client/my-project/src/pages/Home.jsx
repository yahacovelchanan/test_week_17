import React from 'react'
import { getData } from '../../api/api.js'
import { useState,useEffect} from 'react';






export default function Home() {
    const [data, setData] = useState([]);
    useEffect(() => {
        getDataLocal()
    }, [])

    async function getDataLocal() {
        const data = await getData();
        if(!data) return;
        setData(data);
    }
  return (

    <main className='h-dvh'>
        <h1 className='bg-gray-300 h-50 w-fool'>
        <p className='text-3xl float-left mt-18'>Search:</p>
        <input type="text" className='border mt-18 float-left bg-white h-15 w-50'/>
        <p className='text-3xl mt-18 float-left'>{"Year >"}</p>
        <input type="text" className='border mt-18 float-left bg-white h-15 w-50'/>
        <p className='text-3xl  float-left mt-18'>{"Year <"}</p>
        <input type="text" className='border mt-18 float-left bg-white h-15 w-50'/>
        <button className='border float-left mt-18 bg-white h-15 w-20'>Filter</button>
        </h1>
        <table className='border-collapse w-full mt-4'>
    <tr>
    <th className='border-2 border-black border-solid'>eventid</th>
    <th className='border-2 border-black border-solid'>iyear</th>
    <th className='border-2 border-black border-solid'>country_txt</th>
    <th className='border-2 border-black border-solid'>region_txt</th>
    <th className='border-2 border-black border-solid'>city</th>
    <th className='border-2 border-black border-solid'>summary</th>
    <th className='border-2 border-black border-solid'>attacktype1_txt</th>
    <th className='border-2 border-black border-solid'>targsubtype1_txt</th>
    <th className='border-2 border-black border-solid'>corp1</th>
    <th className='border-2 border-black border-solid'>target1</th>
    <th className='border-2 border-black border-solid'>motive</th>
    </tr>
    </table>
    <div className='bg-amber-300 h-100'>{
                  
                
                    <div className='bg-amber-800 h-20 w-20'>{setData(data)}</div>
                
            }</div>
        
    </main>
  )
}

