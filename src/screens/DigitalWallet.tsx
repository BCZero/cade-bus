import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { ArrowLeft, Wallet, Plus, History, CreditCard, Smartphone, DollarSign } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";

export default function DigitalWallet() {
  const navigate = useNavigate();
  const [balance] = useState(32.0);
  const [showAddBalance, setShowAddBalance] = useState(false);

  const transactions = [
    { id: 1, type: "use", description: "Linha 123 - Centro", amount: -6.5, date: "30/03 - 08:15" },
    { id: 2, type: "add", description: "Recarga via PIX", amount: 50.0, date: "29/03 - 14:30" },
    { id: 3, type: "use", description: "Linha 456 - Zona Sul", amount: -6.5, date: "29/03 - 18:45" },
    { id: 4, type: "use", description: "Integração Metrô", amount: -3.5, date: "28/03 - 09:20" },
    { id: 5, type: "add", description: "Recarga via Cartão", amount: 30.0, date: "27/03 - 12:00" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6">
        <button onClick={() => navigate("/home")} className="mb-4">
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="flex items-center mb-6">
          <Wallet className="w-8 h-8 mr-3" />
          <h1 className="text-2xl">Minha Carteira</h1>
        </div>

        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <p className="text-blue-100 mb-2">Saldo disponível</p>
          <p className="text-5xl mb-6">R$ {balance.toFixed(2)}</p>
          
          <div className="flex gap-3">
            <Dialog open={showAddBalance} onOpenChange={setShowAddBalance}>
              <DialogTrigger asChild>
                <Button className="flex-1 bg-white text-blue-600 hover:bg-blue-50">
                  <Plus className="w-5 h-5 mr-2" />
                  Adicionar saldo
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Adicionar saldo</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="text-sm mb-2 block">Valor</label>
                    <Input type="number" placeholder="R$ 0,00" />
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm">Método de pagamento:</p>
                    <Button variant="outline" className="w-full justify-start">
                      <CreditCard className="w-5 h-5 mr-3" />
                      Cartão de crédito
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Smartphone className="w-5 h-5 mr-3" />
                      PIX
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <DollarSign className="w-5 h-5 mr-3" />
                      Débito
                    </Button>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Confirmar recarga
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Histórico de pagamentos</h2>
          <History className="w-5 h-5 text-gray-600" />
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {transactions.map((transaction, index) => (
            <div key={transaction.id} className={`p-4 flex items-center justify-between ${index !== transactions.length - 1 ? "border-b" : ""}`}>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${transaction.type === "add" ? "bg-green-100" : "bg-red-100"}`}>
                  {transaction.type === "add" ? (
                    <Plus className="w-5 h-5 text-green-600" />
                  ) : (
                    <Wallet className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="mb-1">{transaction.description}</p>
                  <p className="text-xs text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <p className={`text-lg ${transaction.type === "add" ? "text-green-600" : "text-red-600"}`}>
                {transaction.type === "add" ? "+" : ""}R$ {Math.abs(transaction.amount).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5">
          <p className="text-sm text-gray-700 mb-3">
            💳 Pagamento integrado ao transporte público
          </p>
          <p className="text-xs text-gray-600">
            Use sua carteira digital em ônibus, metrô e outros meios de transporte integrados ao CadeBus
          </p>
        </div>
      </div>
    </div>
  );
}
