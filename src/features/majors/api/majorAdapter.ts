export interface MajorDto {
  id: number;
  name?: string | null;
  type?: string | null;
  // Spelled this way by the backend.
  describtion?: string | null;
}

export interface MajorInput {
  name: string;
  type: string;
  description: string;
}

export interface Major extends MajorInput {
  id: number;
}

export function toMajor(dto: MajorDto): Major {
  return {
    id: dto.id,
    name: dto.name ?? "",
    type: dto.type ?? "",
    description: dto.describtion ?? "",
  };
}

export function toMajorInput({
  name,
  type,
  description,
}: MajorInput): MajorInput {
  return { name, type, description };
}

/** Accepts a partial input because PATCH sends only the changed fields. */
export function toMajorDto({ description, ...rest }: Partial<MajorInput>) {
  return description === undefined
    ? rest
    : { ...rest, describtion: description };
}
