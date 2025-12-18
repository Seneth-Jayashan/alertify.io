import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true })
export class Notification extends Document {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  websiteId: string;

  @Prop()
  title: string;

  @Prop()
  link: string;

  @Prop()
  method: string;

  @Prop()
  status: string;

  // ✅ ADD THESE TWO LINES
  createdAt?: Date;
  updatedAt?: Date;
}

export const NotificationSchema =
  SchemaFactory.createForClass(Notification);
