'use client';

import { Thumbnail } from '@/components';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';

interface IMarketProductThumbnailProps {
  imageUrl: string | null;
  name: string;
}

export default function MarketProductThumbnail({ imageUrl, name }: IMarketProductThumbnailProps) {
  const imageSrc = useProtectedImageUrl(imageUrl);

  return (
    <div className="relative overflow-hidden rounded-lg">
      <Thumbnail
        src={imageSrc}
        alt={name}
        loading="eager"
        height={315}
        width="100%"
        className="aspect-auto rounded-lg"
      />
    </div>
  );
}
