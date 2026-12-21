export type OverlayType = "LEGAL_ESTATE" | "CORROBORATION" | "BRANCH_LAYER";
export type VerificationStatus = "ETCHED_GOLD" | "PROFOUND_GLOW" | "PENDING";

export interface RecordChecklistItem {
  id: string;
  label: string;
  sourceTarget: string;
  verified: boolean;
}

export interface TreeNodeData {
  id: string;
  name: string;
  title: string;
  branchRole: string;
  location?: string;
  status: VerificationStatus;
  confidenceScore: number;
  corroboratingRecordsCount: number;
  financialLinkageUsd?: number;
  notes: string;
  position: [number, number, number];
  recordChecklist: RecordChecklistItem[];
  crestPlaceholder?: string;
  children?: TreeNodeData[];
}

export const DYNASTIC_ROOT_TREE: TreeNodeData = {
  id: "node-william-l-briggs",
  name: "William L. Briggs (Ancestral Anchor)",
  title: "Paternal / Lineage Anchor — Records & Two-Record Gate Pending",
  branchRole: "Lineage Anchor",
  location: "Trussville / Jefferson County, Alabama",
  status: "PENDING",
  confidenceScore: 0.78,
  corroboratingRecordsCount: 0,
  financialLinkageUsd: 0,
  notes:
    "Requires primary records and at least two distinct corroborating sources before promoting relationships to ETCHED_GOLD. This is the root of the estate and heirship inquiry.",
  position: [0, 0, 0],
  crestPlaceholder: "Ancestral Seal",
  recordChecklist: [
    {
      id: "chk-wl-1",
      label: "Verify connection from Root through parent to Eddie Mae Briggs / Edward Stewart",
      sourceTarget: "Family records & Alabama vital/probate indexes",
      verified: false,
    },
    {
      id: "chk-wl-2",
      label: "Check BLM GLO land patents and Jefferson County property/probate records",
      sourceTarget: "glorecords.blm.gov & Jefferson County Probate (Landmark Web)",
      verified: false,
    },
  ],
  children: [
    {
      id: "node-eddie-mae-stewart",
      name: "Eddie Mae Stewart (née Briggs)",
      title: "Married Edward Stewart · 9-Child Sibling Roster & 'Eddie' Alias Check",
      branchRole: "Grandmother / Sibling Hub",
      location: "Trussville / Jefferson County, Alabama",
      status: "PROFOUND_GLOW",
      confidenceScore: 0.64,
      corroboratingRecordsCount: 1,
      notes:
        "Check Alabama death certificate (Form HS14; filed since 1908; 25+ year rule $15 first copy + $6 extra or VitalChek with extra fee; under 25 close relatives with ID), Jefferson County marriage record, 1950 Census, and whether 'Eddie Briggs' among siblings is a duplicate/alias or separate child.",
      position: [-3.4, 2.8, 1.2],
      crestPlaceholder: "Stewart–Briggs Crest",
      recordChecklist: [
        {
          id: "chk-em-1",
          label: "Alabama death certificate (Form HS14) for parents, birthplace & informant",
          sourceTarget: "Alabama Center for Health Statistics / VitalChek",
          verified: false,
        },
        {
          id: "chk-em-2",
          label: "Marriage record for Edward Stewart and Eddie Mae Briggs",
          sourceTarget: "Jefferson County Probate Court (Landmark Web)",
          verified: false,
        },
      ],
      children: [
        {
          id: "node-edward-stewart",
          name: "Edward Stewart",
          title: "Spouse / Grandfather Link — Marriage, Death & Military Check",
          branchRole: "Grandfather / Spouse",
          location: "Trussville / Jefferson County, Alabama",
          status: "PENDING",
          confidenceScore: 0.52,
          corroboratingRecordsCount: 0,
          notes:
            "Verify marriage record, death certificate, and any military service records without putting SSNs in chat or email.",
          position: [-5.8, 4.9, 2.0],
          crestPlaceholder: "Stewart Seal",
          recordChecklist: [
            {
              id: "chk-es-1",
              label: "Verify marriage and death records for Edward Stewart",
              sourceTarget: "Jefferson County Probate & Alabama Vital Records",
              verified: false,
            },
          ],
          children: [],
        },
        {
          id: "node-nine-siblings",
          name: "Nine-Child Sibling Group",
          title:
            "Eddie Mae, Frank Johnson (Frank Alanso Johnson), Robert Lee, Willie, Eddie, Nelly, Lee (Gussie Lee), Shirley Ann + 9th",
          branchRole: "Sibling Roster (9 Children)",
          location: "Trussville, Alabama",
          status: "PENDING",
          confidenceScore: 0.58,
          corroboratingRecordsCount: 0,
          notes:
            "Confirm parents, birth/death years, living status, Root's direct line, Frank Alanso Johnson surname variance, 'Eddie' alias vs. separate sibling, and the unnamed 9th child via 1950 Census and siblings' death certificates (oldest first).",
          position: [-1.4, 5.1, -1.4],
          crestPlaceholder: "Sibling Line Seal",
          recordChecklist: [
            {
              id: "chk-ns-1",
              label: "1950 U.S. Census household check for Trussville",
              sourceTarget: "National Archives 1950 Census / FamilySearch",
              verified: false,
            },
            {
              id: "chk-ns-2",
              label: "Siblings' death certificates (oldest first), obituaries, school & church records",
              sourceTarget: "Alabama Vital Records & local archives",
              verified: false,
            },
          ],
          children: [],
        },
      ],
    },
    {
      id: "node-anna-ruth-philips",
      name: "Anna Ruth Briggs & Mary Philips Line",
      title: "Schoolhouse, Land / Heirs Property & Philips Family (Mary, George, Daisy 'Daz')",
      branchRole: "Land / Great-Great-Grandmother Line",
      location: "Trussville / Jefferson County, Alabama",
      status: "PROFOUND_GLOW",
      confidenceScore: 0.61,
      corroboratingRecordsCount: 1,
      notes:
        "Mary Philips (great-great-grandmother), George Philips, and Daisy 'Daz' Philips (house candy store); Anna Ruth Briggs (worked at schoolhouse a lifetime and held land). Check Jefferson County Probate land/estates (Landmark Web), tax assessor/tax status, BLM GLO patents, and Alabama Heirs Property / Auburn HE-0852 guidance.",
      position: [3.4, 2.9, -1.1],
      crestPlaceholder: "Philips Land Seal",
      recordChecklist: [
        {
          id: "chk-ar-1",
          label: "Check owner of record, property tax status & probate/estate files (1852–1954 catalog)",
          sourceTarget: "Jefferson County Probate (Landmark Web), Tax Assessor & FamilySearch",
          verified: false,
        },
        {
          id: "chk-ar-2",
          label: "Evaluate heirs property / Alabama Uniform Partition / Auburn HE-0852 with attorney",
          sourceTarget: "Alabama probate counsel & Auburn HE-0852",
          verified: false,
        },
      ],
      children: [],
    },
  ],
};

export const OVERLAY_BRIEF: Record<OverlayType, string> = {
  LEGAL_ESTATE:
    "Owner of record, tax status, wills and estates (1852–1954 catalog), BLM GLO patents, Alabama Uniform Partition and Auburn HE-0852 heirs-property steps with counsel. This is the land and estate layer.",
  CORROBORATION:
    "Two distinct primary records are required before any relationship reaches ETCHED_GOLD. Single-record or draft leads remain PROFOUND_GLOW or PENDING. The evidence gate is the craft itself.",
  BRANCH_LAYER:
    "Briggs, Stewart and Philips connections across Trussville / Jefferson County — the nine-child sibling group, the 'Eddie' alias question, and Frank Johnson surname variance.",
};
