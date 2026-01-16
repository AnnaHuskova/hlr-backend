import { Request, Response } from "express";
import { ExcursionRoute } from "../../models";

export const getExcursionRoutes = async (
  req: Request,
  res: Response
) => {
  try {
    const { cityId } = req.query;

    const filter: any = {};
    if (cityId) filter.cityId = cityId;

    const routes = await ExcursionRoute.find(filter).lean();

    const featureCollection = {
      type: "FeatureCollection",
      features: routes.map((r) => ({
        type: "Feature",
        geometry: r.geometry,
        properties: {
          id: r._id,
          cityId: r.cityId,
          routeType: r.routeType,
          stats: r.stats,
          createdAt: r.createdAt,
        },
      })),
    };

    res.status(200).json(featureCollection);
  } catch (error) {
    console.error("getExcursionRoutes error:", error);
    res.status(500).json({ message: "Failed to fetch excursion routes" });
  }
};
