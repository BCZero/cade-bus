import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Clock, DollarSign, Shield, Bus, Train, Footprints } from "lucide-react";

export default function RouteDisplay() {
  const navigate = useNavigate();

  const routes = [
    { id: 1, type: "Mais rápida", duration: "35 min", icon: Clock, color: "green", price: "R$ 6,50", modes: ["bus", "walk"], isBest: true },
    { id: 2, type: "Mais econômica", duration: "45 min", icon: DollarSign, color: "blue", price: "R$ 5,50", modes: ["bus", "bus", "walk"] },
    { id: 3, type: "Mais segura", duration: "38 min", icon: Shield, color: "purple", price: "R$ 7,00", modes: ["bus", "metro", "walk"], note: "Evita pontos de risco" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center">
        <button onClick={() => navigate("/home")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Rotas sugeridas</h1>
      </div>

      {/* Routes List */}
      <div className="p-6 space-y-4">
        {routes.map((route) => (
          <div key={route.id} className={`bg-white rounded-2xl shadow-md p-6 border-2 ${route.isBest ? "border-green-500" : "border-transparent"} relative`}>
            {route.isBest && (
              <Badge className="absolute -top-3 left-6 bg-green-500 text-white">
                Recomendada
              </Badge>
            )}

            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start">
                <div className={`w-12 h-12 bg-${route.color}-100 rounded-full flex items-center justify-center mr-4`}>
                  <route.icon className={`w-6 h-6 text-${route.color}-600`} />
                </div>
                <div>
                  <h3 className="text-xl mb-1">{route.type}</h3>
                  <p className="text-gray-600">{route.duration}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl text-blue-600">{route.price}</p>
              </div>
            </div>

            {/* Transport Modes */}
            <div className="flex items-center gap-2 mb-4">
              <p className="text-sm text-gray-600 mr-2">Inclui:</p>
              {route.modes.includes("bus") && (
                <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  <Bus className="w-4 h-4" />
                  <span>Ônibus</span>
                </div>
              )}
              {route.modes.includes("metro") && (
                <div className="flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                  <Train className="w-4 h-4" />
                  <span>Metrô</span>
                </div>
              )}
              {route.modes.includes("walk") && (
                <div className="flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  <Footprints className="w-4 h-4" />
                  <span>Caminhada</span>
                </div>
              )}
            </div>

            {route.note && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-purple-800 flex items-center">
                  <Shield className="w-4 h-4 mr-2" />
                  {route.note}
                </p>
              </div>
            )}

            <Button onClick={() => navigate("/map")} className={`w-full ${route.isBest ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} text-white`}>
              Usar esta rota
            </Button>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="p-6 pt-0">
        <p className="text-center text-sm text-gray-500">
          As rotas são calculadas com base em tempo real e dados colaborativos
        </p>
      </div>
    </div>
  );
}
