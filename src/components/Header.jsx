import React from 'react'

function Header() {
    const imglink ='https://media.istockphoto.com/vectors/cyber-security-and-information-or-network-protection-future-web-for-vector-id1181403907?k=20&m=1181403907&s=612x612&w=0&h=Z-tavO-KjrSEbSi76eMf7nD1VObSeeEnQ_IgaWljTpA='
  return (
    <div style={{backgroundImage:`url(${imglink})`}} className='border-b h-[200px]  flex justify-center text-right text-3xl gap-4 font-bold font-anybody flex-col px-3 w-full text-[#343a40]'><h1>CYBER</h1><h1>SAFETY</h1></div>
  )
}

export default Header