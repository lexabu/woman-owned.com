import Image from 'next/image';
import { businessImage } from '@/lib/seo';
import type { Business } from '@/types/business';

/** A business's photo, or a monogram of its name on brand navy while it has none. */
export default function BusinessVisual({ business, className }: { business: Business; className: string }) {
  const image = businessImage(business);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-navy-500 to-navy-800 ${className}`}>
      {image ? (
        <Image src={image} alt={business.name} fill className="object-cover" unoptimized />
      ) : (
        <div className="flex h-full items-center justify-center" aria-hidden="true">
          <span className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-coral-400 font-serif text-5xl text-white">
            {business.name.charAt(0)}
          </span>
        </div>
      )}
    </div>
  );
}
