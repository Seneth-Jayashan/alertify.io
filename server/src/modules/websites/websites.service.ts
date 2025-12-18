import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Website } from "../../schemas/website.schema";

@Injectable()
export class WebsitesService {
  constructor(
    @InjectModel(Website.name)
    private websiteModel: Model<Website>,
  ) {}

  async findById(id: string) {
    const site = await this.websiteModel.findById(id);
    if (!site) throw new NotFoundException("Website not found");
    return site;
  }

  async updateRules(
    websiteId: string,
    rules: Partial<Website["rules"]>,
  ) {
    return this.websiteModel.findByIdAndUpdate(
      websiteId,
      { $set: { rules } },
      { new: true },
    );
  }

  async canNotify(
    website: Website,
    title: string,
    todayCount: number,
  ): Promise<boolean> {
    const { rules } = website;

    if (!rules.enabled) return false;

    if (rules.mutedUntil && rules.mutedUntil > new Date()) {
      return false;
    }

    if (todayCount >= rules.maxPerDay) return false;

    const lowerTitle = title.toLowerCase();

    if (
      rules.includeKeywords.length &&
      !rules.includeKeywords.some((k) =>
        lowerTitle.includes(k.toLowerCase()),
      )
    ) {
      return false;
    }

    if (
      rules.excludeKeywords.some((k) =>
        lowerTitle.includes(k.toLowerCase()),
      )
    ) {
      return false;
    }

    return true;
  }
}
