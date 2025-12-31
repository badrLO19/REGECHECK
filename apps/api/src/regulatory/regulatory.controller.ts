import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { CheckDto } from "./dto/check.dto";
import { CreateRegulatoryDto } from "./dto/create-regulatory.dto";
import { RegulatoryService } from "./regulatory.service";

@Controller("api")
export class RegulatoryController {
  constructor(private readonly service: RegulatoryService) {}

  @Post("check")
  async check(@Body() body: CheckDto) {
    return this.service.check(body);
  }

  @Get("items")
  async list(
    @Query("domain") domain?: string,
    @Query("risk") risk?: string,
    @Query("search") search?: string
  ) {
    return this.service.list({ domain, risk, search });
  }

  @Get("items/:id")
  async get(@Param("id") id: string) {
    return this.service.get(id);
  }

  @Post("items")
  async create(@Body() dto: CreateRegulatoryDto) {
    return this.service.create(dto);
  }

  @Put("items/:id")
  async update(@Param("id") id: string, @Body() dto: CreateRegulatoryDto) {
    return this.service.update(id, dto);
  }
}

