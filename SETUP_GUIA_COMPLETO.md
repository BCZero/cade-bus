# 🚀 GUIA COMPLETO - Como Visualizar o CadeBus no Navegador

## ⚡ Opção 1: Setup Rápido com Vite (RECOMENDADO)

### Passo 1: Criar Projeto
```bash
npm create vite@latest cade-bus -- --template react-ts
cd cade-bus
```

### Passo 2: Instalar Dependências
```bash
npm install
npm install react-router lucide-react sonner
npm install -D tailwindcss postcss autoprefixer
npm install -D @radix-ui/react-dialog
```

### Passo 3: Configurar Tailwind
```bash
npx tailwindcss init -p
```

Edite `tailwind.config.js`:
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Edite `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Passo 4: Estrutura de Pastas
```
src/
├── App.tsx
├── routes.tsx
├── main.tsx
├── index.css
├── screens/
│   ├── SplashScreen.tsx
│   ├── Onboarding1.tsx
│   ├── Onboarding2.tsx
│   ├── Onboarding3.tsx
│   ├── Login.tsx
│   ├── Home.tsx
│   ├── MapView.tsx
│   ├── RouteDisplay.tsx
│   ├── SafetyModule.tsx
│   ├── AlertsCollaborative.tsx
│   ├── SendAlert.tsx
│   ├── NewsBoard.tsx
│   ├── DigitalWallet.tsx
│   ├── Notifications.tsx
│   └── Profile.tsx
└── components/
    └── ui/
        ├── button.tsx
        ├── input.tsx
        ├── label.tsx
        ├── dialog.tsx
        ├── textarea.tsx
        ├── badge.tsx
        └── sonner.tsx
```

### Passo 5: Copiar Arquivos
1. Copie todos os arquivos `.tsx` criados para a pasta `src/screens/`
2. Copie `App.tsx` e `routes.tsx` para `src/`
3. Ajuste os imports em `routes.tsx` de:
   ```typescript
   import SplashScreen from "./screens/SplashScreen";
   ```

### Passo 6: Criar Componentes UI Faltantes
Os componentes que você precisa estão aqui. Crie em `src/components/ui/`:

**button.tsx:**
```typescript
import * as React from "react"
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" }
>(({ className, variant = "default", ...props }, ref) => (
  <button
    className={`inline-flex items-center justify-center rounded-md font-medium transition-colors ${
      variant === "default" ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-gray-300 hover:bg-gray-50"
    } ${className}`}
    ref={ref}
    {...props}
  />
))
export { Button }
```

**input.tsx:**
```typescript
import * as React from "react"
const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    className={`flex h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    ref={ref}
    {...props}
  />
))
export { Input }
```

**label.tsx:**
```typescript
import * as React from "react"
const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ ...props }, ref) => (
  <label
    ref={ref}
    className="text-sm font-medium text-gray-700"
    {...props}
  />
))
export { Label }
```

**badge.tsx:**
```typescript
import * as React from "react"
const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    {...props}
  />
))
export { Badge }
```

**textarea.tsx:**
```typescript
import * as React from "react"
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={`flex rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    ref={ref}
    {...props}
  />
))
export { Textarea }
```

**dialog.tsx:**
```typescript
import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50" />
    <DialogPrimitive.Content
      ref={ref}
      className={`fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-white p-6 shadow-lg rounded-lg ${className}`}
      {...props}
    />
  </DialogPrimitive.Portal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`} {...props} />
)

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={`text-lg font-semibold ${className}`} {...props} />
))

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle }
```

**sonner.tsx:**
```typescript
export { Toaster, toast } from "sonner"
```

### Passo 7: Rodar o Projeto
```bash
npm run dev
```

Você verá algo como:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

Abra `http://localhost:5173/` no navegador! 🎉

---

## 🧪 Testando as Páginas

### Home Page
- URL: `http://localhost:5173/home`
- Clique em qualquer botão para navegar

### Onboarding
- URL: `http://localhost:5173/` (início automático)
- Progride através das 3 telas

### Login
- URL: `http://localhost:5173/login`
- Clique em "Entrar" ou "Entrar com Google"

### Outras Páginas
```
/map                → Mapa com rastreamento
/route              → Rotas sugeridas
/safety             → Módulo de segurança
/alerts             → Alertas colaborativos
/send-alert         → Enviar novo alerta
/news               → Mural de notícias
/wallet             → Carteira digital
/notifications      → Notificações
/profile            → Perfil do usuário
```

---

## ✅ Checklist de Configuração

- [ ] Projeto Vite criado
- [ ] Dependências instaladas
- [ ] Tailwind configurado
- [ ] Estrutura de pastas criada
- [ ] Arquivos `.tsx` copiados
- [ ] Componentes UI criados
- [ ] `npm run dev` executado
- [ ] Navegador aberto em `http://localhost:5173/`

---

## 🐛 Troubleshooting

### Erro: "Module not found: './screens/SplashScreen'"
**Solução:** Certifique-se de que os arquivos estão em `src/screens/`

### Erro: "Cannot find module 'sonner'"
**Solução:** Instale: `npm install sonner`

### Erro: "Cannot find module '@radix-ui/react-dialog'"
**Solução:** Instale: `npm install @radix-ui/react-dialog`

### Estilos Tailwind não aplicando
**Solução:** Verifique se o `tailwind.config.js` inclui `./src/**/*.{js,ts,jsx,tsx}`

### Componentes não encontrados
**Solução:** Crie os componentes em `src/components/ui/` conforme descrito acima

---

## 🎉 Pronto!

Agora você pode:
✅ Visualizar todas as 15 páginas
✅ Testar a navegação
✅ Verificar responsividade
✅ Integrar com backend quando pronto

Divirta-se testando! 🚌
