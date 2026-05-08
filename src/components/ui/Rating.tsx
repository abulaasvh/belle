'use client';

import { cn } from '@/lib/utils';
import { Star, StarHalf } from 'lucide-react';
import { getStarArray } from '@/lib/utils';

interface RatingProps {
    value: number;
    count?: number;
    size?: 'sm' | 'md' | 'lg';
    showCount?: boolean;
    interactive?: boolean;
    onChange?: (rating: number) => void;
}

export default function Rating({
    value,
    count,
    size = 'md',
    showCount = false,
    interactive = false,
    onChange,
}: RatingProps) {
    const stars = getStarArray(value);

    const sizes = {
        sm: 'w-3.5 h-3.5',
        md: 'w-4 h-4',
        lg: 'w-5 h-5',
    };

    return (
        <div className="inline-flex items-center gap-1">
            <div className="flex items-center">
                {stars.map((star, i) => (
                    <button
                        key={i}
                        type="button"
                        disabled={!interactive}
                        onClick={() => onChange?.(i + 1)}
                        className={cn(
                            'transition-colors',
                            interactive && 'cursor-pointer hover:scale-110'
                        )}
                    >
                        {star === 'full' ? (
                            <Star className={cn(sizes[size], 'fill-amber-400 text-amber-400')} />
                        ) : star === 'half' ? (
                            <StarHalf className={cn(sizes[size], 'fill-amber-400 text-amber-400')} />
                        ) : (
                            <Star className={cn(sizes[size], 'text-gray-300')} />
                        )}
                    </button>
                ))}
            </div>
            {showCount && count !== undefined && (
                <span className="text-sm text-gray-400 ml-1">({count})</span>
            )}
        </div>
    );
}
