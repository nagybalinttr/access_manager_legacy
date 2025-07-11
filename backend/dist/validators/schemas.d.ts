import { z } from 'zod';
export declare const idSchema: z.ZodString;
export declare const emailSchema: z.ZodString;
export declare const passwordSchema: z.ZodString;
export declare const registerSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    firstName?: string | undefined;
    lastName?: string | undefined;
}, {
    email: string;
    password: string;
    firstName?: string | undefined;
    lastName?: string | undefined;
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const updateUserSchema: z.ZodObject<{
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    firstName?: string | undefined;
    lastName?: string | undefined;
}, {
    firstName?: string | undefined;
    lastName?: string | undefined;
}>;
export declare const changePasswordSchema: z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    currentPassword: string;
    newPassword: string;
}, {
    currentPassword: string;
    newPassword: string;
}>;
export declare const forgotPasswordSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export declare const resetPasswordSchema: z.ZodObject<{
    token: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    newPassword: string;
    token: string;
}, {
    newPassword: string;
    token: string;
}>;
export declare const createCategorySchema: z.ZodObject<{
    name: z.ZodString;
    color: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    color?: string | undefined;
    icon?: string | undefined;
}, {
    name: string;
    color?: string | undefined;
    icon?: string | undefined;
}>;
export declare const updateCategorySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}, {
    name?: string | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}>;
export declare const categoryParamsSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export declare const categoryQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodString>;
    search: z.ZodOptional<z.ZodString>;
    includeEntries: z.ZodOptional<z.ZodEnum<["true", "false"]>>;
}, "strip", z.ZodTypeAny, {
    includeEntries?: "true" | "false" | undefined;
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
}, {
    includeEntries?: "true" | "false" | undefined;
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
}>;
export declare const passwordFieldSchema: z.ZodObject<{
    name: z.ZodString;
    value: z.ZodString;
    type: z.ZodEnum<["text", "password", "email", "url", "textarea"]>;
    isPassword: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    value: string;
    type: "email" | "text" | "password" | "url" | "textarea";
    isPassword?: boolean | undefined;
}, {
    name: string;
    value: string;
    type: "email" | "text" | "password" | "url" | "textarea";
    isPassword?: boolean | undefined;
}>;
export declare const createPasswordEntrySchema: z.ZodObject<{
    title: z.ZodString;
    categoryId: z.ZodOptional<z.ZodString>;
    fields: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        type: z.ZodEnum<["text", "password", "email", "url", "textarea"]>;
        isPassword: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }, {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }>, "many">;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    fields: {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }[];
    categoryId?: string | undefined;
    notes?: string | undefined;
}, {
    title: string;
    fields: {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }[];
    categoryId?: string | undefined;
    notes?: string | undefined;
}>;
export declare const updatePasswordEntrySchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodString>;
    fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        type: z.ZodEnum<["text", "password", "email", "url", "textarea"]>;
        isPassword: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }, {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }>, "many">>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | undefined;
    title?: string | undefined;
    notes?: string | undefined;
    fields?: {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }[] | undefined;
}, {
    categoryId?: string | undefined;
    title?: string | undefined;
    notes?: string | undefined;
    fields?: {
        name: string;
        value: string;
        type: "email" | "text" | "password" | "url" | "textarea";
        isPassword?: boolean | undefined;
    }[] | undefined;
}>;
export declare const passwordEntryParamsSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export declare const passwordEntryQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodString>;
    search: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodString>;
    includeCategory: z.ZodOptional<z.ZodEnum<["true", "false"]>>;
    sortBy: z.ZodOptional<z.ZodEnum<["title", "createdAt", "updatedAt", "lastAccessed"]>>;
    sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | undefined;
    includeCategory?: "true" | "false" | undefined;
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
    sortBy?: "createdAt" | "updatedAt" | "title" | "lastAccessed" | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}, {
    categoryId?: string | undefined;
    includeCategory?: "true" | "false" | undefined;
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
    sortBy?: "createdAt" | "updatedAt" | "title" | "lastAccessed" | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export declare const passwordGenerationSchema: z.ZodObject<{
    length: z.ZodNumber;
    includeUppercase: z.ZodBoolean;
    includeLowercase: z.ZodBoolean;
    includeNumbers: z.ZodBoolean;
    includeSymbols: z.ZodBoolean;
    excludeSimilar: z.ZodBoolean;
    excludeAmbiguous: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    length: number;
    includeUppercase: boolean;
    includeLowercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
    excludeSimilar: boolean;
    excludeAmbiguous: boolean;
}, {
    length: number;
    includeUppercase: boolean;
    includeLowercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
    excludeSimilar: boolean;
    excludeAmbiguous: boolean;
}>;
export declare const refreshTokenSchema: z.ZodObject<{
    refreshToken: z.ZodString;
}, "strip", z.ZodTypeAny, {
    refreshToken: string;
}, {
    refreshToken: string;
}>;
export declare const paginationQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page?: string | undefined;
    limit?: string | undefined;
}, {
    page?: string | undefined;
    limit?: string | undefined;
}>;
export declare const searchQuerySchema: z.ZodObject<{
    search: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    search?: string | undefined;
}, {
    search?: string | undefined;
}>;
export declare const sortQuerySchema: z.ZodObject<{
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}, {
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export declare const baseQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodString>;
} & {
    search: z.ZodOptional<z.ZodString>;
} & {
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}, {
    page?: string | undefined;
    limit?: string | undefined;
    search?: string | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export declare const booleanStringSchema: z.ZodEnum<["true", "false"]>;
export declare const dateStringSchema: z.ZodString;
export declare const urlSchema: z.ZodString;
export declare const userIdParamsSchema: z.ZodObject<{
    userId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    userId: string;
}, {
    userId: string;
}>;
export declare const categoryIdParamsSchema: z.ZodObject<{
    categoryId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    categoryId: string;
}, {
    categoryId: string;
}>;
export declare const passwordIdParamsSchema: z.ZodObject<{
    passwordId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    passwordId: string;
}, {
    passwordId: string;
}>;
export declare const fileUploadSchema: z.ZodObject<{
    fieldname: z.ZodString;
    originalname: z.ZodString;
    encoding: z.ZodString;
    mimetype: z.ZodString;
    size: z.ZodNumber;
    destination: z.ZodOptional<z.ZodString>;
    filename: z.ZodOptional<z.ZodString>;
    path: z.ZodOptional<z.ZodString>;
    buffer: z.ZodOptional<z.ZodType<Buffer<ArrayBufferLike>, z.ZodTypeDef, Buffer<ArrayBufferLike>>>;
}, "strip", z.ZodTypeAny, {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    size: number;
    path?: string | undefined;
    destination?: string | undefined;
    filename?: string | undefined;
    buffer?: Buffer<ArrayBufferLike> | undefined;
}, {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    size: number;
    path?: string | undefined;
    destination?: string | undefined;
    filename?: string | undefined;
    buffer?: Buffer<ArrayBufferLike> | undefined;
}>;
export declare const envSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "production", "test"]>>;
    PORT: z.ZodDefault<z.ZodString>;
    DATABASE_URL: z.ZodString;
    JWT_SECRET: z.ZodString;
    JWT_REFRESH_SECRET: z.ZodString;
    JWT_EXPIRES_IN: z.ZodDefault<z.ZodString>;
    JWT_REFRESH_EXPIRES_IN: z.ZodDefault<z.ZodString>;
    ENCRYPTION_SECRET: z.ZodString;
    CORS_ORIGIN: z.ZodDefault<z.ZodString>;
    BCRYPT_SALT_ROUNDS: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    NODE_ENV: "development" | "production" | "test";
    PORT: string;
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_REFRESH_SECRET: string;
    ENCRYPTION_SECRET: string;
    BCRYPT_SALT_ROUNDS: string;
    CORS_ORIGIN: string;
    JWT_EXPIRES_IN: string;
    JWT_REFRESH_EXPIRES_IN: string;
}, {
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_REFRESH_SECRET: string;
    ENCRYPTION_SECRET: string;
    NODE_ENV?: "development" | "production" | "test" | undefined;
    PORT?: string | undefined;
    BCRYPT_SALT_ROUNDS?: string | undefined;
    CORS_ORIGIN?: string | undefined;
    JWT_EXPIRES_IN?: string | undefined;
    JWT_REFRESH_EXPIRES_IN?: string | undefined;
}>;
export declare const validateEmail: (email: string) => boolean;
export declare const validatePassword: (password: string) => boolean;
export declare const validateId: (id: string) => boolean;
export declare const validateUrl: (url: string) => boolean;
export declare const schemas: {
    register: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
        firstName: z.ZodOptional<z.ZodString>;
        lastName: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
        firstName?: string | undefined;
        lastName?: string | undefined;
    }, {
        email: string;
        password: string;
        firstName?: string | undefined;
        lastName?: string | undefined;
    }>;
    login: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
    }, {
        email: string;
        password: string;
    }>;
    updateUser: z.ZodObject<{
        firstName: z.ZodOptional<z.ZodString>;
        lastName: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        firstName?: string | undefined;
        lastName?: string | undefined;
    }, {
        firstName?: string | undefined;
        lastName?: string | undefined;
    }>;
    changePassword: z.ZodObject<{
        currentPassword: z.ZodString;
        newPassword: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        currentPassword: string;
        newPassword: string;
    }, {
        currentPassword: string;
        newPassword: string;
    }>;
    forgotPassword: z.ZodObject<{
        email: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
    }, {
        email: string;
    }>;
    resetPassword: z.ZodObject<{
        token: z.ZodString;
        newPassword: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        newPassword: string;
        token: string;
    }, {
        newPassword: string;
        token: string;
    }>;
    refreshToken: z.ZodObject<{
        refreshToken: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        refreshToken: string;
    }, {
        refreshToken: string;
    }>;
    createCategory: z.ZodObject<{
        name: z.ZodString;
        color: z.ZodOptional<z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        color?: string | undefined;
        icon?: string | undefined;
    }, {
        name: string;
        color?: string | undefined;
        icon?: string | undefined;
    }>;
    updateCategory: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        color?: string | undefined;
        icon?: string | undefined;
    }, {
        name?: string | undefined;
        color?: string | undefined;
        icon?: string | undefined;
    }>;
    categoryParams: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    categoryQuery: z.ZodObject<{
        page: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodString>;
        search: z.ZodOptional<z.ZodString>;
        includeEntries: z.ZodOptional<z.ZodEnum<["true", "false"]>>;
    }, "strip", z.ZodTypeAny, {
        includeEntries?: "true" | "false" | undefined;
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
    }, {
        includeEntries?: "true" | "false" | undefined;
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
    }>;
    createPasswordEntry: z.ZodObject<{
        title: z.ZodString;
        categoryId: z.ZodOptional<z.ZodString>;
        fields: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            type: z.ZodEnum<["text", "password", "email", "url", "textarea"]>;
            isPassword: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }, {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }>, "many">;
        notes: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        fields: {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }[];
        categoryId?: string | undefined;
        notes?: string | undefined;
    }, {
        title: string;
        fields: {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }[];
        categoryId?: string | undefined;
        notes?: string | undefined;
    }>;
    updatePasswordEntry: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodOptional<z.ZodString>;
        fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            type: z.ZodEnum<["text", "password", "email", "url", "textarea"]>;
            isPassword: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }, {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }>, "many">>;
        notes: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        categoryId?: string | undefined;
        title?: string | undefined;
        notes?: string | undefined;
        fields?: {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }[] | undefined;
    }, {
        categoryId?: string | undefined;
        title?: string | undefined;
        notes?: string | undefined;
        fields?: {
            name: string;
            value: string;
            type: "email" | "text" | "password" | "url" | "textarea";
            isPassword?: boolean | undefined;
        }[] | undefined;
    }>;
    passwordEntryParams: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    passwordEntryQuery: z.ZodObject<{
        page: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodString>;
        search: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodOptional<z.ZodString>;
        includeCategory: z.ZodOptional<z.ZodEnum<["true", "false"]>>;
        sortBy: z.ZodOptional<z.ZodEnum<["title", "createdAt", "updatedAt", "lastAccessed"]>>;
        sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
    }, "strip", z.ZodTypeAny, {
        categoryId?: string | undefined;
        includeCategory?: "true" | "false" | undefined;
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
        sortBy?: "createdAt" | "updatedAt" | "title" | "lastAccessed" | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }, {
        categoryId?: string | undefined;
        includeCategory?: "true" | "false" | undefined;
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
        sortBy?: "createdAt" | "updatedAt" | "title" | "lastAccessed" | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }>;
    passwordGeneration: z.ZodObject<{
        length: z.ZodNumber;
        includeUppercase: z.ZodBoolean;
        includeLowercase: z.ZodBoolean;
        includeNumbers: z.ZodBoolean;
        includeSymbols: z.ZodBoolean;
        excludeSimilar: z.ZodBoolean;
        excludeAmbiguous: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        length: number;
        includeUppercase: boolean;
        includeLowercase: boolean;
        includeNumbers: boolean;
        includeSymbols: boolean;
        excludeSimilar: boolean;
        excludeAmbiguous: boolean;
    }, {
        length: number;
        includeUppercase: boolean;
        includeLowercase: boolean;
        includeNumbers: boolean;
        includeSymbols: boolean;
        excludeSimilar: boolean;
        excludeAmbiguous: boolean;
    }>;
    id: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    pagination: z.ZodObject<{
        page: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        page?: string | undefined;
        limit?: string | undefined;
    }, {
        page?: string | undefined;
        limit?: string | undefined;
    }>;
    search: z.ZodObject<{
        search: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        search?: string | undefined;
    }, {
        search?: string | undefined;
    }>;
    sort: z.ZodObject<{
        sortBy: z.ZodOptional<z.ZodString>;
        sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
    }, "strip", z.ZodTypeAny, {
        sortBy?: string | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }, {
        sortBy?: string | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }>;
    baseQuery: z.ZodObject<{
        page: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodString>;
    } & {
        search: z.ZodOptional<z.ZodString>;
    } & {
        sortBy: z.ZodOptional<z.ZodString>;
        sortOrder: z.ZodOptional<z.ZodEnum<["asc", "desc"]>>;
    }, "strip", z.ZodTypeAny, {
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
        sortBy?: string | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }, {
        page?: string | undefined;
        limit?: string | undefined;
        search?: string | undefined;
        sortBy?: string | undefined;
        sortOrder?: "asc" | "desc" | undefined;
    }>;
    userIdParams: z.ZodObject<{
        userId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        userId: string;
    }, {
        userId: string;
    }>;
    categoryIdParams: z.ZodObject<{
        categoryId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        categoryId: string;
    }, {
        categoryId: string;
    }>;
    passwordIdParams: z.ZodObject<{
        passwordId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        passwordId: string;
    }, {
        passwordId: string;
    }>;
    env: z.ZodObject<{
        NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "production", "test"]>>;
        PORT: z.ZodDefault<z.ZodString>;
        DATABASE_URL: z.ZodString;
        JWT_SECRET: z.ZodString;
        JWT_REFRESH_SECRET: z.ZodString;
        JWT_EXPIRES_IN: z.ZodDefault<z.ZodString>;
        JWT_REFRESH_EXPIRES_IN: z.ZodDefault<z.ZodString>;
        ENCRYPTION_SECRET: z.ZodString;
        CORS_ORIGIN: z.ZodDefault<z.ZodString>;
        BCRYPT_SALT_ROUNDS: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        NODE_ENV: "development" | "production" | "test";
        PORT: string;
        DATABASE_URL: string;
        JWT_SECRET: string;
        JWT_REFRESH_SECRET: string;
        ENCRYPTION_SECRET: string;
        BCRYPT_SALT_ROUNDS: string;
        CORS_ORIGIN: string;
        JWT_EXPIRES_IN: string;
        JWT_REFRESH_EXPIRES_IN: string;
    }, {
        DATABASE_URL: string;
        JWT_SECRET: string;
        JWT_REFRESH_SECRET: string;
        ENCRYPTION_SECRET: string;
        NODE_ENV?: "development" | "production" | "test" | undefined;
        PORT?: string | undefined;
        BCRYPT_SALT_ROUNDS?: string | undefined;
        CORS_ORIGIN?: string | undefined;
        JWT_EXPIRES_IN?: string | undefined;
        JWT_REFRESH_EXPIRES_IN?: string | undefined;
    }>;
};
//# sourceMappingURL=schemas.d.ts.map