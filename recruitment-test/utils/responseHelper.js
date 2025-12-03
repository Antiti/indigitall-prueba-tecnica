/**
 * Helper para respuestas HTTP estandarizadas
 */
export default class ResponseHelper {
  static ok(req, res, data = {}) {
    res.status(200).json({
      success: true,
      data,
    });
  }

  static created(req, res, data = {}) {
    res.status(201).json({
      success: true,
      data,
    });
  }

  static badRequest(req, res, message = 'Bad Request') {
    res.status(400).json({
      success: false,
      error: message,
    });
  }

  static notFound(req, res, message = 'Not Found') {
    res.status(404).json({
      success: false,
      error: message,
    });
  }

  static serverError(req, res, message = 'Internal Server Error') {
    res.status(500).json({
      success: false,
      error: message,
    });
  }

  static forbidden(req, res, message = 'Forbidden') {
    res.status(403).json({
      success: false,
      error: message,
    });
  }
}
