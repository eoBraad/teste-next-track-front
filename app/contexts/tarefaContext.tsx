// src/context/TarefaContext.tsx
import React, { createContext, useContext, useState } from "react";
import type { SubTarefa, Tarefa } from "../types/tarefa";

export interface TarefaContextProps {
  tarefas: Tarefa[];
  adicionarTarefa: (tarefa: Tarefa) => void;
  removerTarefa: (id: number) => void;
  atualizarTarefa: (tarefaAtualizada: Tarefa) => void;

  adicionarSubtarefa: (tarefaId: number, subtarefa: SubTarefa) => void;
  removerSubtarefa: (tarefaId: number, subtarefaId: number) => void;
}

const TarefaContext = createContext<TarefaContextProps | null>(null);

export function TarefaProvider({ children }: { children: React.ReactNode }) {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  // Adiciona uma nova tarefa
  const adicionarTarefa = (tarefa: Tarefa) => {
    setTarefas((prev) => [...prev, tarefa]);
  };

  // Remove tarefa pelo ID
  const removerTarefa = (id: number) => {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  };

  // Atualiza tarefa
  const atualizarTarefa = (tarefaAtualizada: Tarefa) => {
    setTarefas((prev) =>
      prev.map((t) => (t.id === tarefaAtualizada.id ? tarefaAtualizada : t))
    );
  };

  // Adiciona subtarefa a uma tarefa
  const adicionarSubtarefa = (tarefaId: number, subtarefa: SubTarefa) => {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === tarefaId
          ? { ...t, subtarefas: [...t.subtarefas, subtarefa] }
          : t
      )
    );
  };

  // Remove subtarefa pelo ID
  const removerSubtarefa = (tarefaId: number, subtarefaId: number) => {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === tarefaId
          ? {
              ...t,
              subtarefas: t.subtarefas.filter((s) => s.id !== subtarefaId),
            }
          : t
      )
    );
  };

  return (
    <TarefaContext.Provider
      value={{
        tarefas,
        adicionarTarefa,
        removerTarefa,
        atualizarTarefa,
        adicionarSubtarefa,
        removerSubtarefa,
      }}
    >
      {children}
    </TarefaContext.Provider>
  );
}
// Hook para consumir o contexto
export const useTarefa = (): TarefaContextProps => {
  const context = useContext(TarefaContext);
  if (!context) {
    throw new Error("useTarefa deve ser usado dentro de um TarefaProvider");
  }
  return context;
};
