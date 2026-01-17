import React from "react";

function Threats() {
  return (
    <div className="px-2 flex flex-col">
      <h1 className="text-xl font-bold font-anybody ">THREATS AND ATTACKS:</h1>
      <h1 className="text-center">
        Cyber threats are harmful activities done through the internet. Some
        common cyber threats include:
      </h1>
      <div className="p-2">
        <h1 className="font-bold font-anybody pt-4">
          PHISHING AND SOCIAL ENGINEERING :
        </h1>
        <h1>Tricking people into revealing sensitive information</h1>
      </div>
      <div className="p-2">
        <h1 className="font-bold font-anybody pt-4">
          MALWARE :
        </h1>
        <h1>Malicious software that disrupt system or encrupt data</h1>
      </div>
      <div className="p-2">
        <h1 className="font-bold font-anybody pt-4">
          DDOS ATTACKS :
        </h1>
        <h1>overwhelming systems with traffic to make them unavailable</h1>
      </div>
      <div className="p-2">
        <h1 className="font-bold font-anybody pt-4">
          DATA BREANCHES :
        </h1>
        <h1>unauthorized access and theft of sensitive data</h1>
      </div>
    </div>
  );
}

export default Threats;
