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
import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
const MAX_LIMIT = 50;
const ALLOWED_TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const ALLOWED_STATUSES = ['available', 'borrowed', 'repair'];
let EquipmentsController = class EquipmentsController {
    equipmentsService;
    constructor(equipmentsService) {
        this.equipmentsService = equipmentsService;
    }
    validatePayload(payload) {
        if (payload.name !== undefined) {
            if (typeof payload.name !== 'string' ||
                payload.name.length < 1 ||
                payload.name.length > 120) {
                throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
            }
        }
        if (payload.type !== undefined && !ALLOWED_TYPES.includes(payload.type)) {
            throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
        }
        if (payload.status !== undefined && !ALLOWED_STATUSES.includes(payload.status)) {
            throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
        }
        if (payload.pricePerDay !== undefined) {
            if (!Number.isInteger(payload.pricePerDay) ||
                payload.pricePerDay < 0 ||
                payload.pricePerDay > 5000) {
                throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
            }
        }
        if (payload.year !== undefined) {
            if (!Number.isInteger(payload.year) ||
                payload.year < 2550 ||
                payload.year > 2569) {
                throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
            }
        }
    }
    findAll(type, status, page = '1', limit = '10') {
        if (type !== undefined && !ALLOWED_TYPES.includes(type)) {
            throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
        }
        if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
            throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
        }
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
        }
        if (!Number.isInteger(limitNumber) ||
            limitNumber < 1 ||
            limitNumber > MAX_LIMIT) {
            throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
        }
        return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
    }
    search(q) {
        if (!q || q.trim() === '') {
            throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
        }
        return { data: this.equipmentsService.search(q) };
    }
    findOne(id) {
        return this.equipmentsService.findOne(id);
    }
    create(body) {
        this.validatePayload(body);
        return this.equipmentsService.create(body);
    }
    update(id, body) {
        this.validatePayload(body);
        return this.equipmentsService.update(id, body);
    }
    remove(id) {
        this.equipmentsService.remove(id);
    }
};
__decorate([
    Get(),
    __param(0, Query('type')),
    __param(1, Query('status')),
    __param(2, Query('page')),
    __param(3, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "remove", null);
EquipmentsController = __decorate([
    Controller({ path: 'equipments', version: '1' }),
    __metadata("design:paramtypes", [EquipmentsService])
], EquipmentsController);
export { EquipmentsController };
//# sourceMappingURL=equipments.controller.js.map