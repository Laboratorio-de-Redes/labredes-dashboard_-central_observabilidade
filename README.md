# 🌐 Plataforma de Observabilidade e Gerenciamento de Redes (VM2)

*_Autor: Pedro Henrique Miura_* [![GitHub](https://img.shields.io/badge/GitHub-%2312100E.svg?style=flat&logo=github&logoColor=white)](https://github.com/phgmiura)

---

Bem-vindo ao repositório do **Dashboard Central de Observabilidade**, desenvolvido como parte do projeto de Laboratório de Redes do curso de Engenharia Elétrica do **Instituto Federal do Espírito Santo (IFES) - Campus Guarapari**.

Este projeto implementa a **VM2**, responsável por prover uma interface gráfica unificada e segura para a leitura de métricas de rede, telemetria, topologia e logs de segurança, consumindo dados do Motor Analítico Central (VM1).

---

## 🏗️ Arquitetura da Solução

A plataforma foi projetada seguindo um paradigma de arquitetura centralizada em camadas e conteinerizada via **Docker**:

1. **Frontend (Interface com o Usuário):** Desenvolvido em **React + Vite**. Atua como uma *Single Page Application* (SPA), encapsulando os painéis do Grafana via Iframe e garantindo uma identidade visual limpa (kiosk mode).
2. **Backend (Gateway de Segurança):** Desenvolvido em **Python (Flask)**. Expõe a API de login e realiza a autenticação segura conectando-se ao serviço de diretório **LDAP** na VM9 (VLAN 10).
3. **Observabilidade (Grafana OSS):** Motor de renderização visual. Utiliza o plugin *Infinity* para consumir APIs RESTful diretamente da VM1 (VLAN 20) e abstrair as matrizes de dados.

---

## ⚙️ Topologia e Redes (VLANs)

A comunicação da infraestrutura segue regras estritas de roteamento e isolamento do laboratório:
* **Autenticação (LDAP):** O Backend Flask comunica-se com a **VM9** no IP `10.0.10.10` (VLAN 10 - Management).
* **Consumo de Telemetria:** O Grafana consome os dados exclusivamente da **VM1** no IP `10.0.20.10` (VLAN 20 - Server), através das rotas oficiais documentadas no *Swagger*.

---

## 📊 Principais Funcionalidades

As métricas são integradas via API HTTP `GET` e renderizadas dinamicamente:
* **Inventário e Topologia:** Descoberta de hosts e status de rede (`/api/v1/inventory/`).
* **Matriz de Tráfego:** Fluxo de pacotes e volumetria de dados (`/api/v1/flows/summary`).
* **Status das VLANs:** Saúde e capacidade da infraestrutura (`/api/v1/metrics/network`).
* **Painel de Alertas:** Monitoramento de eventos e logs de segurança (`/api/v1/events/recent`).

---

## 🚀 Como Executar o Projeto

Como o projeto é 100% conteinerizado, a replicação da infraestrutura é instantânea. As imagens oficiais já se encontram publicadas no **Docker Hub**.

### Pré-requisitos
* [Docker](https://docs.docker.com/get-docker/)
* [Docker Compose](https://docs.docker.com/compose/install/)

### Passos para Inicialização local

1. Clone o repositório:
   ```bash
   git clone https://github.com/phgmiura/plataforma-redes-vm2.git
   cd plataforma-redes-vm2

    Suba a infraestrutura utilizando o Docker Compose:
    Bash

    docker-compose up -d

    Acesse a plataforma no seu navegador:

        Interface Principal: http://localhost:5173

        Acesso Direto ao Grafana: http://localhost:3000

        API do Backend: http://localhost:5000

    Nota: Para a renderização completa dos dados, é necessário que o Motor Analítico (VM1) esteja ativo e acessível no endereço 10.0.20.10.

👨‍💻 Autor

Pedro Henrique de Godoy Miura Estudante de Engenharia Elétrica - IFES Campus Guarapari (2026)

Projeto sob orientação do Prof. Dr. Alexandre Pereira do Carmo.
