# HairDay

Sistema de agendamentos para salão e barbearia desenvolvido com **React**, **Vite**, **TypeScript**, **Tailwind CSS** e **Phosphor Icons**, seguindo as especificações de design e regras de negócio documentadas em [AGENTS.md](./AGENTS.md).

## Funcionalidades

- **Novo agendamento na sidebar:** seleção de data, grade de horários dividida em **Manhã** (`09:00–12:00`), **Tarde** (`13:00–18:00`) e **Noite** (`19:00–21:00`) e campo de nome do cliente.
- **Bloqueio automático de horários:** horários já agendados na data selecionada aparecem desabilitados na grade e não podem ser selecionados novamente.
- **Validação de formulário:** impede o envio sem data, sem horário selecionado ou com nome vazio (ou composto apenas por espaços), exibindo uma mensagem de alerta acessível (`role="alert"`).
- **Agenda sincronizada por data:** o filtro de data da agenda compartilha o mesmo estado global com o formulário via Context API (`AppointmentsContext`), exibindo imediatamente os novos agendamentos.
- **Organização por período:** os agendamentos do dia são filtrados com `filter()`, ordenados cronologicamente com `toSorted()` e agrupados em Manhã (`09h-12h`), Tarde (`13h-18h`) e Noite (`19h-21h`) com `reduce()`, exibindo estado vazio dedicado quando não há registros no período.
- **Exclusão de agendamentos:** remoção imutável via `filter()` pelo ícone de lixeira, liberando imediatamente o horário correspondente no formulário.
- **Layout responsivo:** exibição em duas colunas no desktop (sidebar à esquerda e agenda à direita) e empilhada em telas menores.

## Tecnologias utilizadas

- [React](https://react.dev/) 19 + [React DOM](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react`)
- [Oxlint](https://oxc.rs/) para linting

## Capturas de tela

### Desktop (`1440x900`)

![HairDay Desktop](./docs/screenshot-desktop.png)

### Mobile (`390x844`)

![HairDay Mobile](./docs/screenshot-mobile.png)

## Como instalar e executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS) e `npm` instalados.

### Instalação e execução em desenvolvimento

```bash
# Instalar as dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

Abra o endereço exibido no terminal (por padrão `http://localhost:5173/`).

### Scripts disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento Vite.
- `npm run build` — executa a checagem de tipos (`tsc -b`) e gera o build de produção em `dist/`.
- `npm run lint` — executa o `oxlint` nos arquivos do projeto.
- `npm run preview` — visualiza localmente o build gerado em `dist/`.

## Estrutura do projeto

```text
├── docs/
│   ├── screenshot-desktop.png
│   └── screenshot-mobile.png
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AppointmentCard.tsx
│   │   ├── AppointmentForm.tsx
│   │   ├── DateField.tsx
│   │   ├── Logo.tsx
│   │   ├── Schedule.tsx
│   │   ├── SchedulePeriod.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TimeSlotButton.tsx
│   │   └── TimeSlotGroup.tsx
│   ├── context/
│   │   ├── appointments-context.ts
│   │   ├── AppointmentsContext.tsx
│   │   └── useAppointments.ts
│   ├── data/
│   │   └── schedule.ts
│   ├── types/
│   │   └── appointment.ts
│   ├── utils/
│   │   └── date.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── AGENTS.md
├── index.html
└── package.json
```

## Referências

- Regras de design, negócio e fluxo de trabalho: [AGENTS.md](./AGENTS.md)
