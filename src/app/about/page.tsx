import Card from "../../components/Card";

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card header="About" footer="Learn more about us" imageSrc="/shari.jpg" imageAlt="About image" />
    </div>
  );
};

export default About;