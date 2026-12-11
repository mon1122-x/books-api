import type { EquipmentStatus, EquipmentType } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    private validatePayload;
    findAll(type?: string, status?: string, page?: string, limit?: string): {
        data: import("./equipments.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./equipments.data.js").Equipment[];
    };
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(body: {
        name: string;
        type: EquipmentType;
        status: EquipmentStatus;
        pricePerDay: number;
        year: number;
    }): import("./equipments.data.js").Equipment;
    update(id: number, body: {
        name?: string;
        type?: EquipmentType;
        status?: EquipmentStatus;
        pricePerDay?: number;
        year?: number;
    }): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
