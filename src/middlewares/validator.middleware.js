export const validateSchema =(schema) =>(req,res,next)=>{
    try{
        schema.parse(req.body);
        next();
    }catch(error){
        if (error.name === "ZodError") {
            // Mapeamos los errores para extraer solo los mensajes de error
            const errorMessages = error.issues.map(issue => ({
                path: issue.path.join('.'), // Muestra dónde está el error 
                message: issue.message      // Muestra el mensaje de error 
            }));
            
            // Enviamos el código 400 (Bad Request) con un array de errores
            return res.status(400).json({ 
                errors: errorMessages,
                message: "Validation failed."
            });
        }
        // Si no es un ZodError, es un error interno
        return res.status(500).json({ message: "Internal server error during validation." });
    }
    
}