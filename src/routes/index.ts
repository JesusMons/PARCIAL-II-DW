// src/routes/index.ts
import { Application } from 'express';
import { UserRoutes } from './authorization/user';
import { RoleRoutes } from './authorization/role';
import { RoleUserRoutes } from './authorization/role_user';
import { RefreshTokenRoutes } from './authorization/refresh_token';
import { ResourceRoutes } from './authorization/resource';
import { ResourceRoleRoutes } from './authorization/resourceRole';
import { AuthRoutes } from './authorization/auth';
import { JmAuthorRoutes } from './Jm_author';
import { JmNewsRoutes } from './Jm_news';

export class Routes {
  public readonly userRoutes = new UserRoutes();
  public readonly roleRoutes = new RoleRoutes();
  public readonly roleUserRoutes = new RoleUserRoutes();
  public readonly refreshTokenRoutes = new RefreshTokenRoutes();
  public readonly resourceRoutes = new ResourceRoutes();
  public readonly resourceRoleRoutes = new ResourceRoleRoutes();
  public readonly authRoutes = new AuthRoutes();
  public readonly jmAuthorRoutes = new JmAuthorRoutes();
  public readonly jmNewsRoutes = new JmNewsRoutes();

  public init(app: Application): void {
    this.userRoutes.routes(app);
    this.roleRoutes.routes(app);
    this.roleUserRoutes.routes(app);
    this.refreshTokenRoutes.routes(app);
    this.resourceRoutes.routes(app);
    this.resourceRoleRoutes.routes(app);
    this.authRoutes.routes(app);
    this.jmAuthorRoutes.routes(app);
    this.jmNewsRoutes.routes(app); 
  }
}
