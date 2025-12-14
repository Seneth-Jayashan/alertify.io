import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true }) // Adds createdAt and updatedAt automatically
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ select: false }) // Don't return password in API responses by default
  password?: string;

  @Prop()
  name: string;

  @Prop({ default: 'email' }) // 'google', 'github', 'email'
  provider: string;

  @Prop({ default: 'free' }) // 'free', 'pro'
  plan: string;

  // Notification Preferences
  @Prop({
    type: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: false },
      telegram: { type: Boolean, default: false },
      whatsapp: { type: Boolean, default: false },
    },
    default: {},
  })
  notificationMethods: {
    email: boolean;
    push: boolean;
    telegram: boolean;
    whatsapp: boolean;
  };

  @Prop([String]) // Array of global keywords they care about
  globalKeywords: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);