import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Clock } from "lucide-react";

export default function Onboarding2() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-64 h-64 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center mb-12">
          <Clock className="w-32 h-32 text-orange-600" />
        </div>
        <h1 className="text-3xl text-center mb-6 text-gray-900">
          Chega de esperar no ponto sem resposta
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8 max-w-md">
          Descubra se o ônibus está atrasado, adiantado ou indisponível antes mesmo de sair de casa.
        </p>
      </div>
      <div className="p-6">
        <Button
          onClick={() => navigate("/onboarding-3")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
        >
          Próximo
        </Button>
      </div>
    </div>
  );
}
