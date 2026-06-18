import React, { useState } from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonButton,
  IonIcon,
  IonButtons,
  useIonViewWillEnter,
  IonText,
  IonList
} from '@ionic/react';
import { logOutOutline, timeOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import api from '../services/api';

interface RegistroSaude {
  id?: number;
  dataHora: string;
  frequenciaCardiaca: number;
  pressaoArterial: string;
  nivelOxigenio: number;
  pesoCorporal: number;
  sintomas: string[];
}

const Home: React.FC = () => {
  const history = useHistory();
  const [registros, setRegistros] = useState<RegistroSaude[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);

  useIonViewWillEnter(() => {
    buscarRegistros();
  });

  const buscarRegistros = async () => {
    const usuarioId = localStorage.getItem('usuarioId');
    if (!usuarioId) return;

    try {
      setCarregando(true);
      const resposta = await api.get(`/api/usuarios/${usuarioId}/registros-saude`);
      
      if (Array.isArray(resposta.data)) {
        setRegistros(resposta.data);
      }
    } catch (error) {
      console.error("Erro ao buscar registros:", error);
    } finally {
      setCarregando(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    history.push('/login');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Painel Principal</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={handleLogout}>
              <IonIcon slot="icon-only" icon={logOutOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2 style={{ paddingLeft: '10px', marginTop: '10px' }}>Seu Histórico</h2>

        {carregando ? (
          <IonText color="medium">Carregando histórico...</IonText>
        ) : registros.length > 0 ? (
          <IonList lines="none">
            {registros.map((reg, index) => (
              <IonCard key={reg.id || index}>
                <IonCardHeader>
                  <IonCardTitle style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center' }}>
                    <IonIcon icon={timeOutline} style={{ marginRight: '8px' }} />
                    {new Date(reg.dataHora).toLocaleString()}
                  </IonCardTitle>
                </IonCardHeader>
                <IonCardContent className="ion-text-wrap">
                  <div style={{ marginBottom: '8px' }}>
                    <strong>FC:</strong> {reg.frequenciaCardiaca} BPM | <strong>PA:</strong> {reg.pressaoArterial}
                  </div>
                  <div style={{ marginBottom: '8px' }}>
                    <strong>O2:</strong> {reg.nivelOxigenio}% | <strong>Peso:</strong> {reg.pesoCorporal} kg
                  </div>
                  
                  <div>
                    <strong>Sintomas:</strong> {reg.sintomas && reg.sintomas.length > 0 
                      ? reg.sintomas.join(', ') 
                      : "Nenhum sintoma relatado"}
                  </div>
                </IonCardContent>
              </IonCard>
            ))}
          </IonList>
        ) : (
          <IonCard>
            <IonCardContent>
              <IonText color="medium">Você ainda não possui registros. Adicione o primeiro!</IonText>
            </IonCardContent>
          </IonCard>
        )}

        <IonButton expand="block" className="ion-margin-top" onClick={() => history.push('/novo-registro')}>
          + Novo Registro
        </IonButton>

        <IonButton 
          expand="block" 
          fill="clear" 
          color="medium" 
          className="ion-margin-top" 
          onClick={() => history.push('/integrantes')}
        >
          Ver Integrantes do Grupo
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Home;