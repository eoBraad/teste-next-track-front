import type { Tarefa } from "../types/tarefa";

export type CreateTarefaParams = {
  titulo: string;
  descricao: string;
  subtarefas: {
    titulo: string;
    concluida: boolean;
  }[];
};

export type UpdateTarefaParams = {
  titulo: string;
  descricao: string;
  subtarefas: {
    id: number;
    titulo: string;
    concluida: boolean;
  }[];
};

type ApiResponseCreateUpdate = {
  message: string;
  tarefa: Tarefa;
};

export class ApiClient {
  private baseUrl: string = "http://localhost:3000/tarefas";

  async fetchTarefas(): Promise<Tarefa[]> {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error("Failed to fetch tarefas");
    }
    return response.json();
  }

  async createTarefa(
    tarefa: CreateTarefaParams
  ): Promise<ApiResponseCreateUpdate> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tarefa),
    });

    if (!response.ok) {
      throw new Error("Failed to create tarefa");
    }

    return response.json();
  }

  async updateTarefa(
    id: number,
    tarefa: UpdateTarefaParams
  ): Promise<ApiResponseCreateUpdate> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tarefa),
    });

    if (!response.ok) {
      throw new Error("Failed to update tarefa");
    }

    return response.json();
  }

  async deleteTarefa(id: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete tarefa");
    }
  }
}
