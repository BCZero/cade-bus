import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowLeft, User, Bus, Heart, Settings, Shield, Bell, LogOut, ChevronRight } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  const favoriteLines = [
    { id: 1, number: "123", name: "Centro - Zona Sul" },
    { id: 2, number: "456", name: "Terminal - Shopping" },
    { id: 3, number: "789", name: "Universidade - Centro" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6">
        <button onClick={() => navigate("/home")} className="mb-4">
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mr-4">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-2xl mb-1">Meu perfil</h1>
            <p className="text-blue-100">usuario@email.com</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <p className="text-2xl text-blue-600 mb-1">156</p>
            <p className="text-xs text-gray-600">Viagens</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <p className="text-2xl text-green-600 mb-1">24</p>
            <p className="text-xs text-gray-600">Alertas</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <p className="text-2xl text-purple-600 mb-1">3</p>
            <p className="text-xs text-gray-600">Favoritas</p>
          </div>
        </div>

        {/* Favorite Lines */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <div className="flex items-center mb-4">
            <Heart className="w-5 h-5 text-red-500 mr-2" />
            <h2 className="text-lg">Linhas favoritas</h2>
          </div>
          <div className="space-y-3">
            {favoriteLines.map((line) => (
              <div key={line.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3">
                    <Bus className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Linha {line.number}</p>
                    <p className="text-sm text-gray-600">{line.name}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-lg mb-4">Preferências</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center">
                <Bus className="w-5 h-5 text-blue-600 mr-3" />
                <span>Preferências de rota</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-green-600 mr-3" />
                <span>Configurações de segurança</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center">
                <Bell className="w-5 h-5 text-orange-600 mr-3" />
                <span>Notificações</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center">
                <Settings className="w-5 h-5 text-gray-600 mr-3" />
                <span>Configurações gerais</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Logout */}
        <Button onClick={() => navigate("/")} variant="outline" className="w-full border-2 border-red-200 text-red-600 hover:bg-red-50 py-6">
          <LogOut className="w-5 h-5 mr-2" />
          Sair
        </Button>

        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg mb-2">CadeBus</h3>
            <p className="text-sm text-gray-600 mb-1">Mais previsibilidade.</p>
            <p className="text-sm text-gray-600 mb-1">Mais segurança.</p>
            <p className="text-sm text-gray-600">Mais controle do seu deslocamento.</p>
            <p className="text-xs text-gray-500 mt-4">Versão 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
