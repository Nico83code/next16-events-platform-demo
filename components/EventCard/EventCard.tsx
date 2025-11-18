import Link from 'next/link';
import Image from 'next/image';

interface EventCardProps {
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, location, date, time }: EventCardProps) => {
  return (
    <Link href={`/events/${title}`} id='event-card'>
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className='poster'
      />
      <div className='flex flex-row gap-2'>
        <Image
          src={'/icons/pin.svg'}
          alt='location'
          width={16}
          height={16}
          className='size-4'
        />
        <p className='location'>{location}</p>
      </div>

      <p className='title'>{title}</p>

      <div className='flex flex-row gap-2'>
        <Image
          src={'/icons/calendar.svg'}
          alt='date'
          width={16}
          height={16}
          className='size-4'
        />
        <p className='datetime'>{date}</p>
      </div>
      <div className='flex flex-row gap-2'>
        <Image
          src={'/icons/clock.svg'}
          alt='time'
          width={16}
          height={16}
          className='size-4'
        />
        <p className='time'>{time}</p>
      </div>
    </Link>
  );
};
export default EventCard;
