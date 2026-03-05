import Settings from './component/settings';
import { ConfigSettings } from '@/lib/types';

interface AppProps {
  configuration: ConfigSettings;
}

const App = ({ configuration }: AppProps) => {
  return <Settings configuration={configuration} />;
};

export default App;
