export declare const config: {
    readonly env: string;
    readonly port: number;
    readonly database: {
        readonly url: string;
    };
    readonly jwt: {
        readonly secret: string;
        readonly refreshSecret: string;
        readonly accessTokenExpiresIn: "15m";
        readonly refreshTokenExpiresIn: "7d";
    };
    readonly encryption: {
        readonly secret: string;
    };
    readonly security: {
        readonly bcryptSaltRounds: number;
    };
    readonly cors: {
        readonly origin: string;
    };
    readonly redis: {
        readonly url: string;
    };
    readonly isDevelopment: boolean;
    readonly isProduction: boolean;
    readonly rateLimit: {
        readonly windowMs: number;
        readonly max: 100;
    };
    readonly upload: {
        readonly maxFileSize: number;
        readonly allowedMimeTypes: readonly ["image/jpeg", "image/png", "image/gif"];
    };
};
//# sourceMappingURL=index.d.ts.map