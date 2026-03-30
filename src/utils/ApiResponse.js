class ApiResponse {
  constructor(statusCode, data, message = "Success", count) {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
    this.count = count;
  }
}

export { ApiResponse };
