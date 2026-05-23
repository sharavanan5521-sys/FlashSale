"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryReservationRepository = void 0;
class InMemoryReservationRepository {
    constructor() {
        this.reservations = [];
    }
    async save(reservation) {
        const index = this.reservations.findIndex((r) => r.id === reservation.id);
        if (index === -1) {
            this.reservations.push(reservation);
            return;
        }
        this.reservations[index] = reservation;
    }
    async findById(id) {
        const reservation = this.reservations.find((r) => r.id === id);
        return reservation ?? null;
    }
    async findByUserId(userId) {
        return this.reservations.filter((r) => r.holderId === userId);
    }
    async deleteById(id) {
        const index = this.reservations.findIndex((r) => r.id === id);
        if (index === -1) {
            return;
        }
        this.reservations.splice(index, 1);
    }
    async clear() {
        this.reservations.length = 0;
    }
}
exports.InMemoryReservationRepository = InMemoryReservationRepository;
//# sourceMappingURL=in-memory-reservation.repository.js.map