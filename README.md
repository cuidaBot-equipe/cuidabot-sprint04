# CuidaBot — Sprint 04

Aplicação desenvolvida para a disciplina Front-End Design Engineering — Sprint 04, utilizando:<br>

✅ React + Vite + TypeScript <br>
✅ TailwindCSS <br>
✅ React Router DOM <br>
✅ Integração com a API Java (CRUD completo de Pacientes) <br>
✅ SPA totalmente responsiva <br>
✅ Deploy na Vercel + Versionamento no GitHub <br>

O CuidaBot é um assistente digital acessível voltado para apoiar pacientes, cuidadores e profissionais de saúde, promovendo usabilidade, inclusão e autonomia. <br>

---
## 🚀 Tecnologias

--Front-end <br>

React 18 <br>
Vite <br>
TypeScript <br>
TailwindCSS v4 <br>
React Router DOM <br>
React Hook Form <br>
Fetch API <br>
Git/GitHub <br>

--Back-end (API Java)

Java 21 <br>
Spring Boot <br>
JPA / Hibernate <br>
H2 / MySQL (dependendo do professor) <br>
Endpoints REST para Pacientes (/pacientes CRUD) <br>

---

## 👩‍💻 Integrantes

| Nome                | RM     | Turma |
|---------------------|--------|-------|
| Lorena Steinwascher | 561712 | 1TDSR |
| Laura Elvira        | 562204 | 1TDSR |
| Isabelly Romano     | 564217 | 1TDSR |

---

## 📁 Estrutura de Pastas

src/ <br>
├─ assets/ <br>
│   └─ react.svg <br>
├─ components/ <br>
│   ├─ Alert.tsx <br>
│   ├─ Badge.tsx <br>
│   ├─ Button.tsx <br>
│   ├─ Card.tsx <br>
│   ├─ Header.tsx <br>
│   ├─ Input.tsx <br>
│   ├─ PageHeader.tsx <br>
│   └─ SectionHeader.tsx <br>
├─ data/ <br>
│   └─ team.ts <br>
├─ layout/ <br>
│   ├─ Footer.tsx <br>
│   └─ MainLayout.tsx <br>
├─ pages/ <br>
│   ├─ Home.tsx <br>
│   ├─ About.tsx <br>
│   ├─ Contato.tsx <br>
│   ├─ FAQ.tsx <br>
│   ├─ Integrantes.tsx <br>
│   ├─ IntegranteDetalhe.tsx <br>
│   ├─ Pacientes.tsx <br>
│   ├─ PacienteDetalhe.tsx <br>
│   ├─ PacienteForm.tsx <br>
│   └─ Solucoes.tsx <br>
├─ routes/ <br>
│   └─ AppRoutes.tsx <br>
├─ services/ <br>
│   ├─ apiClient.ts <br>
│   ├─ entityApi.ts <br>
│   └─ integrantes.ts <br>
├─ types/ <br>
│   └─ domain.ts <br>
├─ App.tsx <br>
├─ main.tsx <br>
└─ index.css <br>


Principais Funcionalidades da Sprint 04 <br>
✅ 1. CRUD COMPLETO DE PACIENTES (API Java) <br>

Listagem <br>
Visualização individual <br>
Cadastro <br>
Edição <br>
Exclusão <br>
Validação de formulários <br>
Mensagens de erro/sucesso <br>
Navegação dinâmica (/pacientes/:id) <br>

✅ 2. Rotas Estáticas e Dinâmicas (React Router DOM) <br>

/ — Home <br>
/integrantes <br>
/integrantes/:id <br>
/faq <br>
/contato <br>
/solucao <br>
/pacientes <br>
/pacientes/novo <br>
/pacientes/:id <br>
/pacientes/:id/editar <br>

✅ 3. Componentização <br>

Header, Footer <br>
Card <br>
Badge <br>
PageHeader <br>
SectionHeader <br>
Input <br>
Alert <br>

✅ 4. Responsividade com TailwindCSS <br>

Mobile → Tablet → Desktop <br>
Cards fluidos <br>
Header fixo <br>
Layout limpo e padronizado <br>

✅ 5. Integração com API Java (Remota) <br>

GET /pacientes <br>
GET /pacientes/{id} <br>
POST /pacientes <br>
PUT /pacientes/{id} <br>
DELETE /pacientes/{id} <br>



## 🔗 Links Importantes

- [Repositório GitHub](https://github.com/cuidaBot-equipe/cuidabot-sprint04)   <br>
- [Deploy Vercel](https://github.com/cuidaBot-equipe/cuidabot-sprint03)   <br>
- [Vídeo de apresentação no YouTube](https://www.youtube.com/watch?v=3OLUy-opLgo) <br>


 Desenvolvido com dedicação pela equipe CuidaBot — FIAP 💙
