import "./App.css";
import Hero from "./components/Hero";
import Content from "./components/Content";
import Card from "./UI/Card"
import kyc from './assets/images/kyc.jpg'
import automation from './assets/images/automation.jpg'
import cybersecurity from './assets/images/cybersecurity.jpg'
import software from './assets/images/software.jpg'
import Toggle from './UI/Toggle'

import Navbar from "./components/Navbar";
function App() {
  return (
    // <section >
    //   <div>
    //     <Navbar />
    //     <Hero />
    //     <Content />

    //     <div className="flex">
    //       <Card
    //         image={kyc}
    //         title={"KYC Solutions"}
    //         description={"Custom KYC solutions tailored to your needs"}
    //         buttonText={"View more"}
    //       />
    //       <Card
    //         image={automation}
    //         title={"Process Automation"}
    //         description={"AI powered business process automation solutions"}
    //         buttonText={"View more"}
    //       />

    //       <Card
    //         image={cybersecurity}
    //         title={"Cybersecurity Solutions"}
    //         description={"Protect your businesses most valuable asset - its data"}
    //         buttonText={"view more"}
    //       />

    //       <Card
    //         image={software}
    //         title={"Software Development"}
    //         description={"Custom software solutions built for whatever you need"}
    //         buttonText={"view more"}
    //       />
    //     </div>
       
    //   </div>
    //</section>

    <Toggle/>
  );
}

export default App;
