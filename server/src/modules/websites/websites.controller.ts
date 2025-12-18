import {
  Controller,
  Patch,
  Param,
  Body,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { WebsitesService } from "./websites.service";
import { UpdateWebsiteRulesDto } from "./dto/update-rules.dto";

@UseGuards(JwtAuthGuard)
@Controller("websites")
export class WebsitesController {
  constructor(private websitesService: WebsitesService) {}

  @Patch(":id/rules")
  updateRules(
    @Param("id") websiteId: string,
    @Body() dto: UpdateWebsiteRulesDto,
  ) {
    return this.websitesService.updateRules(websiteId, dto);
  }
}
