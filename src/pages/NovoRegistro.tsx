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
  IonCard, 
  IonCardContent, 
  IonButtons, 
  IonBackButton, 
  IonCheckbox,
  IonText,
  useIonAlert 
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import api from '../services/api';

const NovoRegistro: React.FC = () => {
  const history = useHistory();
  const [presentAlert] = useIonAlert();

  const [sintomas, setSintomas] = useState<string[]>([]);
  const [frequenciaCardiaca, setFrequenciaCardiaca] = useState<number>(72);
  const [pressaoArterial, setPressaoArterial] = useState<string>('120/80');
  const [nivelOxigenio, setNivelOxigenio] = useState<number>(98);
  const [pesoCorporal, setPesoCorporal] = useState<number>(75.0);

  const handleSintomaChange = (sintoma: string, checked: boolean) => {
    if (checked) {
      setSintomas((prev) => [...prev, sintoma]);
    } else {
      setSintomas((prev) => prev.filter(s => s !== sintoma));
    }
  };

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    const usuarioId = localStorage.getItem('usuarioId');

    const dadosRegistro = {
      frequenciaCardiaca,
      pressaoArterial,
      nivelOxigenio,
      pesoCorporal,
      sintomas 
    };

    try {
      // CORREÇÃO: Adicionado '/api' no início da URL para alinhar com o Controller
      await api.post(`/api/usuarios/${usuarioId}/registros-saude`, dadosRegistro);
      
      presentAlert({
        header: 'Sucesso!',
        message: 'Registro de saúde salvo com sucesso.',
        buttons: [{ text: 'OK', handler: () => history.push('/home') }],
      });
    } catch (error: any) {
      console.error("Erro completo:", error);
      presentAlert({
        header: 'Erro',
        message: 'Não foi possível salvar o registro.',
        buttons: ['OK'],
      });
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Novo Registro</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent>
            <form onSubmit={handleSalvar}>
              <IonItem className="ion-margin-bottom">
                <IonInput fill="outline" label="Frequência Cardíaca (BPM)" labelPlacement="floating" type="number"
                  value={frequenciaCardiaca} onIonInput={(e: any) => setFrequenciaCardiaca(parseInt(e.target.value))} required />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput fill="outline" label="Pressão Arterial" labelPlacement="floating" type="text" placeholder="Ex: 120/80"
                  value={pressaoArterial} onIonInput={(e: any) => setPressaoArterial(e.target.value)} required />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput fill="outline" label="Nível de Oxigênio (%)" labelPlacement="floating" type="number" 
                  value={nivelOxigenio} onIonInput={(e: any) => setNivelOxigenio(parseFloat(e.target.value))} required />
              </IonItem>

              <IonItem className="ion-margin-bottom">
                <IonInput fill="outline" label="Peso Corporal (kg)" labelPlacement="floating" type="number" step="0.1"
                  value={pesoCorporal} onIonInput={(e: any) => setPesoCorporal(parseFloat(e.target.value))} required />
              </IonItem>

              <IonItem lines="none" className="ion-margin-top">
                <IonText color="medium">Sintomas apresentados:</IonText>
              </IonItem>
              
              <IonItem>
                <IonCheckbox checked={sintomas.includes('Falta de ar')} onIonChange={(e) => handleSintomaChange('Falta de ar', e.detail.checked)}>Falta de ar</IonCheckbox>
              </IonItem>
              <IonItem>
                <IonCheckbox checked={sintomas.includes('Dor no peito')} onIonChange={(e) => handleSintomaChange('Dor no peito', e.detail.checked)}>Dor no peito</IonCheckbox>
              </IonItem>
              <IonItem>
                <IonCheckbox checked={sintomas.includes('Tontura')} onIonChange={(e) => handleSintomaChange('Tontura', e.detail.checked)}>Tontura</IonCheckbox>
              </IonItem>

              <IonButton expand="block" type="submit" className="ion-margin-top">
                Salvar Registro
              </IonButton>
            </form>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default NovoRegistro;