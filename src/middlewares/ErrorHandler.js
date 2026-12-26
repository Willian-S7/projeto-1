export function errorHandler(error, req, res, next) {
    const status = error.status ?? 500;

    return res.status(status).json({
        mensagem: status === 500 ? "Erro interno do servidor" : error.message
    });
}