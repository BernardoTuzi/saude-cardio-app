Sistema de Monitoramento Cardiovascular (Saúde Cardio)
Este projeto foi desenvolvido como parte da disciplina de Sistemas de Informação na UNIRIO. 
O objetivo é permitir o monitoramento de sinais vitais, registros de sintomas e acompanhamento através de relatórios.

 Integrantes do Grupo
Antonio Ferreira de Castro Barbosa 
Bernardo Tuzi Pacheco
Daniel Camelo de Oliveira

 Instruções para Execução
Pré-requisitos
Java 17 ou superior.

Node.js (v18 ou superior) e Ionic CLI.

Android Studio (para geração do APK).

1. Back-end (API)
Navegue até a pasta do repositório backendES2.

Configure a conexão com o banco de dados no arquivo application.properties.

Execute a aplicação Spring Boot: ./mvnw spring-boot:run.

A API estará disponível em http://localhost:8080.

2. Front-end (Ionic)
Navegue até a pasta do repositório saude-cardio-app.

Instale as dependências: npm install.

Configuração de Rede: Para o acesso via Android, altere a URL da API no arquivo:
src/services/api.ts substituindo localhost pelo endereço IP do seu computador na rede local (ex: [http://192.168.1.15:8080](http://192.168.1.15:8080)).

Rode o projeto para testes web: ionic serve.

3. Geração do APK
Para gerar o instalador para a apresentação:

Compile o projeto: ionic build.

Adicione a plataforma Android: npx cap add android e npx cap sync.

Abra no Android Studio: npx cap open android.

No Android Studio, selecione Build > Build Bundle(s) / APK(s) > Build APK(s).
