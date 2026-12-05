import { useRoute } from './lib/router';
import { useStore } from './lib/store';
import { useTheme } from './lib/theme';
import { Shell } from './components/Shell';
import { Home } from './screens/Home';
import { PathMap } from './screens/PathMap';
import { NotFound, UnitRouter } from './screens/UnitScreens';
import { Mistakes, PracticeHub, SmartReview } from './screens/PracticeScreens';
import { Simulator } from './screens/Simulator';
import { Stats } from './screens/Stats';
import { Sources } from './screens/Sources';
import { Settings } from './screens/Settings';

export function App() {
  const route = useRoute();
  const { state } = useStore();
  useTheme(state.settings.theme);
  const key = route.join('/');
  let view;
  switch (route[0]) {
    case undefined:
      view = <Home />;
      break;
    case 'ruta':
      view = <PathMap />;
      break;
    case 'unidad':
      view = <UnitRouter key={key} route={route} />;
      break;
    case 'practicar':
      view = <PracticeHub />;
      break;
    case 'repaso':
      view = <SmartReview />;
      break;
    case 'errores':
      view = <Mistakes />;
      break;
    case 'simulador':
      view = <Simulator />;
      break;
    case 'estadisticas':
      view = <Stats />;
      break;
    case 'fuentes':
      view = <Sources focus={route[1]} />;
      break;
    case 'ajustes':
      view = <Settings />;
      break;
    default:
      view = <NotFound />;
  }
  return <Shell route={route}>{view}</Shell>;
}
