import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as crypto from "crypto";

import { Snapshot } from "../../schemas/snapshot.schema";

@Injectable()
export class SnapshotsService {
  constructor(
    @InjectModel(Snapshot.name)
    private snapshotModel: Model<Snapshot>,
  ) {}

  generateHash(title: string, url: string) {
    return crypto
      .createHash("sha256")
      .update(title + url)
      .digest("hex");
  }

    async processScrapeResult(
    websiteId: string,
    items: { title: string; url: string }[],
    ) {
    const newItems: { title: string; url: string }[] = [];

    for (const item of items) {
        const hash = this.generateHash(item.title, item.url);

        const exists = await this.snapshotModel.exists({
        websiteId,
        hash,
        });

        if (!exists) {
        await this.snapshotModel.create({
            websiteId,
            hash,
            title: item.title,
            contentUrl: item.url,
        });

        newItems.push(item); // ✅ now correctly typed
        }
    }

    return newItems;
    }

}
