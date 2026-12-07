import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  eager = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#101B2B] via-[#0B1220] to-[#070B13] ${className}`.trim()}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`.trim()}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
          <div className="glass-icon-tile w-12 h-12 rounded-xl flex items-center justify-center mb-3 text-[#52C8F5]">
            <Layers className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-[#EAF4FF]">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
