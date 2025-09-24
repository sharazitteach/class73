import Card from "../components/Card";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card header="Home" footer="Welcome to the home page" imageSrc="/shari.jpg" imageAlt="Home image" />
    </div>
  );
}
