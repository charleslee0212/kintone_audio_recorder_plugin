import { KintoneRecordField } from '@kintone/rest-api-client';
import PlayButton from './component/playbutton';
import RecordButton from './component/recordButton';
import { defaultButton } from '@/lib/utils';

interface AppProps {
  attachment: string;
  buttonEl: string;
  files: KintoneRecordField.File;
}

const App = ({ attachment, buttonEl, files }: AppProps) => {
  return (
    <div
      className={`flex ${buttonEl === defaultButton ? 'px-4' : 'px-2'} pt-6.5 gap-1`}
    >
      <RecordButton attachment={attachment} />
      <PlayButton files={files} />
    </div>
  );
};

export default App;
