import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

@Schema({ timestamps: true })
export class Snapshot extends Document {
  @Prop({ type: Types.ObjectId, ref: "Website", index: true })
  websiteId: Types.ObjectId;

  @Prop({ required: true, index: true })
  hash: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  contentUrl: string;
}

export const SnapshotSchema = SchemaFactory.createForClass(Snapshot);
