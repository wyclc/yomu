import SafeImage from '@/components/ui/SafeImage';
import Link from 'next/link';
import SaveToggle from '@/components/ui/SaveToggle';
import type { Event } from '@/types/event';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="group flex flex-col rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-amber-400 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 bg-gray-800 overflow-hidden">
        <SafeImage
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <SaveToggle id={event.id} variant="card" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <p className="text-xs text-gray-500 font-medium">
          {event.date} · {event.time} · {event.location}
        </p>
        <h3 className="text-base font-bold text-white leading-tight group-hover:text-amber-400 transition-colors line-clamp-2">
          {event.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {event.description}
        </p>
        {event.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
