import React, { useState } from 'react';
import { useHistory } from 'react-router-dom'; // <--- AQUI ESTÁ A IMPORTAÇÃO CORRETA
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonInput, 
  IonButton, 
  IonItem, 
  IonText,
  IonCard,
  IonCardContent,
  useIonAlert
} from '@ionic/react';
import { LoginRequest } from '../types';
import { loginService } from '../services/authService';

const Login: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [presentAlert] = useIonAlert(); 
  const history = useHistory();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); 

    const dadosLogin: LoginRequest = {
      email: email,
      password: password
    };

    try {
     
      const resposta = await loginService(dadosLogin);
      
      localStorage.setItem('token', resposta.token);
      localStorage.setItem('usuarioId', resposta.id.toString());

     presentAlert({
        header: 'Sucesso!',
        message: `Bem-vindo, ${resposta.firstName}!`,
        buttons: [{
          text: 'OK',
          handler: () => {
            history.push('/home'); 
          }
        }],
      });

     

    } catch (error) {
      console.error("Erro no login:", error);
      presentAlert({
        header: 'Erro',
        message: 'E-mail ou senha incorretos. Verifique e tente novamente.',
        buttons: ['OK'],
      });
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Saúde Cárdio</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" scrollY={false}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
          
          <IonCard>
            <IonCardContent>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <h2>Bem-vindo de volta!</h2>
                <IonText color="medium">Faça login para acessar seus registros.</IonText>
              </div>

              <form onSubmit={handleLogin}>
                <IonItem className="ion-margin-bottom">
                  <IonInput 
                    fill="outline"
                    label="E-mail" 
                    labelPlacement="floating" 
                    type="email" 
                    placeholder="Digite seu e-mail"
                    value={email}
                    onIonInput={(e: any) => setEmail(e.target.value)}
                    required 
                  />
                </IonItem>

                <IonItem className="ion-margin-bottom">
                  <IonInput 
                    fill="outline"
                    label="Senha" 
                    labelPlacement="floating" 
                    type="password" 
                    placeholder="Digite sua senha"
                    value={password}
                    onIonInput={(e: any) => setPassword(e.target.value)}
                    required 
                  />
                </IonItem>

                <IonButton expand="block" type="submit" className="ion-margin-top">
                  Entrar
                </IonButton>
              </form>

              <div style={{ textAlign: 'center', marginTop: '15px' }}>
                <IonText color="medium">Não tem uma conta? </IonText>
                <IonText 
                  color="primary" 
                  style={{ cursor: 'pointer', fontWeight: 'bold' }}
                  onClick={() => history.push('/cadastro')}
                >
                  Cadastre-se
                </IonText>
              </div>
            </IonCardContent>
          </IonCard>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;