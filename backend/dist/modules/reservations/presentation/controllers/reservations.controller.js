"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsController = void 0;
const common_1 = require("@nestjs/common");
const product_not_found_error_1 = require("../../../inventory/domain/exceptions/product-not-found.error");
const create_reservation_use_case_1 = require("../../application/use-cases/create-reservation.use-case");
const out_of_stock_error_1 = require("../../domain/exceptions/out-of-stock.error");
const create_reservation_request_dto_1 = require("../dto/create-reservation-request.dto");
const create_reservation_response_mapper_1 = require("../mappers/create-reservation-response.mapper");
let ReservationsController = class ReservationsController {
    constructor(createReservationUseCase) {
        this.createReservationUseCase = createReservationUseCase;
    }
    async create(body) {
        try {
            const result = await this.createReservationUseCase.execute({
                productId: body.productId,
                userId: body.userId,
            });
            return (0, create_reservation_response_mapper_1.toCreateReservationResponse)(result);
        }
        catch (error) {
            if (error instanceof out_of_stock_error_1.OutOfStock) {
                throw new common_1.BadRequestException(error.message);
            }
            if (error instanceof product_not_found_error_1.ProductNotFound) {
                throw new common_1.NotFoundException(error.message);
            }
            throw error;
        }
    }
};
exports.ReservationsController = ReservationsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_reservation_request_dto_1.CreateReservationRequestDto]),
    __metadata("design:returntype", Promise)
], ReservationsController.prototype, "create", null);
exports.ReservationsController = ReservationsController = __decorate([
    (0, common_1.Controller)('reservations'),
    __metadata("design:paramtypes", [create_reservation_use_case_1.CreateReservationUseCase])
], ReservationsController);
//# sourceMappingURL=reservations.controller.js.map