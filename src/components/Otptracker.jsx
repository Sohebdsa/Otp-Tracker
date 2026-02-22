import React, { useEffect, useRef } from 'react'
import './otp.css'
import {useState} from 'react'
const Otptracker = () => {
const otp_digit=5;
const [otp,setOtp]=useState(new Array(otp_digit).fill(""))
const inputRef = useRef([])
    const handleChange=(e,idx)=>{
        const value=e.target.value;
        if(isNaN(value)) return; //alphabets conditions handle
        const newOtp=[...otp];
        newOtp[idx]=value
        setOtp(newOtp)
        if(value && value < otp_digit-1){ //handle focus change on new input
            {inputRef.current[idx+1].focus()}
    }
}
    const handleBack=(e,idx)=>{
        if(e.key==="Backspace"&& !otp[idx] && idx > 0){
            inputRef.current[idx-1].focus()//handle backspace and focus
        }
    }
    useEffect(()=>{
        if(inputRef.current[0]){
            inputRef.current[0].focus() //handle mounted focus
        }
    },[])
  return (
    <div className="container">
        <div className="inner">
            <h1>Otp Tracker</h1>
            <div className="otp-container">
                {otp.map((data,idx)=>(
                    (<input 
                        type="text" 
                        name="otp"
                        maxLength={1} //handle limit of otp in single box
                        key={idx}
                        value={data}
                        ref={(el)=>{inputRef.current[idx]=el}}
                        onChange={(e)=>{handleChange(e,idx)}} 
                        onKeyDown={(e)=>{handleBack(e,idx)}}
                    />)
                ))}
            </div>
        </div>
    </div>
  )
}

export default Otptracker
