import { EquipmentsService } from './equipments.service.js';
import { type CreateEquipmentDto, type UpdateEquipmentDto, type QueryEquipmentsDto, type SearchEquipmentsDto } from './schemas/equipment.schema.js';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    private validatePayload;
    findAll(query: QueryEquipmentsDto): {
        data: import("./equipments.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchEquipmentsDto): {
        data: import("./equipments.data.js").Equipment[];
    };
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
