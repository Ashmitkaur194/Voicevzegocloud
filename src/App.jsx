import React, { useEffect, useRef } from 'react'
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const App = () => {
  const zpRef = useRef(null);
  const containerRef = useRef(null);

  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "react_" + userID;

  const appID = 570693219;
  const serverSecret = "c41bfa1a86be58f40942691f6fe348be";

  const callID = "my_call_room";

  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    callID,
    userID,
    userName
  );

  // useEffect(() => {
  //   const zp = ZegoUIKitPrebuilt.create(TOKEN);
  //   zpRef.current = zp;

  //   // ✅ MUST ADD THIS
  //   zp.addPlugins({ ZIM });

  //   // ✅ THIS IS THE MOST IMPORTANT LINE YOU WERE MISSING
  //   zp.joinRoom({
  //     container: containerRef.current,
  //     scenario: {
  //       mode: ZegoUIKitPrebuilt.OneONoneCall,
  //     },
  //     showPreJoinView: false,
  //   });

  // }, []);


  useEffect(() => {
  const zp = ZegoUIKitPrebuilt.create(TOKEN);
  zpRef.current = zp;

  zp.addPlugins({ ZIM });

  zp.setCallInvitationConfig({
    onIncomingCallReceived: () => {
      console.log("Incoming...");
    },
  });

}, []);

  function invite(callType) {
    const targetUserID = prompt("Enter callee's userId");

    if (!targetUserID) return;

    const targetUser = {
      userID: targetUserID,
      userName: "react_" + targetUserID
    };

    zpRef.current.sendCallInvitation({
      callees: [targetUser],
      callType,
      timeout: 60,
    })
    .then((res) => {
      console.log("Invitation sent:", res);
    })
    .catch((err) => {
      console.error(err);
    });
  }

  return (
    <div className='w-full h-screen bg-black flex items-center justify-center'>

      {/* LEFT PANEL */}
      <div className='absolute top-10 left-10 bg-[#0d1014] p-5 border border-gray-600'>
        <h2 className='text-white'>User: {userName}</h2>
        <h2 className='text-white mb-4'>ID: {userID}</h2>

        <button
          className='block w-[150px] mb-2 bg-white p-2 rounded'
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
        >
          Voice Call
        </button>

        <button
          className='block w-[150px] bg-white p-2 rounded'
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}
        >
          Video Call
        </button>
      </div>

      {/* ✅ THIS CONTAINER IS REQUIRED */}
      <div
        ref={containerRef}
        style={{ width: "100vw", height: "100vh" }}
      />

    </div>
  );
}

export default App;