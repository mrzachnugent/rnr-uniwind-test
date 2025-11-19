import { PreviewCarousel } from '@/components/preview-carousel';
import { ScrollableSelectPreview, SelectPreview } from '@/components/examples/select';
import * as React from 'react';

const selectPreviews = [
  { name: 'Default', component: SelectPreview },
  { name: 'Scrollable', component: ScrollableSelectPreview },
];

export default function SelectScreen() {
  return <PreviewCarousel previews={selectPreviews} />;
}
