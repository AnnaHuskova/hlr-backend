import { Request, Response } from "express";
import { ExcursionRoute } from "../../models/excursionRoute";

export const createExcursionRoute = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      cityId,
      heritageIds,
      geometry,
      scheduledAt,
      routeType,
      userId,
      optimization,
      stats,
      context,
    } = req.body;

    // 🔒 минимальная валидация
    if (!cityId || !heritageIds?.length || !geometry?.coordinates?.length) {
      return res.status(400).json({
        message: "Missing required route data",
      });
    }

    const route = await ExcursionRoute.create({
      cityId,
      heritageIds,
      geometry,
      scheduledAt,
      routeType,
      userId,
      optimization,
      stats: {
        objectCount: heritageIds.length,
        distance: stats?.distance,
        duration: stats?.duration,
      },
      context,
    });

    res.status(201).json(route);
  } catch (error) {
    console.error("createExcursionRoute error:", error);
    res.status(500).json({
      message: "Failed to save excursion route",
    });
  }
};
