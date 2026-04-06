import * as recordService from "../services/record.service.js";

export const createRecord = async (req, res) => {
  const record = await recordService.createRecordService({
    ...req.body,
    userId: req.user.id
  });

  res.json({
    success: true,
    message: "Record created",
    data: record
  });
};

export const getRecords = async (req, res) => {
  const records = await recordService.getRecordsService(req.query);

  res.json({
    success: true,
    data: records
  });
};