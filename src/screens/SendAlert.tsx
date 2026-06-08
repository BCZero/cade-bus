import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { ArrowLeft, Clock, Users, AlertTriangle, Wrench, CreditCard, Accessibility } from "lucide-react";
import { toast } from "sonner";

export default function SendAlert() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState("");

  const alertTypes = [
    { id: "delay", label: "Atraso", icon: Clock, color: "amber" },
    { id: "crowded", label: "Ônibus cheio", icon: Users, color: "red" },
    { id: "accident", label: "Acidente", icon: AlertTriangle, color: "orange" },
    { id: "breakdown", label: "Veículo com defeito", icon: Wrench, color: "purple" },
    { id: "payment", label: "Falha no pagamento", icon: CreditCard, color: "blue" },
    { id: "accessibility", label: "Sem acessibilidade", icon: Accessibility, color: "gray" },
  ];

  const handleSubmit = () => {
    if (!selectedType) {
      toast.error("Selecione um tipo de problema");
      return;
    }
    
    toast.success("Alerta enviado com sucesso!");
    setTimeout(() => {
      navigate("/alerts");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center">
        <button onClick={() => navigate("/alerts")} className="mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Registrar ocorrência</h1>
      </div>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-lg mb-4">Tipo de problema:</h2>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {alertTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedType === type.id
                  ? `border-${type.color}-500 bg-${type.color}-50`
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    selectedType === type.id
                      ? `bg-${type.color}-100`
                      : "bg-gray-100"
                  }`}
                >
                  <type.icon
                    className={`w-6 h-6 ${
                      selectedType === type.id
                        ? `text-${type.color}-600`
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <span className="text-sm">{type.label}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <label className="block text-lg mb-3">
            Descrição (opcional):
          </label>
          <Textarea
            placeholder="Adicione mais detalhes sobre o problema..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-32"
          />
          <p className="text-sm text-gray-500 mt-2">
            Sua localização atual será incluída no alerta
          </p>
        </div>

        {/* Send Button */}
        <Button
          onClick={handleSubmit}
          disabled={!selectedType}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <AlertTriangle className="w-5 h-5 mr-2" />
          Enviar alerta
        </Button>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-gray-700">
            <span className="text-blue-600">ℹ️</span> Seus alertas ajudam toda a comunidade CadeBus a ter mais informações em tempo real sobre o transporte público.
          </p>
        </div>
      </div>
    </div>
  );
}
