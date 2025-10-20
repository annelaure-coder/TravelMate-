package com.travelmate.service;

import com.travelmate.dto.PaymentRequest;
import com.travelmate.entity.Payment;
import com.travelmate.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PaymentService {
    @Autowired
    private PaymentRepository paymentRepository;

    public Payment processPayment(PaymentRequest paymentRequest) {
        Payment payment = new Payment(
            paymentRequest.getBookingId(),
            paymentRequest.getUserId(),
            paymentRequest.getAmount(),
            paymentRequest.getPaymentMethod()
        );

        // Set card details if provided
        if (paymentRequest.getCardNumber() != null) {
            payment.setCardNumber(maskCardNumber(paymentRequest.getCardNumber()));
            payment.setCardHolderName(paymentRequest.getCardHolderName());
            payment.setExpiryDate(paymentRequest.getExpiryDate());
            payment.setCvv("***");
        }

        // Simulate payment processing
        boolean paymentSuccessful = simulatePaymentProcessing(paymentRequest);
        
        if (paymentSuccessful) {
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setTransactionId(generateTransactionId());
            payment.setPaymentDate(LocalDateTime.now());
        } else {
            payment.setStatus(Payment.PaymentStatus.FAILED);
        }

        return paymentRepository.save(payment);
    }

    public List<Payment> getUserPayments(Long userId) {
        return paymentRepository.findByUserId(userId);
    }

    public List<Payment> getBookingPayments(Long bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }

    public Payment refundPayment(Long id) {
        Optional<Payment> payment = paymentRepository.findById(id);
        if (payment.isPresent()) {
            Payment existingPayment = payment.get();
            if (existingPayment.getStatus() == Payment.PaymentStatus.COMPLETED) {
                existingPayment.setStatus(Payment.PaymentStatus.REFUNDED);
                return paymentRepository.save(existingPayment);
            } else {
                throw new RuntimeException("Cannot refund payment that is not completed");
            }
        }
        throw new RuntimeException("Payment not found");
    }

    private String maskCardNumber(String cardNumber) {
        if (cardNumber == null || cardNumber.length() < 4) {
            return cardNumber;
        }
        return "****-****-****-" + cardNumber.substring(cardNumber.length() - 4);
    }

    private String generateTransactionId() {
        return "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    private boolean simulatePaymentProcessing(PaymentRequest paymentRequest) {
        // Simulate payment processing logic
        // In a real application, this would integrate with payment gateways like Stripe, PayPal, etc.
        
        // Simple validation for demo purposes
        if (paymentRequest.getPaymentMethod() == Payment.PaymentMethod.CREDIT_CARD) {
            if (paymentRequest.getCardNumber() == null || paymentRequest.getCardNumber().length() < 16) {
                return false;
            }
            if (paymentRequest.getCvv() == null || paymentRequest.getCvv().length() < 3) {
                return false;
            }
        }
        
        // Simulate 95% success rate
        return Math.random() > 0.05;
    }
}
