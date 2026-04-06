import Record from "../models/record.model.js";

export const createRecordService = (data) => {
  return Record.create(data);
};

export const getRecordsService = async (query) => {
  const { page = 1, limit = 10, type, category } = query;

  const filter = { isDeleted: false };

  if (type) filter.type = type;
  if (category) filter.category = category;

  return Record.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
};