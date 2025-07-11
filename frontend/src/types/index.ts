// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T = any> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

// User types
export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  role: 'USER' | 'ADMIN'
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName?: string
  lastName?: string
}

export interface UpdateUserRequest {
  firstName?: string
  lastName?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

// Category types
export interface Category {
  id: string
  userId: string
  name: string
  color: string
  icon?: string
  createdAt: string
  updatedAt: string
  _count?: {
    passwordEntries: number
  }
}

export interface CategoryWithEntries extends Category {
  passwordEntries: PasswordEntry[]
}

export interface CreateCategoryRequest {
  name: string
  color?: string
  icon?: string
}

export interface UpdateCategoryRequest {
  name?: string
  color?: string
  icon?: string
}

// Password types
export interface PasswordField {
  id: string
  name: string
  value: string
  type: 'text' | 'password' | 'email' | 'url' | 'textarea'
  isPassword?: boolean
}

export interface PasswordEntry {
  id: string
  userId: string
  categoryId?: string
  title: string
  fields: PasswordField[]
  notes?: string
  createdAt: string
  updatedAt: string
  lastAccessed?: string
  category?: Category
}

export interface CreatePasswordEntryRequest {
  title: string
  categoryId?: string
  fields: Omit<PasswordField, 'id'>[]
  notes?: string
}

export interface UpdatePasswordEntryRequest {
  title?: string
  categoryId?: string
  fields?: Omit<PasswordField, 'id'>[]
  notes?: string
}

// Password generation types
export interface PasswordGenerationOptions {
  length: number
  includeUppercase: boolean
  includeLowercase: boolean
  includeNumbers: boolean
  includeSymbols: boolean
  excludeSimilar: boolean
  excludeAmbiguous: boolean
}

export interface GeneratedPassword {
  password: string
  strength: 'weak' | 'medium' | 'strong' | 'very-strong'
  score: number
}

// Query types
export interface QueryOptions {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface CategoryQueryOptions extends QueryOptions {
  includeEntries?: boolean
}

export interface PasswordEntryQueryOptions extends QueryOptions {
  categoryId?: string
  includeCategory?: boolean
}

// Form types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox'
  required?: boolean
  placeholder?: string
  options?: { value: string; label: string }[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export interface FormError {
  field: string
  message: string
}

// UI component types
export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeOnBackdrop?: boolean
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  disabled?: boolean
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export interface InputProps {
  label?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onBlur?: () => void
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
  autoComplete?: string
  autoFocus?: boolean
}

export interface SelectProps {
  label?: string
  value?: string
  onChange?: (value: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

export interface CheckboxProps {
  label?: string
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

// Navigation types
export interface NavigationItem {
  name: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  current?: boolean
  badge?: string | number
}

export interface BreadcrumbItem {
  name: string
  href?: string
  current?: boolean
}

// Dashboard types
export interface DashboardStats {
  totalCategories: number
  totalPasswords: number
  recentPasswordsCount: number
  weakPasswords: number
  duplicatePasswords: number
  oldPasswords: number
}

export interface RecentActivity {
  id: string
  type: 'created' | 'updated' | 'deleted' | 'accessed'
  title: string
  description: string
  timestamp: string
  icon?: React.ComponentType<{ className?: string }>
}

// Search types
export interface SearchResult {
  id: string
  type: 'password' | 'category'
  title: string
  description?: string
  category?: string
  relevance: number
}

export interface SearchFilters {
  categories?: string[]
  dateRange?: {
    from: string
    to: string
  }
  types?: ('password' | 'category')[]
}

// Theme types
export interface Theme {
  name: string
  primary: string
  secondary: string
  success: string
  warning: string
  error: string
  background: string
  surface: string
  text: string
}

// Error types
export interface ApiError {
  message: string
  code?: string
  details?: any
  status?: number
}

// Utility types
export type Status = 'idle' | 'loading' | 'success' | 'error'

export type SortDirection = 'asc' | 'desc'

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'

export type Position = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

// Store types
export interface AuthStore {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => void
  refreshAccessToken: () => Promise<void>
  updateUser: (data: UpdateUserRequest) => Promise<void>
  changePassword: (data: ChangePasswordRequest) => Promise<void>
  clearError: () => void
  initializeAuth: () => Promise<void>
}

export interface UIStore {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Notification[]
  toggleTheme: () => void
  toggleSidebar: () => void
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
}

// Notification types
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  actions?: NotificationAction[]
}

export interface NotificationAction {
  label: string
  onClick: () => void
}

// File upload types
export interface FileUpload {
  file: File
  preview?: string
  status: 'pending' | 'uploading' | 'success' | 'error'
  progress?: number
  error?: string
}

// Export/Import types
export interface ExportOptions {
  format: 'json' | 'csv' | 'encrypted'
  includePasswords: boolean
  includeCategories: boolean
  includeNotes: boolean
}

export interface ImportResult {
  success: boolean
  imported: number
  failed: number
  errors: string[]
}

// Keyboard shortcut types
export interface KeyboardShortcut {
  key: string
  ctrlKey?: boolean
  altKey?: boolean
  shiftKey?: boolean
  metaKey?: boolean
  description: string
  action: () => void
} 