export class ContributionCountDto {
  internal: number;
  external: number;

  constructor(internal = 0, external = 0) {
    this.internal = internal;
    this.external = external;
  }
}

export class ContributionResponseDto {
  [date: string]: ContributionCountDto;

  constructor(
    contributionsByDate: Record<string, { internal: number; external: number }>
  ) {
    for (const [date, contribution] of Object.entries(contributionsByDate)) {
      this[date] = new ContributionCountDto(
        contribution.internal,
        contribution.external
      );
    }
  }
}
