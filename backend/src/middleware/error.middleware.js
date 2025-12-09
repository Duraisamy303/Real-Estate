// Error Handling Middleware
const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  
  console.error(`[ERROR] ${status}: ${message}`);
  
  res.status(status).json({
    error: {
      status,
      message,
    },
  });
};

export default errorMiddleware;
