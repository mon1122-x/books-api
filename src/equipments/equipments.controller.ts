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
import type { EquipmentStatus, EquipmentType } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';

const MAX_LIMIT = 50;
const ALLOWED_TYPES: string[] = ['camera', 'laptop', 'sensor', 'projector'];
const ALLOWED_STATUSES: string[] = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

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
      if (
        !Number.isInteger(payload.pricePerDay) ||
        payload.pricePerDay < 0 ||
        payload.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
      }
    }

    if (payload.year !== undefined) {
      if (
        !Number.isInteger(payload.year) ||
        payload.year < 2550 ||
        payload.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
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

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.equipmentsService.findAll(
      type as EquipmentType | undefined,
      status as EquipmentStatus | undefined,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: {
      name: string;
      type: EquipmentType;
      status: EquipmentStatus;
      pricePerDay: number;
      year: number;
    },
  ) {
    this.validatePayload(body);
    return this.equipmentsService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    body: {
      name?: string;
      type?: EquipmentType;
      status?: EquipmentStatus;
      pricePerDay?: number;
      year?: number;
    },
  ) {
    this.validatePayload(body);
    return this.equipmentsService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}