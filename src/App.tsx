import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Login from './pages/Login'; 
import Cadastro from './pages/Cadastro';
import NovoRegistro from './pages/NovoRegistro';
import Home from './pages/Home'; 

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';
import Integrantes from './pages/Integrantes';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        {/* Rota para a tela de Login */}
        <Route exact path="/login">
          <Login />
        </Route>
        
        {/* Rota para a tela de Cadastro */}
        <Route exact path="/cadastro">
          <Cadastro />
        </Route>
        
        {/* Rota para a tela Home */}
        <Route exact path="/home">
          <Home />
        </Route>
        <Route exact path="/novo-registro">
  <NovoRegistro />
</Route>

        {/* Rota padrão que redireciona direto para o Login */}
        <Route exact path="/">
          <Redirect to="/login" />
        </Route>
      </IonRouterOutlet>
      <Route exact path="/integrantes">
  <Integrantes />
</Route>
    </IonReactRouter>
  </IonApp>
);

export default App;