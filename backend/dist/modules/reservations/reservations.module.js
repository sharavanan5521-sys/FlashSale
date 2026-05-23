"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsModule = void 0;
const common_1 = require("@nestjs/common");
const repository_tokens_1 = require("../../common/tokens/repository.tokens");
const inventory_module_1 = require("../inventory/inventory.module");
const create_reservation_use_case_1 = require("./application/use-cases/create-reservation.use-case");
const in_memory_reservation_repository_1 = require("./infrastructure/persistence/in-memory-reservation.repository");
const reservations_controller_1 = require("./presentation/controllers/reservations.controller");
let ReservationsModule = class ReservationsModule {
};
exports.ReservationsModule = ReservationsModule;
exports.ReservationsModule = ReservationsModule = __decorate([
    (0, common_1.Module)({
        imports: [inventory_module_1.InventoryModule],
        controllers: [reservations_controller_1.ReservationsController],
        providers: [
            {
                provide: repository_tokens_1.RESERVATION_REPOSITORY,
                useClass: in_memory_reservation_repository_1.InMemoryReservationRepository,
            },
            {
                provide: create_reservation_use_case_1.CreateReservationUseCase,
                useFactory: (productRepository, reservationRepository) => new create_reservation_use_case_1.CreateReservationUseCase(productRepository, reservationRepository),
                inject: [repository_tokens_1.PRODUCT_REPOSITORY, repository_tokens_1.RESERVATION_REPOSITORY],
            },
        ],
    })
], ReservationsModule);
//# sourceMappingURL=reservations.module.js.map