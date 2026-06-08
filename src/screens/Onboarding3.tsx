import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Shield } from "lucide-react";

export default function Onboarding3() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-64 h-64 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mb-12">
          <Shield className="w-32 h-32 text-green-600" />
        </div>
        <h1 className="text-3xl text-center mb-6 text-gray-900">
          Mobilidade colaborativa e segura
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8 max-w-md">
          Receba alertas da comunidade, evite áreas de risco e ajude outros usuários compartilhando informações.
        </p>
      </div>
      <div className="p-6">
        <Button
          onClick={() => navigate("/login")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
        >
          Começar
        </Button>
      </div>
    </div>
  );
}
