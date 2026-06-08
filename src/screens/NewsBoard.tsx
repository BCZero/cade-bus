import { useNavigate } from "react-router";
import { ArrowLeft, Megaphone, TrendingUp, Bus, Calendar } from "lucide-react";

export default function NewsBoard() {
  const navigate = useNavigate();

  const news = [
    { id: 1, title: "Aumento de tarifa a partir de 01/04", description: "Nova tarifa será de R$ 6,50 para ônibus urbanos", date: "28 de Mar", type: "official", icon: TrendingUp },
    { id: 2, title: "Nova integração com metrô", description: "Agora você pode usar a mesma carteira digital para metrô e ônibus", date: "25 de Mar", type: "official", icon: Bus },
    { id: 3, title: "Alteração temporária na frota", description: "Linha 123 operando com frota reduzida nos próximos 7 dias", date: "24 de Mar", type: "official", icon: Calendar },
    { id: 4, title: "Manutenção no terminal central", description: "Terminal passará por obras de modernização", date: "22 de Mar", type: "community", icon: Megaphone },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 flex items-center">
        <button onClick={() => navigate("/home")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl">Mural CadeBus</h1>
          <p className="text-sm text-blue-100">Informações oficiais e da comunidade</p>
        </div>
      </div>

      {/* News List */}
      <div className="p-6 space-y-4">
        {news.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${item.type === "official" ? "bg-blue-100" : "bg-purple-100"}`}>
                <item.icon className={`w-6 h-6 ${item.type === "official" ? "text-blue-600" : "text-purple-600"}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg pr-2">{item.title}</h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{item.date}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                <div className="flex items-center">
                  <span className={`text-xs px-3 py-1 rounded-full ${item.type === "official" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                    {item.type === "official" ? "📢 Oficial" : "👥 Comunidade"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="px-6 pb-6">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5">
          <p className="text-sm text-gray-700 text-center">
            As informações são atualizadas regularmente pelas autoridades de transporte e pela comunidade CadeBus
          </p>
        </div>
      </div>
    </div>
  );
}
