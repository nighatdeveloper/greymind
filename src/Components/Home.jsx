import React from "react";
import Hero from "./Hero";
import GreyMind from "./GreyMind";
import ReebootWork from "./ReebootWork";
import ReebootYou from "./ReebootYou";
import Discover from"./Discover";
import Privacy from "./Privacy";
import Principles from "./Principles";
import BackendResearch from "./BackendResearch";
import RealPeople from "./RealPeople";
import WorkAtHome from "./WorkAtHome";
import ResearchSection from "./ResearchSection";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function Home() {
  return (
    <section id="home">
      <Hero />
      <GreyMind />
      <ReebootWork /> 
      <ReebootYou/>
      <Discover/>
       <Privacy/>
       <Principles/>
       <BackendResearch/>
       <RealPeople/>
       <WorkAtHome/>
       <ResearchSection/>
      <Testimonials />
      <Footer />
    </section>
   
  );
}
