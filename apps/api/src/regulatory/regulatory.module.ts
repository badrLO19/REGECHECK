import { Module } from "@nestjs/common";
import { RegulatoryController } from "./regulatory.controller";
import { RegulatoryService } from "./regulatory.service";
import { RulesEngine } from "../rules/rules.engine";

@Module({
  controllers: [RegulatoryController],
  providers: [RegulatoryService, RulesEngine],
})
export class RegulatoryModule {}

