// types.ts
export type Launch = {
  mission_name: string;
  rocket?: {
    rocket_name?: string;
  };
  links?: {
    mission_patch?: string;
    mission_patch_small?: string;
  };
  details?: string;
};

export type State = {
  launches: Launch[];
  loading: boolean;
  selectedLaunch: Launch | null;
};

export type Action =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_LAUNCHES"; payload: Launch[] }
  | { type: "SET_SELECTED_LAUNCH"; payload: Launch | null };
