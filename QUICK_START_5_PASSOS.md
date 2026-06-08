# ⚡ QUICK START - 5 Passos para Rodar CadeBus

## 🚀 Setup em 5 Minutos

### **Passo 1: Criar Projeto** (1 min)
```bash
npm create vite@latest cade-bus -- --template react-ts
cd cade-bus
npm install
```

### **Passo 2: Instalar Dependências** (1 min)
```bash
npm install react-router lucide-react sonner @radix-ui/react-dialog
npm install -D tailwindcss postcss autoprefixer
```

### **Passo 3: Setup Tailwind** (1 min)
```bash
npx tailwindcss init -p
```

Abra `src/index.css` e adicione:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Abra `tailwind.config.js` e atualize:
```js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

### **Passo 4: Copiar Arquivos** (1.5 min)

```bash
# Estrutura que você precisa criar:
src/
├── App.tsx                    # Copie do arquivo criado
├── routes.tsx                 # Copie do arquivo criado
├── index.css                  # Com @tailwind directives
├── main.tsx                   # Já existe
├── screens/                   # CRIE ESTA PASTA
│   ├── SplashScreen.tsx       # Copie
│   ├── Onboarding1.tsx        # Copie
│   ├── Onboarding2.tsx        # Copie
│   ├── Onboarding3.tsx        # Copie
│   ├── Login.tsx              # Copie
│   ├── Home.tsx               # Copie
│   ├── MapView.tsx            # Copie
│   ├── RouteDisplay.tsx       # Copie
│   ├── SafetyModule.tsx       # Copie
│   ├── AlertsCollaborative.tsx # Copie
│   ├── SendAlert.tsx          # Copie
│   ├── NewsBoard.tsx          # Copie
│   ├── DigitalWallet.tsx      # Copie
│   ├── Notifications.tsx      # Copie
│   └── Profile.tsx            # Copie
└── components/
    └── ui/                    # CRIE ESTA PASTA
        ├── button.tsx
        ├── input.tsx
        ├── label.tsx
        ├── badge.tsx
        ├── textarea.tsx
        ├── dialog.tsx
        └── sonner.tsx
```

**Crie os componentes em `src/components/ui/`:**

**button.tsx:**
```tsx
import * as React from "react"
const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" }>(({ className, variant = "default", ...props }, ref) => (
  <button
    className={`inline-flex items-center justify-center rounded-md font-medium transition-colors px-4 py-2 ${variant === "default" ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-gray-300 hover:bg-gray-50"} ${className}`}
    ref={ref}
    {...props}
  />
))
Button.displayName = "Button"
export { Button }
```

**input.tsx:**
```tsx
import * as React from "react"
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input className={`flex h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`} ref={ref} {...props} />
))
Input.displayName = "Input"
export { Input }
```

**label.tsx:**
```tsx
import * as React from "react"
const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(({ ...props }, ref) => (
  <label ref={ref} className={`text-sm font-medium ${props.className}`} {...props} />
))
Label.displayName = "Label"
export { Label }
```

**badge.tsx:**
```tsx
import * as React from "react"
const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`} {...props} />
))
Badge.displayName = "Badge"
export { Badge }
```

**textarea.tsx:**
```tsx
import * as React from "react"
const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea className={`flex rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${className}`} ref={ref} {...props} />
))
Textarea.displayName = "Textarea"
export { Textarea }
```

**dialog.tsx:**
```tsx
import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>>(({ className, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50" />
    <DialogPrimitive.Content ref={ref} className={`fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 border bg-white p-6 shadow-lg rounded-lg ${className}`} {...props} />
  </DialogPrimitive.Portal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName
const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`flex flex-col space-y-1.5 ${className}`} {...props} />
)
const DialogTitle = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={`text-lg font-semibold ${className}`} {...props} />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName
export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle }
```

**sonner.tsx:**
```tsx
export { Toaster, toast } from "sonner"
```

### **Passo 5: Rodar!** (0.5 min)
```bash
npm run dev
```

Abra: **http://localhost:5173/**

---

## ✅ Você Vai Ver:

1. **Splash Screen** com logo CadeBus
2. **Onboarding** em 3 telas
3. **Login** com opções
4. **Dashboard** completo
5. **Todas as 15 páginas** funcionando!

---

## 🧭 Próximas Ações

**Depois que estiver rodando:**
- Teste clicando em todos os botões
- Navegue entre páginas
- Abra DevTools (F12) para verificar console
- Teste responsividade (F12 → Toggle device toolbar)

---

## 🆘 Se Algo Quebrar

### "Module not found: './screens/SplashScreen'"
✅ Confirme que `src/screens/` existe com todos os arquivos

### "Cannot find module 'sonner'"
✅ Execute: `npm install sonner`

### "Tailwind CSS não funciona"
✅ Verifique `src/index.css` tem `@tailwind` directives

### "Components não encontrados"
✅ Confirme que `src/components/ui/` tem todos os 7 arquivos

### "Porta 5173 em uso"
✅ Execute: `npm run dev -- --port 5174`

---

## 🎯 URLs para Testar

Depois que rodar, tente acessar:

```
http://localhost:5173/                    → Splash
http://localhost:5173/onboarding-1        → Onboarding 1
http://localhost:5173/onboarding-2        → Onboarding 2
http://localhost:5173/onboarding-3        → Onboarding 3
http://localhost:5173/login                → Login
http://localhost:5173/home                 → Home (Dashboard)
http://localhost:5173/map                  → Mapa
http://localhost:5173/route                → Rotas
http://localhost:5173/safety               → Segurança
http://localhost:5173/alerts               → Alertas
http://localhost:5173/send-alert           → Enviar Alerta
http://localhost:5173/news                 → Mural
http://localhost:5173/wallet               → Carteira
http://localhost:5173/notifications        → Notificações
http://localhost:5173/profile              → Perfil
```

---

## 📊 Progresso

- [ ] Passo 1: Projeto criado
- [ ] Passo 2: Dependências instaladas
- [ ] Passo 3: Tailwind configurado
- [ ] Passo 4: Arquivos copiados & componentes criados
- [ ] Passo 5: `npm run dev` executado
- [ ] ✅ Navegador aberto e testando!

---

## 🎉 Pronto!

Você agora tem o **CadeBus Frontend completamente funcional** rodando localmente!

Próximo passo: Criar o backend e conectar as APIs! 🚀

---

*Tempo total estimado: **5-10 minutos***
