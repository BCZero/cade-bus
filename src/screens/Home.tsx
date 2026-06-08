import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { MapPin, Target, Bus, Bell, Shield, Newspaper, User, Wallet } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 pb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl">CadeBus</h1>
          <div className="flex gap-3">
            <button onClick={() => navigate("/notifications")} className="relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </button>
            <button onClick={() => navigate("/profile")}>
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>

        <h2 className="text-xl mb-4">Para onde você vai hoje?</h2>

        <div className="space-y-3">
          <div className="flex items-center bg-white text-gray-900 rounded-lg p-3">
            <MapPin className="w-5 h-5 text-blue-600 mr-3" />
            <Input placeholder="Local atual" className="border-0 p-0 focus-visible:ring-0" />
          </div>

          <div className="flex items-center bg-white text-gray-900 rounded-lg p-3">
            <Target className="w-5 h-5 text-red-600 mr-3" />
            <Input placeholder="Destino" className="border-0 p-0 focus-visible:ring-0" />
          </div>
        </div>

        <Button onClick={() => navigate("/route")} className="w-full mt-4 bg-white text-blue-600 hover:bg-gray-100 py-6">
          Buscar rota
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-6">
        <h3 className="text-lg mb-4 text-gray-900">Atalhos rápidos</h3>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => navigate("/map")} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-3">
              <Bus className="w-7 h-7 text-blue-600" />
            </div>
            <span className="text-gray-900">Minhas linhas</span>
          </button>

          <button onClick={() => navigate("/alerts")} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-3">
              <Bell className="w-7 h-7 text-orange-600" />
            </div>
            <span className="text-gray-900">Alertas</span>
          </button>

          <button onClick={() => navigate("/safety")} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-3">
              <Shield className="w-7 h-7 text-green-600" />
            </div>
            <span className="text-gray-900">Segurança</span>
          </button>

          <button onClick={() => navigate("/news")} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-3">
              <Newspaper className="w-7 h-7 text-purple-600" />
            </div>
            <span className="text-gray-900">Mural</span>
          </button>
        </div>

        {/* Digital Wallet Quick Access */}
        <div onClick={() => navigate("/wallet")} className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white cursor-pointer hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-2">
                <Wallet className="w-5 h-5 mr-2" />
                <span className="text-sm opacity-90">Carteira Digital</span>
              </div>
              <p className="text-3xl">R$ 32,00</p>
            </div>
            <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
              Adicionar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
