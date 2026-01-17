import React from "react";
import Tipssub from "./Tipssub";

function Tips() {
  return (
    <div className="pl-2 pt-3">
      <h1 className="mb-8">
        How can businesses and individuals guard against cyber threats
      </h1>
      <Tipssub
        title={"UPDATE YOUR SOFTWARE AND OS"}
        sub={"this means you benefit from the latest security patches"}
      />
      <Tipssub
        title={"USE ANTI VIRUS SOFTWARE"}
        sub={
          "security solution like Kaspersky premium will detect and remove threats .keep your software updated for the best level of protection"
        }
      />
      <Tipssub
        title={"USE STRONG PASSWORD"}
        sub={"ensure your password are not easily guessable"}
      />
      <Tipssub
        title={"DO NOT OPEN EMAIL ATTACHMENT FROM UNKNOWN SENDERS"}
        sub={"these could be infected with malware"}
      />
      <Tipssub
        title={"DO NOT CLICK ON LINKS IN NFAMILER WEBSITIES"}
        sub={"this is a comman way that malware is spread"}
      />
      <Tipssub
        title={"UNSECURE WIFI NETWORKIN PUBLIC PLACES"}
        sub={
          "unsecure network leave you vulnerable to man in the middle attacks"
        }
      />
    </div>
  );
}

export default Tips;
