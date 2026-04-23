import React, { useEffect, useRef } from 'react'
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const App = () => {
  const zpRef=useRef(null)
const userID = "user"+ Math.floor(Math.random()*1000); //user123 or user523...
const userName = "react_" + userID; //react_user123
const appID = 507110314;
const serverSecret = "981a63385101e58052dfa4e34ebf2b9d";

const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret,null, userID, userName);
useEffect(()=>{
  const zp = ZegoUIKitPrebuilt.create(TOKEN);
  zpRef.current=zp;
  zp.addPlugins({ ZIM });
},[TOKEN])


function invite(callType) {
   const targetUser = {
        userID:prompt("Enter callee's userId" ),
        userName:prompt("Enter callee's userName")
    };
   zpRef.current.sendCallInvitation({
    callees: [targetUser],
    callType,
    timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
   }).then((res) => {
    console.warn(res);
   })
   .catch((err) => {
   console.warn(err);
   });
}



  return (
  <div className='w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex items-center justify-center'>
    <div className='w-[500px] h-[400px] bg-[#0d1014] border-2 border-[#313030] flex flex-col items-center justify-center gap-[20px]'>
      <h2 className='text-[white] text-[20px]'>UserName: <span className='text-blue-500'>{userName}</span></h2>
      <h2 className='text-[white] text-[20px]'>UserID: <span className='text-blue-500'>{userID}</span></h2>

      <button className='w-[200px] h-[50px] rounded-2xl bg-white text-black cursor-pointer' onClick={()=>invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}>Voice Call</button>
      <button className='w-[200px] h-[50px] rounded-2xl bg-white text-black cursor-pointer' onClick={()=>invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}>Video Call</button>
    </div>
  </div>
  )
}

export default App