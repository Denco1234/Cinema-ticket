class TicketTypeRequest {
  constructor(type, count) {
    if (!type || count <= 0) {
      throw new Error("Invalid ticket request");
    }

    this.type = type;
    this.count = count;

    Object.freeze(this);
  }
}

module.exports = TicketTypeRequest;
