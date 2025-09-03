// Tipos para la gestión de proveedores
export interface Supplier {
  id: string;
  name: string;
  taxId: string;
  status: SupplierStatus;
  supplierTypeName: string;
  contacts: SupplierContact[];
  services: SupplierService[];
}

export interface CreateSupplierDto {
  name: string;
  supplierTypeId: string;
  taxId: string;
  status: SupplierStatus;
}

export interface UpdateSupplierDto {
  id: string;
  name: string;
  supplierTypeId: string;
  taxId: string;
  status: SupplierStatus;
}

export interface SupplierContact {
  id: string;
  personId: string;
  personFullName: string;
  position: ContactPosition;
  status: ContactStatus;
}

export interface CreateSupplierContactDto {
  supplierId: string;
  personId: string;
  position: ContactPosition;
  status: ContactStatus;
}

export interface UpdateSupplierContactDto {
  id: string;
  position: ContactPosition;
  status: ContactStatus;
}

export interface SupplierService {
  id: string;
  name: string;
  description: string;
}

export interface SupplierType {
  id: string;
  name: string;
}

export interface Person {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
}

export type SupplierStatus = 'Active' | 'Inactive' | 'Suspended' | 'PendingApproval';
export type ContactStatus = 'Active' | 'Inactive';
export type ContactPosition = 'Encargado' | 'Contacto';
