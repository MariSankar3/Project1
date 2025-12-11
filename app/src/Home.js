import Navigationbar from "./Navigationbar";
import LoadingScreen from "./LoadingScreen";
import { useState } from "react";
import "./home.css";
import DoctorSection from "./doctorsection";

function Home() {
    const [isLoading, setIsLoading] = useState(true);
   if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }
  return (
    <div className="App">
      <header className="App-header">
      <Navigationbar />
      <DoctorSection />
      </header>
    </div>
  );
}
export default Home;