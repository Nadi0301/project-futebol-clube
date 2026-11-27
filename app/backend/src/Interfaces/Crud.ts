export type entityID = number;

export interface ICRUDReader<T> {
  findAll(): Promise<T[]>;
  findById(id: entityID): Promise<T> | null;
}

export interface ICRUDCreator<T> {
  create: (data: T) => Promise<T>;
}

export interface ICRUDUpdater<T> {
  update(id: entityID, data: T): Promise<T> | null;
}

export interface ICRUDDeleter {
  delete(id: entityID): Promise<number>;
}

export interface ICRUD<T> extends ICRUDCreator<T>, ICRUDReader<T>, ICRUDUpdater<T>, ICRUDDeleter {}
