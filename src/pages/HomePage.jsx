import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import AboutSection from '../components/AboutSection/AboutSection';
import RoomsSection from '../components/RoomsSection/RoomsSection';
import ExploreSection from '../components/ExploreSection/ExploreSection';
import FacilitiesSection from '../components/FacilitiesSection/FacilitiesSection';
import GallerySection from '../components/GallerySection/GallerySection';
import BookingSection from '../components/BookingSection/BookingSection';
import LocationMapSection from '../components/LocationMapSection/LocationMapSection';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [selectedRoom, setSelectedRoom] = useState('AC Room');

  useEffect(() => {
    const roomParam = searchParams.get('room');
    if (roomParam) {
      setSelectedRoom(roomParam);
    }
  }, [searchParams]);

  return (
    <>
      <Hero />
      <AboutSection />
      <RoomsSection onSelectRoom={setSelectedRoom} />
      <ExploreSection />
      <FacilitiesSection />
      <GallerySection previewLimit={10} />
      <BookingSection selectedRoom={selectedRoom} />
      <LocationMapSection />
    </>
  );
}
