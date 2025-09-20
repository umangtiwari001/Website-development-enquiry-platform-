const validate = (schema) => async (req, res, next) => {
  try {
    const parsedData = await schema.parseAsync(req.body);
    req.body = parsedData;
    next();
  } catch (error) {
    if (error.errors) {
      const formattedErrors = error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }));
      return res.status(400).json({
        message: "Validation failed",
        errors: formattedErrors
      });
    }

    res.status(400).json({ message: "Validation failed", errors: [{ message: error.message }] });
  }
};

export default validate;
