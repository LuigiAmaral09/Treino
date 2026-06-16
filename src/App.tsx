import { useState } from "react";

const gImg = (q) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
    q + " exercício academia execução"
  )}`;
const gVid = (q) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(
    q + " como fazer execução correta"
  )}`;

const workouts = [
  {
    id: 1,
    name: "TREINO 1",
    focus: "Costas",
    accent: "#3b82f6",
    duration: "~38 min",
    tip: "Remada aberta removida — DROP sets nos outros exercícios já suprem o volume. Séries reduzidas de 4 → 3.",
    exercises: [
      {
        name: "Pulley frontal",
        sets: 3,
        reps: "12",
        note: "DROP nas 2 últimas séries",
      },
      {
        name: "Puxada fechada",
        sets: 3,
        reps: "12",
        note: "DROP nas 2 últimas séries",
      },
      {
        name: "Remada cavalinho",
        sets: 3,
        reps: "12",
        note: "DROP nas 2 últimas séries",
      },
      {
        name: "Remada curvada",
        sets: 3,
        reps: "12",
        note: "DROP nas 2 últimas séries",
      },
      { name: "Pull down corda", sets: 3, reps: "12", note: "" },
      {
        name: "Escada",
        sets: 1,
        reps: "15 min",
        note: "CARDIO PÓS-TREINO",
        isCardio: true,
      },
    ],
    removed: [
      {
        name: "Remada aberta",
        reason: "Volume já coberto pelo DROP nas outras remadas",
      },
    ],
  },
  {
    id: 2,
    name: "TREINO 2",
    focus: "Pernas",
    accent: "#f59e0b",
    duration: "~40 min",
    tip: "Adutor removido para encaixar no tempo. Priorizados quad e glúteo. Séries 4 → 3.",
    exercises: [
      {
        name: "Cadeira extensora",
        sets: 3,
        reps: "10+15",
        note: "10 PARC BAIXO + 15 COMPLETA FALHA",
      },
      { name: "Agachamento livre", sets: 3, reps: "12–15", note: "" },
      {
        name: "Leg press 45",
        sets: 3,
        reps: "12",
        note: "MOV. CADENCIADO — TRAVA MÁQ.",
      },
      {
        name: "Agachamento hack",
        sets: 3,
        reps: "15",
        note: "ÚLTIMAS 2 MOV. LENTAS",
      },
      { name: "Cadeira abdutor", sets: 3, reps: "12", note: "" },
      { name: "Banco declinado (abdominal)", sets: 3, reps: "15–20", note: "" },
      {
        name: "Escada",
        sets: 1,
        reps: "15 min",
        note: "CARDIO PÓS-TREINO",
        isCardio: true,
      },
    ],
    removed: [
      {
        name: "Adutor",
        reason: "Priorizados quad e glúteo no tempo disponível",
      },
    ],
  },
  {
    id: 3,
    name: "TREINO 3",
    focus: "Peito + Bíceps",
    accent: "#a855f7",
    duration: "~40 min",
    tip: "Rosca Scott removida — Rosca 21 + Inversa cross já entregam volume e variação suficiente. Séries 4 → 3.",
    exercises: [
      {
        name: "Supino inclinado + crucifixo",
        sets: 3,
        reps: "12",
        note: "+ CRUCIFIXO INCLINADO",
      },
      { name: "Supino reto c/ halter", sets: 3, reps: "12", note: "" },
      { name: "Voador", sets: 3, reps: "12", note: "" },
      {
        name: "Cross over (polia baixa)",
        sets: 3,
        reps: "12",
        note: "POLIA BAIXA",
      },
      { name: "Rosca 21", sets: 3, reps: "7+7+7", note: "" },
      { name: "Rosca inversa cross", sets: 3, reps: "12", note: "" },
    ],
    removed: [
      {
        name: "Rosca Scott (cross)",
        reason: "Bíceps já bem trabalhado com Rosca 21 + Inversa",
      },
    ],
  },
  {
    id: 4,
    name: "TREINO 4",
    focus: "Ombros + Tríceps",
    accent: "#22c55e",
    duration: "~39 min",
    tip: "Encolhimento removido — trapézio já recrutado na remada em pé e no desenvolvimento. Séries 4 → 3.",
    exercises: [
      { name: "Desenvolvimento halteres", sets: 3, reps: "12", note: "" },
      { name: "Elevação lateral máquina", sets: 3, reps: "15", note: "" },
      {
        name: "Elevação frontal c/ anilha",
        sets: 3,
        reps: "12",
        note: "MOV. CURTO",
      },
      {
        name: "Remada em pé cross",
        sets: 3,
        reps: "12",
        note: "PEGADA ABERTA",
      },
      { name: "Tríceps cross", sets: 3, reps: "15", note: "" },
      { name: "Tríceps máquina", sets: 3, reps: "10–12", note: "" },
      {
        name: "Escada",
        sets: 1,
        reps: "15 min",
        note: "CARDIO PÓS-TREINO",
        isCardio: true,
      },
    ],
    removed: [
      {
        name: "Encolhimento halteres",
        reason: "Trapézio já recrutado na remada em pé e desenvolvimento",
      },
    ],
  },
  {
    id: 5,
    name: "TREINO 5",
    focus: "Posterior + Panturrilha",
    accent: "#f97316",
    duration: "~38 min",
    tip: "Abdominal remador removido — banco declinado cobre o abdômen no tempo disponível. Séries 4 → 3.",
    exercises: [
      { name: "Mesa flexora", sets: 3, reps: "12", note: "" },
      { name: "Stiff barra", sets: 3, reps: "12", note: "" },
      { name: "Cadeira flexora", sets: 3, reps: "12", note: "" },
      { name: "Levantamento terra", sets: 3, reps: "12", note: "" },
      { name: "Panturrilha máquina + livre", sets: 4, reps: "20", note: "" },
      { name: "Banco declinado (abdominal)", sets: 3, reps: "15", note: "" },
      {
        name: "Escada",
        sets: 1,
        reps: "15 min",
        note: "CARDIO PÓS-TREINO",
        isCardio: true,
      },
    ],
    removed: [
      {
        name: "Abdominal remador",
        reason: "Banco declinado já cobre o abdômen no tempo disponível",
      },
    ],
  },
];

export default function App() {
  const [activeWorkout, setActiveWorkout] = useState(0);
  const [expandedEx, setExpandedEx] = useState(null);
  const [showRemoved, setShowRemoved] = useState(false);
  const [completedSets, setCompletedSets] = useState({});

  const w = workouts[activeWorkout];

  const toggleSet = (exIdx, setIdx) => {
    const key = `${activeWorkout}-${exIdx}-${setIdx}`;
    setCompletedSets((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isSetDone = (exIdx, setIdx) =>
    completedSets[`${activeWorkout}-${exIdx}-${setIdx}`];

  const totalSets = w.exercises
    .filter((e) => !e.isCardio)
    .reduce((a, e) => a + e.sets, 0);
  const doneSets = w.exercises
    .filter((e) => !e.isCardio)
    .reduce(
      (a, e, ei) =>
        a +
        Array.from({ length: e.sets }).filter((_, si) => isSetDone(ei, si))
          .length,
      0
    );
  const progress = totalSets > 0 ? doneSets / totalSets : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0d0d",
        fontFamily: "'Inter', system-ui, sans-serif",
        color: "#f0f0f0",
        paddingBottom: 60,
      }}
    >
      <div
        style={{
          background: "#111",
          borderBottom: `3px solid ${w.accent}`,
          padding: "18px 16px 14px",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontSize: 10,
            letterSpacing: 3,
            color: w.accent,
            textTransform: "uppercase",
            marginBottom: 3,
          }}
        >
          Plano Otimizado · 40 min
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              {w.name}{" "}
              <span style={{ color: "#666", fontWeight: 400, fontSize: 14 }}>
                — {w.focus}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>
              {w.exercises.filter((e) => !e.isCardio).length} exercícios ·{" "}
              {w.duration}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: w.accent }}>
              {Math.round(progress * 100)}%
            </div>
            <div style={{ fontSize: 10, color: "#555" }}>
              {doneSets}/{totalSets} séries
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 10,
            background: "#222",
            borderRadius: 4,
            height: 4,
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              background: w.accent,
              height: "100%",
              borderRadius: 4,
              transition: "width 0.3s",
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: 6,
          padding: "10px 14px",
          background: "#111",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        {workouts.map((wk, i) => (
          <button
            key={wk.id}
            onClick={() => {
              setActiveWorkout(i);
              setExpandedEx(null);
              setShowRemoved(false);
            }}
            style={{
              padding: "5px 13px",
              borderRadius: 20,
              border: `1.5px solid ${
                i === activeWorkout ? wk.accent : "#2a2a2a"
              }`,
              background:
                i === activeWorkout ? wk.accent + "22" : "transparent",
              color: i === activeWorkout ? wk.accent : "#666",
              fontWeight: i === activeWorkout ? 700 : 400,
              fontSize: 12,
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
          >
            T{wk.id}
          </button>
        ))}
      </div>

      <div
        style={{
          margin: "12px 14px 8px",
          padding: "9px 12px",
          background: w.accent + "15",
          border: `1px solid ${w.accent}33`,
          borderRadius: 10,
          fontSize: 12,
          color: "#ccc",
          lineHeight: 1.6,
        }}
      >
        <span style={{ color: w.accent, fontWeight: 700 }}>💡 </span>
        {w.tip}
      </div>

      <div
        style={{
          padding: "4px 14px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {w.exercises.map((ex, ei) => {
          const isExpanded = expandedEx === ei;
          const isCardio = ex.isCardio;

          return (
            <div key={ei}>
              <div
                onClick={() => setExpandedEx(isExpanded ? null : ei)}
                style={{
                  background: isCardio ? w.accent + "12" : "#181818",
                  border: `1px solid ${
                    isExpanded ? w.accent + "88" : "#232323"
                  }`,
                  borderRadius: 12,
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "border-color 0.2s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 13px",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      flexShrink: 0,
                      background: w.accent + "1a",
                      border: `1px solid ${w.accent}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                    }}
                  >
                    {isCardio ? "🏃" : "💪"}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {ex.name}
                    </div>
                    {ex.note && (
                      <div
                        style={{
                          fontSize: 10,
                          color: w.accent,
                          marginTop: 2,
                          textTransform: "uppercase",
                          letterSpacing: 0.4,
                        }}
                      >
                        {ex.note}
                      </div>
                    )}
                  </div>
                  {!isCardio ? (
                    <div
                      style={{
                        background: w.accent + "22",
                        border: `1px solid ${w.accent}55`,
                        borderRadius: 8,
                        padding: "4px 10px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: w.accent,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {ex.sets}×{ex.reps}
                    </div>
                  ) : (
                    <div
                      style={{ fontSize: 12, color: w.accent, fontWeight: 700 }}
                    >
                      {ex.reps}
                    </div>
                  )}
                  <div style={{ color: "#444", fontSize: 14, marginLeft: 4 }}>
                    {isExpanded ? "▲" : "▼"}
                  </div>
                </div>

                {isExpanded && (
                  <div
                    style={{
                      borderTop: `1px solid #222`,
                      padding: "12px 13px 14px",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                      <a
                        href={gImg(ex.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          textAlign: "center",
                          padding: "10px 8px",
                          borderRadius: 10,
                          background: w.accent + "15",
                          border: `1px solid ${w.accent}55`,
                          color: w.accent,
                          fontSize: 12,
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        🖼️ Ver imagens
                      </a>
                      <a
                        href={gVid(ex.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          textAlign: "center",
                          padding: "10px 8px",
                          borderRadius: 10,
                          background: w.accent + "15",
                          border: `1px solid ${w.accent}55`,
                          color: w.accent,
                          fontSize: 12,
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        ▶️ Ver vídeos
                      </a>
                    </div>

                    {!isCardio && (
                      <div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "#555",
                            marginBottom: 8,
                            textTransform: "uppercase",
                            letterSpacing: 1,
                          }}
                        >
                          Marcar séries
                        </div>
                        <div
                          style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
                        >
                          {Array.from({ length: ex.sets }).map((_, si) => {
                            const done = isSetDone(ei, si);
                            return (
                              <button
                                key={si}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSet(ei, si);
                                }}
                                style={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: 10,
                                  border: `2px solid ${
                                    done ? w.accent : "#333"
                                  }`,
                                  background: done ? w.accent : "#111",
                                  color: done ? "#000" : "#555",
                                  fontWeight: 700,
                                  fontSize: 13,
                                  cursor: "pointer",
                                  transition: "all 0.15s",
                                }}
                              >
                                {done ? "✓" : si + 1}
                              </button>
                            );
                          })}
                        </div>
                        <div
                          style={{ marginTop: 8, fontSize: 11, color: "#555" }}
                        >
                          ⏱ 45s de intervalo entre séries
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <button
          onClick={() => setShowRemoved(!showRemoved)}
          style={{
            background: "transparent",
            border: "1px dashed #2a2a2a",
            borderRadius: 10,
            color: "#444",
            fontSize: 12,
            padding: "8px 12px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          {showRemoved ? "▲ Ocultar" : "▼ Ver"} exercício removido (
          {w.removed.length})
        </button>

        {showRemoved &&
          w.removed.map((r, i) => (
            <div
              key={i}
              style={{
                background: "#141414",
                border: "1px dashed #2a2a2a",
                borderRadius: 12,
                padding: "11px 13px",
                opacity: 0.6,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      textDecoration: "line-through",
                      color: "#666",
                    }}
                  >
                    {r.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#ef4444", marginTop: 3 }}>
                    {r.reason}
                  </div>
                </div>
                <div
                  style={{
                    background: "#ef444422",
                    border: "1px solid #ef444444",
                    borderRadius: 8,
                    padding: "3px 8px",
                    fontSize: 11,
                    color: "#ef4444",
                    marginLeft: 10,
                  }}
                >
                  ✕
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
