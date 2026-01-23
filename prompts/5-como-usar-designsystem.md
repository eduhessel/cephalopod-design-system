# 🌊 Como Usar o Cephalopod Design System

Este guia explica como instalar e utilizar o **Cephalopod Design System** em seus projetos React.

## 🚀 Instalação

Para instalar o pacote em seu projeto, utilize o NPM ou Yarn:

```bash
npm install cephalopod-design-system
```

ou

```bash
yarn add cephalopod-design-system
```

## 🛠️ Configuração

### 1. Importar Estilos

Certifique-se de importar o arquivo CSS global do design system no ponto de entrada da sua aplicação (ex: `main.tsx` ou `_app.tsx`):

```tsx
import 'cephalopod-design-system/dist/index.css';
```

### 2. Configurar Tailwind CSS (Opcional, mas recomendado)

Se o seu projeto utiliza Tailwind CSS, você pode estender sua configuração para usar os tokens do Cephalopod.

## 🧩 Uso de Componentes

Agora você pode importar e usar os componentes em qualquer lugar da sua aplicação:

```tsx
import { Button, Card, Sidebar } from 'cephalopod-design-system';

function App() {
  return (
    <Card>
      <h1>Bem-vindo ao Cephalopod</h1>
      <Button variant="primary">Clique Aqui</Button>
    </Card>
  );
}
```

## 📚 Documentação Completa

Para explorar todos os componentes disponíveis e suas variações, consulte o nosso Storybook:

```bash
# Se você tiver o repositório localmente
npm run storybook
```

## ♿ Acessibilidade

Todos os componentes foram construídos pensando em acessibilidade, utilizando Radix UI como base. Certifique-se de seguir as melhores práticas de ARIA ao compor componentes complexos.

---