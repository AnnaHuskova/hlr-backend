import { Request, Response } from "express";
import { HeritageObj } from "../../models/heritageObj";

export const getHeritageObj = async (req: Request, res: Response) => {
  try {
    const { cityId } = req.query;

    const filter: any = {};
    if (cityId) filter["properties.cityId"] = cityId;

    const features = await HeritageObj.find(filter).lean();

    const filteredFeatures = features.filter(
      (f) =>
        f.properties &&
        (
          f.properties.historicalValue !== null ||
          f.properties.heritageLevel !== null ||
          f.properties.isProposed !== null ||
          f.properties.isHeritage !== null ||
          f.properties.objType !== null
        )
    );

    res.status(200).json({
      type: "FeatureCollection",
      features: filteredFeatures,
    });
  } catch (error) {
    console.error("getHeritageObj error:", error);
    res.status(500).json({ message: "Failed to fetch heritage objects" });
  }
};
