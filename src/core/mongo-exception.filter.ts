import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  ConflictException,
} from '@nestjs/common';
import { MongoServerError } from 'mongodb';

@Catch(MongoServerError)
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: MongoServerError, host: ArgumentsHost) {
    if (exception.code === 11000) {
      const response = host.switchToHttp().getResponse();
      response.status(409).json({
        statusCode: 409,
        message: 'Duplicate entry already exists',
      });
      return;
    }
    throw exception;
  }
}
