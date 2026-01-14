import { Schema, model } from "mongoose";

const HeritageObjSchema = new Schema ({
    // --------------------
    // GeoJSON Feature
    // --------------------
    type: {
      type: String,
      enum: ["Feature"],
      required: true,
      default: "Feature",
    },

    // --------------------
    // PROPERTIES
    // --------------------
    properties: {
      _id: false,

      name: { type: String },

      historicalValue: {
        type: String,
        enum: ["significant", "ordinary"],
        default: null,
      },

      heritageLevel: {
        type: String,
        enum: ["national", "local"],
        default: null,
      },

      isProposed: {
        type: Boolean,
        default: null,
      },

      isHeritage: {
        type: Boolean,
        default: null,
      },

      objType: {
        type: String,
        enum: [
          // official heritage
          "architecture",
          "history",
          "history_monumental",
          "monument",
          "memorial",
          "archaeology",
          "garden_park",
          "urban_planning",
          "landscape",

          // local / urban elements
          "local_place",
          "local_monument",
          "local_sculpture",
          "local_art",
          "local_element",
          "viewpoint",
        ],
        default: null,
      },

      registryId: { type: String, default: null },
      lawReference: { type: String, default: null },
      objDate: { type: String, default: null },
      shortDescription: { type: String, default: null },

      cityId: {
        type: String,
        required: true,
      },
    },

    // --------------------
    // GEOMETRY
    // --------------------
    geometry: {
      _id: false,

      type: {
        type: String,
        enum: ["Point", "Polygon", "MultiPolygon"],
        required: true,
      },

      coordinates: {
        type: Schema.Types.Mixed,
        required: true,
      },
    },
  },
  {
    collection: "heritage-objects",
    timestamps: false,
  });

const HeritageObj = model("HeritageObj", HeritageObjSchema);

export { HeritageObj};


