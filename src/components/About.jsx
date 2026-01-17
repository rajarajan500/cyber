import React from "react";

function About() {
  return (
    <div className="flex gap-4 flex-col px-3 font-semibold  pt-4">
      <h1>
        Cyber security is the practice of protecting computer system ,network
        ,devices and data from digital attacks ,damage , or unauthorized access
        ,using technologies processes ,and human expertise to ensure data
        confidentiality ,integrity ,and availability(the CIA Traid).It involves
        layered defense ,including network security ,application security and
        information security ,definding against threats like phishing,malware,
        and ransomware to safeguard personal ,business and critical
        infrastructure data in an increasingly digital world
      </h1>
      <img data-aos='fade-in'
        className="rounded-lg"
        src="https://th.bing.com/th/id/OIP.jR5lCkPcq2KXu9y8YF-U0wHaFY?w=256&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
      />
      <div className="flex py-4 gap-4 px-2 flex-col bg-[#ced4da] ">
        <h1 className="font-bold font-anybody text-xl">
          KEY AREAS OF CYBER SECURITY
        </h1>
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold pt-2 ">NETWORK SECURITY:</h1>
            <h1 className="">Protecting network from intruders</h1>
          </div>
          <img
            className="w-[130px] ml-3 rounded h-[110px]"
            src="https://th.bing.com/th/id/OIP.rjRSJmHD-JfXkvzQqywu-gHaFc?w=249&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
        </div>
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold pt-2 ">APPLICATION SECURITY:</h1>
            <h1 className="">Protecting software and devices</h1>
          </div>
          <img
            className="w-[130px] ml-7 rounded h-[110px]"
            src="https://th.bing.com/th/id/OIP.MfQpAqMziwsZ6n_jX0fZ2wHaEo?w=243&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
        </div>{" "}
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold pt-2 ">INFORMATION SECURITY:</h1>
            <h1 className=" ">Protecting cloud based system and data</h1>
          </div>
          <img
            className="w-[130px] ml-2 rounded h-[110px]"
            src="https://th.bing.com/th/id/OIP.gZ6CHVgwEU4ynUVuGf6fAwHaE8?w=273&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
        </div>{" "}
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold pt-2 ">ENDPOINT SECURITY:</h1>
            <h1 className="">Protecting devices line mobils and laptops</h1>
          </div>
          <img
            className="w-[130px] ml-2 rounded h-[110px]"
            src="https://th.bing.com/th/id/OIP.oTChWTbI9g6Iwr63UcYaZQHaDX?w=344&h=159&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
        </div>{" "}
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold  pt-2 ">IDENTITY AND ACCESS MANAGEMENT:</h1>
            <h1 className="">user identities and permission</h1>
          </div>
          <img
            className="w-[130px] ml-2 rounded h-[110px]"
            src="https://th.bing.com/th/id/OIP.rjRSJmHD-JfXkvzQqywu-gHaFc?w=249&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
