import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from "@nestjs/common";

export class InternalGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const secret = req.headers["x-worker-secret"];

    if (secret !== process.env.WORKER_SECRET) {
      throw new ForbiddenException("Invalid worker secret");
    }

    return true;
  }
}
