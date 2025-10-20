import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    departureCity: '',
    arrivalCity: '',
    departureDate: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    loadFlights();
  }, []);

  const loadFlights = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/bookings/api/flights');
      setFlights(response.data);
    } catch (error) {
      toast.error('Failed to load flights');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchParams.departureCity || !searchParams.arrivalCity) {
      toast.error('Please fill in all search fields');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get('/api/bookings/api/flights/search', {
        params: {
          departureCity: searchParams.departureCity,
          arrivalCity: searchParams.arrivalCity,
          departureDate: searchParams.departureDate
        }
      });
      setFlights(response.data);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleBookFlight = async (flightId) => {
    if (!user) {
      toast.error('Please login to book flights');
      return;
    }

    // In a real application, this would redirect to a booking flow
    toast.info('Booking functionality would be implemented here');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <h2 className="mb-4">Search Flights</h2>
        </Col>
      </Row>

      {/* Search Form */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>From</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Departure city"
                    value={searchParams.departureCity}
                    onChange={(e) => setSearchParams({...searchParams, departureCity: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>To</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Arrival city"
                    value={searchParams.arrivalCity}
                    onChange={(e) => setSearchParams({...searchParams, arrivalCity: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Departure Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={searchParams.departureDate}
                    onChange={(e) => setSearchParams({...searchParams, departureDate: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={3} className="d-flex align-items-end">
                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? 'Searching...' : 'Search Flights'}
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Flights List */}
      {loading ? (
        <div className="loading-spinner">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row>
          {flights.length === 0 ? (
            <Col lg={12}>
              <Alert variant="info">No flights found. Try adjusting your search criteria.</Alert>
            </Col>
          ) : (
            flights.map((flight) => (
              <Col md={6} lg={4} key={flight.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5>{flight.airline}</h5>
                        <p className="text-muted mb-0">{flight.flightNumber}</p>
                      </div>
                      <div className="text-end">
                        <h4 className="text-primary mb-0">${flight.price}</h4>
                        <small className="text-muted">per person</small>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between">
                        <div>
                          <strong>{flight.departureCity}</strong>
                          <br />
                          <small>{formatTime(flight.departureTime)}</small>
                        </div>
                        <div className="text-center">
                          <small>✈️</small>
                        </div>
                        <div>
                          <strong>{flight.arrivalCity}</strong>
                          <br />
                          <small>{formatTime(flight.arrivalTime)}</small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <small className="text-muted">
                        Departure: {formatDate(flight.departureTime)}
                      </small>
                      <br />
                      <small className="text-muted">
                        Available Seats: {flight.availableSeats}
                      </small>
                    </div>

                    <Button 
                      variant="primary" 
                      className="w-100"
                      onClick={() => handleBookFlight(flight.id)}
                    >
                      Book Flight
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

export default Flights;
