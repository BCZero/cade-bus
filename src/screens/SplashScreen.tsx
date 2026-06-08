import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Bus } from "lucide-react";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding-1");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center text-white px-6">
      <div className="mb-8 animate-bounce">
        <Bus className="w-24 h-24" />
      </div>
      <h1 className="text-5xl mb-4">CadeBus</h1>
      <p className="text-xl text-center mb-2">
        Mobilidade inteligente para quem usa ônibus.
      </p>
      <p className="text-lg text-center opacity-90">
        Informação em tempo real.
      </p>
      <p className="text-lg text-center opacity-90">
        Mais segurança no seu caminho.
      </p>
    </div>
  );
}
