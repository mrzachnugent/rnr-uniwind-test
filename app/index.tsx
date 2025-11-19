import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useScrollToTop } from '@react-navigation/native';
import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import * as React from 'react';
import { FlatList, Platform, View } from 'react-native';
import { COMPONENTS } from '@/lib/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

export default function ComponentsScreen() {
  const { theme } = useUniwind();
  const [search, setSearch] = React.useState('');
  const [isAtTop, setIsAtTop] = React.useState(true);
  const isAtTopRef = React.useRef(true);
  const flashListRef = React.useRef(null);
  useScrollToTop(flashListRef);
  const insets = useSafeAreaInsets();

  const data = !search
    ? COMPONENTS
    : COMPONENTS.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View
      className={cn(
        'web:p-4 mx-auto w-full max-w-lg flex-1',
        Platform.select({ android: cn('border-border/0 border-t', !isAtTop && 'border-border') })
      )}>
      <FlatList
        ref={flashListRef}
        data={data}
        onScroll={Platform.select({
          android: ({ nativeEvent }) => {
            const isScrollAtTop = nativeEvent.contentOffset.y <= 0;
            if (isScrollAtTop !== isAtTopRef.current) {
              isAtTopRef.current = isScrollAtTop;
              setIsAtTop(isScrollAtTop);
            }
          },
        })}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-4 pb-2"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={Platform.select({
          native: (
            <View className="pb-4">
              <Input
                placeholder="Components"
                clearButtonMode="always"
                onChangeText={setSearch}
                autoCorrect={false}
              />
            </View>
          ),
        })}
        renderItem={({ item, index }) => (
          <Link href={`/components/${item.slug}`} asChild>
            <Link.Trigger>
              <Button
                variant="outline"
                size="lg"
                unstable_pressDelay={100}
                className={cn(
                  'dark:bg-background border-border flex-row justify-between rounded-none border-b-0 pr-3.5 pl-4',
                  index === 0 && 'rounded-t-lg', // UNIWIND_BUG that adds a gap below, w/o rounded-t-lg or with rounded-t-2xl it is fixed
                  index === data.length - 1 && 'rounded-b-lg border-b'
                )}>
                <Text className="text-base font-normal">{item.name}</Text>

                <Icon as={ChevronRight} className="text-muted-foreground size-4 stroke-[1.5px]" />
              </Button>
            </Link.Trigger>
            <Link.Preview style={{ backgroundColor: theme === 'dark' ? 'black' : 'white' }} />
          </Link>
        )}
        ListFooterComponent={Platform.select({
          android: <View style={{ paddingBottom: insets.bottom }} />,
        })}
      />
    </View>
  );
}
