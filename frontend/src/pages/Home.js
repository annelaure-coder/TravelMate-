import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <h1>Welcome to TravelMate</h1>
          <p>Your ultimate travel booking platform for flights and hotels</p>
          <Button variant="light" size="lg" as={Link} to="/flights">
            Start Your Journey
          </Button>
        </Container>
      </div>

      {/* Search Section */}
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="search-card">
              <Row>
                <Col md={6} className="mb-3">
                  <Button variant="primary" size="lg" className="w-100" as={Link} to="/flights">
                    🔍 Search Flights
                  </Button>
                </Col>
                <Col md={6} className="mb-3">
                  <Button variant="primary" size="lg" className="w-100" as={Link} to="/hotels">
                    🏨 Search Hotels
                  </Button>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Features Section */}
      <Container className="my-5">
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Why Choose TravelMate?</h2>
            <p className="text-muted">Experience the best in travel booking</p>
          </Col>
        </Row>
        
        <Row>
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">✈️</div>
              <h4>Best Flight Deals</h4>
              <p>Find and book the best flight deals from top airlines worldwide.</p>
            </div>
          </Col>
          
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">🏨</div>
              <h4>Premium Hotels</h4>
              <p>Discover amazing hotels and accommodations for your perfect stay.</p>
            </div>
          </Col>
          
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h4>Secure Payments</h4>
              <p>Safe and secure payment processing for all your bookings.</p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* CTA Section */}
      <div className="bg-primary text-white py-5">
        <Container className="text-center">
          <h3>Ready to Start Your Adventure?</h3>
          <p>Join thousands of satisfied travelers who trust TravelMate</p>
          <Button variant="light" size="lg" as={Link} to="/register">
            Get Started Today
          </Button>
        </Container>
      </div>
    </div>
  );
};

export default Home;
