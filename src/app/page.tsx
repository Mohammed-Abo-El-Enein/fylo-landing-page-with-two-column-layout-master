import Image from "next/image";
import Img from "./components/img";
import A from "./components/a";
import H from "./components/H";
import P from "./components/p";
import Input from "./components/input";
import Button from "./components/button";
import Email from "./components/email";
import Phone from "./components/phone";
import About from "./About";
import Contact from "./Contact";
import IconSocial from "./iconSocial";
import Card from "./Card";

export default function Home() {
  return (
   <div className="w-[100vw] ">
  <div className="w-full flex justify-between items-center p-5">
      <div className="w-24 h-7">
        <Img src="/logo.svg" alt="Fylo logo" />
      </div>
      <div className="flex gap-5">
        <A href="features.html" text="Features" ccn="" />
        <A href="team.html" text="Team" ccn="" />
        <A href="signin.html" text="Sign In" ccn="" />
      </div>

      </div>
      <br />

        <div className="flex flex-col justify-center items-center text-center gap-5 mt-14 mb-14 lg:flex-row-reverse" >
          <div className=" flex justify-center " >
            <Img src="/illustration-1.svg" alt="Illustration of a person working on a computer"
             cn="mt-[20px] w-[80%] h-[100%] " />
          </div>
          <div className="flex flex-col items-center justify-center text-center gap-2.5">
            <H h1=" All your files in one secure location, accessible anywhere."/>
            <P txt=" Fylo stores your most important files in one secure location. 
              Access them wherever you need, share and collaborate with friends, 
              family, and co-workers." cn="p-[10px] "/>
              <br />
              <Input cn="text-[var(--Very-Dark-Blue)]"/>
              <Button btn="Get Started" />
          </div>

        </div>
<br />



     <div className="  w-full h-32  bg-center bg-no-repeat bg-cover
                       bg-[url('/bg-curve-mobile.svg')] 
                       lg:bg-[url('/bg-curve-desktop.svg')]
                       "></div> 

                       <div className="w-full h-full flex flex-col justify-around  text-center bg-[var(--Light-Grayish-Blue)]">
      
      <div className="flex flex-col lg:flex-row-reverse lg:justify-around ">


        <div className="flex justify-center   pt-[30px] pb-[30px]   ">
        <Img src="/illustration-2.svg" alt="" cn="w-[80%] max-w-[500px] h-auto mt-[20px] lg:w-[80%] lg:h-[80%]" />

        </div>

        
          <div className="flex flex-col  justify-center items-center gap-5 pt-[30px] pb-[30px] ">
          <H h2="Stay productive, wherever you are" />
          <br />
          <P txt="Never let location be an issue when accessing your files. Fylo has you 
                  covered for all of your file storage needs." cn=" text-left w-[350px]" />
          <P txt="Securely share files and folders with friends, family and colleagues for 
                  live collaboration. No email attachments required! " cn=" text-left w-[350px]"/>

            <div className="">
                 <A href="#" text="See how Fylo works" ccn="flex flex-row underline underline-offset-9 text-[var(--Moderate-Cyan)]" 
                 src="/icon-arrow.svg" alt="Arrow icon" cn=" w-[25px] h-[25px]" />
            </div>
            <Card/>
          </div>
         

</div>
 <br />
          <div className="w-full h-auto bg-[var(--Desaturated-Blue)]
          flex flex-col gap-7 p-[40px] lg:flex-row lg:justify-between  ">
            <div className="access">
              <H h3="Get early access today" cn="mb-[20px] text-[30px]"/>
              <P txt="It only takes a minute to sign up and our free starter tier is extremely generous. 
                      If you have any questions, our support team would be happy to help you." cn="lg:w-[470px] lg:text-left" />
            </div >
            <div className=" flex flex-col justify-center items-start">
            <Input cn="bg-[azure]  text-[azure]  lg:w-[400px] "/>
            <Button btn="Get Started For Free" cn="lg:w-[200px]" />
            </div>
          </div>




            <div className="w-[100%] bg-[var(--Very-Dark-Blue)] lg:flex flex-row justify-around items-center ">
              <div>
            <div className="w-30 h-10 m-10">
        <Img src="/logo.svg" alt="Fylo logo" />
      </div>

        <div className="flex flex-col gap-5 m-2.5">
       <Phone/>
       <Email />
       </div>

</div>
       
        <br />
        <br />
        <About/>
        <br />
        <Contact/>

        <IconSocial/>


      </div>
    </div>










































   </div>
  );
}
