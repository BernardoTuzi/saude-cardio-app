import React from 'react';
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
  IonButtons, 
  IonBackButton 
} from '@ionic/react';

const Integrantes: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Sobre o Grupo</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Integrantes</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>Este projeto foi desenvolvido pelos alunos do curso de Sistemas de Informação da UNIRIO:</p>
            <br />
            <ul>
              <li><strong>Antonio Ferreira de Castro Barbosa</strong></li>
              <li><strong>Bernardo Tuzi Pacheco</strong></li>
              <li><strong>Daniel Camelo de Oliveira</strong></li>
            </ul>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Integrantes;