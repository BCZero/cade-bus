import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowLeft, AlertTriangle, Clock, ArrowRight } from "lucide-react";

export default function SafetyModule() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center">
        <button onClick={() => navigate("/home")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Módulo de Segurança</h1>
      </div>

      {/* Warning Card */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-6 mb-6 shadow-lg">
          <div className="flex items-start mb-4">
            <AlertTriangle className="w-8 h-8 mr-3 flex-shrink-0" />
            <div>
              <h2 className="text-2xl mb-2">
                Atenção à segurança do seu trajeto
              </h2>
            </div>
          </div>
        </div>

        {/* Safety Info */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h3 className="text-lg mb-4">Informações de segurança</h3>

          <div className="space-y-4">
            <div className="flex items-start bg-red-50 border border-red-200 rounded-lg p-4">
              <AlertTriangle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="mb-1">Alto índice de ocorrências nesta parada</p>
                <p className="text-sm text-gray-600">
                  Baseado em relatos da comunidade
                </p>
              </div>
            </div>

            <div className="flex items-start bg-amber-50 border border-amber-200 rounded-lg p-4">
              <Clock className="w-5 h-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="mb-1">Horário de risco</p>
                <p className="text-sm text-gray-600">20h – 23h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h3 className="text-lg mb-4">Sugestões para sua segurança</h3>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors">
              <div className="flex items-center">
                <ArrowRight className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-left">Descer uma parada antes</span>
              </div>
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors">
              <div className="flex items-center">
                <ArrowRight className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-left">Descer uma parada depois</span>
              </div>
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </button>
          </div>

          <Button onClick={() => navigate("/route")} className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-6">
            Aplicar sugestão
          </Button>
        </div>

        {/* Safety Tips */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6">
          <h3 className="text-lg mb-4">Dicas de segurança</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Sempre fique atento ao seu entorno</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Evite usar celular em áreas de risco</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Prefira pontos de ônibus bem iluminados</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Compartilhe sua localização com pessoas de confiança</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
