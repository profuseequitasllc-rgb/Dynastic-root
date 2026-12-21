"use client";

import React, { useMemo, useState } from "react";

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

const OVERLAY_BRIEF: Record<OverlayType, string> = {
  LEGAL_ESTATE:
    "Owner of record, tax status, wills and estates (1852–1954 catalog), BLM GLO patents, Alabama Uniform Partition and Auburn HE-0852 heirs-property steps with counsel. This is the land and estate layer.",
  CORROBORATION:
    "Two distinct primary records are required before any relationship reaches ETCHED_GOLD. Single-record or draft leads remain PROFOUND_GLOW or PENDING. The evidence gate is the craft itself.",
  BRANCH_LAYER:
    "Briggs, Stewart and Philips connections across Trussville / Jefferson County — the nine-child sibling group, the 'Eddie' alias question, and Frank Johnson surname variance.",
};

function flattenNodes(
  node: TreeNodeData,
  depth = 0
): Array<{ node: TreeNodeData; depth: number }> {
  return [
    { node, depth },
    ...(node.children ?? []).flatMap((child) => flattenNodes(child, depth + 1)),
  ];
}

export default function DynasticRootPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(DYNASTIC_ROOT_TREE.id);
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>("LEGAL_ESTATE");
  const [viewMode, setViewMode] = useState<"TREEGRID" | "SPATIAL_MAP" | "DESK">("DESK");
  const [statusFilter, setStatusFilter] = useState<"ALL" | VerificationStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const allEntries = useMemo(() => flattenNodes(DYNASTIC_ROOT_TREE), []);

  const selectedNode = useMemo(() => {
    return (
      allEntries.find((entry) => entry.node.id === selectedNodeId)?.node ??
      DYNASTIC_ROOT_TREE
    );
  }, [allEntries, selectedNodeId]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEntries.filter(({ node }) => {
      const matchesStatus = statusFilter === "ALL" || node.status === statusFilter;
      const matchesQuery =
        !q ||
        node.name.toLowerCase().includes(q) ||
        node.title.toLowerCase().includes(q) ||
        node.branchRole.toLowerCase().includes(q) ||
        node.notes.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [allEntries, searchQuery, statusFilter]);

  const selectedCheckedCount = useMemo(() => {
    return selectedNode.recordChecklist.filter((item) =>
      Boolean(checkedItems[item.id])
    ).length;
  }, [selectedNode, checkedItems]);

  const effectiveRecordCount = Math.max(
    selectedNode.corroboratingRecordsCount,
    selectedCheckedCount
  );
  const twoRecordGatePassed = effectiveRecordCount >= 2;

  const metrics = useMemo(() => {
    const etchedGoldCount = allEntries.filter(
      ({ node }) => node.status === "ETCHED_GOLD"
    ).length;
    const glowingCount = allEntries.filter(
      ({ node }) => node.status === "PROFOUND_GLOW"
    ).length;
    const pendingCount = allEntries.filter(
      ({ node }) => node.status === "PENDING"
    ).length;
    return {
      totalNodes: allEntries.length,
      etchedGoldCount,
      glowingCount,
      pendingCount,
    };
  }, [allEntries]);

  const toggleChecklistItem = (itemId: string) => {
    setCheckedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  return (
    <main className="min-h-screen bg-[#090E0C] text-[#E8EDE9] p-4 md:p-6 font-sans">
      {/* Header with logo mark */}
      <header className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/25 pb-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-[#D4AF37]/50 bg-[#0F1815] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#D4AF37_0%,transparent_70%)]" />
            <span className="relative text-[#FFE57F] text-sm font-mono tracking-[0.2em] font-semibold">
              EE
            </span>
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37]">
              Keep &gt; Dynastic Root · Estate · Heirship · Heritage
            </p>
            <h1 className="text-xl md:text-2xl font-semibold text-[#FFE57F] tracking-tight">
              Dynastic Root
            </h1>
            <p className="text-[11px] text-[#9FB0A6] mt-0.5">
              Interactive Lineage · Evidence Gate · Estate Console
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["LEGAL_ESTATE", "CORROBORATION", "BRANCH_LAYER"] as OverlayType[]).map(
            (overlay) => (
              <button
                key={overlay}
                type="button"
                onClick={() => setActiveOverlay(overlay)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono border tracking-wide ${
                  activeOverlay === overlay
                    ? "bg-[#D4AF37] text-[#090E0C] border-[#D4AF37] font-semibold"
                    : "bg-[#121C18] text-[#E8EDE9] border-[#D4AF37]/30"
                }`}
              >
                {overlay.replace("_", " ")}
              </button>
            )
          )}
          <button
            type="button"
            onClick={() =>
              setViewMode((m) =>
                m === "TREEGRID" ? "SPATIAL_MAP" : m === "SPATIAL_MAP" ? "DESK" : "TREEGRID"
              )
            }
            className="px-3 py-1.5 rounded-full text-[10px] font-mono bg-[#182620] border border-[#D4AF37]/50 text-[#FFE57F] tracking-wide"
          >
            {viewMode === "TREEGRID"
              ? "Treegrid → Spatial"
              : viewMode === "SPATIAL_MAP"
              ? "Spatial → Desk"
              : "Desk → Treegrid"}
          </button>
        </div>
      </header>

      {/* Overlay guidance */}
      <section className="max-w-7xl mx-auto mb-5 bg-[#0F1815] border border-[#D4AF37]/20 rounded-xl px-4 py-3 text-[11px] font-mono text-[#E8EDE9]">
        <span className="text-[#D4AF37] uppercase tracking-wider mr-2">
          {activeOverlay.replace("_", " ")}:
        </span>
        <span className="text-[#C5D0C8]">{OVERLAY_BRIEF[activeOverlay]}</span>
      </section>

      {/* Metrics */}
      <section className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "LINEAGE NODES", value: metrics.totalNodes },
          { label: "ETCHED GOLD", value: metrics.etchedGoldCount },
          { label: "PROFOUND GLOW", value: metrics.glowingCount },
          { label: "PENDING", value: metrics.pendingCount },
        ].map((m) => (
          <div
            key={m.label}
            className="bg-[#0F1815] border border-[#D4AF37]/20 rounded-xl px-4 py-3"
          >
            <div className="text-[10px] font-mono text-[#9FB0A6] tracking-wider">
              {m.label}
            </div>
            <div className="text-xl font-semibold text-[#FFE57F] mt-1">{m.value}</div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main craft area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#0F1815] border border-[#D4AF37]/25 rounded-xl p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                {viewMode === "DESK"
                  ? "Working Desk"
                  : viewMode === "SPATIAL_MAP"
                  ? "Spatial Lineage Map"
                  : "Lineage Treegrid"}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {(["ALL", "ETCHED_GOLD", "PROFOUND_GLOW", "PENDING"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2 py-1 rounded text-[10px] font-mono border ${
                        statusFilter === st
                          ? "bg-[#192923] text-[#FFE57F] border-[#D4AF37]"
                          : "bg-[#090E0C] text-[#9FB0A6] border-[#D4AF37]/15"
                      }`}
                    >
                      {st.replace("_", " ")}
                    </button>
                  )
                )}
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Briggs, Stewart, Philips..."
                  className="bg-[#090E0C] border border-[#D4AF37]/25 rounded-lg px-3 py-1 text-[11px] text-[#E8EDE9] w-48"
                />
              </div>
            </div>

            {viewMode === "TREEGRID" && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#D4AF37]/15 text-[10px] font-mono text-[#9FB0A6]">
                      <th className="py-2 pr-3">Person / Lineage</th>
                      <th className="py-2 px-3">State</th>
                      <th className="py-2 px-3">Records</th>
                      <th className="py-2 pl-3">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEntries.map(({ node, depth }) => {
                      const isSelected = selectedNode.id === node.id;
                      return (
                        <tr
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`border-b border-[#D4AF37]/08 cursor-pointer ${
                            isSelected ? "bg-[#192923]" : "hover:bg-[#131F1B]"
                          }`}
                        >
                          <td className="py-2.5 pr-3">
                            <span
                              style={{ paddingLeft: `${depth * 14}px` }}
                              className="inline-block font-medium text-[#E8EDE9]"
                            >
                              {node.name}
                            </span>
                            <div
                              className="text-[11px] text-[#9FB0A6]"
                              style={{ paddingLeft: `${depth * 14}px` }}
                            >
                              {node.title}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-[#FFE57F]">
                            {node.status}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px]">
                            {node.corroboratingRecordsCount}/2
                          </td>
                          <td className="py-2.5 pl-3 font-mono text-[11px]">
                            {Math.round(node.confidenceScore * 100)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {viewMode === "SPATIAL_MAP" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredEntries.map(({ node }) => {
                  const isSelected = selectedNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`text-left p-4 rounded-xl border transition-colors ${
                        isSelected
                          ? "bg-[#192923] border-[#D4AF37]"
                          : "bg-[#090E0C] border-[#D4AF37]/15 hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#D4AF37]">
                        <span>{node.status}</span>
                        <span>
                          [{node.position[0]}, {node.position[1]}, {node.position[2]}]
                        </span>
                      </div>
                      <div className="font-semibold text-[#FFE57F] mt-1.5">{node.name}</div>
                      <div className="text-[11px] text-[#9FB0A6] mt-0.5">{node.branchRole}</div>
                      <div className="mt-3 h-20 rounded-lg border border-dashed border-[#D4AF37]/25 bg-[#0A100E] flex items-center justify-center text-[10px] font-mono text-[#9FB0A6]">
                        {node.crestPlaceholder || "Crest / Seal"}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {viewMode === "DESK" && (
              <div className="space-y-4">
                {/* Desk header with crest */}
                <div className="bg-[#090E0C] border border-[#D4AF37]/20 rounded-xl p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
                    Working Desk — Selected Line
                  </div>
                  <div className="flex gap-5 items-start">
                    <div className="w-28 h-28 rounded-xl border-2 border-dashed border-[#D4AF37]/35 bg-[#0F1815] flex flex-col items-center justify-center text-[10px] font-mono text-[#9FB0A6] text-center px-2 shrink-0">
                      <span className="opacity-60 mb-1">◆</span>
                      {selectedNode.crestPlaceholder || "Upload Crest"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-[#FFE57F] leading-tight">
                        {selectedNode.name}
                      </h3>
                      <p className="text-[12px] text-[#9FB0A6] mt-1">{selectedNode.title}</p>
                      <p className="text-[11px] font-mono text-[#C5D0C8] mt-2">
                        {selectedNode.location}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded border border-[#D4AF37]/30 text-[#FFE57F]">
                          {selectedNode.status}
                        </span>
                        <span className="px-2 py-0.5 rounded border border-[#D4AF37]/20 text-[#9FB0A6]">
                          {effectiveRecordCount}/2 records
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded border ${
                            twoRecordGatePassed
                              ? "border-[#D4AF37] text-[#FFE57F]"
                              : "border-[#D4AF37]/20 text-[#9FB0A6]"
                          }`}
                        >
                          {twoRecordGatePassed
                            ? "GATE READY"
                            : "GATE HELD"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scroll of Records */}
                <div className="bg-[#090E0C] border border-[#D4AF37]/20 rounded-xl p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                    Scroll of Records
                  </div>
                  <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {selectedNode.recordChecklist.map((item, idx) => {
                      const done = Boolean(checkedItems[item.id]);
                      return (
                        <div
                          key={item.id}
                          className="border border-[#D4AF37]/12 rounded-lg p-3 bg-[#0C1210]"
                        >
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleChecklistItem(item.id)}
                              className="mt-0.5 accent-[#D4AF37]"
                            />
                            <span className="text-[12px]">
                              <span className="block font-medium text-[#E8EDE9]">
                                {idx + 1}. {item.label}
                              </span>
                              <span className="block text-[#9FB0A6] font-mono text-[10px] mt-0.5">
                                {item.sourceTarget}
                              </span>
                            </span>
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Imagery / document space */}
                <div className="bg-[#090E0C] border border-[#D4AF37]/20 rounded-xl p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                    Imagery & Document Space
                  </div>
                  <div className="h-32 rounded-xl border border-dashed border-[#D4AF37]/25 bg-[#0A100E] flex flex-col items-center justify-center text-[11px] font-mono text-[#9FB0A6] gap-1">
                    <span className="opacity-50">◇</span>
                    <span>Scanned records · Photographs · Crest uploads</span>
                    <span className="text-[10px] opacity-60">Place for primary evidence imagery</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Inspector */}
        <aside className="bg-[#0F1815] border border-[#D4AF37]/25 rounded-xl p-4 md:p-5 space-y-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
            Inspector · {selectedNode.branchRole}
          </div>

          <div className="w-full h-24 rounded-xl border-2 border-dashed border-[#D4AF37]/30 bg-[#090E0C] flex flex-col items-center justify-center text-[10px] font-mono text-[#9FB0A6] gap-1">
            <span className="opacity-50">◆</span>
            {selectedNode.crestPlaceholder || "Crest / Seal Slot"}
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#FFE57F] leading-tight">
              {selectedNode.name}
            </h3>
            <p className="text-[11px] text-[#9FB0A6] mt-1">{selectedNode.title}</p>
            {selectedNode.location && (
              <p className="text-[11px] font-mono text-[#C5D0C8] mt-2">
                {selectedNode.location}
              </p>
            )}
          </div>

          <div className="text-[11px] font-mono bg-[#090E0C] border border-[#D4AF37]/15 rounded-lg p-3 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#9FB0A6]">Status</span>
              <span className="text-[#FFE57F]">{selectedNode.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9FB0A6]">Records</span>
              <span>{effectiveRecordCount}/2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9FB0A6]">Gate</span>
              <span className={twoRecordGatePassed ? "text-[#FFE57F]" : "text-[#9FB0A6]"}>
                {twoRecordGatePassed ? "READY" : "HELD"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9FB0A6]">Confidence</span>
              <span>{Math.round(selectedNode.confidenceScore * 100)}%</span>
            </div>
          </div>

          <p className="text-[12px] text-[#C5D0C8] leading-relaxed">{selectedNode.notes}</p>

          <div className="border-t border-[#D4AF37]/12 pt-3 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#D4AF37]">
              Verification Checklist
            </div>
            {selectedNode.recordChecklist.map((item) => {
              const done = Boolean(checkedItems[item.id]);
              return (
                <label
                  key={item.id}
                  className="flex items-start gap-2 text-[11px] text-[#E8EDE9] cursor-pointer bg-[#090E0C]/80 p-2.5 rounded-lg border border-[#D4AF37]/10"
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="mt-0.5 accent-[#D4AF37]"
                  />
                  <span>
                    <span className="block font-medium">{item.label}</span>
                    <span className="block text-[#9FB0A6] font-mono text-[10px] mt-0.5">
                      {item.sourceTarget}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>

          <p className="text-[10px] text-[#7A8A82] border-t border-[#D4AF37]/10 pt-3 leading-relaxed">
            Guardrail: Nothing is verified until primary records prove it. No SSNs or
            passwords in chat or email. Private trust, banking and ownership data stays
            off public sites. For technical, CPA, legal counsel and Trustee review only.
          </p>
        </aside>
      </section>
    </main>
  );
}
