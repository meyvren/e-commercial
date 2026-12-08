import Header from "@/components/header";
import Main from "@/components/main";
import Footer from "@/components/footer";
import { goods } from "../../data/test_data";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-[#050505]">

      <Header goods={goods}/>

      <Main goods={goods}/>

      <Footer/>
    
    </div>
  );
}
