import { errorResponse } from "../utils/sendResponses.js";

const validator = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const error = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    return errorResponse(res, "validation Failed", 400, error);
  }
  req.body = result.data;
  next();
};
export default validator;
