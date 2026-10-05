import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Sponsors from "@/components/Sponsors";

const Index = () => {
  return (
    <div className="space-y-20 pb-20">
      <Hero />
      <Programs />
      <Sponsors title="Our Sponsors"/>
    </div>
  );
};

export default Index;