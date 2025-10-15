"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Routes = void 0;
const user_1 = require("./authorization/user");
const role_1 = require("./authorization/role");
const role_user_1 = require("./authorization/role_user");
const refresh_token_1 = require("./authorization/refresh_token");
const resource_1 = require("./authorization/resource");
const resourceRole_1 = require("./authorization/resourceRole");
const auth_1 = require("./authorization/auth");
const Jm_author_1 = require("./Jm_author");
const Jm_news_1 = require("./Jm_news");
class Routes {
    constructor() {
        this.userRoutes = new user_1.UserRoutes();
        this.roleRoutes = new role_1.RoleRoutes();
        this.roleUserRoutes = new role_user_1.RoleUserRoutes();
        this.refreshTokenRoutes = new refresh_token_1.RefreshTokenRoutes();
        this.resourceRoutes = new resource_1.ResourceRoutes();
        this.resourceRoleRoutes = new resourceRole_1.ResourceRoleRoutes();
        this.authRoutes = new auth_1.AuthRoutes();
        this.jmAuthorRoutes = new Jm_author_1.JmAuthorRoutes();
        this.jmNewsRoutes = new Jm_news_1.JmNewsRoutes();
    }
    init(app) {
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
exports.Routes = Routes;
