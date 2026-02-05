/**
 * Classe base para padronização de erros na aplicação.
 * Permite tipagem estrita de falhas em Services e UseCases.
 *
 * @example
 * return err(new AppError('RESOURCE_NOT_FOUND', 'Produto não encontrado'));
 */
export type ErrorCode = 
  | 'VALIDATION_ERROR' 
  | 'RESOURCE_NOT_FOUND' 
  | 'UNAUTHORIZED' 
  | 'PAYMENT_FAILED'
  | 'INTERNAL_SERVER_ERROR';

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly timestamp: Date;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.code = code;
    this.timestamp = new Date();
    
    // Mantém a cadeia de protótipos correta ao estender nativos em V8
    Object.setPrototypeOf(this, AppError.prototype);
  }

  /**
   * Serializa o erro para logs estruturados (ex: Sentry/Datadog)
   */
  public toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      timestamp: this.timestamp.toISOString(),
    };
  }
}