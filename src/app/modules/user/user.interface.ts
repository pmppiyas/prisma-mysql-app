export interface IUser {
  id?: string
  name: string
  email: string
  password: string
  role: Role
  createdAt?: string
  updatedAt?: string
}


export enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}
