import HeroHome from "../components/Home/Hero";
import CustomerLogo from "../components/Home/CustomerLogo";
import BenefitsGrid from "../components/Home/BenefitsGrid";
import FinalCta from "../components/Home/FinalCta";
import Historic from "../components/Home/Historic";
import MainLayout from './MainLayout';
import AIFirst from "../components/Home/Ai";

export default function Home() {
  return (
    <MainLayout>
      <main className="">
        <HeroHome />
        <CustomerLogo />
        <AIFirst />
        <BenefitsGrid />
        <Historic />
        <FinalCta />
      </main>
    </MainLayout>
  );
}
