import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';
import { ConfigSettings } from '@/lib/types';
import { defaultButton, getFields, getLayout } from '@/lib/utils';
import { KintoneFormFieldProperty } from '@kintone/rest-api-client';
import { IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

interface SettingsProps {
  configuration: ConfigSettings;
}

const Settings = ({ configuration }: SettingsProps) => {
  const [attachmentFields, setAttachmentFields] = useState<
    KintoneFormFieldProperty.File[]
  >([]);

  const [spaceFields, setSpaceFields] = useState<string[]>([defaultButton]);

  const [fieldError, setFieldError] = useState<boolean>(false);
  const [spaceError, setSpaceError] = useState<boolean>(false);

  const [selectedField, setSelectedField] = useState<string>(
    configuration.attachment_field || '',
  );
  const [selectedSpace, setSelectedSpace] = useState<string>(
    configuration.button_el || defaultButton,
  );

  useEffect(() => {
    (async () => {
      const fields = await getFields();
      const layout = await getLayout();

      const attachments = Object.values(fields).filter(
        (field) => field.type === 'FILE',
      );
      setAttachmentFields(attachments);

      const spaces = layout.reduce<string[]>((arr, row) => {
        if (row.type === 'ROW') {
          arr.push(
            ...row.fields
              .filter((field) => field.type === 'SPACER')
              .map((field) => field.elementId),
          );
        }
        return arr;
      }, []);
      setSpaceFields([...spaceFields, ...spaces]);
    })();
  }, []);
  return (
    <Card className="w-full max-w-1/2">
      <CardHeader>
        <CardTitle>Audio Recorder Plugin Settings</CardTitle>
        <CardDescription>
          Select the attachment field where recorded audio files will be saved,
          and choose the space where the record button will appear.
        </CardDescription>
        <CardAction>
          <Button
            variant="destructive"
            size="icon"
            onClick={() => {
              history.back();
            }}
          >
            <IconX />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label>Attachment Field</Label>
              <Combobox
                items={attachmentFields}
                value={selectedField}
                onValueChange={(value) => {
                  if (!value) return;
                  setSelectedField(value as string);
                }}
              >
                <ComboboxInput
                  placeholder="Select an attachment field"
                  aria-invalid={fieldError}
                />
                <ComboboxContent>
                  <ComboboxEmpty>No attachment fields found.</ComboboxEmpty>
                  <ComboboxList>
                    {(item: KintoneFormFieldProperty.File) => (
                      <ComboboxItem key={item.code} value={item.code}>
                        {item.label} | {item.code}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
            <div className="grid gap-2">
              <Label>Record Button Space</Label>
              <Combobox
                items={spaceFields}
                defaultValue={defaultButton}
                value={selectedSpace}
                onValueChange={(value) => {
                  if (!value) return;
                  setSelectedSpace(value as string);
                }}
              >
                <ComboboxInput
                  placeholder="Select button space"
                  aria-invalid={spaceError}
                />
                <ComboboxContent>
                  <ComboboxEmpty>No space found for button.</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          type="submit"
          className="w-full"
          onClick={() => {
            setFieldError(!Boolean(selectedField));
            setSpaceError(!Boolean(selectedSpace));
            if (!selectedField || !selectedSpace) {
              return;
            }

            kintone.plugin.app.setConfig({
              attachment_field: selectedField,
              button_el: selectedSpace,
            });
          }}
        >
          Save
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Settings;
