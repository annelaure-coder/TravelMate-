import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge, Table } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [bookingsRes, flightsRes, hotelsRes, paymentsRes] = await Promise.all([
        axios.get('/api/bookings/api/bookings'),
        axios.get('/api/bookings/api/flights'),
        axios.get('/api/bookings/api/hotels'),
        axios.get('/api/payments/api/payments')
      ]);
      
      setBookings(bookingsRes.data);
      setFlights(flightsRes.data);
      setHotels(hotelsRes.data);
      setPayments(paymentsRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await axios.put(`/api/bookings/api/bookings/${bookingId}/status?status=${status}`);
      toast.success('Booking status updated');
      loadData();
    } catch (error) {
      toast.error('Failed to update booking status');
    }
  };

  const handleDeleteFlight = async (flightId) => {
    if (window.confirm('Are you sure you want to delete this flight?')) {
      try {
        await axios.delete(`/api/bookings/api/flights/${flightId}`);
        toast.success('Flight deleted successfully');
        loadData();
      } catch (error) {
        toast.error('Failed to delete flight');
      }
    }
  };

  const handleDeleteHotel = async (hotelId) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      try {
        await axios.delete(`/api/bookings/api/hotels/${hotelId}`);
        toast.success('Hotel deleted successfully');
        loadData();
      } catch (error) {
        toast.error('Failed to delete hotel');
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

  const getPaymentStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      COMPLETED: 'success',
      FAILED: 'danger',
      REFUNDED: 'info'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (!user || user.role !== 'ADMIN') {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          Access denied. Admin privileges required.
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col lg={12}>
          <h2 className="mb-4">Admin Dashboard</h2>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">{bookings.length}</h3>
              <p className="text-muted">Total Bookings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">{flights.length}</h3>
              <p className="text-muted">Available Flights</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-info">{hotels.length}</h3>
              <p className="text-muted">Available Hotels</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">{payments.length}</h3>
              <p className="text-muted">Total Payments</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Navigation Tabs */}
      <Row className="mb-4">
        <Col lg={12}>
          <div className="d-flex gap-2">
            <Button 
              variant={activeTab === 'bookings' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('bookings')}
            >
              Bookings
            </Button>
            <Button 
              variant={activeTab === 'flights' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('flights')}
            >
              Flights
            </Button>
            <Button 
              variant={activeTab === 'hotels' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('hotels')}
            >
              Hotels
            </Button>
            <Button 
              variant={activeTab === 'payments' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('payments')}
            >
              Payments
            </Button>
          </div>
        </Col>
      </Row>

      {/* Content */}
      {loading ? (
        <div className="loading-spinner">
          <Spinner animation="border" />
        </div>
      ) : (
        <>
          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <Card>
              <Card.Header>
                <h5>All Bookings</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>User ID</th>
                      <th>Flight ID</th>
                      <th>Hotel ID</th>
                      <th>Check-in</th>
                      <th>Check-out</th>
                      <th>Total Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td>{booking.userId}</td>
                        <td>{booking.flightId}</td>
                        <td>{booking.hotelId}</td>
                        <td>{formatDate(booking.checkInDate)}</td>
                        <td>{formatDate(booking.checkOutDate)}</td>
                        <td>${booking.totalPrice}</td>
                        <td>{getStatusBadge(booking.status)}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button 
                              size="sm" 
                              variant="success"
                              onClick={() => handleUpdateBookingStatus(booking.id, 'CONFIRMED')}
                            >
                              Confirm
                            </Button>
                            <Button 
                              size="sm" 
                              variant="danger"
                              onClick={() => handleUpdateBookingStatus(booking.id, 'CANCELLED')}
                            >
                              Cancel
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* Flights Tab */}
          {activeTab === 'flights' && (
            <Card>
              <Card.Header>
                <h5>All Flights</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Flight Number</th>
                      <th>Airline</th>
                      <th>Route</th>
                      <th>Departure</th>
                      <th>Arrival</th>
                      <th>Price</th>
                      <th>Available Seats</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flights.map((flight) => (
                      <tr key={flight.id}>
                        <td>{flight.id}</td>
                        <td>{flight.flightNumber}</td>
                        <td>{flight.airline}</td>
                        <td>{flight.departureCity} → {flight.arrivalCity}</td>
                        <td>{formatDate(flight.departureTime)}</td>
                        <td>{formatDate(flight.arrivalTime)}</td>
                        <td>${flight.price}</td>
                        <td>{flight.availableSeats}</td>
                        <td>
                          <Button 
                            size="sm" 
                            variant="danger"
                            onClick={() => handleDeleteFlight(flight.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* Hotels Tab */}
          {activeTab === 'hotels' && (
            <Card>
              <Card.Header>
                <h5>All Hotels</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Location</th>
                      <th>Price/Night</th>
                      <th>Available Rooms</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotels.map((hotel) => (
                      <tr key={hotel.id}>
                        <td>{hotel.id}</td>
                        <td>{hotel.name}</td>
                        <td>{hotel.city}, {hotel.country}</td>
                        <td>${hotel.pricePerNight}</td>
                        <td>{hotel.availableRooms}</td>
                        <td>{hotel.rating || 'N/A'}</td>
                        <td>
                          <Button 
                            size="sm" 
                            variant="danger"
                            onClick={() => handleDeleteHotel(hotel.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* Payments Tab */}
          {activeTab === 'payments' && (
            <Card>
              <Card.Header>
                <h5>All Payments</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Booking ID</th>
                      <th>User ID</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Transaction ID</th>
                      <th>Payment Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id}>
                        <td>{payment.id}</td>
                        <td>{payment.bookingId}</td>
                        <td>{payment.userId}</td>
                        <td>${payment.amount}</td>
                        <td>{payment.paymentMethod}</td>
                        <td>{getPaymentStatusBadge(payment.status)}</td>
                        <td>{payment.transactionId || 'N/A'}</td>
                        <td>{payment.paymentDate ? formatDate(payment.paymentDate) : 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </>
      )}
    </Container>
  );
};

export default AdminDashboard;
