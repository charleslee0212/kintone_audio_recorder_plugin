import { Item, ItemContent, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Spinner } from '@/components/ui/spinner';

interface LoadingProps {
  loading: boolean;
  title: string;
}

const Loading = ({ loading, title }: LoadingProps) => {
  return loading ? (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
        <Item variant="muted">
          <ItemMedia>
            <Spinner />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="line-clamp-1">{title}</ItemTitle>
          </ItemContent>
        </Item>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Loading;
