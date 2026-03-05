import { KintoneRecordField } from '@kintone/rest-api-client';
import PlayButton from './component/playbutton';
import RecordButton from './component/recordButton';

interface AppProps {
  attachment: string;
  files: KintoneRecordField.File;
}

const App = ({ attachment, files }: AppProps) => {
  return (
    <div className="flex py-6.5 gap-1 pl-6">
      <RecordButton attachment={attachment} />
      <PlayButton files={files} />
    </div>
  );
};

export default App;
