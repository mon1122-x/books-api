import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateEquipmentSchema,
  UpdateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
} from './schemas/equipment.schema.js';

const ALLOWED_TYPES: string[] = ['camera', 'laptop', 'sensor', 'projector'];
const ALLOWED_STATUSES: string[] = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // เก็บ validatePayload เดิมไว้พ่วงกับงานเก่า
  private validatePayload(payload: {
    name?: string;
    type?: string;
    status?: string;
    pricePerDay?: number;
    year?: number;
  }) {
    if (payload.name !== undefined) {
      if (
        typeof payload.name !== 'string' ||
        payload.name.length < 1 ||
        payload.name.length > 120
      ) {
        throw new BadRequestException(
          'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ',
        );
      }
    }

    if (payload.type !== undefined && !ALLOWED_TYPES.includes(payload.type)) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector',
      );
    }

    if (
      payload.status !== undefined &&
      !ALLOWED_STATUSES.includes(payload.status)
    ) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair',
      );
    }

    if (payload.pricePerDay !== undefined) {
      if (
        !Number.isInteger(payload.pricePerDay) ||
        payload.pricePerDay < 0 ||
        payload.pricePerDay > 5000
      ) {
        throw new BadRequestException(
          'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000',
        );
      }
    }

    if (payload.year !== undefined) {
      if (
        !Number.isInteger(payload.year) ||
        payload.year < 2550 ||
        payload.year > 2569
      ) {
        throw new BadRequestException(
          'year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569',
        );
      }
    }
  }

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(
      query.type,
      query.status,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}