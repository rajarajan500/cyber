import React from "react";

function Home() {
  return (
    <div className="px-2">
      <h1 className="font-bold font-anybody text-xl mt-4 mb-2">
        <i className="fa-solid fa-robot" /> CYBER SAFETY AND CYBER SECURITY :
      </h1>
      <div className="gap-5 flex flex-col px-2">
        <h1>
          In today’s digital world, the internet has become a part of our daily
          life. We use it for learning, communication, entertainment, and social
          media. But along with these benefits, there are also many dangers
          online. Cyber safety helps us protect our personal information and
          stay safe while using the internet.
        </h1>
        <img data-aos='fade-in'
          className="rounded  shadow-xl"
          src="https://th.bing.com/th/id/OIP.F7ox-lopJHNLayrOuIJiJQHaEO?w=300&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        />
      </div>
    </div>
  );
}

export default Home;
