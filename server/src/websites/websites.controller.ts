import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { WebsitesService } from './websites.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('websites')
@UseGuards(AuthGuard('jwt')) // 🔒 Protect all routes in this controller
export class WebsitesController {
  constructor(private readonly websitesService: WebsitesService) {}

  @Post()
  create(@Body() createWebsiteDto: any, @Request() req: any) {
    // The 'req.user' is populated by our JwtStrategy
    return this.websitesService.create(createWebsiteDto, req.user.userId);
  }

  @Get()
  findAll(@Request() req: any) {
    // Only return websites belonging to this user
    return this.websitesService.findAllByUser(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.websitesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWebsiteDto: any) {
    return this.websitesService.update(id, updateWebsiteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.websitesService.remove(id);
  }
}