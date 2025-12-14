import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Snapshot, SnapshotDocument } from './schemas/snapshot.schema';
import * as crypto from 'crypto';

@Injectable()
export class SnapshotsService {
  private readonly logger = new Logger(SnapshotsService.name);

  constructor(
    @InjectModel(Snapshot.name) private snapshotModel: Model<SnapshotDocument>,
  ) {}

  async saveScrapeResult(websiteId: string, data: { title: string; content: string }) {
    // 1. Generate Hash (Fingerprint)
    const hash = crypto.createHash('sha256').update(data.content).digest('hex');

    // 2. Find the Previous Snapshot
    const lastSnapshot = await this.snapshotModel
      .findOne({ websiteId })
      .sort({ createdAt: -1 })
      .exec();

    // 3. Compare
    let hasChanged = false;

    if (!lastSnapshot) {
      this.logger.log(`🆕 First scrape for ${websiteId}`);
      hasChanged = true; // First time is always a "change" (from nothing)
    } else if (lastSnapshot.hash !== hash) {
      this.logger.log(`⚡ Change detected for ${websiteId}!`);
      hasChanged = true;
    } else {
      this.logger.log(`💤 No change for ${websiteId}`);
      hasChanged = false;
    }

    // 4. Save New Snapshot (only if changed, to save DB space)
    // NOTE: For MVP we might save every time, but let's save only on change to be efficient
    if (hasChanged) {
      const newSnapshot = new this.snapshotModel({
        websiteId,
        hash,
        content: data.content,
        title: data.title,
      });
      await newSnapshot.save();
    }

    return { hasChanged, hash };
  }

  // Get the latest snapshot (before the one we just saved)
  async getLastSnapshot(websiteId: string): Promise<SnapshotDocument | null> {
    return this.snapshotModel
      .findOne({ websiteId })
      .sort({ createdAt: -1 })
      .skip(1) // Skip the one we just saved, get the one before it
      .exec();
  }
  
  // Get history
  async getHistory(websiteId: string) {
    return this.snapshotModel.find({ websiteId }).sort({ createdAt: -1 }).limit(10).exec();
  }
}