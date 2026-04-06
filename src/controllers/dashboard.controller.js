import { getSummary, getCategoryWise } from "../services/dashboard.service.js";

export const summary = async (req, res) => {
  const data = await getSummary();

  res.json({
    success: true,
    data
  });
};

export const categoryWise = async (req, res) => {
  const data = await getCategoryWise();

  res.json({
    success: true,
    data
  });
};