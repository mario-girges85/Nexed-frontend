/** A new record, or the changed fields of the one with this `id`. */
export type RecordChange<Input> =
  { id?: undefined; values: Input } | { id: number; values: Partial<Input> };

export const createOrUpdate =
  <Input>(
    create: (values: Input) => Promise<void>,
    update: (id: number, values: Partial<Input>) => Promise<void>,
  ) =>
  (change: RecordChange<Input>) =>
    change.id === undefined
      ? create(change.values)
      : update(change.id, change.values);
