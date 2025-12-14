import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Website, WebsiteDocument } from './schemas/website.schema';
import { InjectQueue } from '@nestjs/bullmq'; // Import this
import { Queue } from 'bullmq'; // Import this
import { User } from '../users/schemas/user.schema';

@Injectable()
export class WebsitesService {
  constructor(
    @InjectModel(Website.name) private websiteModel: Model<WebsiteDocument>,
    @InjectQueue('scrape-queue') private scrapeQueue: Queue, // Inject Queue
  ) {}

  // 1. Create Website (Linked to User)
  async create(createWebsiteDto: any, userId: string): Promise<Website> {
    const newWebsite = new this.websiteModel({
      ...createWebsiteDto,
      userId: userId,
      status: 'pending',
    });
    const savedWebsite = await newWebsite.save();

    await this.scrapeQueue.add(
      'check-website',
      {
        websiteId: savedWebsite._id,
        url: savedWebsite.url,
        selector: savedWebsite.selector, // <--- Pass selector to Queue
      },
      {
        repeat: { every: 60 * 1000 },
        jobId: savedWebsite._id.toString(),
      }
    );

    return savedWebsite;
  }

  // 2. Find All Websites for a specific User
  async findAllByUser(userId: string): Promise<Website[]> {
    return this.websiteModel.find({ userId }).exec();
  }

  // 3. Find One
  async findOne(id: string): Promise<Website | null> {
    return this.websiteModel.findById(id).exec();
  }

  // 4. Update
  async update(id: string, updateWebsiteDto: any): Promise<Website | null> {
    return this.websiteModel
      .findByIdAndUpdate(id, updateWebsiteDto, { new: true })
      .exec();
  }

  // 5. Remove
  async remove(id: string): Promise<Website | null> {
    return this.websiteModel.findByIdAndDelete(id).exec();
  }

  async findOwnerEmail(websiteId: string): Promise<string | null> {
    const website = await this.websiteModel.findById(websiteId).populate<{ userId: User }>('userId').exec();
    return website?.userId?.email || null;
  }
}