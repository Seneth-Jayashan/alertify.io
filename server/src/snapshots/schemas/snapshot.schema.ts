import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type SnapshotDocument = HydratedDocument<Snapshot>;

@Schema({ timestamps: true })
export class Snapshot {
  @Prop({ type: Types.ObjectId, ref: 'Website', required: true })
  websiteId: Types.ObjectId;

  @Prop({ required: true })
  hash: string; // SHA-256 Fingerprint for quick comparison

  @Prop()
  content: string; // The full HTML (or text)

  @Prop()
  title: string;
  
  @Prop({ default: 200 })
  statusCode: number;

  @Prop()
  summary: string;
}

export const SnapshotSchema = SchemaFactory.createForClass(Snapshot);