import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

/**
 * Embedded rules schema
 */
@Schema()
class WebsiteRules {
  @Prop({ default: true })
  enabled: boolean;

  @Prop({ type: [String], default: [] })
  includeKeywords: string[];

  @Prop({ type: [String], default: [] })
  excludeKeywords: string[];

  @Prop({ default: 10 })
  maxPerDay: number;

  @Prop({ type: Date, default: null })
  mutedUntil: Date | null;
}

const WebsiteRulesSchema =
  SchemaFactory.createForClass(WebsiteRules);

@Schema({ timestamps: true })
export class Website extends Document {
  @Prop({ type: Types.ObjectId, ref: "User", index: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  url: string;

  // ✅ FIXED FIELD
  @Prop({
    type: WebsiteRulesSchema,
    default: {},
  })
  rules: WebsiteRules;

  createdAt?: Date;
  updatedAt?: Date;
}

export const WebsiteSchema =
  SchemaFactory.createForClass(Website);
