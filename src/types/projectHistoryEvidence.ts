/*** Verified Android deployment evidence parsed from project deployment history. */
export interface AndroidHistoryEvidence {
  readonly packageName: string;
  readonly recordedAt: string;
  readonly revision: string;
  readonly versionCode: number;
}

/*** Verified iOS deployment evidence parsed from project deployment history. */
export interface IosHistoryEvidence {
  readonly buildNumber: string;
  readonly bundleIdentifier: string;
  readonly recordedAt: string;
  readonly revision: string;
}
