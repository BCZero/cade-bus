import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowLeft, Bell, Bus, AlertTriangle, Settings } from "lucide-react";

export default function Notifications() {
  const navigate = useNavigate();

  const notifications = [
    { id: 1, type: "arrival", title: "Seu ônibus está chegando", description: "Linha 123 chegará em 2 minutos", time: "Agora", icon: Bus, color: "green", unread: true },
    { id: 2, type: "delay", title: "Linha 123 com atraso", description: "Atraso estimado de 15 minutos", time: "Há 5 min", icon: AlertTriangle, color: "amber", unread: true },
    { id: 3, type: "safety", title: "Alerta de segurança no trajeto", description: "Ocorrência reportada próxima ao seu destino", time: "Há 10 min", icon: AlertTriangle, color: "red", unread: true },
    { id: 4, type: "info", title: "Nova integração disponível", description: "Agora você pode usar a carteira digital no metrô", time: "Ontem", icon: Bell, color: "blue", unread: false },
    { id: 5, type: "arrival", title: "Ônibus próximo", description: "Linha 456 a 5 minutos do ponto", time: "Ontem", icon: Bus, color: "green", unread: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <button onClick={() => navigate("/home")} className="mr-4">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl">Notificações</h1>
          </div>
          <button onClick={() => navigate("/home")}>
            <Settings className="w-6 h-6" />
          </button>
        </div>
        <p className="text-sm text-blue-100 ml-10">
          {notifications.filter((n) => n.unread).length} não lidas
        </p>
      </div>

      {/* Notifications List */}
      <div className="divide-y">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-4 flex items-start ${notification.unread ? "bg-blue-50" : "bg-white"} hover:bg-gray-50 transition-colors cursor-pointer`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${
                notification.color === "green" ? "bg-green-100" : notification.color === "amber" ? "bg-amber-100" : notification.color === "red" ? "bg-red-100" : "bg-blue-100"
              }`}
            >
              <notification.icon className={`w-6 h-6 ${
                  notification.color === "green" ? "text-green-600" : notification.color === "amber" ? "text-amber-600" : notification.color === "red" ? "text-red-600" : "text-blue-600"
                }`}
              />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-1">
                <h3 className={`pr-2 ${notification.unread ? "font-semibold" : ""}`}>
                  {notification.title}
                </h3>
                <span className="text-xs text-gray-500 whitespace-nowrap">{notification.time}</span>
              </div>
              <p className="text-sm text-gray-600">{notification.description}</p>
            </div>
            {notification.unread && (
              <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 mt-2 flex-shrink-0"></div>
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="p-6">
        <Button variant="outline" className="w-full border-2" onClick={() => navigate("/home")}>
          <Settings className="w-5 h-5 mr-2" />
          Gerenciar alertas
        </Button>

        <div className="mt-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5">
          <p className="text-sm text-gray-700">
            <span className="text-blue-600">💡</span> Configure seus alertas para receber notificações sobre linhas favoritas, atrasos e informações de segurança
          </p>
        </div>
      </div>
    </div>
  );
}
