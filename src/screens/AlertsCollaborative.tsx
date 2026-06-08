import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowLeft, AlertTriangle, Bus, ThumbsUp, ThumbsDown } from "lucide-react";

export default function AlertsCollaborative() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center">
        <button onClick={() => navigate("/home")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Alertas Colaborativos</h1>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 mb-6 shadow-lg">
          <h2 className="text-2xl mb-2">Ajude a comunidade</h2>
          <p className="text-blue-100">
            Confirme ou reporte alertas para ajudar outros usuários
          </p>
        </div>

        {/* Alert Validation */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <p className="text-gray-600 mb-4">Você está próximo a um alerta:</p>

          <div className="space-y-4">
            <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4">
              <div className="flex items-start mb-4">
                <AlertTriangle className="w-6 h-6 text-amber-600 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-lg mb-1">Acidente na via</h3>
                  <p className="text-sm text-gray-600">Av. Principal, 500m à frente</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Reportado há 15 minutos • 12 confirmações
                  </p>
                </div>
              </div>

              <p className="mb-4">Esse alerta ainda é válido?</p>

              <div className="flex gap-3">
                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Sim
                </Button>
                <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                  <ThumbsDown className="w-4 h-4 mr-2" />
                  Não
                </Button>
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
              <div className="flex items-start mb-4">
                <Bus className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-lg mb-1">Ônibus com defeito</h3>
                  <p className="text-sm text-gray-600">Linha 123 - Sentido Centro</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Reportado há 8 minutos • 5 confirmações
                  </p>
                </div>
              </div>

              <p className="mb-4">Esse alerta ainda é válido?</p>

              <div className="flex gap-3">
                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Sim
                </Button>
                <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                  <ThumbsDown className="w-4 h-4 mr-2" />
                  Não
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Send New Alert */}
        <Button onClick={() => navigate("/send-alert")} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
          <AlertTriangle className="w-5 h-5 mr-2" />
          Enviar novo alerta
        </Button>

        {/* Community Impact */}
        <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6">
          <h3 className="text-lg mb-3">Sua contribuição</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-3xl text-blue-600 mb-1">24</p>
              <p className="text-sm text-gray-600">Alertas enviados</p>
            </div>
            <div className="text-center">
              <p className="text-3xl text-green-600 mb-1">86</p>
              <p className="text-sm text-gray-600">Confirmações feitas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
