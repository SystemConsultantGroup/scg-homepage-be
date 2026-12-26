import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

type SessionRequest = {
  session?: {
    adminUser?: unknown;
  };
};

@Injectable()
export class AdminSessionGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<SessionRequest>();
    if (!request?.session?.adminUser) {
      throw new UnauthorizedException("Admin authentication required");
    }
    return true;
  }
}
