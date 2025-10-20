import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/bookings/api/bookings/user/${user.id}`);
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`/api/bookings/api/bookings/${bookingId}`);
        toast.success('Booking cancelled successfully');
        loadBookings();
      } catch (error) {
        toast.error('Failed to cancel booking');
      }
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      CONFIRMED: 'success',
      CANCELLED: 'danger',
      COMPLETED: 'info'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (!user) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          Please login to view your bookings.
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <h2 className="mb-4">My Bookings</h2>
        </Col>
      </Row>

      {loading ? (
        <div className="loading-spinner">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row>
          {bookings.length === 0 ? (
            <Col lg={12}>
              <Alert variant="info">You don't have any bookings yet.</Alert>
            </Col>
          ) : (
            bookings.map((booking) => (
              <Col md={6} lg={4} key={booking.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5>Booking #{booking.id}</h5>
                        <p className="text-muted mb-0">
                          Booked on {formatDate(booking.bookingDate)}
                        </p>
                      </div>
                      <div>
                        {getStatusBadge(booking.status)}
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="row">
                        <div className="col-6">
                          <small className="text-muted">Check-in</small>
                          <br />
                          <strong>{formatDate(booking.checkInDate)}</strong>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">Check-out</small>
                          <br />
                          <strong>{formatDate(booking.checkOutDate)}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Passengers:</span>
                        <span>{booking.passengerCount}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Total Price:</span>
                        <span className="fw-bold">${booking.totalPrice}</span>
                      </div>
                    </div>

                    {booking.specialRequests && (
                      <div className="mb-3">
                        <small className="text-muted">Special Requests:</small>
                        <br />
                        <small>{booking.specialRequests}</small>
                      </div>
                    )}

                    <div className="d-flex gap-2">
                      {booking.status === 'PENDING' && (
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel
                        </Button>
                      )}
                      <Button variant="outline-primary" size="sm">
                        View Details
                      </Button>
                    </div>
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

export default Bookings;
