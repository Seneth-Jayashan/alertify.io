import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type WebsiteDocument = HydratedDocument<Website>;

@Schema({ timestamps: true })
export class Website {
  @Prop({ required: true })
  url: string;

  @Prop()
  name: string; // Friendly name e.g., "iPhone Price"

  // Link this website to a specific User
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ default: 60 }) // How often to check in minutes
  checkInterval: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: 'pending' }) // 'active', 'error', 'pending'
  status: string;

  @Prop()
  lastChecked: Date; // <--- Add this

  @Prop()
  selector: string;
  
  // We will store the specific scraping rules here or in a separate collection later.
  // For now, let's keep it simple.
}

export const WebsiteSchema = SchemaFactory.createForClass(Website);