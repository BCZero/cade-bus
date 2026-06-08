import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Bus, Users, Accessibility, AlertTriangle, Bell } from "lucide-react";

export default function MapView() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center">
        <button onClick={() => navigate("/home")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Linha 0XX – Sentido Centro</h1>
      </div>

      {/* Map Area - Simulated */}
      <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Bus className="w-16 h-16 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600">Mapa em tempo real</p>
            <p className="text-sm text-gray-500">Rastreando ônibus...</p>
          </div>
        </div>

        {/* Simulated bus marker */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-blue-600 text-white rounded-full p-3 shadow-lg animate-pulse">
            <Bus className="w-6 h-6" />
          </div>
        </div>

        {/* Route line simulation */}
        <svg className="absolute inset-0 w-full h-full">
          <path d="M 50 300 Q 150 200, 250 150 T 400 100" stroke="#3b82f6" strokeWidth="4" fill="none" strokeDasharray="8,4" opacity="0.5" />
        </svg>
      </div>

      {/* Bus Info Card */}
      <div className="p-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl mb-1">Linha 0XX</h2>
              <p className="text-gray-600">Sentido Centro</p>
            </div>
            <Badge className="bg-green-500 text-white">
              <Bus className="w-4 h-4 mr-1" />
              Ativo
            </Badge>
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <Bus className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-lg">Ônibus a 5 min</p>
                <p className="text-sm text-gray-600">Próxima chegada estimada</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                <Users className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-lg">Lotação: Moderada</p>
                <p className="text-sm text-gray-600">Cerca de 60% ocupado</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <Accessibility className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-lg">Acessível</p>
                <p className="text-sm text-gray-600">Para cadeirantes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
          <h3 className="flex items-center mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
            <span>Alertas próximos</span>
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">⚠️</span>
              <span>Trânsito intenso na Av. Principal</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">⚠️</span>
              <span>Atraso confirmado pela comunidade</span>
            </li>
          </ul>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6">
          <Bell className="w-5 h-5 mr-2" />
          Ativar alerta de chegada
        </Button>
      </div>
    </div>
  );
}
