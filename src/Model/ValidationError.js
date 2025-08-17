export class ValidationError extends Error {
    constructor(field, message) {
        super(`Błąd w polu "${field}": ${message}`);
        this.name = "ValidationError";
        this.field = field;
    }
}