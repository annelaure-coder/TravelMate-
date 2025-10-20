import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    city: '',
    minPrice: '',
    maxPrice: '',
    minRating: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/bookings/api/hotels');
      setHotels(response.data);
    } catch (error) {
      toast.error('Failed to load hotels');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchParams.city) {
      toast.error('Please enter a city to search');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get('/api/bookings/api/hotels/search/city', {
        params: { city: searchParams.city }
      });
      setHotels(response.data);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleBookHotel = async (hotelId) => {
    if (!user) {
      toast.error('Please login to book hotels');
      return;
    }

    // In a real application, this would redirect to a booking flow
    toast.info('Booking functionality would be implemented here');
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i}>⭐</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half">⭐</span>);
    }
    return stars;
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <h2 className="mb-4">Search Hotels</h2>
        </Col>
      </Row>

      {/* Search Form */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter city name"
                    value={searchParams.city}
                    onChange={(e) => setSearchParams({...searchParams, city: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Min Price</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Min price"
                    value={searchParams.minPrice}
                    onChange={(e) => setSearchParams({...searchParams, minPrice: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Max Price</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Max price"
                    value={searchParams.maxPrice}
                    onChange={(e) => setSearchParams({...searchParams, maxPrice: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Min Rating</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Min rating"
                    min="1"
                    max="5"
                    step="0.1"
                    value={searchParams.minRating}
                    onChange={(e) => setSearchParams({...searchParams, minRating: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={3} className="d-flex align-items-end">
                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? 'Searching...' : 'Search Hotels'}
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Hotels List */}
      {loading ? (
        <div className="loading-spinner">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row>
          {hotels.length === 0 ? (
            <Col lg={12}>
              <Alert variant="info">No hotels found. Try adjusting your search criteria.</Alert>
            </Col>
          ) : (
            hotels.map((hotel) => (
              <Col md={6} lg={4} key={hotel.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5>{hotel.name}</h5>
                        <p className="text-muted mb-0">{hotel.city}, {hotel.country}</p>
                      </div>
                      <div className="text-end">
                        <h4 className="text-primary mb-0">${hotel.pricePerNight}</h4>
                        <small className="text-muted">per night</small>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-muted small">{hotel.address}</p>
                      {hotel.rating && (
                        <div className="mb-2">
                          <span className="me-2">{renderStars(hotel.rating)}</span>
                          <span className="text-muted">({hotel.rating}/5)</span>
                        </div>
                      )}
                    </div>

                    <div className="mb-3">
                      <small className="text-muted">
                        Available Rooms: {hotel.availableRooms}
                      </small>
                      {hotel.amenities && (
                        <div className="mt-2">
                          <small className="text-muted">
                            Amenities: {hotel.amenities}
                          </small>
                        </div>
                      )}
                    </div>

                    {hotel.description && (
                      <div className="mb-3">
                        <small className="text-muted">{hotel.description}</small>
                      </div>
                    )}

                    <Button 
                      variant="primary" 
                      className="w-100"
                      onClick={() => handleBookHotel(hotel.id)}
                    >
                      Book Hotel
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      )}
    </Container>
  );
};

export default Hotels;
