import { Schema, model } from "mongoose";

const ExcursionRouteSchema = new Schema(
  {
    cityId: {
      type: String,
      required: true,
      index: true,
    },

    heritageIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "HeritageObj",
        required: true,
      },
    ],

    geometry: {
      type: {
        type: String,
        enum: ["LineString"],
        required: true,
      },
      coordinates: {
        type: [[Number]],
        required: true,
      },
    },

    scheduledAt: Date,

    routeType: {
      type: String,
      default: "user",
    },

    userId: String,

    optimization: {
      engine: String,
      mode: String,
      transport: String,
    },

    stats: {
      objectCount: Number,
      distance: Number,
      duration: Number,
    },

    context: {
      source: String,
      language: String,
    },
  },
  { timestamps: true }
);

export const ExcursionRoute = model(
  "ExcursionRoute",
  ExcursionRouteSchema
);
