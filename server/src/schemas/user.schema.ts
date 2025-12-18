import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
class NotificationMethods {
  @Prop({ default: false })
  push: boolean;

  @Prop({ default: false })
  email: boolean;

  @Prop({ default: false })
  telegram: boolean;

  @Prop({ default: false })
  whatsapp: boolean;
}

const NotificationMethodsSchema =
  SchemaFactory.createForClass(NotificationMethods);

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ default: "user" })
  role: "user" | "admin";

  // ✅ FIXED FIELD
  @Prop({
    type: NotificationMethodsSchema,
    default: {},
  })
  notificationMethods: NotificationMethods;

  @Prop({ type: [String], default: [] })
  pushTokens: string[];

  createdAt?: Date;
  updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
