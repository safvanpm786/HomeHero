import React, { createContext, useState, useContext } from 'react';

const DataContext = createContext();
export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [services, setServices] = useState([
    { id: 1, title: 'Expert Plumbing Repairs', provider: 'John Doe', rating: 4.8, reviews: 124, totalRatingScore: 595.2, price: 85, category: 'Plumbing', image: 'https://images.unsplash.com/photo-1607472586893-edb57cbce4ea?auto=format&fit=crop&q=80&w=400', badge: 'Top Rated', providerId: 'pro1' },
    { id: 2, title: 'Deep Home Cleaning', provider: 'Sparkle Maids', rating: 4.9, reviews: 312, totalRatingScore: 1528.8, price: 120, category: 'Cleaning', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400', badge: null, providerId: 'pro2' },
    { id: 3, title: 'Professional Moving Help', provider: 'Swift Movers', rating: 4.7, reviews: 89, totalRatingScore: 418.3, price: 150, category: 'Moving', image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400', badge: 'Available Now', providerId: 'pro3' },
    { id: 4, title: 'Private Chef Experience', provider: 'Chef Gordon', rating: 5.0, reviews: 45, totalRatingScore: 225, price: 250, category: 'Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400', badge: 'Premium', providerId: 'pro4' },
    { id: 5, title: 'AC Repair & Maintenance', provider: 'Cool Breeze Pro', rating: 4.6, reviews: 210, totalRatingScore: 966, price: 95, category: 'Repair', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400', badge: null, providerId: 'pro5' },
    { id: 6, title: 'Bridal & Event Makeup', provider: 'Glamour Artist Lisa', rating: 4.9, reviews: 56, totalRatingScore: 274.4, price: 180, category: 'Makeup', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400', badge: 'Popular', providerId: 'pro6' },
    { id: 7, title: 'At-Home Physiotherapy', provider: 'Dr. Sarah Wellness', rating: 5.0, reviews: 32, totalRatingScore: 160, price: 200, category: 'Physiotherapy', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400', badge: 'Certified', providerId: 'pro7' },
  ]);

  const [bookings, setBookings] = useState([
    { id: 101, provider: 'Sparkle Maids', serviceId: 2, service: 'Deep Home Cleaning', date: '2026-03-18', time: '10:00 AM', status: 'Upcoming', amount: 120, customerId: 'mock-id-123', reviewed: false },
    { id: 98, provider: 'John Doe', serviceId: 1, service: 'Expert Plumbing Repairs', date: '2026-02-14', time: '02:00 PM', status: 'Completed', amount: 85, customerId: 'mock-id-123', reviewed: false },
  ]);

  const addReview = (bookingId, serviceId, newRating) => {
    // 1. Mark booking as reviewed
    setBookings(prevBookings => prevBookings.map(b => 
      b.id === bookingId ? { ...b, reviewed: true } : b
    ));

    // 2. Update service rating
    setServices(prevServices => prevServices.map(s => {
      if (s.id === serviceId) {
        const newReviewCount = s.reviews + 1;
        const newTotalScore = (s.totalRatingScore || (s.rating * s.reviews)) + newRating;
        const newAverage = Number((newTotalScore / newReviewCount).toFixed(1));
        return { 
          ...s, 
          reviews: newReviewCount, 
          totalRatingScore: newTotalScore,
          rating: newAverage 
        };
      }
      return s;
    }));
  };

  const addBooking = (bookingData) => {
    setBookings(prev => [{
      id: Date.now(),
      status: 'Upcoming',
      reviewed: false,
      ...bookingData
    }, ...prev]);
  };

  return (
    <DataContext.Provider value={{ services, setServices, bookings, setBookings, addReview, addBooking }}>
      {children}
    </DataContext.Provider>
  );
};
