import { Request, Response } from "express";
import { HeritageObj } from "../../models/heritageObj";

export const getHeritageObj = async (req: Request, res: Response) => {
  try {
    const { cityId } = req.query;

    const filter: any = {};
    if (cityId) {
      filter["properties.cityId"] = cityId;
    }

    const docs = await HeritageObj.find(filter).lean();
    
    const features = docs.map((doc) => ({
      type: "Feature",
   
      properties: {
        ...doc.properties,
        mongoId: doc._id.toString(),  
      },

      geometry: doc.geometry,
    }));

    res.json({
      type: "FeatureCollection",
      features,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error loading heritage objects" });
  }
};
