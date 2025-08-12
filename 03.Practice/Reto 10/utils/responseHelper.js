// Utilidades para formatear respuestas de manera consistente
export const successResponse = (data, message = "Operación exitosa", statusCode = 200) => {
  return {
    status: statusCode,
    body: {
      success: true,
      mensaje: message,
      data
    }
  };
};

export const errorResponse = (errors, message = "Error en la validación", statusCode = 400) => {
  // Si errors es un string, convertirlo a formato de array
  const formattedErrors = typeof errors === 'string' 
    ? [{ field: "general", message: errors }]
    : errors;

  return {
    status: statusCode,
    body: {
      success: false,
      ...(message && { mensaje: message }),
      errors: formattedErrors
    }
  };
};

export const validationErrorResponse = (validationErrors) => {
  const errors = validationErrors.map(error => ({
    field: error.path || error.param,
    message: error.msg
  }));

  return errorResponse(errors, "Errores de validación");
};

export const serverErrorResponse = (message = "Error interno del servidor") => {
  return {
    status: 500,
    body: {
      success: false,
      error: message
    }
  };
};

export const notFoundResponse = (resource = "Recurso") => {
  return {
    status: 404,
    body: {
      success: false,
      error: `${resource} no encontrado`
    }
  };
};