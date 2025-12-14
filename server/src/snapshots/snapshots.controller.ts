import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { SnapshotsService } from './snapshots.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('snapshots')
@UseGuards(AuthGuard('jwt')) // Protect the history
export class SnapshotsController {
  constructor(private readonly snapshotsService: SnapshotsService) {}

  // GET /snapshots/history/:websiteId
  @Get('history/:websiteId')
  async getHistory(@Param('websiteId') websiteId: string) {
    return this.snapshotsService.getHistory(websiteId);
  }
}