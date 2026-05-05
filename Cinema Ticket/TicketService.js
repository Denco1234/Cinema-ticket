const InvalidPurchaseException = require("./InvalidPurchaseException");

const PRICES = {
  ADULT: 25,
  CHILD: 15,
  INFANT: 0,
};

const MAX_TICKETS = 25;

class TicketService {
  constructor(paymentService, seatReservationService) {
    this.paymentService = paymentService;
    this.seatReservationService = seatReservationService;
  }

  purchaseTickets(accountId, requests) {
    if (!accountId || accountId <= 0) {
      throw new InvalidPurchaseException("Invalid account id");
    }

    if (!Array.isArray(requests) || requests.length === 0) {
      throw new InvalidPurchaseException("No tickets requested");
    }

    let totalTickets = 0;
    let totalAmount = 0;
    let seatsToReserve = 0;

    let adultCount = 0;
    let infantCount = 0;

    for (const req of requests) {
      if (!req || req.count <= 0) {
        throw new InvalidPurchaseException("Invalid ticket request");
      }

      totalTickets += req.count;

      switch (req.type) {
        case "ADULT":
          adultCount += req.count;
          totalAmount += req.count * PRICES.ADULT;
          seatsToReserve += req.count;
          break;

        case "CHILD":
          totalAmount += req.count * PRICES.CHILD;
          seatsToReserve += req.count;
          break;

        case "INFANT":
          infantCount += req.count;
          break;

        default:
          throw new InvalidPurchaseException("Unknown ticket type");
      }
    }

    if (totalTickets > MAX_TICKETS) {
      throw new InvalidPurchaseException("Too many tickets");
    }

    if (adultCount === 0) {
      throw new InvalidPurchaseException("Adult ticket required");
    }

    if (infantCount > adultCount) {
      throw new InvalidPurchaseException("Each infant needs an adult");
    }

    this.paymentService.makePayment(accountId, totalAmount);
    this.seatReservationService.reserveSeat(accountId, seatsToReserve);
  }
}

module.exports = TicketService;
