# CuidaBot — Sprint 04

Aplicação desenvolvida para a disciplina Front-End Design Engineering — Sprint 04, utilizando:

✅ React + Vite + TypeScript
✅ TailwindCSS
✅ React Router DOM
✅ Integração com a API Java (CRUD completo de Pacientes)
✅ SPA totalmente responsiva
✅ Deploy na Vercel + Versionamento no GitHub

O CuidaBot é um assistente digital acessível voltado para apoiar pacientes, cuidadores e profissionais de saúde, promovendo usabilidade, inclusão e autonomia.

---
## 🚀 Tecnologias

--Front-end

React 18
Vite
TypeScript
TailwindCSS v4
React Router DOM
React Hook Form
Fetch API
Git/GitHub

--Back-end (API Java)

Java 21
Spring Boot
JPA / Hibernate
H2 / MySQL (dependendo do professor)
Endpoints REST para Pacientes (/pacientes CRUD)

---

## 👩‍💻 Integrantes

| Nome                | RM     | Turma |
|---------------------|--------|-------|
| Lorena Steinwascher | 561712 | 1TDSR |
| Laura Elvira        | 562204 | 1TDSR |
| Isabelly Romano     | 564217 | 1TDSR |

---

## 📁 Estrutura de Pastas

src/
├─ assets/
│   └─ react.svg
├─ components/
│   ├─ Alert.tsx
│   ├─ Badge.tsx
│   ├─ Button.tsx
│   ├─ Card.tsx
│   ├─ Header.tsx
│   ├─ Input.tsx
│   ├─ PageHeader.tsx
│   └─ SectionHeader.tsx
├─ data/
│   └─ team.ts
├─ layout/
│   ├─ Footer.tsx
│   └─ MainLayout.tsx
├─ pages/
│   ├─ Home.tsx
│   ├─ About.tsx
│   ├─ Contato.tsx
│   ├─ FAQ.tsx
│   ├─ Integrantes.tsx
│   ├─ IntegranteDetalhe.tsx
│   ├─ Pacientes.tsx
│   ├─ PacienteDetalhe.tsx
│   ├─ PacienteForm.tsx
│   └─ Solucoes.tsx
├─ routes/
│   └─ AppRoutes.tsx
├─ services/
│   ├─ apiClient.ts
│   ├─ entityApi.ts
│   └─ integrantes.ts
├─ types/
│   └─ domain.ts
├─ App.tsx
├─ main.tsx
└─ index.css


Principais Funcionalidades da Sprint 04
✅ 1. CRUD COMPLETO DE PACIENTES (API Java)

Listagem
Visualização individual
Cadastro
Edição
Exclusão
Validação de formulários
Mensagens de erro/sucesso
Navegação dinâmica (/pacientes/:id)

✅ 2. Rotas Estáticas e Dinâmicas (React Router DOM)

/ — Home
/integrantes
/integrantes/:id
/faq
/contato
/solucao
/pacientes
/pacientes/novo
/pacientes/:id
/pacientes/:id/editar

✅ 3. Componentização

Header, Footer
Card
Badge
PageHeader
SectionHeader
Input
Alert

✅ 4. Responsividade com TailwindCSS

Mobile → Tablet → Desktop
Cards fluidos
Header fixo
Layout limpo e padronizado

✅ 5. Integração com API Java (Remota)

GET /pacientes
GET /pacientes/{id}
POST /pacientes
PUT /pacientes/{id}
DELETE /pacientes/{id}



## 🔗 Links Importantes

- [Repositório GitHub](https://github.com/cuidaBot-equipe/cuidabot-sprint03)  
- [Deploy Vercel](https://github.com/cuidaBot-equipe/cuidabot-sprint03)  
- [Vídeo de apresentação no YouTube](https://youtu.be/vwxfWtZjHIg?si=3W58cN66KdtQYcZV)


 Desenvolvido com dedicação pela equipe CuidaBot — FIAP 💙
