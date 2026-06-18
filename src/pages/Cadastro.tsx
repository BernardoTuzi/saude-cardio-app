import React, { useState } from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonInput, 
  IonButton, 
  IonItem, 
  IonSelect, 
  IonSelectOption, 
  IonCard, 
  IonCardContent, 
  IonButtons, 
  IonBackButton, 
  useIonAlert 
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { UsuarioCadastroRequest, Sexo } from '../types';
import { cadastroService } from '../services/authService';

const Cadastro: React.FC = () => {
  const history = useHistory();
  const [presentAlert] = useIonAlert();

  const [nome, setNome] = useState<string>('');
  const [sobrenome, setSobrenome] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [telefone, setTelefone] = useState<string>('');
  const [senha, setSenha] = useState<string>('');
  const [confirmarSenha, setConfirmarSenha] = useState<string>('');
  const [dataNascimento, setDataNascimento] = useState<string>('');
  const [sexo, setSexo] = useState<Sexo>('masculino');
  const [paisResidencia, setPaisResidencia] = useState<string>('Brasil');

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      presentAlert({
        header: 'Erro',
        message: 'As senhas informadas não coincidem.',
        buttons: ['OK'],
      });
      return;
    }

    const novoUsuario: UsuarioCadastroRequest = {
      nome,
      sobrenome,
      email,
      telefone,
      senha,
      confirmarSenha,
      dataNascimento,
      sexo,
      paisResidencia
    };

    try {
      await cadastroService(novoUsuario);
      
      presentAlert({
        header: 'Sucesso!',
        message: 'Conta criada com sucesso! Faça login para continuar.',
        buttons: [{
          text: 'OK',
          handler: () => history.push('/login') 
        }],
      });
    } catch (error: any) {
      console.error(error);
      presentAlert({
        header: 'Erro no Cadastro',
        message: error.response?.data?.mensagem || 'Verifique as regras de validação dos campos.',
        buttons: ['OK'],
      });
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Criar Conta</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent>
            <form onSubmit={handleCadastro}>
              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Nome" labelPlacement="floating" type="text"
                  value={nome} onIonInput={(e: any) => setNome(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Sobrenome" labelPlacement="floating" type="text"
                  value={sobrenome} onIonInput={(e: any) => setSobrenome(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="E-mail" labelPlacement="floating" type="email"
                  value={email} onIonInput={(e: any) => setEmail(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Telefone" labelPlacement="floating" type="tel" placeholder="+5521999999999"
                  value={telefone} onIonInput={(e: any) => setTelefone(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Data de Nascimento" labelPlacement="floating" type="date"
                  value={dataNascimento} onIonInput={(e: any) => setDataNascimento(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonSelect 
                  label="Sexo" labelPlacement="floating" fill="outline"
                  value={sexo} onIonChange={(e) => setSexo(e.detail.value)}
                >
                  <IonSelectOption value="masculino">Masculino</IonSelectOption>
                  <IonSelectOption value="feminino">Feminino</IonSelectOption>
                  <IonSelectOption value="outro">Outro</IonSelectOption>
                </IonSelect>
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="País de Residência" labelPlacement="floating" type="text"
                  value={paisResidencia} onIonInput={(e: any) => setPaisResidencia(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Senha" labelPlacement="floating" type="password"
                  value={senha} onIonInput={(e: any) => setSenha(e.target.value)} required 
                />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput 
                  fill="outline" label="Confirmar Senha" labelPlacement="floating" type="password"
                  value={confirmarSenha} onIonInput={(e: any) => setConfirmarSenha(e.target.value)} required 
                />
              </IonItem>

              <IonButton expand="block" type="submit" className="ion-margin-top">
                Cadastrar
              </IonButton>
            </form>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Cadastro;